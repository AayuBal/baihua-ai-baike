import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

for (const [path, expected] of [["/", "白话 AI 小百科"], ["/baike", "把 AI 黑话"], ["/models", "没有最好的 AI"], ["/rankings", "先问“比什么”"], ["/tools", "模型是大脑"], ["/careers", "别只问“学哪个 AI”"], ["/roadmaps", "路线不是课程清单"], ["/methodology", "复杂讲简单"]]) {
  test(`renders ${path}`, async () => {
    const response = await render(path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, new RegExp(expected));
    assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
  });
}

test("renders representative detail pages", async () => {
  for (const path of ["/baike/token", "/models/seedance", "/careers/fde"]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /返回(百科索引|模型地图|职业地图)/);
    assert.match(html, /本页内容/);
  }
});

test("renders the knowledge-base shell and theme bootstrap", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /ai-baike-theme-v1/);
  assert.match(html, /AI KNOWLEDGE BASE/);
  assert.match(html, /aria-label="打开导航菜单"/);
  assert.match(html, /aria-pressed="false"/);
  assert.match(html, /href="\/(baike|models|rankings|tools|careers|roadmaps)"/);
});
