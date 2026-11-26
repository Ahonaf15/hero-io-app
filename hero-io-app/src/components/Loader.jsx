import React from "react";

const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 py-12">
      <span className="loading loading-spinner loading-lg text-[#7c3aed]" />
      <p className="text-xs font-medium text-[#64748b] sm:text-sm">{text}</p>
    </div>
  );
};

export default Loader;