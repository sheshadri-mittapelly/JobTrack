
import { useState } from "react";

function Navbar({ onLogout, darkMode, onToggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Dashboard", href: "#dashboard" },
    { label: "Applications", href: "#applications" },
    { label: "Add Application", href: "#add-application" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">

      <nav className="flex w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-10">

        {/* Logo */}
        <a href="#dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            J
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              JobTrack
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Career Dashboard
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800"
          >
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-4 dark:border-slate-700">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              U
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                My Account
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Job Seeker
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
          >
            Logout
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-2xl text-slate-700 hover:bg-slate-100 dark:text-white dark:hover:bg-slate-800 md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 dark:border-slate-700 dark:bg-slate-900 md:hidden">

          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800"
          >
            {darkMode ? "☀ " : "🌙"}
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="mt-3 w-full rounded-lg bg-red-50 px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-100 dark:bg-red-950 dark:text-red-400"
          >
            Logout
          </button>

        </div>
      )}
    </header>
  );
}

export default Navbar;
