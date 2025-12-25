import React from "react";

const MinimalTemplate = ({ data, accentColor }) => {
  const p = data.personal_info || {};

  return (
    <div className="p-8 text-sm text-gray-900">
      <h1 className="text-2xl font-bold">{p.full_name}</h1>
      <p className="text-xs text-gray-600 mb-4">
        {p.email} | {p.phone}
      </p>

      {data.professional_summary && (
        <>
          <h2 style={{ color: accentColor }} className="font-bold">
            SUMMARY
          </h2>
          <p>{data.professional_summary}</p>
        </>
      )}

      <h2 style={{ color: accentColor }} className="font-bold mt-4">
        EXPERIENCE
      </h2>
      {data.experience.map((e, i) => (
        <div key={i}>
          <strong>{e.position}</strong> – {e.company}
          <p>{e.description}</p>
        </div>
      ))}

      {/* PROJECTS ✅ */}
      {data.project.length > 0 && (
        <>
          <h2 style={{ color: accentColor }} className="font-bold mt-4">
            PROJECTS
          </h2>
          {data.project.map((p, i) => (
            <p key={i}>
              <strong>{p.name}</strong> – {p.description}
            </p>
          ))}
        </>
      )}

      {/* EDUCATION ✅ */}
      {data.education.length > 0 && (
        <>
          <h2 style={{ color: accentColor }} className="font-bold mt-4">
            EDUCATION
          </h2>
          {data.education.map((e, i) => (
            <p key={i}>
              {e.degree} – {e.institution}
            </p>
          ))}
        </>
      )}

      <h2 style={{ color: accentColor }} className="font-bold mt-4">
        SKILLS
      </h2>
      <p>{data.skills.join(", ")}</p>
    </div>
  );
};

export default MinimalTemplate;
