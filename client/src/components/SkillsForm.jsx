import React, { useState } from "react";
import { Plus, Sparkles, X } from "lucide-react";

const ATS_SKILLS = [
  "JavaScript",
  "React.js",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Git",
  "REST APIs",
  "Problem Solving",
  "Team Collaboration",
  "Debugging",
  "Responsive Design",
  "Agile Methodology",
];

const SkillsForm = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (indexToRemove) => {
    onChange(data.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  const handleAIEnhance = () => {
    setAiLoading(true);

    setTimeout(() => {
      const merged = [
        ...data,
        ...ATS_SKILLS.filter((skill) => !data.includes(skill)),
      ];
      onChange(merged);
      setAiLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Skills
          </h3>
          <p className="text-sm text-gray-500">
            Add skills relevant to the job
          </p>
        </div>

        <button
          type="button"
          onClick={handleAIEnhance}
          className="flex items-center gap-2 px-3 py-1.5 text-sm
          bg-purple-100 text-purple-700 rounded-lg
          hover:bg-purple-200 transition"
        >
          <Sparkles className="w-4 h-4" />
          {aiLoading ? "Enhancing..." : "AI Enhance"}
        </button>
      </div>

      {/* INPUT */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter a skill"
          className="flex-1 px-3 py-2 text-sm border rounded-lg
          focus:ring-2 focus:ring-blue-500/30 outline-none"
          onChange={(e) => setNewSkill(e.target.value)}
          value={newSkill}
          onKeyDown={handleKeyPress}
        />

        <button
          onClick={addSkill}
          disabled={!newSkill.trim()}
          className="flex items-center gap-2 px-4 py-2 text-sm
          bg-blue-600 text-white rounded-lg
          hover:bg-blue-700 transition
          disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="size-4" />
          Add
        </button>
      </div>

      {/* SKILLS LIST */}
      {data.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {data.map((skill, index) => (
            <span
              key={index}
              className="flex items-center gap-1 px-3 py-1
              bg-blue-100 text-blue-800 rounded-full text-sm"
            >
              {skill}
              <button
                onClick={() => removeSkill(index)}
                className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-gray-500">
          <Sparkles className="w-10 h-10 mx-auto mb-2 text-gray-300" />
          <p>No skills added yet</p>
          <p className="text-sm">Use AI Enhance or add manually</p>
        </div>
      )}

      {/* TIP */}
      <p className="text-sm text-blue-800">
        <strong>Tip:</strong> Add 8–12 skills for better ATS ranking
      </p>
    </div>
  );
};

export default SkillsForm;
