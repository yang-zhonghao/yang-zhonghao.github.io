import { createRoot } from "react-dom/client";
import { pages } from "../site-pages.js";
import "../styles.css";

function SiteHeader({ current }) {
  return (
    <header className="site-header">
      <nav className="wrap navigation" aria-label="Main navigation">
        <a className="brand" href="/">Zhonghao Yang</a>
        <ul>
          {pages.map(({ id, label, file }) => (
            <li key={id}>
              <a href={id === "about" ? "/" : `/${file}`} aria-current={current === id ? "page" : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function ContentLink(props) {
  return <a {...props} target="_blank" rel="noopener" />;
}

export function ContentPage({ title, children }) {
  return (
    <main id="main" className="wrap page">
      <h1>{title}</h1>
      {children}
    </main>
  );
}

export function renderPage(id, page) {
  const isEnabled = pages.some((entry) => entry.id === id);
  if (!isEnabled) {
    document.title = "Page not found | Zhonghao Yang";
  }

  createRoot(document.getElementById("root")).render(
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader current={isEnabled ? id : undefined} />
      {isEnabled ? page : (
        <ContentPage title="Page not found">
          <a href="/">Return to About</a>
        </ContentPage>
      )}
    </>,
  );
}
