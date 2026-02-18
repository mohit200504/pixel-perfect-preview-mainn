import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "",
  });

  const isFormValid =
    form.fullName && form.phone && form.email && form.password && form.isAgency;

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    // Store in localStorage
    localStorage.setItem("user", JSON.stringify(form));
    navigate("/home");
  };

  return (
    <section className="flex flex-1 flex-col bg-card">
      <div className="flex-1 overflow-y-auto px-8 pt-12 pb-6">
        <h1 className="text-2xl font-bold leading-tight text-foreground">
          Create your RIT
          <br />
          account
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {/* Full Name */}
          <fieldset className="rounded-md border border-input px-3 pb-2 pt-1">
            <legend className="px-1 text-xs font-medium text-primary">
              Full Name<span className="text-destructive">*</span>
            </legend>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="Enter name"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </fieldset>

          {/* Phone Number */}
          <fieldset className="rounded-md border border-input px-3 pb-2 pt-1">
            <legend className="px-1 text-xs font-medium text-primary">
              Phone number<span className="text-destructive">*</span>
            </legend>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="Enter Phone number"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </fieldset>

          {/* Email Address */}
          <fieldset className="rounded-md border border-input px-3 pb-2 pt-1">
            <legend className="px-1 text-xs font-medium text-primary">
              Email Address<span className="text-destructive">*</span>
            </legend>
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter email address"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </fieldset>

          {/* Password */}
          <fieldset className="rounded-md border border-input px-3 pb-2 pt-1">
            <legend className="px-1 text-xs font-medium text-primary">
              Password<span className="text-destructive">*</span>
            </legend>
            <input
              type="password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="Enter password"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </fieldset>

          {/* Company Name */}
          <fieldset className="rounded-md border border-input px-3 pb-2 pt-1">
            <legend className="px-1 text-xs font-medium text-muted-foreground">
              Company name
            </legend>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              placeholder="Enter company name"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </fieldset>

          {/* Are you an Agency? */}
          <div>
            <p className="text-sm font-medium text-foreground">
              Are you an Agency?<span className="text-destructive">*</span>
            </p>
            <div className="mt-2 flex items-center gap-8">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={form.isAgency === "yes"}
                  onChange={(e) => handleChange("isAgency", e.target.value)}
                  className="h-4 w-4 accent-primary"
                />
                <span className="text-sm text-foreground">Yes</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={form.isAgency === "no"}
                  onChange={(e) => handleChange("isAgency", e.target.value)}
                  className="h-4 w-4 accent-primary"
                />
                <span className="text-sm text-foreground">No</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid}
            className="mt-4 w-full rounded-lg bg-primary py-4 text-sm font-semibold text-primary-foreground transition-all disabled:opacity-40 active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>
      </div>
    </section>
  );
};

export default Signup;
