import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import appErrorImg from "../assets/App-Error.png";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import reviewIcon from "../assets/icon-review.png";
import RatingChart from "../components/RatingChart";
import Loader from "../components/Loader";

const formatCompactNumber = (num) => {
  if (typeof num !== "number") return num;
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (num >= 1000) {
    return `${Math.round(num / 1000)}K`;
  }
  return String(num);
};

const AppDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetch("/apps.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load apps");
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        setApps(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!active) return;
        setApps([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const app = apps.find((item) => String(item.id) === String(id));

  useEffect(() => {
    if (!app) {
      setInstalled(false);
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem("installedApps") || "[]");
      const exists = Array.isArray(saved)
        ? saved.some((item) => String(item.id) === String(app.id))
        : false;
      setInstalled(exists);
    } catch {
      setInstalled(false);
    }
  }, [app]);

  const handleInstall = () => {
    if (!app || installed) return;

    try {
      const saved = JSON.parse(localStorage.getItem("installedApps") || "[]");
      const list = Array.isArray(saved) ? saved : [];
      const alreadyExists = list.some(
        (item) => String(item.id) === String(app.id)
      );

      if (!alreadyExists) {
        const updated = [...list, app];
        localStorage.setItem("installedApps", JSON.stringify(updated));
      }

      setInstalled(true);
      toast.success(`${app.title} installed successfully!`);
    } catch {
      toast.error("Could not install app");
    }
  };

  if (loading) {
    return <Loader text="Loading app details..." />;
  }

  if (!app) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center">
        <img
          src={appErrorImg}
          alt="App Not Found"
          className="mb-6 max-h-72 w-auto object-contain"
        />
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          OPPS!! APP NOT FOUND
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          The app you are looking for is not available or may have been removed.
        </p>
        <button
          type="button"
          onClick={() => navigate("/apps")}
          className="mt-6 cursor-pointer rounded-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
        >
          Go Back!
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Info Section */}
      <div className="flex flex-col gap-8 border-b border-slate-200 pb-10 md:flex-row md:items-center">
        <div className="flex h-56 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:h-64 md:w-64">
          <img
            src={app.image}
            alt={app.title}
            className="h-full w-full rounded-xl object-cover"
          />
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {app.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Developed by{" "}
            <span className="font-semibold text-[#632EE3]">
              {app.companyName}
            </span>
          </p>

          {/* Stats Row */}
          <div className="mt-6 flex flex-wrap gap-8 border-t border-slate-200 pt-6">
            <div>
              <img
                src={downloadIcon}
                alt="Downloads"
                className="h-6 w-6 object-contain"
              />
              <p className="mt-2 text-xs text-slate-500">Downloads</p>
              <p className="text-2xl font-extrabold text-slate-900">
                {formatCompactNumber(app.downloads)}
              </p>
            </div>

            <div>
              <img
                src={ratingIcon}
                alt="Average Ratings"
                className="h-6 w-6 object-contain"
              />
              <p className="mt-2 text-xs text-slate-500">Average Ratings</p>
              <p className="text-2xl font-extrabold text-slate-900">
                {app.ratingAvg}
              </p>
            </div>

            <div>
              <img
                src={reviewIcon}
                alt="Total Reviews"
                className="h-6 w-6 object-contain"
              />
              <p className="mt-2 text-xs text-slate-500">Total Reviews</p>
              <p className="text-2xl font-extrabold text-slate-900">
                {formatCompactNumber(app.reviews)}
              </p>
            </div>
          </div>

          {/* Install Button */}
          <div className="mt-6">
            <button
              type="button"
              onClick={handleInstall}
              disabled={installed}
              className={`rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition ${
                installed
                  ? "cursor-not-allowed bg-[#00D390] opacity-90"
                  : "cursor-pointer bg-[#00D390] hover:opacity-95"
              }`}
            >
              {installed ? "Installed" : "Install Now"}
            </button>
          </div>
        </div>
      </div>

      {/* Ratings Chart Section */}
      <div className="border-b border-slate-200 py-10">
        <h2 className="mb-4 text-lg font-bold text-slate-900">Ratings</h2>
        <RatingChart ratings={app.ratings} />
      </div>

      {/* Description Section */}
      <div className="pt-8">
        <h2 className="mb-3 text-lg font-bold text-slate-900">Description</h2>
        <p className="leading-relaxed text-slate-600">{app.description}</p>
      </div>
    </div>
  );
};

export default AppDetails;