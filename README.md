# Zhonghao Yang's personal website

This website uses React and Vite. About, Resume, Papers, and Talks each have their own HTML entry point and share the same navigation and styles.

## Run locally

Install Node.js 24 LTS, which includes npm. From the website repository root, run:

```sh
npm ci
npm run dev
```

Open the URL shown in the terminal, usually `http://localhost:5173/`. The development server refreshes the site when you edit JSX, CSS, or JSON files. Press `Ctrl+C` to stop it.

To check the production build before publishing, run:

```sh
npm run build
npm run preview
```

Vite writes the build to `dist/`. The preview is available at `http://localhost:4173/` by default.

## Update content

| Page | File to edit | Content |
| --- | --- | --- |
| About | [src/pages/about.jsx](src/pages/about.jsx) | PhD introduction, supervisor links, GitHub and LinkedIn links, and portrait. |
| Resume | [resume.json](resume.json) | Each `education` entry has a `degree`, `institution`, and `period`. Each `workExperience` entry has a `role`, `employer`, `location`, `period`, and optional `description`. |
| Papers | [papers.json](papers.json) | Each `papers` entry has a `title`, `authors` (an array of names), `venue`, `year`, and optional `url`. |
| Talks | [talks.json](talks.json) | Each `talks` entry has a `title`, `event`, `location`, and `date` in `YYYY-MM-DD` format. `eventUrl`, `programmeUrl`, and `slidesUrl` are optional. |

Resume and Papers entries appear in the order given in their JSON files. Talks are grouped by year, with the most recent talks first. If the `papers` array is empty, the Papers page displays “No papers listed yet” when enabled.

To add a portrait, place the image in `public/`. Add an image such as `<img src="/portrait.jpg" alt="Zhonghao Yang" />` inside the About page's `portrait` container and remove `aria-hidden` from that container.

## Show or hide Papers

In [site-pages.js](site-pages.js), add `//` at the start of the Papers entry to hide it from every page's navigation and omit it from the production build. Remove `//` to restore it. The live site updates on the next deployment.

```js
// { id: "papers", label: "Papers", file: "papers.html" },
```

## Change the colour palette

Edit the three variables at the top of [styles.css](styles.css). The site blends these colours to produce borders and tinted backgrounds.

| Colour | CSS variable | Used for |
| --- | --- | --- |
| Primary | `--primary` | Headings, body text, and icons |
| Secondary | `--secondary` | Page background |
| Accent | `--accent` | Links, the active navigation item, and list markers |

## Deploy to GitHub Pages

1. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment → Source**, select **GitHub Actions**.
2. Run `npm run build` locally, then commit and push the changes to `main`. Include the source files, `package-lock.json`, and the [deployment workflow](.github/workflows/deploy.yml). The workflow generates `dist/`.
3. In the **Actions** tab, check **Deploy to GitHub Pages**. Once it succeeds, open [yang-zhonghao.github.io](https://yang-zhonghao.github.io/).

Every push to `main` builds and deploys the site. To deploy manually, open **Actions → Deploy to GitHub Pages** and select **Run workflow**.
