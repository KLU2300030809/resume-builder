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
  useEffect,
} from "react";
const PersonalInfoForm = forwardRef(
  (
    { data, onChange, removeBackground, setRemoveBackground, accentColor },
    ref
  ) => {

    const [showSaved, setShowSaved] = useState(false);

const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  onChange((prev) => ({
    ...prev,
    image: file, // File object to be sent to backend
    imagePreview: URL.createObjectURL(file), // Preview for frontend
  }));
};


useEffect(() => {
      return () => {
        if (data.imagePreview) {
          URL.revokeObjectURL(data.imagePreview);
        }
      };
    }, [data.imagePreview]);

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
  <div
    className="w-20 h-20 rounded-full flex items-center justify-center"
    style={{ backgroundColor: accentColor }}
  >
    {data.imagePreview ? (
      <img
        src={data.imagePreview}
        alt="Profile"
        className="w-[72px] h-[72px] rounded-full object-cover bg-white"
      />
    ) : data.image && typeof data.image === "string" ? (
      <img
        src={data.image}
        alt="Profile"
        className="w-[72px] h-[72px] rounded-full object-cover bg-white"
      />
    ) : (
      <div className="w-[72px] h-[72px] flex flex-col items-center justify-center rounded-full border-2 border-dashed text-xs text-gray-500 bg-white">
        <UploadCloud className="size-5 mb-1" style={{ color: accentColor }} />
        Upload
      </div>
    )}
  </div>

  <input
    type="file"
    className="hidden"
    accept="image/*"
    onChange={handleImageChange}
  />
</label>




          {data.imagePreview && (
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
    onChange((prev) => ({
      ...prev,
      [field.key]: e.target.value,
    }))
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
