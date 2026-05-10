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

import api from "../configs/api";
import toast from "react-hot-toast";

const ResumeBuilder = () => {
  const { resumeId } = useParams();

  const [resumeData, setResumeData] = useState({
    _id: "",
    title: "",
    personal_info: {
    full_name: "",
    email: "",
    phone: "",
    location: "",
    profession: "",
    linkedin: "",
    github: "",
    image: "",
    imagePreview: null,
  },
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

  /* ---------------- LOAD RESUME ---------------- */
  const loadExistingResume = async () => {
    try {
      const { data } = await api.get(`/api/resumes/get/${resumeId}`);
      if (data.resume) {
        setResumeData(data.resume);
        document.title = data.resume.title;
      }
    } catch (error) {
      toast.error("Failed to load resume");
    }
  };

  useEffect(() => {
    loadExistingResume();
  }, []);

  /* ---------------- SAVE RESUME ---------------- */
const saveResume = async () => {
  console.log("EXPERIENCE BEFORE SAVE:", resumeData.experience);

  try {
    const cleanPersonalInfo = { ...resumeData.personal_info };
    if (!(resumeData.personal_info.image instanceof File)) {
      if (!resumeData.personal_info.image) delete cleanPersonalInfo.image;
    }
    delete cleanPersonalInfo.imagePreview;
const cleanResumeData = {
  title: resumeData.title,
  personal_info: cleanPersonalInfo,
  professional_summary: resumeData.professional_summary,
  experience: resumeData.experience,
  education: resumeData.education,
  project: resumeData.project,
  skills: resumeData.skills,
  template: resumeData.template,
  accent_color: resumeData.accent_color,
  public: resumeData.public,
};


const formData = new FormData();
formData.append("resumeId", resumeData._id);
formData.append("resumeData", JSON.stringify(cleanResumeData));

if (resumeData.personal_info.image instanceof File) {
  formData.append("resumeFile", resumeData.personal_info.image);
}

 
    const { data } = await api.put("/api/resumes/update", formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    setResumeData((prev) => ({
      ...prev,
      ...data.resume,
      personal_info: {
        ...prev.personal_info,
        ...data.resume.personal_info,
        imagePreview: null,
        image:
          data.resume.personal_info.image_original ||
          prev.personal_info.image ||
          "",
      },
    }));

    return data;
  } catch (error) {
    console.error("SaveResume ERROR:", error.response?.data || error.message);
    throw error;
  }
};




  const handleSaveClick = () => {
    toast.promise(saveResume(), {
      loading: "Saving...",
      success: "Saved successfully",
      error: "Save failed",
    });
  };

  /* ---------------- PUBLIC / PRIVATE ---------------- */
  const changeResumeVisibility = async () => {
    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append(
        "resumeData",
        JSON.stringify({ public: !resumeData.public })
      );

      const { data } = await api.put("/api/resumes/update", formData);
      setResumeData((prev) => ({ ...prev, public: !prev.public }));
      toast.success(data.message);
    } catch {
      toast.error("Failed to update visibility");
    }
  };

  /* ---------------- SHARE ---------------- */
  const handleShare = () => {
    const resumeUrl = `${window.location.origin}/view/${resumeId}`;
    if (navigator.share) {
      navigator.share({
        title: "My Resume",
        text: "Check out my resume!",
        url: resumeUrl,
      });
    } else {
      window.open(resumeUrl, "_blank");
    }
  };

  /* ---------------- DOWNLOAD ---------------- */
  const downloadResume = () => {
    window.print();
  };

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
          <div className="lg:col-span-5">
            <div className="bg-white rounded-lg shadow-sm border p-6 pt-4">

              {/* NAV */}
              <div className="flex justify-between items-center mb-6 border-b pb-2">
                <div className="flex gap-2">
                  <TemplateSelector
                    selectedTemplate={resumeData.template}
                    onChange={(template) =>
                      setResumeData((p) => ({ ...p, template }))
                    }
                  />
                  <ColorPicker
                    selectedColor={resumeData.accent_color}
                    onChange={(color) =>
                      setResumeData((p) => ({ ...p, accent_color: color }))
                    }
                  />
                </div>

                <h2 className="font-semibold">{activeSection.name}</h2>

                <div className="flex gap-2">
                  {activeSectionIndex !== 0 && (
                    <button onClick={() => setActiveSectionIndex(i => i - 1)}>
                      <ChevronLeft />
                    </button>
                  )}
                  <button
                    onClick={() => setActiveSectionIndex(i => i + 1)}
                    disabled={activeSectionIndex === sections.length - 1}
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>

              {/* SECTIONS */}
      {activeSection.id === "personal" && (
  <PersonalInfoForm
    ref={personalFormRef}
    data={resumeData.personal_info}
    accentColor={resumeData.accent_color}   // ✅ ADD THIS
    onChange={(fn) =>
      setResumeData((p) => ({
        ...p,
        personal_info: fn(p.personal_info),
      }))
    }
    removeBackground={removeBackground}
    setRemoveBackground={setRemoveBackground}
  />
)}

              {activeSection.id === "summary" && (
                <ProfessionalSummaryForm
                  data={resumeData.professional_summary}
                  onChange={(data) =>
                    setResumeData((p) => ({ ...p, professional_summary: data }))
                  }
                  setResumeData={setResumeData}
                />
              )}

              {activeSection.id === "experience" && (
                <ExperienceForm
                  data={resumeData.experience}
                  onChange={(data) =>
                    setResumeData((p) => ({ ...p, experience: data }))
                  }
                />
              )}

              {activeSection.id === "education" && (
                <EducationForm
                  data={resumeData.education}
                  onChange={(data) =>
                    setResumeData((p) => ({ ...p, education: data }))
                  }
                />
              )}

              {activeSection.id === "projects" && (
                <ProjectForm
                  data={resumeData.project}
                  onChange={(data) =>
                    setResumeData((p) => ({ ...p, project: data }))
                  }
                />
              )}

              {activeSection.id === "skills" && (
                <SkillsForm
                  data={resumeData.skills}
                  onChange={(data) =>
                    setResumeData((p) => ({ ...p, skills: data }))
                  }
                />
              )}

              {/* SAVE */}
              <div className="mt-6">
                <button
                  onClick={handleSaveClick}
                  className="bg-gradient-to-br from-green-100 to-green-200 ring-green-300
                  text-green-600 ring hover:ring-green-400 transition rounded-md px-6 py-2 text-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT PREVIEW */}
          <div className="lg:col-span-7 relative flex flex-col gap-4">
            
            {/* BUTTONS ABOVE PREVIEW */}
            <div className="flex items-center gap-2 mb-4">
              {resumeData.public && (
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

              <button
                onClick={changeResumeVisibility}
                className="flex items-center p-2 px-4 gap-2 text-xs
                bg-gradient-to-br from-green-100 to-green-200
                text-green-600 rounded-lg ring-green-300 hover:ring transition-colors"
              >
                {resumeData.public ? <EyeIcon className="size-4" /> : <EyeOffIcon className="size-4" />}
                {resumeData.public ? "Public" : "Private"}
              </button>

              <button
                onClick={downloadResume}
                className="flex items-center p-2 px-4 gap-2 text-xs
                bg-gradient-to-br from-purple-100 to-purple-200
                text-purple-600 rounded-lg ring-purple-300 hover:ring transition-colors"
              >
                <DownloadIcon className="size-4" />
                Download
              </button>
            </div>

            {/* RESUME PREVIEW */}
            <ResumePreview
              data={resumeData}
              template={resumeData.template}
              accentColor={resumeData.accent_color}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ResumeBuilder;
