import React from "react";

const MinimalImageTemplate = ({ data, accentColor }) => {
  const p = data.personal_info || {};

  return (
    <div className="grid grid-cols-3 min-h-full">
      {/* LEFT */}
      <div
        className="p-6 text-white"
        style={{ backgroundColor: accentColor }}
      >
        {p.image && (
          <img
            src={typeof p.image === "string" ? p.image : URL.createObjectURL(p.image)}
            className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
          />
        )}

        <h2 className="text-xl font-bold text-center">{p.full_name}</h2>
        <p className="text-center text-sm">{p.profession}</p>

        <h3 className="mt-4 font-semibold">Skills</h3>
        <ul className="text-xs list-disc list-inside">
          {data.skills.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      {/* RIGHT */}
      <div className="col-span-2 p-8 text-sm">
        {data.professional_summary && (
          <>
            <h3 style={{ color: accentColor }} className="font-semibold">
              Profile
            </h3>
            <p className="mb-4">{data.professional_summary}</p>
          </>
        )}

        <h3 style={{ color: accentColor }} className="font-semibold">
          Experience
        </h3>
        {data.experience.map((e, i) => (
          <p key={i}>
            <strong>{e.position}</strong> – {e.company}
          </p>
        ))}

        {/* PROJECTS ✅ */}
        {data.project.length > 0 && (
          <>
            <h3 style={{ color: accentColor }} className="font-semibold mt-4">
              Projects
            </h3>
            {data.project.map((p, i) => (
              <p key={i}>
                <strong>{p.name}</strong> – {p.description}
              </p>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default MinimalImageTemplate;
