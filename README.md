# Zhonghao Yang 个人网站维护手册

网站使用 React 和 Vite。About、Resume、Publications 和 Talks 各有独立的 HTML 入口，共用导航与样式。

## 本地运行

安装 Node.js 24 LTS（含 npm）。在这个网站仓库的根目录运行：

```sh
npm ci
npm run dev
```

打开终端显示的地址，默认是 `http://localhost:5173/`。修改 JSX、CSS 或 JSON 后，开发服务器会更新页面。用 `Ctrl+C` 停止服务。

发布前可以本地预览生产构建：

```sh
npm run build
npm run preview
```

构建产物在 `dist/`，预览的默认地址是 `http://localhost:4173/`。

## 更新内容

| 页面 | 编辑文件 | 内容字段 |
| --- | --- | --- |
| About | [src/pages/about.jsx](src/pages/about.jsx) | 博士生简介、导师链接、GitHub 和 LinkedIn 图标、照片位 |
| Resume | [resume.json](resume.json) | `education` 每项填 `degree`、`institution`、`period`。 `workExperience` 每项填 `role`、`employer`、`location`、`period`，可选 `description`。 |
| Publications | [publications.json](publications.json) | `publications` 每项填 `title`、`authors`（姓名数组）、`venue`、`year`，可选 `url`。 |
| Talks | [talks.json](talks.json) | `talks` 每项填 `title`、`event`、`location`、`date`，可选 `eventUrl`、`programmeUrl`、`slidesUrl`。日期用 `YYYY-MM-DD`。 |

Resume 和 Publications 按 JSON 中的顺序显示。Talks 按年分组，并把最近的报告排在最前面。Publications 的 `publications` 数组留为 `[]` 时，页面会显示当前没有条目。

要加照片，把文件放在 `public/` 下，在 About 的 `portrait` 容器中放入例如 `<img src="/portrait.jpg" alt="Zhonghao Yang" />`，并移除容器上的 `aria-hidden`。

## 显示或隐藏 Publications

在 [site-pages.js](site-pages.js) 中只改 Publications 这一行。行首加 `//` 后，所有页面的导航都会隐藏该入口，生产构建也会省略这个页面。去掉 `//` 后即可恢复。线上状态随下一次发布更新。

```js
// { id: "publications", label: "Publications", file: "publications.html" },
```

## 换配色

只编辑 [styles.css](styles.css) 最上面的三项。边框和浅色区域会由它们自动混合生成。

| 颜色 | CSS 变量 | 用途 |
| --- | --- | --- |
| 主色 | `--primary` | 标题、正文、图标 |
| 副色 | `--secondary` | 页面背景 |
| 点缀色 | `--accent` | 链接、当前导航、列表标记 |

## 发布到 GitHub Pages

1. 打开这个仓库的 **Settings → Pages**，在 **Build and deployment → Source** 选 **GitHub Actions**。
2. 在本地运行 `npm run build`，然后把改动提交并推送到 `main`。把源码、`package-lock.json` 和 [部署工作流](.github/workflows/deploy.yml) 一起提交。`dist/` 由工作流生成。
3. 到 GitHub 的 **Actions** 标签查看 **Deploy to GitHub Pages**。部署成功后打开 [yang-zhonghao.github.io](https://yang-zhonghao.github.io/)。

以后每次推送到 `main` 都会重新构建并发布。也可以在 **Actions → Deploy to GitHub Pages** 使用 **Run workflow** 手动发布。
