import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import AppCard from "../components/AppCard";
import Loader from "../components/Loader";

const Home = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/apps.json")
      .then((res) => res.json())
      .then((data) => {
        setApps(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const trendingApps = apps.slice(0, 8);

  return (
    <div className="bg-[#f8f9fb]">
      <section className="mx-auto max-w-5xl px-4 pt-12 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#0f172a] sm:text-6xl">
          We Build
          <br />
          <span className="text-[#7c3aed]">Productive</span> Apps
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-[#64748b] sm:text-sm">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0f172a] shadow-sm transition hover:bg-gray-50"
          >
            <span>▶</span> Google Play
          </a>
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0f172a] shadow-sm transition hover:bg-gray-50"
          >
            <span></span> App Store
          </a>
        </div>

        <div className="mt-8 flex justify-center">
          <img
            src={heroImg}
            alt="Mobile app preview"
            className="w-full max-w-2xl object-contain"
          />
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Trusted By Millions, Built For You
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs text-white/80">Total Downloads</p>
              <p className="mt-1 text-4xl font-extrabold sm:text-5xl">29.6M</p>
              <p className="mt-1 text-[11px] text-white/75">
                21% More Than Last Month
              </p>
            </div>

            <div>
              <p className="text-xs text-white/80">Total Reviews</p>
              <p className="mt-1 text-4xl font-extrabold sm:text-5xl">906K</p>
              <p className="mt-1 text-[11px] text-white/75">
                46% More Than Last Month
              </p>
            </div>

            <div>
              <p className="text-xs text-white/80">Active Apps</p>
              <p className="mt-1 text-4xl font-extrabold sm:text-5xl">132+</p>
              <p className="mt-1 text-[11px] text-white/75">
                31 More Will Launch
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#0f172a]">
            Trending Apps
          </h2>
          <p className="mt-1 text-xs text-[#64748b] sm:text-sm">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        {loading ? (
          <Loader text="Loading trending apps..." />
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            to="/apps"
            className="inline-block rounded-md bg-[#7c3aed] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6d28d9]"
          >
            Show All
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;