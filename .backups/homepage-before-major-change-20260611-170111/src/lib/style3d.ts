/**
 * Style3D Open API integration
 *
 * Two modes:
 *   1. Manual URL: User pastes the Style3D share/iframe URL directly into Strapi
 *   2. API mode: Fetches 3D viewer URL using Style3D Open API (requires OAuth setup)
 *
 * API Flow:
 *   1. Build signature (MD5 of sorted params + app_secret)
 *   2. POST /open/auth/token → Bearer token
 *   3. GET  /open/resource/v2/fabric/{id} → iframeSrc (embeddable 3D viewer URL)
 */

import { createHash } from "node:crypto";

const STYLE3D_API = "https://api.style3d.com";
const APP_ID = import.meta.env.STYLE3D_APP_ID || "";
const APP_SECRET = import.meta.env.STYLE3D_APP_SECRET || "";

let cachedToken: { token: string; expiresAt: number } | null = null;

function buildSign(params: Record<string, string>): string {
  const keys = Object.keys(params).sort();
  const stringA = keys.map((k) => `${k}=${params[k]}`).join("&");
  const stringSignTemp = `${stringA}&key=${APP_SECRET}`;
  return createHash("md5").update(stringSignTemp).digest("hex").toUpperCase();
}

async function style3dFetch<T = unknown>(
  path: string,
  options: { method?: string; body?: unknown; token?: string } = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json;charset=utf-8",
  };
  if (options.token) {
    headers["Authorization"] = `Bearer ${options.token}`;
  }

  const res = await fetch(`${STYLE3D_API}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    throw new Error(`Style3D API ${res.status}: ${await res.text()}`);
  }

  return res.json() as Promise<T>;
}

async function getAuthToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token;
  }

  if (!APP_ID || !APP_SECRET) {
    throw new Error("Style3D credentials not configured. Set STYLE3D_APP_ID and STYLE3D_APP_SECRET env vars.");
  }

  const params = { app_id: APP_ID, uid: "ttk-website" };
  const sign = buildSign(params);

  const result = await style3dFetch<{
    state: boolean;
    message: string;
    data: { token: string; expires_in: number };
  }>("/open/auth/token", {
    method: "POST",
    body: { ...params, sign },
  });

  if (!result.state || !result.data?.token) {
    throw new Error(`Style3D auth failed: ${result.message}`);
  }

  cachedToken = {
    token: result.data.token,
    expiresAt: Date.now() + result.data.expires_in * 1000 - 60_000,
  };

  return cachedToken.token;
}

export interface Style3DFabricDetail {
  id: number;
  name: string;
  internalCode: string;
  constituentString: string;
  weightString: string;
  rangeString: string;
  thumbPath: string;
  description: string;
}

export interface Style3dFabricResult {
  iframeSrc: string;
  detail: Style3DFabricDetail;
}

/**
 * Get iframe embed URL for a fabric by Style3D ID (requires API credentials)
 */
export async function getFabricIframeSrc(fabricId: string | number): Promise<Style3dFabricResult> {
  const bearerToken = await getAuthToken();

  const result = await style3dFetch<{
    state: boolean;
    message: string;
    data: {
      detail: Style3DFabricDetail;
      iframeSrc: string;
    };
  }>(`/open/resource/v2/fabric/${fabricId}`, {
    token: bearerToken,
  });

  if (!result.state || !result.data) {
    throw new Error(`Style3D fabric fetch failed: ${result.message}`);
  }

  return {
    iframeSrc: result.data.iframeSrc,
    detail: result.data.detail,
  };
}

/**
 * Convert a Style3D share URL to an embeddable iframe URL
 * Share URLs like: https://www.style3d.com/fabric/2185885?share_state_id=xxx&func=resfabric&is_share_page=1
 * Can be embedded directly as iframe src
 */
export function normalizeStyle3dUrl(url: string): string {
  if (!url) return "";
  // If it's already an iframe URL, return as-is
  if (url.includes("accessToken=")) return url;
  // If it's a share URL, ensure it has the right params for embedding
  const urlObj = new URL(url);
  urlObj.searchParams.set("is_share_page", "1");
  return urlObj.toString();
}

/**
 * Test the API connection
 */
export async function testConnection(): Promise<{ ok: boolean; message: string }> {
  try {
    const token = await getAuthToken();
    return { ok: true, message: `Auth OK, token: ${token.substring(0, 20)}...` };
  } catch (e) {
    return { ok: false, message: String(e) };
  }
}
