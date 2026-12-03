import resume from "../../resume.json";
import { ContentPage, renderPage } from "../site.jsx";

renderPage("resume", (
  <ContentPage title="Resume">
    <section className="resume-section" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <ul className="entries">
        {resume.education.map(({ degree, institution, period }) => (
          <li key={`${institution}-${degree}-${period}`}>
            <h3>{degree}</h3>
            <p>{institution}</p>
            <p className="entry-date">{period}</p>
          </li>
        ))}
      </ul>
    </section>
    <section className="resume-section" aria-labelledby="work-heading">
      <h2 id="work-heading">Work Experience</h2>
      <ul className="entries">
        {resume.workExperience.map(({ role, employer, location, period, description }) => (
          <li key={`${employer}-${role}-${period}`}>
            <h3>{role}</h3>
            <p>{employer}</p>
            <p>{location}</p>
            <p className="entry-date">{period}</p>
            {description && <p className="entry-description">{description}</p>}
          </li>
        ))}
      </ul>
    </section>
  </ContentPage>
));
