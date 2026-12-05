
import { useState } from "react";
import { loginUser, registerUser } from "../api/auth";

function Login({ onLoginSuccess }) {
  const [isRegistering, setIsRegistering] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const inputStyles =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#090909] dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-blue-500 dark:focus:ring-blue-500/20";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isRegistering && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (isRegistering && password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      if (isRegistering) {
        // Step 1: Create a new account
        await registerUser(username.trim(), password);

        // Step 2: Automatically log in the new user
        await loginUser(username.trim(), password);
      } else {
        // Normal login
        await loginUser(username.trim(), password);
      }

      // Step 3: Open the dashboard
      onLoginSuccess();

    } catch (error) {
      const data = error.response?.data;

      const errorMessage =
        data?.username?.[0] ||
        data?.password?.[0] ||
        data?.detail ||
        data?.non_field_errors?.[0] ||
        "Something went wrong. Please try again.";

      setError(errorMessage);

    } finally {
      setLoading(false);
    }
  };

  const switchMode = (registering) => {
    setIsRegistering(registering);
    setError("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 text-slate-900 transition-colors duration-300 dark:bg-black dark:text-white">

      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white shadow-lg shadow-blue-600/20">
            J
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            JobTrack
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-neutral-500">
            Keep your job search organized.
          </p>
        </div>

        {/* Login / Register Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 transition-all duration-300 sm:p-8 dark:border-white/10 dark:bg-[#050505]/95 dark:shadow-[0_8px_40px_rgba(0,0,0,0.7)] dark:backdrop-blur-xl">

          {/* Tab Switcher */}
          <div className="mb-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-[#171717]">

            <button
              type="button"
              onClick={() => switchMode(false)}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                !isRegistering
                  ? "bg-white text-slate-900 shadow-sm dark:bg-[#292929] dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:text-neutral-500 dark:hover:text-white"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => switchMode(true)}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                isRegistering
                  ? "bg-white text-slate-900 shadow-sm dark:bg-[#292929] dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:text-neutral-500 dark:hover:text-white"
              }`}
            >
              Create Account
            </button>

          </div>

          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold">
              {isRegistering ? "Create your account" : "Welcome back"}
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-neutral-500">
              {isRegistering
                ? "Sign up to start tracking your applications."
                : "Enter your details to access your dashboard."}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500"
            >
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputStyles}
                autoComplete="username"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputStyles}
                autoComplete={isRegistering ? "new-password" : "current-password"}
                required
              />
            </div>

            {isRegistering && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputStyles}
                  autoComplete="new-password"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-blue-700 hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : isRegistering
                  ? "Create Account"
                  : "Login"}
            </button>

          </form>

          {/* Bottom Switch */}
          <p className="mt-6 text-center text-sm text-slate-500 dark:text-neutral-500">
            {isRegistering
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => switchMode(!isRegistering)}
              className="ml-1 font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              {isRegistering ? "Login" : "Sign up"}
            </button>
          </p>

        </div>

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-neutral-600">
          © {new Date().getFullYear()} JobTrack. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Login;
