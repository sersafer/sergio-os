import SergioOS from "@/components/os/SergioOS";
import { getPortfolioData } from "@/data/portfolio";

export default function Home() {
  const initialData = getPortfolioData("en");
  const { profile, projects, journey, skillDomains, certifications } = initialData;

  return (
    <>
      <SergioOS initialData={initialData} />
      <noscript>
        <div
          style={{
            maxWidth: "820px",
            margin: "24px auto",
            padding: "24px",
            background: "#FAF8F3",
            color: "#1C1B18",
            border: "1px solid #1C1B18",
            fontFamily: "sans-serif",
            lineHeight: 1.6,
          }}
        >
          <p>
            <strong>{profile.name}</strong> — {profile.roleTitle} ({profile.location})
          </p>
          <p>{profile.summary}</p>
          <h2>Selected Engineering Systems</h2>
          <ul>
            {projects.map((p) => (
              <li key={p.id}>
                <strong>
                  {p.code}: {p.name}
                </strong>{" "}
                — {p.description}
              </li>
            ))}
          </ul>
          <h2>Experience &amp; Education</h2>
          <ul>
            {journey.map((j) => (
              <li key={j.title}>
                <strong>{j.title}</strong> ({j.date}) — {j.subtitle}. {j.desc}
              </li>
            ))}
          </ul>
          <h2>Technical Domains</h2>
          <ul>
            {skillDomains.map((d) => (
              <li key={d.code}>
                <strong>
                  {d.code} {d.title}:
                </strong>{" "}
                {d.summary} ({d.items.join(", ")})
              </li>
            ))}
          </ul>
          <p>
            Certification: {certifications[0].title} — {certifications[0].grade} (Ref.{" "}
            {certifications[0].reference})
          </p>
          <p>
            Contact: <a href={`mailto:${profile.email}`}>{profile.email}</a> ·{" "}
            <a href={profile.linkedin}>{profile.linkedin}</a>
          </p>
        </div>
      </noscript>
    </>
  );
}
