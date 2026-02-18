import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <section className="flex flex-1 flex-col bg-card">
      {/* Illustration Area */}
      <div className="flex flex-1 items-center justify-center px-10">
        <svg
          viewBox="0 0 300 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[260px]"
        >
          {/* Desk */}
          <rect x="60" y="160" width="180" height="8" rx="4" fill="hsl(249 95% 68%)" opacity="0.15" />
          {/* Monitor */}
          <rect x="100" y="60" width="100" height="75" rx="8" fill="hsl(249 95% 68%)" opacity="0.2" />
          <rect x="108" y="68" width="84" height="55" rx="4" fill="hsl(249 95% 68%)" opacity="0.35" />
          {/* Monitor Stand */}
          <rect x="140" y="135" width="20" height="15" rx="2" fill="hsl(249 95% 68%)" opacity="0.2" />
          <rect x="125" y="148" width="50" height="6" rx="3" fill="hsl(249 95% 68%)" opacity="0.2" />
          {/* Person */}
          <circle cx="150" cy="110" r="5" fill="hsl(249 95% 68%)" opacity="0.5" />
          {/* Code lines on screen */}
          <rect x="118" y="78" width="40" height="3" rx="1.5" fill="hsl(0 0% 100%)" opacity="0.7" />
          <rect x="118" y="86" width="55" height="3" rx="1.5" fill="hsl(0 0% 100%)" opacity="0.5" />
          <rect x="118" y="94" width="30" height="3" rx="1.5" fill="hsl(0 0% 100%)" opacity="0.7" />
          <rect x="118" y="102" width="50" height="3" rx="1.5" fill="hsl(0 0% 100%)" opacity="0.5" />
          {/* Person sitting */}
          <circle cx="70" cy="120" r="12" fill="hsl(249 95% 68%)" opacity="0.3" />
          <rect x="62" y="132" width="16" height="25" rx="6" fill="hsl(249 95% 68%)" opacity="0.25" />
          {/* Plant */}
          <rect x="230" y="130" width="6" height="28" rx="3" fill="hsl(140 50% 55%)" opacity="0.4" />
          <circle cx="233" cy="122" r="12" fill="hsl(140 50% 55%)" opacity="0.3" />
          <rect x="226" y="155" width="14" height="8" rx="2" fill="hsl(30 30% 60%)" opacity="0.3" />
          {/* Coffee cup */}
          <rect x="205" y="145" width="12" height="13" rx="3" fill="hsl(249 95% 68%)" opacity="0.15" />
          <rect x="217" y="148" width="5" height="7" rx="2.5" fill="hsl(249 95% 68%)" opacity="0.1" />
        </svg>
      </div>

      {/* Bottom Content */}
      <div className="px-8 pb-10">
        <h1 className="text-2xl font-bold text-foreground">
          Welcome to Excent RIT
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <button
          onClick={() => navigate("/signup")}
          className="mt-6 w-full rounded-lg bg-primary py-4 text-sm font-semibold text-primary-foreground transition-all active:scale-[0.98]"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          className="mt-3 w-full rounded-lg border border-primary bg-card py-4 text-sm font-semibold text-primary transition-all active:scale-[0.98]"
        >
          Already Registered? Login
        </button>
      </div>
    </section>
  );
};

export default Welcome;
