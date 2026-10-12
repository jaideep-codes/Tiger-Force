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

type UpstashResponse = { result?: unknown; error?: string };

export function upstashKv(url: string, token: string, fetchImpl: typeof fetch = fetch): KeyValue {
  async function command(args: string[]) {
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
    if (!response.ok) throw new Error('The store request failed.');
    const data = (await response.json()) as UpstashResponse;
    if (data.error) throw new Error(data.error);
    return data.result;
  }

  return {
    async get(key) {
      const result = await command(['GET', key]);
      return result == null ? null : String(result);
    },
    async set(key, value) {
      await command(['SET', key, value]);
    },
  };
}
