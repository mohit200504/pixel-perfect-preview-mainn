import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Building, Shield } from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  return (
    <section className="flex flex-1 flex-col bg-card">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 pt-14 pb-4">
        <button
          onClick={() => navigate("/home")}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary"
        >
          <ArrowLeft size={18} className="text-foreground" />
        </button>
        <h1 className="text-lg font-bold text-foreground">Profile</h1>
      </div>

      {/* Avatar & Name */}
      <div className="flex flex-col items-center py-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
          {user?.fullName ? user.fullName.charAt(0).toUpperCase() : "U"}
        </div>
        <h2 className="mt-3 text-lg font-bold text-foreground">
          {user?.fullName || "User"}
        </h2>
        <p className="text-xs text-muted-foreground">
          {user?.email || "user@example.com"}
        </p>
      </div>

      {/* Info Cards */}
      <div className="flex-1 px-6">
        <div className="space-y-3">
          <div className="flex items-center gap-4 rounded-xl border border-border p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Mail size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium text-foreground">
                {user?.email || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Phone size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="text-sm font-medium text-foreground">
                {user?.phone || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Building size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Company</p>
              <p className="text-sm font-medium text-foreground">
                {user?.companyName || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Shield size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Agency</p>
              <p className="text-sm font-medium text-foreground">
                {user?.isAgency === "yes" ? "Yes" : user?.isAgency === "no" ? "No" : "Not specified"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
