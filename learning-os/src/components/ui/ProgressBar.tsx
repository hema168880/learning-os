"use client";
interface ProgressBarProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
  color?: string;
}

export default function ProgressBar({ value, max = 100, showLabel, size = "md", color }: ProgressBarProps) {
  const pct = Math.min(Math.round((value / max) * 100), 100);
  const heights = { sm: "h-1", md: "h-2", lg: "h-3" };
  return (
    <div className="flex items-center gap-3">
      <div className={`flex-1 progress-bar ${heights[size]}`}>
        <div className="progress-bar-fill" style={{ width: `${pct}%`, background: color || undefined }} />
      </div>
      {showLabel && <span className="text-xs text-surface-400 font-mono">{pct}%</span>}
    </div>
  );
}
