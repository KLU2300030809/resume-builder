import React from "react";
// ✅ Correct path
import { getAiProfileImage } from "../utils/imagekit";


const ResumePreview = ({ data, accentColor, classes = "" }) => {
  // client/src/components/ResumePreview.jsx
const profileImageUrl = getAiProfileImage(
  data?.personal_info?.image_original, // always use image_original
  accentColor
);

  

  return (
    <div className={`rounded-lg shadow ${classes}`}>
      {/* HEADER */}
      <div className="flex items-center gap-6 p-6">
        
        {/* ✅ AI PROFILE IMAGE */}
        {profileImageUrl && (
          <img
            src={profileImageUrl}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover"
          />
        )}

        {/* NAME + PROFESSION */}
        <div>
          <h1 className="text-2xl font-bold">
            {data?.personal_info?.full_name || "Your Name"}
          </h1>
          <p
            className="text-sm font-medium"
            style={{ color: accentColor }}
          >
            {data?.personal_info?.profession || "Your Profession"}
          </p>
        </div>
      </div>

      {/* BODY */}
      <div className="px-6 pb-6 space-y-4">
        {data?.professional_summary && (
          <p className="text-sm text-gray-700">
            {data.professional_summary}
          </p>
        )}
      </div>
    </div>
  );
};

export default ResumePreview;
