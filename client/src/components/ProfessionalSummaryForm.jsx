import { Sparkles, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast"; // Make sure toast is imported

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {
  console.log("SUMMARY DATA:", data);

  const { token } = useSelector((state) => state.auth);
  
  const [isGenerating, setIsGenerating] = useState(false);

 const generateSummary = async () => {
  if (isGenerating) return;

  if (!data || !data.trim()) {
    toast.error("Please write a professional summary first");
    return;
  }

  try {
    setIsGenerating(true);

    // ✅ Make the API call to backend
  const response = await api.post("/api/ai/enhance-pro-sum", { userContent: data });


    // ✅ Update the resume state with AI-enhanced summary
    setResumeData((prev) => ({
      ...prev,
      professional_summary: response.data.enhancedContent,
    }));

    toast.success("Professional summary enhanced!");
  } catch (error) {
    toast.error(error?.response?.data?.message || error.message);
  } finally {
    setIsGenerating(false);
  }
};


  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Professional Summary
          </h3>
          <p className="text-sm text-gray-500">
            Write a brief summary highlighting your skills, experience, and
            goals.
          </p>
        </div>

        {/* AI Enhance Button */}
        <button
          type="button"
          disabled={isGenerating}
          onClick={generateSummary}
          className="flex items-center gap-2 text-sm font-medium
          px-3 py-1.5 rounded-full
          bg-purple-50 text-purple-600
          hover:bg-purple-100 transition"
        >
          {isGenerating ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isGenerating ? "Enhancing..." : "AI Enhance"}
        </button>
      </div>

      {/* Textarea */}
      <textarea
        value={data || ""}
        onChange={(e) => onChange(e.target.value)}
        rows={7}
        placeholder="Write a short professional summary..."
        className="w-full p-4 text-sm rounded-xl
        border border-gray-200
        focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20
        outline-none resize-none transition-all"
      />

      {/* Tip */}
      <p className="text-xs text-gray-500 text-center max-w-lg mx-auto">
        Tip: Keep it concise (3–4 sentences). Highlight impact, skills, and
        role.
      </p>
    </div>
  );
};

export default ProfessionalSummaryForm;
