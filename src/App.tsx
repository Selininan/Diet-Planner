import { useState, useEffect } from 'react';
import type { UserProfile, FoodEntry } from './types';
import { todayStr } from './utils/calculations';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';
import MealTracker from './components/MealTracker';
import './App.css';

type Tab = 'dashboard' | 'meals';

const PROFILE_KEY = 'diet_profile';
const ENTRIES_KEY = 'diet_entries';

function loadProfile(): UserProfile | null {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null'); }
  catch { return null; }
}

function loadEntries(): FoodEntry[] {
  try { return JSON.parse(localStorage.getItem(ENTRIES_KEY) || '[]'); }
  catch { return []; }
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(loadProfile);
  const [entries, setEntries] = useState<FoodEntry[]>(loadEntries);
  const [tab, setTab] = useState<Tab>('dashboard');
  const [editingProfile, setEditingProfile] = useState(false);

  useEffect(() => {
    if (profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  }, [entries]);

  function handleSaveProfile(p: UserProfile) {
    setProfile(p);
    setEditingProfile(false);
  }

  function handleAddEntry(entry: FoodEntry) {
    setEntries(prev => [...prev, entry]);
  }

  function handleDeleteEntry(id: string) {
    setEntries(prev => prev.filter(e => e.id !== id));
  }

  const todayEntries = entries.filter(e => e.date === todayStr());

  if (!profile || editingProfile) {
    return (
      <div className="app-shell">
        <ProfileSetup onSave={handleSaveProfile} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <main className="app-main">
        {tab === 'dashboard' && (
          <Dashboard
            profile={profile}
            todayEntries={todayEntries}
            onEditProfile={() => setEditingProfile(true)}
          />
        )}
        {tab === 'meals' && (
          <MealTracker
            entries={todayEntries}
            onAdd={handleAddEntry}
            onDelete={handleDeleteEntry}
          />
        )}
      </main>

      <nav className="bottom-nav">
        <button
          className={tab === 'dashboard' ? 'active' : ''}
          onClick={() => setTab('dashboard')}
        >
          <span>📊</span>
          <span>Özet</span>
        </button>
        <button
          className={tab === 'meals' ? 'active' : ''}
          onClick={() => setTab('meals')}
        >
          <span>🍽️</span>
          <span>Öğünler</span>
        </button>
      </nav>
    </div>
  );
}
