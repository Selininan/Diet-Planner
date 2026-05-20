import type { UserProfile, FoodEntry, Macros } from '../types';
import { calcTargetMacros, calcTDEE, sumMacros } from '../utils/calculations';
import MacroBar from './MacroBar';

interface Props {
  profile: UserProfile;
  todayEntries: FoodEntry[];
  onEditProfile: () => void;
}

const goalMessages = {
  lose: 'Kilo Verme',
  maintain: 'Kilo Koruma',
  gain: 'Kilo Alma',
};

export default function Dashboard({ profile, todayEntries, onEditProfile }: Props) {
  const target: Macros = calcTargetMacros(profile);
  const current: Macros = sumMacros(todayEntries);
  const tdee = Math.round(calcTDEE(profile));

  const remainingCal = target.calories - current.calories;
  const calPct = Math.min(100, Math.round((current.calories / target.calories) * 100));

  return (
    <div className="dashboard">
      <div className="dash-header">
        <div>
          <h2>Merhaba, {profile.name}! 👋</h2>
          <p className="dash-subtitle">Hedef: {goalMessages[profile.goal]}</p>
        </div>
        <button className="btn-ghost" onClick={onEditProfile}>⚙️ Profil</button>
      </div>

      {/* Kalori Özet Kartı */}
      <div className="calorie-card">
        <div className="calorie-ring-wrapper">
          <svg viewBox="0 0 100 100" className="calorie-ring">
            <circle cx="50" cy="50" r="42" className="ring-bg" />
            <circle
              cx="50" cy="50" r="42"
              className="ring-fill"
              strokeDasharray={`${calPct * 2.639} 263.9`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="calorie-center">
            <span className="cal-eaten">{current.calories}</span>
            <span className="cal-label">kcal yendi</span>
          </div>
        </div>
        <div className="calorie-stats">
          <div className="cal-stat">
            <span className="cal-stat-value">{target.calories}</span>
            <span className="cal-stat-label">Günlük Hedef</span>
          </div>
          <div className="cal-stat">
            <span className={`cal-stat-value ${remainingCal < 0 ? 'over' : ''}`}>
              {Math.abs(remainingCal)}
            </span>
            <span className="cal-stat-label">{remainingCal >= 0 ? 'Kalan' : 'Aşıldı!'}</span>
          </div>
          <div className="cal-stat">
            <span className="cal-stat-value">{tdee}</span>
            <span className="cal-stat-label">TDEE</span>
          </div>
        </div>
      </div>

      {/* Makro Barları */}
      <div className="macro-section">
        <h3>Makrolar</h3>
        <MacroBar label="Protein" current={current.proteinG} target={target.proteinG} unit="g" color="#f97316" />
        <MacroBar label="Karbonhidrat" current={current.carbsG} target={target.carbsG} unit="g" color="#22c55e" />
        <MacroBar label="Yağ" current={current.fatG} target={target.fatG} unit="g" color="#a855f7" />
      </div>

      {/* Bilgi Kartları */}
      <div className="info-cards">
        <div className="info-card">
          <span className="info-icon">⚖️</span>
          <span className="info-value">{profile.weightKg} kg</span>
          <span className="info-label">Kilo</span>
        </div>
        <div className="info-card">
          <span className="info-icon">📏</span>
          <span className="info-value">{profile.heightCm} cm</span>
          <span className="info-label">Boy</span>
        </div>
        <div className="info-card">
          <span className="info-icon">🍽️</span>
          <span className="info-value">{todayEntries.length}</span>
          <span className="info-label">Öğün Kaydı</span>
        </div>
      </div>
    </div>
  );
}
