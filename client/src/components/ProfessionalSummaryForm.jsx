import { Sparkles, Loader2, CheckCircle } from "lucide-react";
import React, { useState } from "react";

const ATS_SUMMARY = `Results-driven professional with a strong foundation in problem-solving, analytical thinking, and hands-on project experience. Proven ability to apply technical skills to real-world challenges while collaborating effectively in team environments. Demonstrates adaptability, a continuous learning mindset, and a commitment to delivering high-quality outcomes. Seeking opportunities to contribute skills and grow within a dynamic organization.`;

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiDone, setAiDone] = useState(false);

  const handleAIEnhance = () => {
    if (aiLoading) return;

    setAiLoading(true);
    setAiDone(false);

    // Simulate AI processing for UX
    setTimeout(() => {
      setResumeData((prev) => ({
        ...prev,
        professional_summary: ATS_SUMMARY,
      }));

      setAiLoading(false);
      setAiDone(true);

      setTimeout(() => setAiDone(false), 2500);
    }, 900);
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
            ATS-friendly summary recruiters notice first
          </p>
        </div>

        <button
          type="button"
          onClick={handleAIEnhance}
          disabled={aiLoading}
          className="flex items-center gap-2 text-sm font-medium
          px-3 py-1.5 rounded-full
          bg-purple-50 text-purple-600
          hover:bg-purple-100 transition
          disabled:opacity-60"
        >
          {aiLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : aiDone ? (
            <CheckCircle className="size-4 text-green-600" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {aiLoading ? "Enhancing..." : aiDone ? "Enhanced" : "AI Enhance"}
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
        Tip: Keep it concise (3–4 sentences). Highlight impact, skills, and role.
      </p>
    </div>
  );
};

export default ProfessionalSummaryForm;
