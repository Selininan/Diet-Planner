import { useState } from 'react';
import type { FoodEntry, MealType } from '../types';
import { todayStr } from '../utils/calculations';

interface Props {
  entries: FoodEntry[];
  onAdd: (entry: FoodEntry) => void;
  onDelete: (id: string) => void;
}

const mealLabels: Record<MealType, string> = {
  breakfast: '🌅 Kahvaltı',
  lunch: '☀️ Öğle',
  dinner: '🌙 Akşam',
  snack: '🍎 Atıştırmalık',
};

const emptyForm = {
  name: '',
  calories: 0,
  proteinG: 0,
  carbsG: 0,
  fatG: 0,
  mealType: 'breakfast' as MealType,
};

export default function MealTracker({ entries, onAdd, onDelete }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) { setFormError('Besin adı gerekli'); return; }
    if (form.calories <= 0) { setFormError('Kalori 0\'dan büyük olmalı'); return; }
    setFormError('');
    onAdd({
      ...form,
      id: crypto.randomUUID(),
      date: todayStr(),
    });
    setForm(emptyForm);
    setOpen(false);
  }

  const grouped = (Object.keys(mealLabels) as MealType[]).map(mt => ({
    type: mt,
    label: mealLabels[mt],
    items: entries.filter(e => e.mealType === mt),
  }));

  return (
    <div className="meal-tracker">
      <div className="section-header">
        <h2>Bugünkü Öğünler</h2>
        <button className="btn-primary" onClick={() => setOpen(true)}>+ Besin Ekle</button>
      </div>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Besin Ekle</h3>
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label>Besin Adı</label>
                <input
                  type="text"
                  placeholder="ör. Yulaf ezmesi"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label>Öğün</label>
                <select
                  value={form.mealType}
                  onChange={e => setForm(f => ({ ...f, mealType: e.target.value as MealType }))}
                >
                  {(Object.keys(mealLabels) as MealType[]).map(mt => (
                    <option key={mt} value={mt}>{mealLabels[mt]}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Kalori (kcal)</label>
                  <input type="number" min={0} value={form.calories || ''}
                    onChange={e => setForm(f => ({ ...f, calories: +e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Protein (g)</label>
                  <input type="number" min={0} value={form.proteinG || ''}
                    onChange={e => setForm(f => ({ ...f, proteinG: +e.target.value }))} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Karbonhidrat (g)</label>
                  <input type="number" min={0} value={form.carbsG || ''}
                    onChange={e => setForm(f => ({ ...f, carbsG: +e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Yağ (g)</label>
                  <input type="number" min={0} value={form.fatG || ''}
                    onChange={e => setForm(f => ({ ...f, fatG: +e.target.value }))} />
                </div>
              </div>

              {formError && <p className="error">{formError}</p>}

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>İptal</button>
                <button type="submit" className="btn-primary">Ekle</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="meal-groups">
        {grouped.map(({ type, label, items }) => (
          <div key={type} className="meal-group">
            <h3 className="meal-group-title">{label}</h3>
            {items.length === 0 ? (
              <p className="meal-empty">Henüz besin eklenmedi</p>
            ) : (
              <ul className="food-list">
                {items.map(entry => (
                  <li key={entry.id} className="food-item">
                    <div className="food-info">
                      <span className="food-name">{entry.name}</span>
                      <span className="food-macros">
                        {entry.calories} kcal · P: {entry.proteinG}g · K: {entry.carbsG}g · Y: {entry.fatG}g
                      </span>
                    </div>
                    <button className="btn-delete" onClick={() => onDelete(entry.id)} title="Sil">✕</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
