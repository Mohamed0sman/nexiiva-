const WEB3FORMS_KEY = '799d4130-5b55-4cd8-baa2-c2f0b26e33e4';

export async function sendToWeb3Forms(payload: {
  type?: string;
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  interest?: string;
  message?: string;
}) {
  try {
    const subject =
      payload.type === 'free_trial'
        ? `[Nexiiva 3-Day Free Trial] ${payload.company || ''} - ${payload.name || ''}`
        : payload.type === 'pilot'
          ? `[Nexiiva Pilot Request] ${payload.company || ''} - ${payload.name || ''}`
          : `[Nexiiva Inquiry] ${payload.interest || 'New Contact'} from ${payload.name || ''} (${payload.company || ''})`;

    await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: payload.name || 'Nexiiva Website',
        replyto: payload.email || undefined,
        name: payload.name || '—',
        email: payload.email || '—',
        company: payload.company || '—',
        phone: payload.phone || '—',
        interest: payload.interest || payload.type || 'General',
        message: payload.message || '—',
      }),
    });
  } catch {
    // non-blocking
  }
}
