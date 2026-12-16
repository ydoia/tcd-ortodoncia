export interface MailPayload {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendTransactionalMail(payload: MailPayload): Promise<{
  sent: boolean;
  provider: "resend" | "log";
  id?: string;
}> {
  const apiKey = process.env.RESEND_API_KEY || "";
  const from = process.env.MAIL_FROM || "TCD Ortodoncia <notificaciones@tcdortodoncia.com>";
  const recipients = Array.isArray(payload.to) ? payload.to : [payload.to];

  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: recipients,
          subject: payload.subject,
          html: payload.html,
          ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { id?: string };
        return { sent: true, provider: "resend", id: data.id };
      }
    } catch {}
  }

  console.info("[TCD Mailer]", {
    to: recipients,
    subject: payload.subject,
    replyTo: payload.replyTo,
  });
  return { sent: true, provider: "log" };
}
