function bindForm() {
  const form = document.querySelector<HTMLFormElement>('#enquiry');
  if (!form || form.dataset.bound) return;
  form.dataset.bound = 'true';
  const error = form.querySelector<HTMLElement>('[data-error]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const services = data
      .getAll('service')
      .map((value) => String(value).trim())
      .filter(Boolean);
    const payload = {
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      email: String(data.get('email') || '').trim(),
      service: services.join(', '),
      message: String(data.get('message') || '').trim(),
    };
    const city = String(data.get('city') || '').trim();
    const headcount = String(data.get('headcount') || '').trim();
    if (city) payload.message += `\nCity or site: ${city}`;
    if (headcount) payload.message += `\nNumber of Manpower required: ${headcount}`;

    if (!payload.name || payload.phone.replace(/\D/g, '').length < 8 || !payload.message) {
      error.textContent = 'Enter your name, a phone number with at least 8 digits, and a message.';
      status.hidden = true;
      return;
    }
    if (!services.length) {
      error.textContent = 'Choose at least one service.';
      status.hidden = true;
      return;
    }
    if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      error.textContent = 'Check the email address, or leave it empty.';
      status.hidden = true;
      return;
    }

    error.textContent = '';
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Send failed.');
      status.hidden = false;
      form.reset();
    } catch (reason) {
      const office = form.dataset.email;
      const lines = [`Name: ${payload.name}`, `Phone: ${payload.phone}`];
      if (payload.email) lines.push(`Email: ${payload.email}`);
      lines.push(`Service: ${payload.service}`, '', payload.message);
      window.location.href = `mailto:${office}?subject=${encodeURIComponent(`${payload.service} enquiry from ${payload.name}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
      error.textContent = reason instanceof Error ? `${reason.message} Your email app is opening as a backup.` : 'Your email app is opening as a backup.';
    }
  });
}

document.addEventListener('astro:page-load', bindForm);
