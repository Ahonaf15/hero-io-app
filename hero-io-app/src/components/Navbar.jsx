import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    `text-xs sm:text-sm font-medium transition ${
      isActive
        ? "text-[#7c3aed] underline underline-offset-8 font-semibold"
        : "text-[#111827] hover:text-[#7c3aed]"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="HERO.IO Logo"
            className="h-8 w-8 rounded-md object-contain"
          />
          <span className="text-xs font-extrabold tracking-wide text-[#7c3aed] sm:text-sm">
            HERO.IO
          </span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/apps" className={navLinkClass}>
            Apps
          </NavLink>
          <NavLink to="/installation" className={navLinkClass}>
            Installation
          </NavLink>
        </nav>

        <a
          href="https://github.com/Ahonaf15"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#7c3aed] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#6d28d9] sm:px-4 sm:text-sm"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.88 10.95.58.1.79-.25.79-.56 0-.28-.01-1.2-.02-2.18-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
          Contribute
        </a>
      </div>
    </header>
  );
};

export default Navbar;