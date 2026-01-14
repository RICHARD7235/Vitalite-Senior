import { forwardRef } from "react";

export const Card = forwardRef(
  ({ children, className = "", variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-white border border-slate-200",
      elevated: "bg-white shadow-lg",
      highlighted: "bg-white border-2 border-emerald-500 shadow-md",
      gradient: "bg-gradient-to-br from-emerald-600 to-emerald-700 text-white",
    };

    return (
      <div
        ref={ref}
        className={`rounded-3xl p-6 ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export const CardHeader = ({ children, className = "" }) => (
  <div className={`flex items-center justify-between mb-4 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, icon: Icon, className = "" }) => (
  <h3 className={`font-bold text-lg flex items-center gap-2 ${className}`}>
    {Icon && <Icon className="h-5 w-5" />}
    {children}
  </h3>
);

export const CardContent = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);
