import React, { useEffect, useState } from "react";
import AppCard from "../components/AppCard";
import Loader from "../components/Loader";

const AllApps = () => {
  const [apps, setApps] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetch("/apps.json")
      .then((res) => res.json())
      .then((data) => {
        setApps(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (loading) return;
    setSearching(true);
    const timer = setTimeout(() => {
      setSearching(false);
    }, 200);
    return () => clearTimeout(timer);
  }, [searchTerm, loading]);

  const filteredApps = apps.filter((app) =>
    app.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8f9fb] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#0f172a] sm:text-4xl">
            Our All Applications
          </h1>
          <p className="mt-2 text-xs text-[#64748b] sm:text-sm">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>

        <div className="mt-10 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-base font-bold text-[#0f172a]">
            ({filteredApps.length}) Apps Found
          </p>

          <div className="relative w-full sm:w-64">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs text-gray-400">
              🔍
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="search Apps"
              className="w-full rounded-md border border-gray-300 bg-white py-2 pr-3 pl-8 text-xs text-[#0f172a] placeholder:text-gray-400 focus:border-[#7c3aed] focus:outline-none"
            />
          </div>
        </div>

        {loading || searching ? (
          <Loader text={searching ? "Searching apps..." : "Loading apps..."} />
        ) : filteredApps.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-bold text-[#0f172a]">No App Found</h2>
            <p className="mt-1 text-sm text-[#64748b]">
              No matching app found for &ldquo;{searchTerm}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllApps;