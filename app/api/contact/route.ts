import nodemailer from "nodemailer";

const unavailableMessage = "Unable to send your request right now.";
const maxBodyBytes = 64 * 1024;

async function readLimitedBody(request: Request): Promise<unknown> {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > maxBodyBytes) throw new RangeError("Request too large");
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel().catch(() => undefined);
        throw new RangeError("Request too large");
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return JSON.parse(text);
  } finally {
    reader.releaseLock();
  }
}

const requestTypes: Record<string, string> = {
  "sitecore-migration-review": "Sitecore Migration Review",
  contact: "Project Enquiry",
  "chatbot-project": "Project Enquiry",
  "chatbot-sitecore-migration": "Sitecore Migration Review",
  "chatbot-website-review": "Website Review",
};

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim();
  if (contentType?.toLowerCase() !== "application/json") {
    return Response.json({ ok: false, message: "Send a JSON request." }, { status: 415 });
  }

  // Reject cross-site browser submissions; direct clients still require validation.
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ ok: false, message: "Open the contact form on our website." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await readLimitedBody(request);
  } catch (error) {
    if (error instanceof RangeError) {
      return Response.json({ ok: false, message: "Your request is too large." }, { status: 413 });
    }
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  function field(key: string) {
    const value = fields[key];
    return typeof value === "string" ? value.trim() : "";
  }

  // Hidden honeypot: legitimate visitors leave this field empty.
  if (fields.fax != null && (typeof fields.fax !== "string" || fields.fax.trim() !== "")) {
    return Response.json({ ok: false, message: "Unable to validate your request." }, { status: 400 });
  }

  const name = field("name");
  const email = field("email");
  const company = oneLine(field("company"));
  const website = oneLine(field("website"));
  const message = field("message");

  if (!name || !email || !message) {
    return Response.json(
      { ok: false, message: "Name, email, and project details are required." },
      { status: 400 },
    );
  }

  if (!isContactEmail(email)) {
    return Response.json({ ok: false, message: "Enter a valid email address." }, { status: 400 });
  }

  if (name.length > 100 || company.length > 150 || website.length > 300 || message.length > 3000) {
    return Response.json({ ok: false, message: "One of the fields is too long." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASS?.trim();
  const appPassword = password?.replace(/\s+/g, "");
  const pass = host?.toLowerCase() === "smtp.gmail.com" && appPassword?.length === 16
    ? appPassword
    : password;
  const source = field("source");
  const toEmail = (process.env.CONTACT_TO_EMAIL || process.env.CONTACT_EMAIL)?.trim();

  if (!host || !user || !pass || !toEmail || !Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("Contact form SMTP configuration is incomplete.");
    return Response.json({ ok: false, message: unavailableMessage }, { status: 503 });
  }

  const requestType = Object.hasOwn(requestTypes, source) ? requestTypes[source] : "Discovery Call";
  const subjectType = requestType === "Website Review" ? "Project Enquiry" : requestType;
  const attribution = ["utm_source", "utm_campaign"].flatMap((key) => {
    const value = field(key);
    return /^[a-z0-9_.-]{1,80}$/i.test(value) ? [`${key}: ${value}`] : [];
  });

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: true,
      disableFileAccess: true,
      disableUrlAccess: true,
      auth: { user, pass },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 15_000,
    });
    const receipt = await transporter.sendMail({
      from: { name: "AutonodeAI Website", address: user },
      to: toEmail,
      replyTo: { name: "", address: email },
      subject: `New ${subjectType} Request from ${name.replace(/\s+/g, " ")}`,
      text: [
        `Request: ${requestType}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "-"}`,
        `Website: ${website || "-"}`,
        ...attribution,
        "",
        message,
      ].join("\n"),
    });

    if (receipt.accepted.length === 0) {
      console.error("Contact form email had no accepted recipients.");
      return Response.json({ ok: false, message: unavailableMessage }, { status: 502 });
    }

    return Response.json({ ok: true, message: "Request sent successfully." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const smtpError = error as (NodeJS.ErrnoException & { responseCode?: number }) | null;
    const code = /^[A-Z]{2,20}$/.test(smtpError?.code ?? "") ? smtpError?.code : "UNCLASSIFIED";
    const status = Number.isInteger(smtpError?.responseCode) ? smtpError?.responseCode : undefined;
    console.error("Contact form SMTP delivery failed.", code, status);
    return Response.json({ ok: false, message: unavailableMessage }, { status: 502 });
  }
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

// Accept ordinary mailbox addresses only, not display names, comments or address lists.
function isContactEmail(email: string) {
  if (email.length > 254) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (local.length > 64 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  const labels = domain.split(".");
  return labels.length >= 2 && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}
