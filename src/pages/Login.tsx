import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid = email && password;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    navigate("/home");
  };

  return (
    <section className="flex flex-1 flex-col bg-card">
      <div className="flex-1 px-8 pt-16">
        <h1 className="text-2xl font-bold leading-tight text-foreground">
          Login to your
          <br />
          account
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Welcome back! Please enter your details.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          {/* Email */}
          <fieldset className="rounded-md border border-input px-3 pb-2 pt-1">
            <legend className="px-1 text-xs font-medium text-primary">
              Email Address<span className="text-destructive">*</span>
            </legend>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </fieldset>

          <div className="flex justify-end">
            <button type="button" className="text-xs font-medium text-primary">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full rounded-lg bg-primary py-4 text-sm font-semibold text-primary-foreground transition-all disabled:opacity-40 active:scale-[0.98]"
          >
            Login
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="font-semibold text-primary"
          >
            Register
          </button>
        </p>
      </div>
    </section>
  );
};

export default Login;
