interface Props {
  label: string;
  current: number;
  target: number;
  unit: string;
  color: string;
}

export default function MacroBar({ label, current, target, unit, color }: Props) {
  const pct = Math.min(100, target > 0 ? Math.round((current / target) * 100) : 0);
  const over = current > target;

  return (
    <div className="macro-bar">
      <div className="macro-bar-header">
        <span className="macro-label">{label}</span>
        <span className={`macro-value ${over ? 'over' : ''}`}>
          {current}{unit} / {target}{unit}
        </span>
      </div>
      <div className="macro-bar-track">
        <div
          className="macro-bar-fill"
          style={{
            width: `${pct}%`,
            background: over ? '#ef4444' : color,
          }}
        />
      </div>
      <span className="macro-pct">{pct}%</span>
    </div>
  );
}
