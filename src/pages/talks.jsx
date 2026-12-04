import { talks } from "../../talks.json";
import { ContentLink, ContentPage, renderPage } from "../site.jsx";

const dateFormat = new Intl.DateTimeFormat("en-NZ", {
  dateStyle: "long",
  timeZone: "UTC",
});

const talksByYear = new Map();
const sortedTalks = [...talks].sort((a, b) => b.date.localeCompare(a.date));

for (const talk of sortedTalks) {
  const year = talk.date.slice(0, 4);
  const entries = talksByYear.get(year) ?? [];
  entries.push(talk);
  talksByYear.set(year, entries);
}

function Talk({ talk }) {
  const { title, event, location, date, eventUrl, programmeUrl, slidesUrl } = talk;

  return (
    <li>
      <p className="talk-citation">
        <strong>{title}</strong>. {event}, {location}, <time dateTime={date}>{dateFormat.format(new Date(date))}</time>.
      </p>
      <div className="entry-links">
        {eventUrl && <ContentLink href={eventUrl}>Event</ContentLink>}
        {programmeUrl && <ContentLink href={programmeUrl}>Programme</ContentLink>}
        {slidesUrl && <ContentLink href={slidesUrl}>Slides</ContentLink>}
      </div>
    </li>
  );
}

renderPage("talks", (
  <ContentPage title="Talks">
    {Array.from(talksByYear, ([year, entries]) => (
      <section className="talk-year" key={year}>
        <h2>{year}</h2>
        <ul className="talk-list">
          {entries.map((talk) => (
            <Talk key={`${talk.date}-${talk.event}-${talk.title}`} talk={talk} />
          ))}
        </ul>
      </section>
    ))}
  </ContentPage>
));
