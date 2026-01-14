import { memo, useState, useCallback } from "react";
import { Play, CheckCircle, Settings2, Sparkles, Clock, X } from "lucide-react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Input } from "../ui/Input";
import { LoadingCard } from "../ui/LoadingSpinner";

const AdaptationForm = memo(({ onSubmit, onCancel }) => {
  const [constraint, setConstraint] = useState("");

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (constraint.trim()) {
        onSubmit(constraint);
        setConstraint("");
      }
    },
    [constraint, onSubmit]
  );

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4 bg-slate-100 rounded-2xl animate-fade-in">
      <Input
        autoFocus
        value={constraint}
        onChange={(e) => setConstraint(e.target.value)}
        placeholder="Ex: Douleur au genou, fatigue..."
        label="Quelle est votre gene ?"
      />
      <div className="flex gap-2 mt-3">
        <Button type="submit" variant="primary" className="flex-1">
          Valider
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel} className="px-4">
          Annuler
        </Button>
      </div>
    </form>
  );
});

AdaptationForm.displayName = "AdaptationForm";

const AdaptationDisplay = memo(({ adaptation, onClear }) => (
  <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-2xl animate-fade-in">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2 font-bold text-amber-700">
        <Sparkles className="h-4 w-4" />
        <span>Adaptation personnalisee</span>
      </div>
      <button
        onClick={onClear}
        className="p-1 hover:bg-amber-100 rounded-full transition-colors"
        aria-label="Fermer l'adaptation"
      >
        <X className="h-4 w-4 text-amber-600" />
      </button>
    </div>
    <p className="text-sm text-amber-900 whitespace-pre-line">{adaptation}</p>
  </div>
));

AdaptationDisplay.displayName = "AdaptationDisplay";

export const SessionCard = memo(
  ({
    session,
    isCompleted,
    onToggleComplete,
    onOpenVideo,
    adaptation,
    isLoadingAdaptation,
    showAdaptationInput,
    onOpenAdaptationInput,
    onCloseAdaptationInput,
    onRequestAdaptation,
    onClearAdaptation,
  }) => {
    const handleVideoClick = useCallback(() => {
      onOpenVideo(session.videoSearch);
    }, [onOpenVideo, session.videoSearch]);

    const handleAdaptationSubmit = useCallback(
      (constraint) => {
        onRequestAdaptation(session, constraint);
      },
      [onRequestAdaptation, session]
    );

    return (
      <Card
        variant={isCompleted ? "highlighted" : "default"}
        className={`transition-all duration-300 ${isCompleted ? "bg-emerald-50/50" : ""}`}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <Badge variant={isCompleted ? "success" : "default"} className="mb-2">
              {session.day}
            </Badge>
            <h3 className="text-lg font-bold text-slate-800">{session.type}</h3>
          </div>
          <button
            onClick={() => onToggleComplete(session.id)}
            className={`p-2 rounded-full transition-all duration-200 ${
              isCompleted
                ? "text-emerald-600 bg-emerald-100 animate-pulse-glow"
                : "text-slate-300 bg-slate-100 hover:bg-slate-200"
            }`}
            aria-label={isCompleted ? "Marquer comme non termine" : "Marquer comme termine"}
          >
            <CheckCircle className="h-6 w-6" />
          </button>
        </div>

        {/* Session details */}
        <p className="text-slate-500 text-sm mb-1">{session.title}</p>
        <div className="flex items-center gap-1 text-slate-400 text-xs mb-4">
          <Clock className="h-3 w-3" />
          <span>{session.duration}</span>
        </div>

        {/* Adaptation section */}
        {isLoadingAdaptation && (
          <LoadingCard message="Le coach prepare vos conseils..." />
        )}

        {adaptation && !isLoadingAdaptation && !showAdaptationInput && (
          <AdaptationDisplay adaptation={adaptation} onClear={onClearAdaptation} />
        )}

        {showAdaptationInput && (
          <AdaptationForm
            onSubmit={handleAdaptationSubmit}
            onCancel={onCloseAdaptationInput}
          />
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="danger"
            onClick={handleVideoClick}
            className="flex-1 min-w-[120px]"
          >
            <Play className="h-4 w-4 fill-current" />
            Voir la video
          </Button>
          <Button
            variant="secondary"
            onClick={onOpenAdaptationInput}
            disabled={isLoadingAdaptation || showAdaptationInput}
            className="flex-1 min-w-[120px]"
          >
            <Settings2 className="h-4 w-4" />
            Adapter
          </Button>
        </div>
      </Card>
    );
  }
);

SessionCard.displayName = "SessionCard";
