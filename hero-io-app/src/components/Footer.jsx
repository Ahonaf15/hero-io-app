import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import logo from "../assets/logo.png";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Valid email address dao");
      return;
    }
    toast.success("Subscribed to HERO.IO weekly drops!");
    setEmail("");
  };

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-[#050816] text-slate-300">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-28 left-1/4 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Summary */}
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 p-1.5 shadow-lg shadow-violet-950/40 transition duration-300 group-hover:scale-105 group-hover:border-violet-400/50">
                <img
                  src={logo}
                  alt="HERO.IO Logo"
                  className="h-full w-full rounded-lg object-contain"
                />
              </div>
              <div>
                <span className="block bg-gradient-to-r from-white via-slate-100 to-violet-300 bg-clip-text text-lg font-extrabold tracking-wider text-transparent uppercase">
                  HERO.IO
                </span>
                <span className="block text-[11px] font-medium tracking-widest text-violet-300/80 uppercase">
                  Curated App Hub
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Discover high-impact productivity, coding, and daily utility apps
              crafted for speed, clarity, and effortless workflows.
            </p>

            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              All Systems Operational
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3.5 lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest text-white uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="transition hover:translate-x-0.5 hover:text-violet-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/apps"
                  className="transition hover:translate-x-0.5 hover:text-violet-300"
                >
                  All Apps
                </Link>
              </li>
              <li>
                <Link
                  to="/installation"
                  className="transition hover:translate-x-0.5 hover:text-violet-300"
                >
                  My Installation
                </Link>
              </li>
              <li>
                <Link
                  to="/apps/1"
                  className="transition hover:translate-x-0.5 hover:text-violet-300"
                >
                  Featured App
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3.5 lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest text-white uppercase">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  to="/apps"
                  className="transition hover:text-white"
                >
                  Productivity
                </Link>
              </li>
              <li>
                <Link
                  to="/apps"
                  className="transition hover:text-white"
                >
                  Developer Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/apps"
                  className="transition hover:text-white"
                >
                  Finance & Study
                </Link>
              </li>
              <li>
                <Link
                  to="/apps"
                  className="transition hover:text-white"
                >
                  Design & UI
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-widest text-white uppercase">
              Weekly App Drops
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Get freshly curated apps, tips, and updates straight to your
              inbox—no spam.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full flex-1 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 backdrop-blur-md transition outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:from-violet-500 hover:to-indigo-500 active:scale-[0.99]"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} HERO.IO. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/apps" className="transition hover:text-white">
              Privacy
            </Link>
            <Link to="/apps" className="transition hover:text-white">
              Terms
            </Link>
            <Link to="/installation" className="transition hover:text-white">
              Library
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;