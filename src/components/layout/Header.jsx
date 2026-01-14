import { Activity } from "lucide-react";
import { ProgressRing } from "../ui/ProgressRing";

export const Header = ({ progressPercentage }) => {
  return (
    <header className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-4 md:p-6 shadow-lg sticky top-0 z-40">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-xl">
            <Activity className="h-6 w-6 md:h-8 md:w-8 text-emerald-200" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">
              Vitalite Senior
            </h1>
            <p className="text-emerald-200 text-xs hidden md:block">
              Votre programme de remise en forme
            </p>
          </div>
        </div>
        <ProgressRing progress={progressPercentage} />
      </div>
    </header>
  );
};
