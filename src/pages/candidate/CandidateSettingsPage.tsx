import { motion } from "framer-motion";
import { Settings, Sun, Moon, Globe } from "lucide-react";
import { useState } from "react";

export default function CandidateSettings() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");

  function toggleDark() {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl space-y-6">
      <h1 className="text-xl font-bold text-foreground">Settings</h1>

      <div className="rounded-xl border border-border bg-card shadow-card p-6 space-y-6">
        {/* Theme */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="h-5 w-5 text-accent" /> : <Sun className="h-5 w-5 text-accent" />}
            <div>
              <p className="text-sm font-medium text-foreground">Dark Mode</p>
              <p className="text-xs text-muted-foreground">Switch between light and dark theme</p>
            </div>
          </div>
          <button onClick={toggleDark}
            className={`relative h-6 w-11 rounded-full transition-colors ${darkMode ? "bg-accent" : "bg-muted"}`}>
            <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-transform ${darkMode ? "translate-x-5" : "translate-x-0.5"}`} />
          </button>
        </div>

        {/* Language */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-accent" />
            <div>
              <p className="text-sm font-medium text-foreground">Language</p>
              <p className="text-xs text-muted-foreground">Choose your preferred language</p>
            </div>
          </div>
          <select value={language} onChange={e => setLanguage(e.target.value)}
            className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
            <option value="en">English</option>
            <option value="ar">العربية (Arabic)</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Dashboard Widgets</h3>
        <p className="text-xs text-muted-foreground mb-4">Choose which widgets to display on your dashboard</p>
        <div className="space-y-3">
          {["Status Tracker", "Upcoming Interview", "Tasks Checklist", "AI Coach", "Notifications Feed"].map(widget => (
            <label key={widget} className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-input text-accent focus:ring-ring h-4 w-4" />
              <span className="text-sm text-foreground">{widget}</span>
            </label>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
