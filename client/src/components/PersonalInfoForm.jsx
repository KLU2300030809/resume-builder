import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Linkedin,
  Github,
  UploadCloud,
} from "lucide-react";
import {
  useMemo,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";

const PersonalInfoForm = forwardRef(
  (
    { data, onChange, removeBackground, setRemoveBackground },
    ref
  ) => {
    const [showSaved, setShowSaved] = useState(false);

    const handleChange = (field, value) => {
      onChange((prev) => ({
        ...prev,
        [field]: value,
      }));
    };

    // ✅ Exposed save method
    const submitForm = () => {
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 3000);
    };

    useImperativeHandle(ref, () => ({
      submitForm,
    }));

    const fields = useMemo(
      () => [
        { key: "full_name", label: "Full Name", icon: User, required: true },
        { key: "email", label: "Email", icon: Mail, required: true },
        { key: "phone", label: "Phone Number", icon: Phone },
        { key: "location", label: "Location", icon: MapPin },
        { key: "profession", label: "Profession", icon: Briefcase, required: true },
        { key: "linkedin", label: "LinkedIn Profile", icon: Linkedin, required: true },
        { key: "github", label: "GitHub Profile", icon: Github, required: true },
      ],
      []
    );

    return (
      <div className="relative space-y-6">
        {/* Profile Image */}
        <div className="flex items-center gap-4">
          <label className="cursor-pointer">
            {data.image ? (
              <img
                src={
                  typeof data.image === "string"
                    ? data.image
                    : URL.createObjectURL(data.image)
                }
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover ring-2 ring-indigo-500"
              />
            ) : (
              <div className="w-20 h-20 flex flex-col items-center justify-center rounded-full border-2 border-dashed border-indigo-300 text-xs text-gray-500">
                <UploadCloud className="size-5 mb-1 text-indigo-500" />
                Upload
              </div>
            )}
            <input
              type="file"
              className="hidden"
              onChange={(e) => handleChange("image", e.target.files[0])}
            />
          </label>

          {typeof data.image === "object" && (
            <div className="flex items-center gap-2 text-sm">
              <span>Remove Background</span>
              <input
                type="checkbox"
                checked={removeBackground}
                onChange={() => setRemoveBackground((p) => !p)}
              />
            </div>
          )}
        </div>

        {/* Inputs */}
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.key}>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
                <Icon className="size-4 text-indigo-500" />
                {field.label}
                {field.required && (
                  <span className="text-red-500">*</span>
                )}
              </label>

              <input
                value={data[field.key] || ""}
                onChange={(e) =>
                  handleChange(field.key, e.target.value)
                }
                placeholder={`Enter your ${field.label.toLowerCase()}`}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-indigo-500 outline-none transition"
              />
            </div>
          );
        })}

        {/* Success message */}
        {showSaved && (
          <div className="absolute -top-4 right-0 bg-green-100 text-green-700 px-4 py-2 rounded-lg shadow animate-slide-fade">
            ✅ Saved successfully
          </div>
        )}
      </div>
    );
  }
);

export default PersonalInfoForm;
