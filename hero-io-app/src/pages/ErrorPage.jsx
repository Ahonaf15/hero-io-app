import React from "react";
import { useNavigate } from "react-router-dom";
import error404Img from "../assets/error-404.png";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f8f9fb] px-4 py-12 text-center">
      <img
        src={error404Img}
        alt="404 Page Not Found"
        className="w-full max-w-sm object-contain"
      />
      <h1 className="mt-6 text-3xl font-extrabold text-[#0f172a] sm:text-4xl">
        Oops, page not found!
      </h1>
      <p className="mt-2 text-sm text-[#64748b]">
        The page you are looking for is not available.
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
};

export default ErrorPage;