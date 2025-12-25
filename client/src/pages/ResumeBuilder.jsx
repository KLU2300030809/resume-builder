import React, { useEffect, useState, useRef } from "react";

import { Link, useParams } from "react-router-dom";

import {
  ArrowLeftIcon,
  ChevronLeft,
  ChevronRight,
  User,
  FileText,
  Briefcase,
  GraduationCap,
  FolderIcon,
  Sparkles,
  AlignHorizontalDistributeStartIcon,
  Share2Icon,
  EyeIcon,
  EyeOffIcon,
  DownloadIcon,
} from "lucide-react";

import ResumePreview from "../components/ResumePreview";
import PersonalInfoForm from "../components/PersonalInfoForm";
import TemplateSelector from "../components/TemplateSelector";
import ColorPicker from "../components/ColorPicker";
import ProfessionalSummaryForm from "../components/ProfessionalSummaryForm";
import ExperienceForm from "../components/ExperienceForm";
import EducationForm from "../components/EducationForm";
import ProjectForm from "../components/ProjectForm";
import SkillsForm from "../components/SkillsForm";

const ResumeBuilder = () => {
  const { resumeId } = useParams();

  const [resumeData, setResumeData] = useState({
    _id: "",
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: "classic",
    accent_color: "#3B82F6",
    public: true,
  });
const personalFormRef = useRef();
const [showSaved, setShowSaved] = useState(false);

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [removeBackground, setRemoveBackground] = useState(false);

  const sections = [
    { id: "personal", name: "Personal Info", icon: User },
    { id: "summary", name: "Summary", icon: FileText },
    { id: "experience", name: "Experience", icon: Briefcase },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "projects", name: "Projects", icon: FolderIcon },
    { id: "skills", name: "Skills", icon: Sparkles },
  ];

  const activeSection = sections[activeSectionIndex];

  /* Load existing resume (dummy logic for now) */
  const loadExistingResume = async () => {
    // if (!resumeId) return;
    // const resume = dummyResumeData.find(r => r._id === resumeId);
    // if (resume) {
    //   setResumeData(resume);
    //   document.title = resume.title;
    // }
  };

  useEffect(() => {
    loadExistingResume();
  }, []);
const changeResumeVisibility=async()=>{
  setResumeData({...resumeData,public:!resumeData.public})
}
const handleShare = () => {
  const frontendUrl = window.location.origin; // safer than split
  const resumeUrl = `${frontendUrl}/view/${resumeId}`;

  if (navigator.share) {
    navigator
      .share({
        url: resumeUrl,
        text: "Check out my resume!",
        title: "My Resume",
      })
      .then(() => {
        // Optionally, also open in a new tab after sharing
        window.open(resumeUrl, "_blank");
      })
      .catch((err) => console.error("Error sharing:", err));
  } else {
    // fallback for browsers that don't support navigator.share
    window.open(resumeUrl, "_blank");
  }
};

const downloadResume=()=>{
  window.print();

}
  return (
    <>
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link
          to="/app"
          className="inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-12 gap-8">

          {/* LEFT FORM */}
          <div className="relative lg:col-span-5">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-4 relative overflow-hidden">

              {/* Progress bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-200" />
              <div
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600 transition-all duration-500"
                style={{
                  width: `${
                    (activeSectionIndex * 100) / (sections.length - 1)
                  }%`,
                }}
              />

              {/* Navigation */}
              <div className="flex justify-between items-center mb-6 border-b border-gray-300 pb-2">
                <div className="flex items-center gap-2">
                  <TemplateSelector selectedTemplate={resumeData.template}
                  onChange={(template)=>setResumeData(prev=>({...prev,template}))}/>

<ColorPicker selectedColor={resumeData.accent_color} onChange={(color)=>setResumeData(prev=>({...prev,accent_color:
  color
}))}/>
                </div>
                <h2 className="font-semibold text-gray-800">
                  {activeSection.name}
                </h2>

                <div className="flex items-center gap-2">
                  {activeSectionIndex !== 0 && (
                    <button
                      onClick={() =>
                        setActiveSectionIndex((i) => Math.max(i - 1, 0))
                      }
                      className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                    >
                      <ChevronLeft className="size-4" />
                      Previous
                    </button>
                  )}

                  <button
                    onClick={() =>
                      setActiveSectionIndex((i) =>
                        Math.min(i + 1, sections.length - 1)
                      )
                    }
                    disabled={activeSectionIndex === sections.length - 1}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 ${
                      activeSectionIndex === sections.length - 1
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                  >
                    Next
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* SECTION CONTENT */}
              <div className="space-y-6">
          {activeSection.id === "personal" && (
  <PersonalInfoForm
    ref={personalFormRef}
    data={resumeData.personal_info}
    onChange={(updateFn) =>
      setResumeData((prev) => ({
        ...prev,
        personal_info: updateFn(prev.personal_info),
      }))
    }
    removeBackground={removeBackground}
    setRemoveBackground={setRemoveBackground}
  />
)}

                {
                  activeSection.id==="summary"&&(
                    <ProfessionalSummaryForm data={resumeData.professional_summary}
                    onChange={(data)=>setResumeData(prev=>({...prev,professional_summary:data}))}
                    setResumeData={setResumeData}
                    />
                  )
                }
                {
                  activeSection.id==="experience"&&(
                    <ExperienceForm data={resumeData.experience}
                    onChange={(data)=>setResumeData(prev=>({...prev,experience:data}))}
            
                    />
                  )
                }
                 {
                  activeSection.id==="education"&&(
                    <EducationForm data={resumeData.education}
                    onChange={(data)=>setResumeData(prev=>({...prev,education:data}))}
            
                    />
                  )
                }
                 {
                  activeSection.id==="projects"&&(
                    <ProjectForm data={resumeData.project}
                    onChange={(data)=>setResumeData(prev=>({...prev,project:data}))}
            
                    />
                  )
                }
                {
                  activeSection.id==="skills"&&(
                    <SkillsForm data={resumeData.skills}
                    onChange={(data)=>setResumeData(prev=>({...prev,skills:data}))}
            
                    />
                  )
                }
                
              </div>
          <div className="flex items-center gap-3 mt-6">
  <button
    onClick={() => {
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 3000);
    }}
    className="bg-gradient-to-br from-green-100 to-green-200 ring-green-300 text-red-600
    ring hover:ring-green-400 transition-all rounded-md px-6 py-2 text-sm"
  >
    Save Changes
  </button>

  {showSaved && (
    <span className="text-sm text-green-600 animate-fade-in">
      ✅ Saved successfully
    </span>
  )}
</div>


            </div>
          </div>

          {/* RIGHT PREVIEW */}
       <div className="lg:col-span-7 max-lg:mt-6">

<div className="relative w-full">
  <div className="absolute bottom-3 left-0 right-0 flex items-center justify-end gap-2">
    {resumeData.public&&(
      


<button
    onClick={handleShare}
    className="flex items-center p-2 px-4 gap-2 text-xs
    bg-gradient-to-br from-blue-100 to-blue-200
    text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors"
  >
    <Share2Icon className="size-4" />
    Share
  </button>

    )}
    <button onClick={changeResumeVisibility}className="flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-green-100 to-green-200
    text-green-600 rounded-lg ring-green-300 hover:ring transition-colors">
      {resumeData.public? <EyeIcon className="size-4"/>:<EyeOffIcon className="size-4"/>}
{resumeData.public?'Public':'Private'}    </button>
<button onClick={downloadResume}className="flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-purple-100 to-purple-200
    text-purple-600 rounded-lg ring-purple-300 hover:ring transition-colors">
      <DownloadIcon className="size-4"/>Download

    </button>
  </div>

</div>
<ResumePreview data={resumeData}template={resumeData.template} accentColor={resumeData.accent_color}/>

       </div>

        </div>
      </div>
    </>
  );
};

export default ResumeBuilder;
