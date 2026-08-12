import React, { useState } from "react";
import { Reminder } from "../types";
import { Bell, Plus, Trash2, Clock, CheckCircle2, ShieldCheck, Pill, Droplets, HeartPulse, Calendar, Sparkles, X } from "lucide-react";

interface RemindersManagerProps {
  reminders: Reminder[];
  onSaveReminder: (reminder: Reminder) => void;
  onDeleteReminder: (id: string) => void;
  discreetPreviews: boolean;
}

export function RemindersManager({
  reminders,
  onSaveReminder,
  onDeleteReminder,
  discreetPreviews,
}: RemindersManagerProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);

  // Form State
  const [type, setType] = useState<Reminder["type"]>("medication");
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("08:00");
  const [selectedDays, setSelectedDays] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
  const [notes, setNotes] = useState("");

  const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const openCreateModal = () => {
    setEditingReminder(null);
    setType("medication");
    setTitle("Take Vitamins / Medication");
    setTime("08:00");
    setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
    setNotes("");
    setShowAddModal(true);
  };

  const openEditModal = (r: Reminder) => {
    setEditingReminder(r);
    setType(r.type);
    setTitle(r.title);
    setTime(r.time);
    setSelectedDays(r.days || allDays);
    setNotes(r.notes || "");
    setShowAddModal(true);
  };

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      if (selectedDays.length > 1) {
        setSelectedDays(selectedDays.filter((d) => d !== day));
      }
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newReminder: Reminder = {
      id: editingReminder ? editingReminder.id : `rem-${Date.now()}`,
      type,
      title: title.trim(),
      time,
      enabled: editingReminder ? editingReminder.enabled : true,
      days: selectedDays,
      notes: notes.trim(),
    };

    onSaveReminder(newReminder);
    setShowAddModal(false);
  };

  const getTypeIcon = (t: Reminder["type"]) => {
    switch (t) {
      case "upcoming_period":
        return <Calendar className="w-4 h-4 text-[#C05E41]" />;
      case "daily_tracking":
        return <Bell className="w-4 h-4 text-amber-600" />;
      case "medication":
        return <Pill className="w-4 h-4 text-emerald-600" />;
      case "hydration":
        return <Droplets className="w-4 h-4 text-sky-600" />;
      case "wellness":
        return <HeartPulse className="w-4 h-4 text-purple-600" />;
    }
  };

  return (
    <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#9A948C] block">
            Custom Notifications
          </span>
          <h3 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6] flex items-center space-x-2 mt-0.5">
            <Bell className="w-5 h-5 text-[#C05E41]" />
            <span>Reminders & Alerts</span>
          </h3>
        </div>

        <button
          onClick={openCreateModal}
          className="px-3.5 py-2 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs shadow-sm transition-all flex items-center space-x-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Reminder</span>
        </button>
      </div>

      {discreetPreviews && (
        <div className="p-3.5 bg-[#FAF9F6] dark:bg-[#1E1C1A] rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] text-[11px] text-[#7D7872] dark:text-[#A8A29E] flex items-start space-x-2">
          <ShieldCheck className="w-4 h-4 text-[#C05E41] flex-shrink-0 mt-0.5" />
          <span>
            <strong>Discreet Mode Active:</strong> Notifications will be masked on lock screens (e.g., "Personal Reminder") to protect your privacy.
          </span>
        </div>
      )}

      {/* List of Reminders */}
      <div className="space-y-3 pt-1">
        {reminders.length === 0 ? (
          <div className="p-6 text-center text-xs text-[#9A948C] border border-dashed border-[#E8E4DE] dark:border-[#3A3530] rounded-2xl space-y-1">
            <p>No active reminders found.</p>
            <p className="text-[10px]">Tap "Add Reminder" to schedule daily tracking or medication alerts.</p>
          </div>
        ) : (
          reminders.map((r) => (
            <div
              key={r.id}
              className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                r.enabled
                  ? "bg-[#FAF9F6] dark:bg-[#1E1C1A] border-[#E8E4DE] dark:border-[#3A3530]"
                  : "bg-stone-50/50 dark:bg-stone-900/30 border-[#E8E4DE]/50 dark:border-[#3A3530]/50 opacity-60"
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-white dark:bg-[#262320] border border-[#E8E4DE] dark:border-[#3A3530] flex-shrink-0">
                  {getTypeIcon(r.type)}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                      {r.title}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-white dark:bg-[#262320] border border-[#E8E4DE] dark:border-[#3A3530] text-[10px] font-bold text-[#C05E41]">
                      {r.time}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#7D7872] dark:text-[#A8A29E]">
                    {r.days?.join(", ") || "Daily"} {r.notes ? `• ${r.notes}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={r.enabled}
                  onChange={() => onSaveReminder({ ...r, enabled: !r.enabled })}
                  className="w-4 h-4 accent-[#C05E41] rounded cursor-pointer"
                />
                <button
                  onClick={() => openEditModal(r)}
                  className="p-1.5 text-[#7D7872] hover:text-[#2D2D2D] text-xs font-semibold"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteReminder(r.id)}
                  className="p-1.5 text-rose-600 hover:text-rose-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#2D2D2D]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8E4DE] dark:border-[#3A3530] pb-3">
              <h3 className="text-sm font-bold text-[#2D2D2D] dark:text-[#FAF9F6] flex items-center space-x-2">
                <Bell className="w-4 h-4 text-[#C05E41]" />
                <span>{editingReminder ? "Edit Reminder" : "New Reminder"}</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#9A948C] hover:text-[#2D2D2D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                  Reminder Category
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]"
                >
                  <option value="upcoming_period">Upcoming Period Alert</option>
                  <option value="daily_tracking">Daily Tracking Check-in</option>
                  <option value="medication">Medication & Supplements</option>
                  <option value="hydration">Hydration Goal</option>
                  <option value="wellness">Wellness & Rest Check-in</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                  Reminder Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Morning Folic Acid"
                  required
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                    Time (HH:MM)
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                    Notes / Instructions
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional note"
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-xs text-[#2D2D2D] dark:text-[#FAF9F6]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1.5">
                  Repeat Days
                </label>
                <div className="flex justify-between gap-1">
                  {allDays.map((d) => {
                    const isSelected = selectedDays.includes(d);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => toggleDay(d)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                          isSelected
                            ? "bg-[#C05E41] text-white"
                            : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#7D7872] dark:text-[#A8A29E] border border-[#E8E4DE] dark:border-[#3A3530]"
                        }`}
                      >
                        {d[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white text-xs font-bold shadow-md"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
