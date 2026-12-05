
function JobCard({ id, company, role, status, onDelete, onEdit }) {
  const statusStyles = {
    Applied: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    Screening: "bg-purple-500/15 text-purple-400 border-purple-500/20",
    Interview: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    Offer: "bg-green-500/15 text-green-400 border-green-500/20",
    Rejected: "bg-red-500/15 text-red-400 border-red-500/20",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-white/10 dark:bg-[#050505] dark:shadow-black/40 dark:hover:border-white/20">

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-bold text-slate-800 dark:text-white">
            {role}
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-neutral-400">
            {company}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${
            statusStyles[status] ||
            "border-slate-200 bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">

        <span className="text-xs text-slate-400 dark:text-neutral-500">
          Job Application
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit(id)}
            className="rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 dark:border-blue-500/30 dark:text-blue-400 dark:hover:bg-blue-500/10"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(id)}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
          >
            Delete
          </button>
        </div>
      </div>

    </div>
  );
}

export default JobCard;
