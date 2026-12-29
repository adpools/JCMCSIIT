import "server-only";

export const DEFAULT_ADMISSION_ENQUIRY_RECIPIENT = "enquiries@jcmcsiit.ac.in";

const RESEND_API_URL = "https://api.resend.com/emails";
const EMAIL_REQUEST_TIMEOUT_MS = 8_000;

export interface AdmissionEnquiryEmailPayload {
    name: string;
    email: string;
    phone: string;
    program: string;
    department: string;
    message?: string;
    submittedAt: Date;
}

export interface ContactMessageEmailPayload {
    name: string;
    email: string;
    subject: string;
    message: string;
    submittedAt: Date;
}

export interface EmailNotificationResult {
    sent: boolean;
    skipped?: boolean;
    error?: string;
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatSubmissionTimestamp(date: Date): string {
    const formattedIst = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "medium",
        hour12: true,
    }).format(date);

    return `${formattedIst} IST (${date.toISOString()})`;
}

function sanitizeHeaderValue(value: string): string {
    return value.replace(/[\r\n]+/g, " ").trim();
}

async function sendResendEmail(params: {
    contextLabel: string;
    replyTo: string;
    subject: string;
    text: string;
    html: string;
}): Promise<EmailNotificationResult> {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const fromAddress = process.env.RESEND_FROM_EMAIL?.trim();
    const toAddress =
        process.env.ADMISSION_ENQUIRY_TO_EMAIL?.trim() ||
        DEFAULT_ADMISSION_ENQUIRY_RECIPIENT;

    if (!apiKey || !fromAddress) {
        console.warn(
            `${params.contextLabel} email notification skipped: missing RESEND_API_KEY or RESEND_FROM_EMAIL.`
        );
        return { sent: false, skipped: true };
    }

    try {
        const response = await fetch(RESEND_API_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: fromAddress,
                to: [toAddress],
                reply_to: params.replyTo,
                subject: params.subject,
                text: params.text,
                html: params.html,
            }),
            signal: AbortSignal.timeout(EMAIL_REQUEST_TIMEOUT_MS),
        });

        if (!response.ok) {
            console.error(
                `${params.contextLabel} email notification failed:`,
                `HTTP ${response.status}`
            );
            return { sent: false, error: `HTTP ${response.status}` };
        }

        return { sent: true };
    } catch (err) {
        const errName = err instanceof Error ? err.name : "UnknownError";
        console.error(
            `${params.contextLabel} email notification error:`,
            errName
        );
        return { sent: false, error: errName };
    }
}

export async function sendAdmissionEnquiryNotification(
    payload: AdmissionEnquiryEmailPayload
): Promise<EmailNotificationResult> {
    const timestamp = formatSubmissionTimestamp(payload.submittedAt);
    const phoneValue = payload.phone || "Not provided";
    const messageValue = payload.message?.trim() || "None provided";
    const subject = sanitizeHeaderValue(
        `New Admission Enquiry: ${payload.program} - ${payload.department}`
    );

    const text = [
        "New Admission Enquiry Submitted",
        "================================",
        `Full Name: ${payload.name}`,
        `Email Address: ${payload.email}`,
        `Phone Number: ${phoneValue}`,
        `Selected Program: ${payload.program}`,
        `Preferred Department: ${payload.department}`,
        `Submission Date & Time: ${timestamp}`,
        "",
        "Questions / Message:",
        messageValue,
    ].join("\n");

    const html = [
        `<div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.5; max-width: 640px;">`,
        `<h2 style="margin: 0 0 16px; color: #0b1f3a;">New Admission Enquiry Submitted</h2>`,
        `<table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold; width: 200px;">Full Name</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(payload.name)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Email Address</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(payload.email)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Phone Number</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(phoneValue)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Selected Program</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(payload.program)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Preferred Department</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(payload.department)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Submission Date &amp; Time</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(timestamp)}</td></tr>`,
        `</table>`,
        `<div style="padding: 12px; border: 1px solid #e2e8f0; background: #f8fafc;">`,
        `<div style="font-weight: bold; margin-bottom: 6px;">Questions / Message</div>`,
        `<div style="white-space: pre-wrap;">${escapeHtml(messageValue)}</div>`,
        `</div>`,
        `</div>`,
    ].join("");

    return sendResendEmail({
        contextLabel: "Admission enquiry",
        replyTo: payload.email,
        subject,
        text,
        html,
    });
}

export async function sendContactMessageNotification(
    payload: ContactMessageEmailPayload
): Promise<EmailNotificationResult> {
    const timestamp = formatSubmissionTimestamp(payload.submittedAt);
    const subjectLine = sanitizeHeaderValue(
        `New Contact Message: ${payload.subject}`
    );

    const text = [
        "New Contact Us Message Submitted",
        "================================",
        `Full Name: ${payload.name}`,
        `Email Address: ${payload.email}`,
        `Subject: ${payload.subject}`,
        `Submission Date & Time: ${timestamp}`,
        "",
        "Message:",
        payload.message,
    ].join("\n");

    const html = [
        `<div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.5; max-width: 640px;">`,
        `<h2 style="margin: 0 0 16px; color: #0b1f3a;">New Contact Us Message Submitted</h2>`,
        `<table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold; width: 200px;">Full Name</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(payload.name)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Email Address</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(payload.email)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Subject</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(payload.subject)}</td></tr>`,
        `<tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Submission Date &amp; Time</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${escapeHtml(timestamp)}</td></tr>`,
        `</table>`,
        `<div style="padding: 12px; border: 1px solid #e2e8f0; background: #f8fafc;">`,
        `<div style="font-weight: bold; margin-bottom: 6px;">Message</div>`,
        `<div style="white-space: pre-wrap;">${escapeHtml(payload.message)}</div>`,
        `</div>`,
        `</div>`,
    ].join("");

    return sendResendEmail({
        contextLabel: "Contact message",
        replyTo: payload.email,
        subject: subjectLine,
        text,
        html,
    });
}
