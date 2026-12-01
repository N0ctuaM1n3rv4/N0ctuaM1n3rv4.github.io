# N0ctuaM1n3rv4.github.io

个人主页与技术笔记。纯静态 HTML / CSS / JavaScript，无构建步骤，由 GitHub Pages 托管。

线上地址：https://n0ctuam1n3rv4.github.io/

## 本地预览

从仓库根目录启动任意静态服务器：

```bash
python -m http.server 4000
# 或
npx --yes serve . -l 4000
```

访问 http://localhost:4000/。不要用 `file://` 直接打开：页面内部使用以 `/` 开头的绝对路径。

## 目录结构

```
index.html                  首页
about.html                  关于
notes/index.html            笔记列表
notes/<slug>/index.html     单篇笔记
assets/style.css            全部样式（浅色 / 深色两套配色）
assets/main.js              主题切换
assets/favicon.svg          站点图标
404.html                    404 回落页
sitemap.xml / robots.txt    搜索引擎用
.nojekyll                   关闭 Jekyll 处理
```

## 发布

`main` 分支根目录即发布内容。Settings → Pages → Source 选择 `main` 分支的 `/`。

```bash
git add -A
git commit -m "notes: ..."
git push
```

推送后边缘缓存通常需要几十秒生效。

## 新增一篇笔记

1. 新建 `notes/<slug>/index.html`，可复制现有文章改写。
2. 在 `notes/index.html` 列表顶部插入条目。
3. 同步首页“笔记”区块与 `sitemap.xml` 的 `lastmod`。

## 约定

- 页面内链接一律用根路径（`/notes/`），任意深度的 URL 都能正确解析。
- 不引入外部字体、脚本与统计服务。
- 主题由 `localStorage.theme` 覆盖，未设置时跟随 `prefers-color-scheme`。
- 样式变量集中在 `assets/style.css` 顶部的 `:root` 中，改配色只动那里。
