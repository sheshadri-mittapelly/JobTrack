
import { useState, useEffect } from "react";
import JobCard from "./components/JobCard";
import Login from "./components/Login";
import api from "./api/axiosConfig";
import Navbar from "./components/Navbar";

function App() {
  const [jobs, setJobs] = useState([]);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [appliedDate, setAppliedDate] = useState("");
  const [editingJobid, setEditingJobid] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem("access"))
  );

  // Global theme state
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  // Apply selected theme globally
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Fetch jobs after authentication
  useEffect(() => {
    if (isAuthenticated) {
      fetchJobs();
    }
  }, [isAuthenticated]);

  function handleLogout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    setIsAuthenticated(false);
    setJobs([]);
    resetForm();
  }

  async function fetchJobs() {
    try {
      setLoading(true);

      const response = await api.get("jobs/");
      setJobs(response.data);

    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setCompany("");
    setRole("");
    setStatus("Applied");
    setAppliedDate("");
    setEditingJobid(null);
  }

  async function addJob(e) {
    e.preventDefault();

    if (!company.trim() || !role.trim()) {
      alert("Please enter company and job role.");
      return;
    }

    try {
      const response = await api.post("jobs/", {
        company,
        role,
        status,
        applied_date: appliedDate,
      });

      setJobs((prev) => [...prev, response.data]);

      resetForm();
      alert("Job application saved successfully!");

    } catch (error) {
      console.error("Error saving job:", error.response?.data || error);
      alert("Failed to save job application. Check the console.");
    }
  }

  async function deleteJob(id) {
    try {
      await api.delete(`jobs/${id}/`);

      setJobs((prev) => prev.filter((job) => job.id !== id));

    } catch (error) {
      console.error("Error deleting job:", error.response?.data || error);
      alert("Failed to delete job application.");
    }
  }

  function editJob(id) {
    const selectedJob = jobs.find((job) => job.id === id);

    if (!selectedJob) return;

    setCompany(selectedJob.company);
    setRole(selectedJob.role);
    setStatus(selectedJob.status);
    setAppliedDate(selectedJob.applied_date || "");
    setEditingJobid(id);

    // Scroll to application form when editing
    document.getElementById("add-application")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  async function updateJob(e) {
    e.preventDefault();

    if (!company.trim() || !role.trim() || !appliedDate) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const response = await api.put(`jobs/${editingJobid}/`, {
        company,
        role,
        status,
        applied_date: appliedDate,
      });

      setJobs((prev) =>
        prev.map((job) =>
          job.id === editingJobid ? response.data : job
        )
      );

      resetForm();
      alert("Job application updated successfully!");

    } catch (error) {
      console.error("Error updating job:", error.response?.data || error);
      alert("Failed to update job application.");
    }
  }

  // Show Login page when not authenticated
  if (!isAuthenticated) {
    return (
      <Login
        onLoginSuccess={() => setIsAuthenticated(true)}
      />
    );
  }

  // Reusable input styling
  const inputStyles =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#090909] dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-blue-500 dark:focus:ring-blue-500/20";

  // Reusable glass card styling
  const glassCardStyles =
    "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 dark:border-white/10 dark:bg-[#050505]/90 dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] dark:backdrop-blur-xl";

  // Statistics card styling
  const statsCardStyles =
    "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 dark:border-white/10 dark:bg-[#171717] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]";

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-black dark:text-white">

      {/* Navbar */}
      <Navbar
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 transition-colors duration-300 sm:px-6 lg:px-8">

        {/* Dashboard */}
        <header
          id="dashboard"
          className="mb-8 scroll-mt-24"
        >
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
            Dashboard
          </h2>

          <p className="mt-2 text-slate-500 dark:text-neutral-400">
            Manage and track your job applications.
          </p>
        </header>

        {/* Statistics cards */}
        <section className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Total Applications */}
          <div className={statsCardStyles}>
            <p className="text-sm font-medium text-slate-500 dark:text-neutral-400">
              Total Applications
            </p>

            <h3 className="mt-3 text-3xl font-bold text-slate-800 dark:text-white">
              {jobs.length}
            </h3>

            <p className="mt-2 text-xs text-slate-400 dark:text-neutral-500">
              All submitted applications
            </p>
          </div>

          {/* Interviews */}
          <div className={statsCardStyles}>
            <p className="text-sm font-medium text-slate-500 dark:text-neutral-400">
              Interviews
            </p>

            <h3 className="mt-3 text-3xl font-bold text-blue-600 dark:text-blue-400">
              {jobs.filter((job) => job.status === "Interview").length}
            </h3>

            <p className="mt-2 text-xs text-slate-400 dark:text-neutral-500">
              Applications in interview stage
            </p>
          </div>

          {/* Offers */}
          <div className={statsCardStyles}>
            <p className="text-sm font-medium text-slate-500 dark:text-neutral-400">
              Offers
            </p>

            <h3 className="mt-3 text-3xl font-bold text-green-600 dark:text-green-400">
              {jobs.filter((job) => job.status === "Offer").length}
            </h3>

            <p className="mt-2 text-xs text-slate-400 dark:text-neutral-500">
              Offers received
            </p>
          </div>

        </section>

        {/* Add / Edit application form */}
        <section
          id="add-application"
          className={`${glassCardStyles} mb-8 scroll-mt-24`}
        >

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
              {editingJobid ? "Edit Application" : "Add New Application"}
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-neutral-500">
              Enter the details of your job application.
            </p>
          </div>

          <form
            onSubmit={editingJobid ? updateJob : addJob}
            className="grid gap-4 md:grid-cols-3"
          >

            <input
              className={inputStyles}
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />

            <input
              className={inputStyles}
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />

            <input
              type="date"
              className={inputStyles}
              value={appliedDate}
              onChange={(e) => setAppliedDate(e.target.value)}
              required
            />

            <select
              className={inputStyles}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Screening">Screening</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>

            <div className="flex flex-wrap gap-3 md:col-span-3">

              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-blue-700 hover:shadow-blue-600/30"
              >
                {editingJobid ? "Update Application" : "Add Application"}
              </button>

              {editingJobid && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-slate-300 px-6 py-3 text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
              )}

            </div>
          </form>
        </section>

        {/* Applications list */}
        <section
          id="applications"
          className="scroll-mt-24"
        >

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
                My Applications
              </h3>

              <p className="mt-1 text-sm text-slate-500 dark:text-neutral-500">
                Track and manage your applications.
              </p>
            </div>

            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-[#171717] dark:text-neutral-300">
              {jobs.length} Total
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">

            {loading ? (
              <p className="text-slate-500 dark:text-neutral-400">
                Loading applications...
              </p>
            ) : jobs.length === 0 ? (
              <div className={`${glassCardStyles} lg:col-span-2`}>
                <p className="text-slate-500 dark:text-neutral-400">
                  No applications found. Add your first application!
                </p>
              </div>
            ) : (
              jobs.map((job) => (
                <JobCard
                  key={job.id}
                  id={job.id}
                  company={job.company}
                  role={job.role}
                  status={job.status}
                  onDelete={deleteJob}
                  onEdit={editJob}
                />
              ))
            )}

          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
