import { neon } from '@neondatabase/serverless';

export type KeyValue = {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
};

export function memoryKv(): KeyValue {
  const data = new Map<string, string>();
  return {
    async get(key) {
      return data.get(key) ?? null;
    },
    async set(key, value) {
      data.set(key, value);
    },
  };
}

export function neonKv(url: string): KeyValue {
  const sql = neon(url);
  let ready: Promise<unknown> | null = null;
  const table = () =>
    (ready ??= sql`create table if not exists kv (key text primary key, value text not null)`.catch((error) => {
      ready = null;
      throw error;
    }));

  return {
    async get(key) {
      await table();
      const rows = await sql`select value from kv where key = ${key}`;
      return rows.length ? String(rows[0].value) : null;
    },
    async set(key, value) {
      await table();
      await sql`insert into kv (key, value) values (${key}, ${value})
        on conflict (key) do update set value = excluded.value`;
    },
  };
}

export function remoteKv(): KeyValue | null {
  const url = process.env.DATABASE_URL;
  return url ? neonKv(url) : null;
}
