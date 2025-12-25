import React from "react";

const ClassicTemplate = ({ data, accentColor }) => {
  const p = data.personal_info || {};

  const SectionTitle = ({ children }) => (
    <h2
      className="uppercase font-semibold text-sm mb-1"
      style={{ color: accentColor }}
    >
      {children}
    </h2>
  );

  return (
    <div className="p-10 font-serif text-gray-900 text-sm leading-relaxed">
      {/* HEADER */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold">{p.full_name}</h1>
        <p className="text-xs text-gray-600 mt-1">
          {p.email} · {p.phone} · {p.location}
        </p>
      </div>

      <hr
        className="mb-4"
        style={{ borderColor: accentColor }}
      />

      {/* SUMMARY */}
      {data.professional_summary && (
        <>
          <SectionTitle>Summary</SectionTitle>
          <p className="mb-4">{data.professional_summary}</p>
        </>
      )}

      {/* EXPERIENCE */}
      {data.experience?.length > 0 && (
        <>
          <SectionTitle>Experience</SectionTitle>
          {data.experience.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between font-semibold">
                <span>{e.position} – {e.company}</span>
                <span className="text-xs">
                  {e.start_date} – {e.is_current ? "Present" : e.end_date}
                </span>
              </div>
              <p>{e.description}</p>
            </div>
          ))}
        </>
      )}

      {/* PROJECTS */}
      {data.project?.length > 0 && (
        <>
          <SectionTitle>Projects</SectionTitle>
          {data.project.map((p, i) => (
            <div key={i} className="mb-2">
              <strong>{p.name}</strong>
              <p>{p.description}</p>
            </div>
          ))}
        </>
      )}

      {/* EDUCATION */}
      {data.education?.length > 0 && (
        <>
          <SectionTitle>Education</SectionTitle>
          {data.education.map((e, i) => (
            <p key={i}>
              <strong>{e.degree}</strong> – {e.institution}
            </p>
          ))}
        </>
      )}

      {/* SKILLS */}
      {data.skills?.length > 0 && (
        <>
          <SectionTitle>Skills</SectionTitle>
          <p>{data.skills.join(", ")}</p>
        </>
      )}
    </div>
  );
};

export default ClassicTemplate;
