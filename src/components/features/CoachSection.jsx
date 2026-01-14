import { memo } from "react";
import { ClipboardCheck, Volume2, VolumeX, Sparkles, Settings2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Button } from "../ui/Button";

export const AnalysisCard = memo(
  ({ analysis, isAnalysing, onAnalyze, isSpeaking, onSpeak, completedCount }) => {
    return (
      <Card variant="default" className="border border-emerald-100">
        <CardHeader>
          <CardTitle icon={ClipboardCheck} className="text-slate-800">
            Bilan Coach
          </CardTitle>
          <div className="flex gap-2">
            {analysis && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onSpeak(analysis)}
                aria-label={isSpeaking ? "Arreter la lecture" : "Ecouter le bilan"}
              >
                {isSpeaking ? (
                  <VolumeX className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Volume2 className="h-4 w-4 text-slate-600" />
                )}
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              onClick={onAnalyze}
              isLoading={isAnalysing}
              disabled={completedCount === 0}
            >
              {completedCount === 0 ? "Commencez d'abord !" : "Mon bilan"}
            </Button>
          </div>
        </CardHeader>
        {analysis && (
          <CardContent>
            <p className="text-slate-700 text-sm italic bg-emerald-50 p-4 rounded-xl animate-fade-in">
              {analysis}
            </p>
          </CardContent>
        )}
      </Card>
    );
  }
);

AnalysisCard.displayName = "AnalysisCard";

export const DailyTipCard = memo(({ tip, isLoading, onGenerate }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 text-white shadow-xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold flex items-center gap-2 tracking-wide">
          <Sparkles className="h-5 w-5 text-yellow-300" />
          CONSEIL VITALITE
        </h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={onGenerate}
          disabled={isLoading}
          className="bg-white/20 hover:bg-white/30 text-white"
        >
          <Settings2 className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
        </Button>
      </div>
      {tip ? (
        <p className="text-lg font-medium italic animate-fade-in">"{tip}"</p>
      ) : (
        <p className="text-indigo-200 text-sm opacity-80">
          Cliquez sur l'icone pour recevoir votre conseil du jour.
        </p>
      )}
    </div>
  );
});

DailyTipCard.displayName = "DailyTipCard";
