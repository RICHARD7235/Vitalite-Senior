import { Loader } from "lucide-react";

export const LoadingSpinner = ({ size = "md", className = "" }) => {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Loader className={`${sizes[size]} animate-spin text-emerald-600`} />
    </div>
  );
};

export const LoadingCard = ({ message = "Chargement..." }) => (
  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl animate-pulse">
    <Loader className="h-4 w-4 animate-spin text-emerald-600" />
    <span className="text-sm text-slate-600">{message}</span>
  </div>
);

export const SkeletonLoader = ({ className = "" }) => (
  <div className={`animate-shimmer rounded-xl ${className}`} />
);
