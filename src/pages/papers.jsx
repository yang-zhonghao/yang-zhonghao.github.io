import { papers } from "../../papers.json";
import { ContentLink, ContentPage, renderPage } from "../site.jsx";

renderPage("papers", (
  <ContentPage title="Papers">
    {papers.length === 0 ? (
      <p className="empty-state">No papers listed yet.</p>
    ) : (
      <ul className="entries">
        {papers.map(({ title, authors, venue, year, url }) => (
          <li key={`${title}-${year}`}>
            <h2>{title}</h2>
            <p>{authors.join(", ")}</p>
            <p>{venue}</p>
            <p className="entry-date">{year}</p>
            {url && <ContentLink href={url}>Read paper</ContentLink>}
          </li>
        ))}
      </ul>
    )}
  </ContentPage>
));
