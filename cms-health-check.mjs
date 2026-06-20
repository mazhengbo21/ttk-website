#!/usr/bin/env node
/**
 * TTK CMS (Strapi 5) 健康检查脚本
 * 用法: node cms-health-check.mjs
 *
 * 检查维度:
 *   1. 本地 Strapi 进程存活 (_health)
 *   2. 各集合 API 端点数据返回 (状态码 / 耗时 / 条数)
 *   3. 线上 Apache 反向代理可达性 (www.ttkmed.com)
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ---- 读取 .env 配置 ----
function loadEnv() {
  const envPath = resolve(__dirname, ".env");
  const env = {};
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m) env[m[1]] = m[2].trim();
    }
  }
  return env;
}

const env = loadEnv();
const CMS_BASE = (env.CMS_API_URL || "http://127.0.0.1:1337").replace(/\/$/, "");
const CMS_TOKEN = env.CMS_API_TOKEN || "";
const TIMEOUT_MS = Number(env.CMS_TIMEOUT_MS || 8000);

// 线上站点 (Apache 反向代理)
const ONLINE_BASE = "https://www.ttkmed.com";

// ---- 待检查的集合端点 (与 src/lib/cms.ts 中 endpoints 对齐) ----
const COLLECTIONS = [
  { name: "products",              path: "/api/products?populate=*&pagination[pageSize]=200" },
  { name: "quick-products",        path: "/api/quick-products?populate=*&pagination[pageSize]=200" },
  { name: "processes",             path: "/api/processes?populate=*" },
  { name: "resource-categories",   path: "/api/resource-categories?populate=*" },
  { name: "articles",              path: "/api/articles?populate=*&pagination[pageSize]=100&sort=date:desc" },
  { name: "contact-departments",   path: "/api/contact-departments?pagination[pageSize]=100&sort=sortOrder:asc&filters[isActive][$eq]=true" },
  { name: "homepage-banners",      path: "/api/homepage-banners?populate=*&pagination[pageSize]=20&sort=sortOrder:asc&filters[isActive][$eq]=true" },
  { name: "homepage-faqs",         path: "/api/homepage-faqs?pagination[pageSize]=50&sort=sortOrder:asc&filters[isActive][$eq]=true" },
  { name: "product-faqs",          path: "/api/product-faqs?pagination[pageSize]=50&sort=sortOrder:asc&filters[isActive][$eq]=true" },
  { name: "process-faqs",          path: "/api/process-faqs?pagination[pageSize]=50&sort=sortOrder:asc&filters[isActive][$eq]=true" },
  { name: "product-series-list",   path: "/api/product-series-list?populate=*&pagination[pageSize]=4&sort=sortOrder:asc&filters[isActive][$eq]=true" },
  { name: "milestones",            path: "/api/milestones?populate[image]=true&pagination[pageSize]=20&sort=sortOrder:asc" },
  { name: "product-qas",           path: "/api/product-qas?populate[options][populate][recommendedProducts][populate]=image&pagination[pageSize]=20&sort=sortOrder:asc" },
  { name: "navigations",           path: "/api/navigations?populate[menuItems][populate][children][populate][children]=true&pagination[pageSize]=100" },
];

// ---- 工具函数 ----
function fmtMs(ms) {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

async function probe(url, { timeoutMs = TIMEOUT_MS, token = CMS_TOKEN } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const t0 = Date.now();
  try {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetch(url, { signal: ctrl.signal, headers });
    const elapsed = Date.now() - t0;
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    return { ok: res.ok, status: res.status, elapsed, json, text, size: text.length };
  } catch (e) {
    const elapsed = Date.now() - t0;
    const err = e instanceof Error ? e.message : String(e);
    return { ok: false, status: 0, elapsed, error: err, size: 0 };
  } finally {
    clearTimeout(timer);
  }
}

function countItems(json) {
  if (!json) return null;
  if (Array.isArray(json)) return json.length;
  if (json.data && Array.isArray(json.data)) return json.data.length;
  if (json.data && typeof json.data === "object") return 1;
  if (json.items && Array.isArray(json.items)) return json.items.length;
  if (json.meta?.pagination?.total != null) return json.meta.pagination.total;
  return null;
}

// ---- 颜色 (ANSI) ----
const C = {
  red: s => `\x1b[31m${s}\x1b[0m`,
  green: s => `\x1b[32m${s}\x1b[0m`,
  yellow: s => `\x1b[33m${s}\x1b[0m`,
  dim: s => `\x1b[2m${s}\x1b[0m`,
  bold: s => `\x1b[1m${s}\x1b[0m`,
  cyan: s => `\x1b[36m${s}\x1b[0m`,
};

// ---- 主流程 ----
const summary = { total: 0, ok: 0, warn: 0, fail: 0 };

function printRow(cols) {
  console.log(cols.join("  "));
}

async function main() {
  console.log(C.bold("\n=== TTK CMS 健康检查 ==="));
  console.log(`${C.dim("CMS 地址:")}   ${CMS_BASE}`);
  console.log(`${C.dim("Token:")}      ${CMS_TOKEN ? "已配置 (长度 " + CMS_TOKEN.length + ")" : C.yellow("未配置 (走公开访问)")}`);
  console.log(`${C.dim("超时:")}       ${TIMEOUT_MS}ms`);
  console.log(`${C.dim("线上代理:")}   ${ONLINE_BASE}`);
  console.log("");

  // ===== 1. 进程存活 / _health =====
  console.log(C.bold("[1/3] Strapi 进程存活检查"));
  const health = await probe(`${CMS_BASE}/_health`, { timeoutMs: 5000 });
  summary.total++;
  if (health.ok) {
    console.log(`  ${C.green("✓")} /_health → ${health.status} ${fmtMs(health.elapsed)}`);
    summary.ok++;
  } else if (health.status === 0) {
    console.log(`  ${C.red("✗")} /_health → 连接失败: ${health.error}`);
    console.log(C.yellow(`    ⚠ Strapi 进程未运行或端口未监听 (${CMS_BASE})`));
    summary.fail++;
  } else {
    console.log(`  ${C.red("✗")} /_health → ${health.status} ${fmtMs(health.elapsed)}`);
    summary.fail++;
  }

  // 额外探测 Strapi 根路径 (部分版本无 /_health)
  const root = await probe(`${CMS_BASE}/`, { timeoutMs: 5000 });
  console.log(`  ${C.dim("根路径 / →")} ${root.status || "连接失败"} ${fmtMs(root.elapsed)}`);

  // ===== 2. 集合 API =====
  console.log(C.bold("\n[2/3] 集合 API 端点检查"));
  printRow([
    C.dim("集合".padEnd(22)),
    C.dim("状态".padEnd(6)),
    C.dim("耗时".padStart(8)),
    C.dim("条数".padStart(8)),
    "备注",
  ]);
  console.log(C.dim("─".repeat(80)));

  for (const c of COLLECTIONS) {
    const url = `${CMS_BASE}${c.path}`;
    const r = await probe(url);
    summary.total++;
    const count = countItems(r.json);
    let badge, note = "";
    if (r.ok) {
      summary.ok++;
      badge = C.green(String(r.status));
      if (count === 0) {
        note = C.yellow("空集合");
        badge = C.yellow(String(r.status));
        summary.warn++;
        summary.ok--;
      } else if (count != null) {
        note = C.green("OK");
      }
    } else if (r.status === 404) {
      summary.fail++;
      badge = C.red("404");
      note = C.red("集合不存在 (内容类型未创建?)");
    } else if (r.status === 403 || r.status === 401) {
      summary.warn++;
      badge = C.yellow(String(r.status));
      note = C.yellow("权限不足 (需配置公开访问或 Token)");
    } else if (r.status === 0) {
      summary.fail++;
      badge = C.red("CONN");
      note = C.red(r.error || "连接失败");
    } else {
      summary.fail++;
      badge = C.red(String(r.status));
      note = C.red((r.json?.error?.message) || r.text.slice(0, 40) || "错误");
    }
    printRow([
      c.name.padEnd(22),
      badge.padEnd(6),
      fmtMs(r.elapsed).padStart(8),
      (count != null ? String(count) : "-").padStart(8),
      note,
    ]);
  }

  // ===== 3. 线上代理 =====
  console.log(C.bold("\n[3/3] 线上 Apache 反向代理检查"));
  const onlineChecks = [
    { label: "站点首页", url: `${ONLINE_BASE}/` },
    { label: "中文产品页", url: `${ONLINE_BASE}/zh/products/` },
    { label: "线上 CMS 根", url: `${ONLINE_BASE}/api/products?pagination[pageSize]=1` },
  ];
  for (const o of onlineChecks) {
    const r = await probe(o.url, { timeoutMs: 10000, token: "" });
    summary.total++;
    let badge, note = "";
    if (r.ok) {
      summary.ok++;
      badge = C.green(String(r.status));
      note = C.green(`${(r.size / 1024).toFixed(1)}KB`);
    } else {
      summary.fail++;
      badge = r.status ? C.red(String(r.status)) : C.red("CONN");
      note = C.red(r.error || "失败");
    }
    console.log(`  ${o.label.padEnd(12)} ${badge} ${fmtMs(r.elapsed).padStart(8)}  ${note}`);
    console.log(C.dim(`    ${o.url}`));
  }

  // ===== 汇总 =====
  console.log(C.bold("\n=== 汇总 ==="));
  console.log(`  总检查项: ${summary.total}  ${C.green("通过: " + summary.ok)}  ${C.yellow("告警: " + summary.warn)}  ${C.red("失败: " + summary.fail)}`);

  const allOk = summary.fail === 0 && summary.warn === 0;
  if (allOk) {
    console.log(`\n  ${C.green("✓ CMS 健康状况良好")}\n`);
  } else if (summary.fail === 0) {
    console.log(`\n  ${C.yellow("⚠ CMS 基本可用，但存在告警项需关注")}\n`);
  } else {
    console.log(`\n  ${C.red("✗ CMS 存在故障，需立即处理")}\n`);
  }

  process.exit(summary.fail > 0 ? 1 : 0);
}

main().catch(e => {
  console.error(C.red("脚本异常: " + (e instanceof Error ? e.message : String(e))));
  process.exit(2);
});
