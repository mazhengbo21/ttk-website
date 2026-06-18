import type { APIRoute } from "astro";

export const prerender = false;

const cmsUrl = import.meta.env.CMS_API_URL || "http://127.0.0.1:1337";
const cmsTimeoutMs = Number(import.meta.env.CMS_TIMEOUT_MS || 3000);

type InquiryPayload = {
  name: string;
  email?: string;
  phone?: string;
  inquiry: string;
  locale: "zh" | "en";
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizePayload(body: unknown): { data?: InquiryPayload; errors?: string[] } {
  const source = body && typeof body === "object" && "data" in body
    ? (body as Record<string, unknown>).data
    : body;

  if (!source || typeof source !== "object") {
    return { errors: ["Invalid inquiry payload."] };
  }

  const record = source as Record<string, unknown>;
  const name = clean(record.name).slice(0, 120);
  const email = clean(record.email).slice(0, 160);
  const phone = clean(record.phone).slice(0, 80);
  const product = clean(record.product);
  const type = clean(record.type);
  const message = clean(record.message);
  const rawInquiry = clean(record.inquiry);
  const locale = clean(record.locale) === "en" ? "en" : "zh";

  const errors: string[] = [];
  if (!name) errors.push(locale === "zh" ? "请填写姓名/公司。" : "Please enter your name or company.");
  if (!phone && !email) errors.push(locale === "zh" ? "请填写电话或邮箱。" : "Please enter a phone number or email.");
  if (email && !isEmail(email)) errors.push(locale === "zh" ? "邮箱格式不正确。" : "Please enter a valid email address.");
  if (!rawInquiry && !message) errors.push(locale === "zh" ? "请填写需求描述。" : "Please enter inquiry details.");

  if (errors.length) return { errors };

  const inquiryParts = [
    product ? `产品：${product}` : "",
    type ? `需求类型：${type}` : "",
    rawInquiry || message,
  ].filter(Boolean);

  return {
    data: {
      name,
      email: email || "inquiry-no-email@szttk.com.cn",
      ...(phone ? { phone } : {}),
      inquiry: inquiryParts.join("\n\n").slice(0, 5000),
      locale,
    },
  };
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const normalized = normalizePayload(body);
    if (!normalized.data) {
      return json({ ok: false, errors: normalized.errors || ["Invalid inquiry payload."] }, 400);
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), cmsTimeoutMs);

    const res = await fetch(`${cmsUrl.replace(/\/$/, "")}/api/inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({ data: normalized.data }),
    }).finally(() => clearTimeout(timeout));

    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) return json({ ok: false, error: "CMS inquiry submit failed.", details: data }, res.status);

    return json({ ok: true, data }, 200);
  } catch (err) {
    return json({ ok: false, error: String(err) }, 500);
  }
};
