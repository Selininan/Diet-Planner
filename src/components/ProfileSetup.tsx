import { useState } from 'react';
import type { UserProfile, Gender, ActivityLevel, Goal } from '../types';

interface Props {
  onSave: (profile: UserProfile) => void;
}

const activityLabels: Record<ActivityLevel, string> = {
  sedentary: 'Hareketsiz (masa başı iş)',
  light: 'Az hareketli (haftada 1-3 gün spor)',
  moderate: 'Orta hareketli (haftada 3-5 gün spor)',
  active: 'Aktif (haftada 6-7 gün spor)',
  very_active: 'Çok aktif (günde 2 antrenman)',
};

const goalLabels: Record<Goal, string> = {
  lose: '🔥 Kilo vermek',
  maintain: '⚖️ Kiloyu korumak',
  gain: '💪 Kilo almak',
};

export default function ProfileSetup({ onSave }: Props) {
  const [form, setForm] = useState<UserProfile>({
    name: '',
    age: 25,
    gender: 'male',
    weightKg: 70,
    heightCm: 170,
    activityLevel: 'moderate',
    goal: 'maintain',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof UserProfile, string>>>({});

  function validate(): boolean {
    const e: Partial<Record<keyof UserProfile, string>> = {};
    if (!form.name.trim()) e.name = 'İsim gerekli';
    if (form.age < 10 || form.age > 100) e.age = '10-100 arası olmalı';
    if (form.weightKg < 30 || form.weightKg > 300) e.weightKg = '30-300 kg arası olmalı';
    if (form.heightCm < 100 || form.heightCm > 250) e.heightCm = '100-250 cm arası olmalı';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSave(form);
  }

  return (
    <div className="profile-setup">
      <div className="profile-header">
        <div className="logo-icon">🥗</div>
        <h1>Diet Planner</h1>
        <p>Sana özel diyet planı oluşturmak için birkaç bilgiye ihtiyacım var</p>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Adın</label>
          <input
            type="text"
            placeholder="Adını gir"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Yaş</label>
            <input
              type="number"
              value={form.age}
              onChange={e => setForm(f => ({ ...f, age: +e.target.value }))}
            />
            {errors.age && <span className="error">{errors.age}</span>}
          </div>
          <div className="form-group">
            <label>Cinsiyet</label>
            <div className="gender-toggle">
              {(['male', 'female'] as Gender[]).map(g => (
                <button
                  type="button"
                  key={g}
                  className={form.gender === g ? 'active' : ''}
                  onClick={() => setForm(f => ({ ...f, gender: g }))}
                >
                  {g === 'male' ? '👨 Erkek' : '👩 Kadın'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Kilo (kg)</label>
            <input
              type="number"
              value={form.weightKg}
              onChange={e => setForm(f => ({ ...f, weightKg: +e.target.value }))}
            />
            {errors.weightKg && <span className="error">{errors.weightKg}</span>}
          </div>
          <div className="form-group">
            <label>Boy (cm)</label>
            <input
              type="number"
              value={form.heightCm}
              onChange={e => setForm(f => ({ ...f, heightCm: +e.target.value }))}
            />
            {errors.heightCm && <span className="error">{errors.heightCm}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Aktivite Seviyesi</label>
          <select
            value={form.activityLevel}
            onChange={e => setForm(f => ({ ...f, activityLevel: e.target.value as ActivityLevel }))}
          >
            {(Object.keys(activityLabels) as ActivityLevel[]).map(a => (
              <option key={a} value={a}>{activityLabels[a]}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Hedefin</label>
          <div className="goal-cards">
            {(Object.keys(goalLabels) as Goal[]).map(g => (
              <button
                type="button"
                key={g}
                className={`goal-card ${form.goal === g ? 'active' : ''}`}
                onClick={() => setForm(f => ({ ...f, goal: g }))}
              >
                {goalLabels[g]}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary btn-full">
          Planımı Oluştur →
        </button>
      </form>
    </div>
  );
}
