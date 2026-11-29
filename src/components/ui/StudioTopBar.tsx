import React from "react";
import { ArrowLeft } from "lucide-react";

interface StudioTopBarProps {
  onBack: () => void;
  backLabel?: string;
  title?: string;
  centerSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const StudioTopBar: React.FC<StudioTopBarProps> = ({
  onBack,
  backLabel = "Kembali",
  title,
  centerSlot,
  rightSlot,
}) => {
  return (
    <div className="studio-topbar-wrap">
      <div className="studio-topbar" role="banner">
        <button
          type="button"
          className="studio-topbar__back"
          onClick={onBack}
          aria-label={backLabel}
        >
          <ArrowLeft className="i" style={{ width: 17, height: 17 }} />
        </button>

        <div className="studio-topbar__center">
          {centerSlot ?? (
            <span className="studio-topbar__title">{title || "Studio"}</span>
          )}
        </div>

        <div className="studio-topbar__right">
          {rightSlot ?? <span style={{ width: 38 }} aria-hidden="true" />}
        </div>
      </div>
    </div>
  );
};
