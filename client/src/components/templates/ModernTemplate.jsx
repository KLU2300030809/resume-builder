import React from "react";

const ModernTemplate = ({ data }) => {
  const p = data.personal_info || {};

  return (
    <div style={{ fontFamily: "Georgia, serif", fontSize: "12pt", color: "#000", lineHeight: "1.4", maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      
      {/* Header */}
<div style={{ textAlign: "center", marginBottom: "20px" }}>
  <h1 style={{ margin: "0", fontWeight: "bold", fontSize: "20pt" }}>
    {p.full_name}
  </h1>
  <p style={{ margin: "5px 0", fontSize: "10pt" }}>
    {p.username && <span>@{p.username} | </span>}
    {p.website && <span>{p.website} | </span>}
    {p.email && <span>{p.email} | </span>}
    {p.phone && <span>{p.phone}</span>}
  </p>
</div>


      {/* Summary */}
      {data.professional_summary && (
        <>
          <h2 style={{ borderBottom: "1px solid #000", fontSize: "12pt", textTransform: "uppercase", fontWeight: "bold" }}>Summary</h2>
          <p>{data.professional_summary}</p>
        </>
      )}

      {/* Work Experience */}
      {data.experience?.length > 0 && (
        <>
          <h2 style={{ borderBottom: "1px solid #000", fontSize: "12pt", textTransform: "uppercase", fontWeight: "bold" }}>Work Experience</h2>
          {data.experience.map((e, i) => (
            <div key={i} style={{ marginBottom: "15px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong>{e.position}</strong>
                <span>{e.start_date} - {e.is_current ? "Present" : e.end_date}</span>
              </div>
              <p>{e.company}</p>
              <p>{e.description}</p>
            </div>
          ))}
        </>
      )}

      {/* Projects */}
      {data.project?.length > 0 && (
        <>
          <h2 style={{ borderBottom: "1px solid #000", fontSize: "12pt", textTransform: "uppercase", fontWeight: "bold" }}>Projects</h2>
          {data.project.map((pItem, i) => (
            <div key={i} style={{ marginBottom: "15px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong>{pItem.name}</strong>
                {pItem.link && <a href={pItem.link} target="_blank" rel="noopener noreferrer">Link to Demo</a>}
              </div>
              <p>{pItem.description}</p>
            </div>
          ))}
        </>
      )}

      {/* Education */}
      {data.education?.length > 0 && (
        <>
          <h2 style={{ borderBottom: "1px solid #000", fontSize: "12pt", textTransform: "uppercase", fontWeight: "bold" }}>Education</h2>
          {data.education.map((e, i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <strong>{e.degree}</strong> at {e.institution} ({e.start_year} - {e.end_year}) {e.gpa && `(GPA: ${e.gpa})`}
              {e.details && <p>{e.details}</p>}
            </div>
          ))}
        </>
      )}

      {/* Publications */}
      {data.publications?.length > 0 && (
        <>
          <h2 style={{ borderBottom: "1px solid #000", fontSize: "12pt", textTransform: "uppercase", fontWeight: "bold" }}>Publications</h2>
          {data.publications.map((pub, i) => (
            <p key={i}>{pub}</p>
          ))}
        </>
      )}

      {/* Skills */}
      {data.skills?.length > 0 && (
        <>
          <h2 style={{ borderBottom: "1px solid #000", fontSize: "12pt", textTransform: "uppercase", fontWeight: "bold" }}>Skills</h2>
          <p>{data.skills.join(", ")}</p>
        </>
      )}

      {/* Footer */}
      {data.last_updated && (
        <p style={{ fontSize: "10pt", marginTop: "30px", textAlign: "right" }}>
          Last updated: {data.last_updated}
        </p>
      )}
    </div>
  );
};

export default ModernTemplate;
