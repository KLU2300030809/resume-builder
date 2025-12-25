import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ResumePreview from "../components/ResumePreview";
import { ArrowLeftIcon } from "lucide-react";

// Make sure you have some dummyResumeData for testing
const dummyResumeData = [
  {
    _id: "1",
    template: "classic",
    accent_color: "#3B82F6",
    personal_info: { name: "John Doe" },
  },
  // add more if needed
];

const Preview = () => {
  const { resumeId } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [resumeData, setResumeData] = useState(null);

  const loadResume = async () => {
    setResumeData(dummyResumeData.find((resume) => resume._id === resumeId) || null);
    setIsLoading(false);
  };

  useEffect(() => {
    loadResume();
  }, []);

  return resumeData ? (
    <div className="bg-slate-100">
      <div className="max-w-3xl mx-auto py-10">
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColor={resumeData.accent_color}
          classes="py-4 bg-white"
        />
      </div>
    </div>
  ) : (
    <div>
      {isLoading ? (
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-4 border-blue-400 border-dashed rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-screen">
          <p className="text-center text-6xl text-slate-400 font-medium">Resume not found</p>
        <a
  href="/"
  className="mt-6 bg-purple-500 hover:bg-purple-600 text-white rounded-full px-6 h-9 m-1 ring-offset-1 ring-1 ring-purple-400 flex items-center transition-colors"
>
  <ArrowLeftIcon className="mr-2 size-4" />
  Go to home page
</a>

        </div>
      )}
    </div>
  );
};

export default Preview;
