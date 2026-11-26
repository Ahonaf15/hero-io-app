import React from "react";
import { Link } from "react-router-dom";

const formatDownloads = (count) => {
  if (!count) return "0";
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (count >= 1000) {
    return `${Math.round(count / 1000)}K`;
  }
  return String(count);
};

const AppCard = ({ app }) => {
  const { id, title, image, downloads, ratingAvg } = app;

  return (
    <Link
      to={`/apps/${id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10"
    >
      {/* Adjusted Image Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="line-clamp-1 text-base font-bold text-slate-800 transition group-hover:text-violet-600">
          {title}
        </h3>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-emerald-700">
            ↓ {formatDownloads(downloads)}
          </span>

          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-amber-700">
            ★ {ratingAvg}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;