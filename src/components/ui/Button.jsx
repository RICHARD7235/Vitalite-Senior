import { forwardRef } from "react";
import { Loader } from "lucide-react";

const variants = {
  primary: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg",
  secondary: "bg-slate-800 hover:bg-slate-900 text-white shadow-md hover:shadow-lg",
  danger: "bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg",
  ghost: "bg-transparent hover:bg-slate-100 text-slate-700",
  outline: "bg-white border-2 border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-600",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
  icon: "p-2",
};

export const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled = false,
      className = "",
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center gap-2 font-bold rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

    return (
      <button
        ref={ref}
        className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader className="h-4 w-4 animate-spin" />
            <span>Chargement...</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
