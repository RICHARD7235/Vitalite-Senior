import { forwardRef } from "react";

export const Input = forwardRef(
  ({ className = "", label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wide">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full p-3 rounded-xl border border-slate-200 text-sm
            focus:ring-2 focus:ring-emerald-500 focus:border-transparent
            placeholder:text-slate-400 transition-all duration-200
            ${error ? "border-red-500 focus:ring-red-500" : ""}
            ${className}`}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
