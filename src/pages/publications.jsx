import { publications } from "../../publications.json";
import { ContentPage, renderPage } from "../site.jsx";

renderPage("publications", (
  <ContentPage title="Publications">
    {publications.length === 0 ? (
      <p className="empty-state">No publications listed yet.</p>
    ) : (
      <ul className="entries">
        {publications.map(({ title, authors, venue, year, url }) => (
          <li key={`${title}-${year}`}>
            <h2>{title}</h2>
            <p>{authors.join(", ")}</p>
            <p>{venue}</p>
            <p className="entry-date">{year}</p>
            {url && <a href={url}>Read publication</a>}
          </li>
        ))}
      </ul>
    )}
  </ContentPage>
));
