# 爆款主图 AI 工作台 - 稳定部署版

这个版本用于先解决 Vercel 部署失败问题。

## 和上一版区别

- 已移除 `mcp-handler`，上一版报错就是它和 `@modelcontextprotocol/sdk` peer dependency 冲突。
- 使用官方示例推荐的 `@modelcontextprotocol/sdk` + `@modelcontextprotocol/ext-apps` + `zod`。
- 不再依赖 `.npmrc` 隐藏文件，所以 GitHub 网页上传不会漏掉关键修复文件。
- `/mcp` 会通过 Vercel rewrite 转到 `pages/api/mcp.ts`。

## 上传到 GitHub

把本文件夹里的所有内容上传到仓库根目录。根目录应看到：

```txt
lib
pages
.gitignore
package.json
next.config.mjs
tsconfig.json
vercel.json
README.md
```

## Vercel 部署

1. Vercel 里 Import 当前仓库
2. Framework 选 Next.js，其他默认
3. 点击 Deploy

部署成功后打开首页，能看到“部署成功”。

Connector URL 填：

```txt
https://你的域名.vercel.app/mcp
```
