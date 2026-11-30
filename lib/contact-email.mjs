export const contactEmailDetails = {
  owner: "obicyprian180@gmail.com",
  subject: "Service Inquiry",
  receiptSubject: "Your inquiry to Cyprian Obi",
};

const entities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export function renderContactEmail({ name, email, message }, audience = "owner") {
  const receipt = audience === "sender";
  const senderName = escapeHtml(name);
  const senderEmail = escapeHtml(email);
  const messageHtml = escapeHtml(message).replace(/\r\n?|\n/g, "<br />");
  const replyAddress = receipt ? contactEmailDetails.owner : email;
  const replyHref = `mailto:${encodeURIComponent(replyAddress)}?subject=Re%3A%20Service%20Inquiry`;
  const title = receipt ? "Thanks for getting in touch." : "New Service Inquiry";
  const preheader = receipt
    ? "Your inquiry to Cyprian Obi has been received. A copy of your message is included."
    : `An inquiry from ${senderName}. Reply directly to continue the conversation.`;

  // Inline styles provide a readable light fallback when a client strips CSS.
  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <title>${title}</title>
    <style>
      :root { color-scheme: light dark; supported-color-schemes: light dark; }
      table { border-collapse: collapse; }
      @media screen and (max-width: 480px) {
        .email-outer { padding: 24px 12px !important; }
        .email-content { padding: 28px 24px !important; }
        .email-heading { font-size: 25px !important; }
      }
      @media (prefers-color-scheme: dark) {
        .email-background { background-color: #14242d !important; }
        .email-paper { background-color: #192e39 !important; }
        .email-text { color: #e7edf1 !important; }
        .email-muted { color: #a9bac5 !important; }
        .email-accent { color: #a3b2ff !important; }
        .email-border { border-color: #3b515e !important; }
        .email-top { border-top-color: #a3b2ff !important; }
      }
      [data-ogsc] .email-background { background-color: #14242d !important; }
      [data-ogsc] .email-paper { background-color: #192e39 !important; }
      [data-ogsc] .email-text { color: #e7edf1 !important; }
      [data-ogsc] .email-muted { color: #a9bac5 !important; }
      [data-ogsc] .email-accent { color: #a3b2ff !important; }
      [data-ogsc] .email-border { border-color: #3b515e !important; }
      [data-ogsc] .email-top { border-top-color: #a3b2ff !important; }
    </style>
  </head>
  <body class="email-background email-text" style="margin:0; padding:0; background-color:#edf1f3; color:#18313d; font-family:Arial,Helvetica,sans-serif; -webkit-text-size-adjust:100%;">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0; font-size:1px; line-height:1px; mso-hide:all;">${preheader}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="email-background" bgcolor="#edf1f3" style="width:100%; background-color:#edf1f3;">
      <tr><td align="center" class="email-outer" style="padding:48px 20px;">
        <!--[if mso]><table role="presentation" width="560" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="email-paper email-top" bgcolor="#f8fafb" style="width:100%; max-width:560px; table-layout:fixed; background-color:#f8fafb; border-top:3px solid #3147c7;">
          <tr><td class="email-content" style="padding:36px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%; table-layout:fixed;">
              <tr><td style="padding-bottom:32px;">
                <a href="https://me.obinestotech.com" class="email-text" style="color:#18313d; font-size:20px; font-weight:600; text-decoration:none; letter-spacing:-0.6px;">Cyprian Obi</a>
                <p class="email-muted" style="margin:6px 0 0; color:#526775; font-size:12px; line-height:1.5;">Service Inquiry</p>
              </td></tr>
              <tr><td style="padding-bottom:24px;">
                <h1 class="email-heading email-text" style="margin:0 0 18px; color:#18313d; font-size:28px; font-weight:600; letter-spacing:-0.8px; line-height:1.25;">${title}</h1>
                ${receipt
                  ? `<p class="email-text" style="margin:0 0 12px; color:#18313d; font-size:15px; line-height:1.7; overflow-wrap:anywhere; word-break:break-word;">Hi ${senderName},</p>
                <p class="email-text" style="margin:0; color:#18313d; font-size:15px; line-height:1.7; overflow-wrap:anywhere; word-break:break-word;">I have your message. I’ll read it and get back to you at ${senderEmail}. Here’s a copy for your records.</p>`
                  : `<p class="email-text" style="margin:0 0 5px; color:#18313d; font-size:16px; font-weight:600; line-height:1.6; overflow-wrap:anywhere; word-break:break-word;">${senderName}</p>
                <a href="${replyHref}" class="email-accent" style="color:#3147c7; font-size:14px; line-height:1.7; text-decoration:underline; overflow-wrap:anywhere; word-break:break-word;">${senderEmail}</a>`}
              </td></tr>
              <tr><td class="email-border" style="padding:24px 0; border-top:1px solid #b9c7cf; border-bottom:1px solid #b9c7cf;">
                <p class="email-muted" style="margin:0 0 14px; color:#526775; font-size:12px; line-height:1.5;">${receipt ? "Your message" : "Message"}</p>
                <p class="email-text email-message" style="margin:0; color:#18313d; font-size:15px; line-height:1.8; overflow-wrap:anywhere; word-wrap:break-word; word-break:break-word;">${messageHtml}</p>
              </td></tr>
              <tr><td style="padding-top:24px;">
                <p class="email-text" style="margin:0 0 20px; color:#18313d; font-size:14px; line-height:1.7;">${receipt ? "Need to add anything? Send a message to obicyprian180@gmail.com or use the contact form at https://me.obinestotech.com again." : "Reply directly to this email to get back to the sender."}</p>
                ${receipt ? `<p class="email-text" style="margin:0; color:#18313d; font-size:15px; line-height:1.7;">Cyprian Obi<br /><span class="email-muted" style="color:#526775; font-size:12px;">Full Stack Engineer</span></p>` : `<a href="${replyHref}" class="email-accent" style="color:#3147c7; font-size:14px; line-height:1.7; text-decoration:underline;">Reply to inquiry</a>`}
              </td></tr>
            </table>
          </td></tr>
        </table>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%; max-width:560px; table-layout:fixed;">
          <tr><td class="email-muted" style="padding:20px 8px 0; color:#526775; font-size:11px; line-height:1.7; text-align:center;">
            ${receipt ? "Confirmation of the message you sent to Cyprian Obi." : "Sent through the contact form at"}<br />
            <a href="https://me.obinestotech.com" class="email-muted" style="color:#526775; text-decoration:underline;">me.obinestotech.com</a>
          </td></tr>
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td></tr>
    </table>
  </body>
</html>`;
}

export function renderContactReceipt(values) {
  return renderContactEmail(values, "sender");
}
