export const LINK = 'https://labelnest.in/gift'
export const SUBJECT = 'A year-end gift from LabelNest: open it to see what you get'
export function html() {
  const F = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;"
  return `<!doctype html><html><body style="margin:0;padding:0;background:#0b1030;">
<div style="display:none;max-height:0;overflow:hidden;color:#0b1030;">Open it to see what you get. It is a surprise, and anyone can claim one.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b1030;"><tr><td align="center" style="padding:28px 14px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;border-radius:20px;overflow:hidden;background:#141a4a;">
<tr><td align="center" style="background:linear-gradient(135deg,#1b2370 0%,#4b2a8f 55%,#b8336a 100%);padding:40px 28px 34px;">
  <div style="${F}font-size:13px;letter-spacing:3px;color:#ffd166;text-transform:uppercase;">LabelNest &nbsp;·&nbsp; Year-end gift</div>
  <div style="font-size:54px;line-height:1.1;margin:18px 0 6px;">🎁</div>
  <div style="${F}font-size:34px;line-height:1.15;font-weight:800;color:#ffffff;">Your gift is waiting.</div>
  <div style="${F}font-size:16px;line-height:1.5;color:#e6e9ff;margin-top:12px;">To say thank you for 2026, we have a surprise for you.</div>
</td></tr>
<tr><td style="padding:34px 34px 8px;${F}color:#e6e9ff;font-size:16px;line-height:1.65;">
  <p style="margin:0 0 16px;">Hello,</p>
  <p style="margin:0 0 16px;">As the year ends and 2027 begins, we want to give something back. Open your gift and we will reveal, on the spot, what you get. It is a surprise, and it is different for everyone.</p>
  <p style="margin:0 0 6px;"><b style="color:#ffd166;">How it works</b></p>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;">
    <tr><td style="padding:5px 12px 5px 0;color:#ffd166;font-weight:800;${F}">1</td><td style="${F}font-size:15px;color:#e6e9ff;">Open the gift with your email address.</td></tr>
    <tr><td style="padding:5px 12px 5px 0;color:#ffd166;font-weight:800;${F}">2</td><td style="${F}font-size:15px;color:#e6e9ff;">See what you got and copy your personal code.</td></tr>
    <tr><td style="padding:5px 12px 5px 0;color:#ffd166;font-weight:800;${F}">3</td><td style="${F}font-size:15px;color:#e6e9ff;">Use it within 48 hours of opening.</td></tr>
  </table>
</td></tr>
<tr><td align="center" style="padding:20px 34px 30px;">
  <a href="${LINK}" style="display:inline-block;background:#ffd166;color:#1a1340;${F}font-size:18px;font-weight:800;text-decoration:none;padding:16px 38px;border-radius:999px;">Open my gift &rarr;</a>
  <div style="${F}font-size:13px;color:#a9b0e8;margin-top:14px;">Or paste this link in your browser:<br><a href="${LINK}" style="color:#ffd166;">${LINK}</a></div>
</td></tr>
<tr><td style="padding:0 34px 30px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#1c2360;border-radius:14px;"><tr><td style="padding:20px 22px;${F}color:#e6e9ff;font-size:15px;line-height:1.6;">
    <b style="color:#ffd166;">Share the happiness.</b><br>
    This gift is not only for you. Forward this email to a friend, a colleague or anyone who might enjoy it. <b>Anyone can claim one</b>, and each person gets their own surprise.
  </td></tr></table>
</td></tr>
<tr><td style="padding:0 34px 30px;${F}font-size:13px;line-height:1.6;color:#a9b0e8;">
  The good print: one gift per person. Your code works once and is valid for 48 hours from the moment you open your gift. Gifts can be opened until 31 December 2026, while the offer lasts.
</td></tr>
<tr><td align="center" style="background:#0f143c;padding:22px 28px;${F}font-size:12px;line-height:1.6;color:#8890d0;">
  Warm wishes for Christmas and a wonderful 2027,<br><b style="color:#e6e9ff;">The LabelNest team</b><br>
  <a href="https://labelnest.in" style="color:#ffd166;text-decoration:none;">labelnest.in</a>
  <div style="margin-top:10px;">This is an automated message from a no-reply address. Please do not reply to it.</div>
  <div style="margin-top:10px;">You are receiving this because you have an account with, or subscribed to, LabelNest. <a href="{{ params.unsub }}" style="color:#a9b0e8;">Unsubscribe</a></div>
</td></tr>
</table></td></tr></table></body></html>`
}
export function text() {
  return `Your LabelNest year-end gift is waiting.\n\nTo say thank you for 2026, we have a surprise for you. Open your gift and we reveal what you get, on the spot.\n\n1. Open the gift with your email address\n2. See what you got and copy your personal code\n3. Use it within 48 hours of opening\n\nOpen my gift: ${LINK}\n\nShare the happiness: forward this email to anyone. Anyone can claim one, and each person gets their own surprise.\n\nOne gift per person. Your code works once and is valid for 48 hours from the moment you open your gift. Gifts can be opened until 31 December 2026.\n\nWarm wishes for Christmas and a wonderful 2027,\nThe LabelNest team\nThis is a no-reply address.

Unsubscribe: {{ params.unsub }}`
}
