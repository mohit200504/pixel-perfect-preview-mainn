import { useNavigate } from "react-router-dom";
import { User, Settings, Bell, LogOut } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const userName = user?.fullName || "User";

  return (
    <section className="flex flex-1 flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-14 pb-6">
        <div>
          <p className="text-xs font-medium text-muted-foreground">Welcome back,</p>
          <h1 className="text-xl font-bold text-foreground">{userName} 👋</h1>
        </div>
        <button
          onClick={() => navigate("/profile")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10"
        >
          <User size={20} className="text-primary" />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 px-6">
        <div className="rounded-2xl bg-primary p-5">
          <p className="text-xs font-medium text-primary-foreground/70">Total Projects</p>
          <p className="mt-2 text-2xl font-bold text-primary-foreground">12</p>
        </div>
        <div className="rounded-2xl border border-border p-5">
          <p className="text-xs font-medium text-muted-foreground">Completed</p>
          <p className="mt-2 text-2xl font-bold text-foreground">8</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 px-6">
        <h2 className="mb-3 text-sm font-bold text-foreground">Quick Actions</h2>
        <div className="space-y-2">
          <button
            onClick={() => navigate("/profile")}
            className="flex w-full items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-secondary"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <User size={16} className="text-primary" />
            </div>
            <span className="text-sm font-medium text-foreground">View Profile</span>
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-secondary">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Settings size={16} className="text-primary" />
            </div>
            <span className="text-sm font-medium text-foreground">Settings</span>
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-secondary">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Bell size={16} className="text-primary" />
            </div>
            <span className="text-sm font-medium text-foreground">Notifications</span>
          </button>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Logout */}
      <div className="px-6 pb-10">
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-destructive/30 py-3.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/5"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </section>
  );
};

export default Home;
