import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import appErrorImg from "../assets/App-Error.png";
import Loader from "../components/Loader";
import RatingChart from "../components/RatingChart";

const STORAGE_KEY = "installedApps";

const formatCompact = (num) => {
  if (num >= 1000000) {
    const val = (num / 1000000).toFixed(1);
    return val.endsWith(".0") ? `${parseInt(val, 10)}M` : `${val}M`;
  }
  if (num >= 1000) {
    return `${Math.round(num / 1000)}K`;
  }
  return num;
};

const AppDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/apps.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => String(item.id) === String(id));
        setApp(found || null);

        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        const already = saved.some((item) => String(item.id) === String(id));
        setInstalled(already);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleInstall = () => {
    if (!app || installed) return;

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!saved.some((item) => item.id === app.id)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, app]));
    }
    setInstalled(true);
    toast.success(`${app.title} installed successfully!`);
  };

  if (loading) {
    return <Loader text="Loading app details..." />;
  }

  if (!app) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f8f9fb] px-4 py-12 text-center">
        <img
          src={appErrorImg}
          alt="App Not Found"
          className="w-full max-w-xs object-contain"
        />
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#0f172a]">
          OPPS!! APP NOT FOUND
        </h1>
        <p className="mt-2 text-sm text-[#64748b]">
          The App you are requesting is not found on our system. please try
          another apps
        </p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-6 rounded-md bg-[#7c3aed] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6d28d9]"
        >
          Go Back!
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="grid grid-cols-1 items-center gap-8 border-b border-gray-200 pb-8 md:grid-cols-12">
          <div className="flex h-60 items-center justify-center rounded-xl bg-white p-6 shadow-sm md:col-span-4">
            <img
              src={app.image}
              alt={app.title}
              className="h-40 w-40 object-contain"
            />
          </div>

          <div className="space-y-4 md:col-span-8">
            <div>
              <h1 className="text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
                {app.title}
              </h1>
              <p className="mt-1 text-xs text-[#64748b] sm:text-sm">
                Developed by{" "}
                <span className="font-semibold text-[#7c3aed]">
                  {app.companyName}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-8 pt-2">
              <div>
                <p className="text-lg text-[#10b981]">↓</p>
                <p className="text-[11px] text-[#64748b]">Downloads</p>
                <p className="text-2xl font-extrabold text-[#0f172a]">
                  {formatCompact(app.downloads)}
                </p>
              </div>

              <div>
                <p className="text-lg text-[#ff8811]">★</p>
                <p className="text-[11px] text-[#64748b]">Average Ratings</p>
                <p className="text-2xl font-extrabold text-[#0f172a]">
                  {app.ratingAvg}
                </p>
              </div>

              <div>
                <p className="text-lg text-[#7c3aed]">💬</p>
                <p className="text-[11px] text-[#64748b]">Total Reviews</p>
                <p className="text-2xl font-extrabold text-[#0f172a]">
                  {formatCompact(app.reviews)}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleInstall}
                disabled={installed}
                className={`rounded-md px-5 py-2.5 text-xs font-semibold text-white transition ${
                  installed
                    ? "cursor-not-allowed bg-gray-400"
                    : "bg-[#00b87c] hover:bg-[#009e6a]"
                }`}
              >
                {installed ? "Installed" : `Install Now (${app.size} MB)`}
              </button>
            </div>
          </div>
        </div>

        <div className="border-b border-gray-200 pb-8">
          <h2 className="mb-4 text-base font-bold text-[#0f172a]">Ratings</h2>
          <RatingChart ratings={app.ratings} />
        </div>

        <div>
          <h2 className="mb-3 text-base font-bold text-[#0f172a]">
            Description
          </h2>
          <p className="text-xs leading-relaxed text-[#64748b] sm:text-sm">
            {app.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;