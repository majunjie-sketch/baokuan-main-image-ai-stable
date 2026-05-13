export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', padding: 32, maxWidth: 960, margin: '0 auto', lineHeight: 1.7 }}>
      <h1>爆款主图 AI 工作台</h1>
      <p>部署成功。这个页面只是健康检查和说明页。</p>
      <ol>
        <li>复制当前 Vercel 域名。</li>
        <li>在 ChatGPT Developer Mode 里创建 Connector。</li>
        <li>Connector URL 填：<code>https://你的域名.vercel.app/mcp</code></li>
        <li>在聊天中说：<b>打开爆款主图 AI 工作台</b></li>
      </ol>
      <p>本项目使用官方 MCP SDK 和 Apps UI Resource，不再使用 <code>mcp-handler</code>，避免依赖冲突。</p>
    </main>
  );
}
