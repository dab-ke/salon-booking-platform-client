import { useState } from "react";
import { currentUser, paymentMethods, defaultPreferences } from "../data";
import type { ClientPreferences } from "../types";
interface Props {
  onLogout?: () => void;
}
export default function Profile({ onLogout }: Props = {}) {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [prefs, setPrefs] = useState<ClientPreferences>(defaultPreferences);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const togglePref = (key: keyof ClientPreferences) => {
    setPrefs((p) => ({ ...p, [key]: !p[key] }));
  };

  return (
    <div className="min-h-screen bg-white px-8 py-8 pb-24">
      {/* Page header */}
      <div className="mb-7">
        <h1 className="text-[28px] font-extrabold text-gray-900">Profile Settings</h1>
        <p className="mt-1 text-[13px] text-gray-400 font-medium">
          Manage your personal information and preferences
        </p>
      </div>

      {/* Profile hero card */}
      <div className="mb-6 flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-emerald-200 shadow">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-[20px] font-extrabold text-gray-900">{name}</h2>
            <p className="text-[13px] text-gray-400 font-medium">{email}</p>
            {currentUser.isPremium && (
              <p className="mt-1 text-[13px] font-bold text-emerald-600">
                Premium Member since {currentUser.memberSince}
              </p>
            )}
          </div>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit Photo
        </button>
      </div>

      {/* Personal Info + Preferences */}
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        {/* Personal Information */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <svg className="h-5 w-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <h3 className="text-[15px] font-extrabold text-gray-900">Personal Information</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-gray-500">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-[14px] text-gray-800 placeholder-gray-300 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-100"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-gray-500">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-[14px] text-gray-800 placeholder-gray-300 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-100"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-gray-500">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-[14px] text-gray-800 placeholder-gray-300 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-100"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            className={`mt-6 rounded-xl px-6 py-2.5 text-[14px] font-bold text-white shadow-sm transition active:scale-95 ${
              saved ? "bg-emerald-600" : "bg-emerald-500 hover:bg-emerald-600"
            }`}
          >
            {saved ? "✓ Saved!" : "Save Changes"}
          </button>
        </div>

        {/* Preferences */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <svg className="h-5 w-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            <h3 className="text-[15px] font-extrabold text-gray-900">Preferences</h3>
          </div>

          <div className="space-y-5">
            <PreferenceRow
              label="Email Notifications"
              desc="Receive updates about appointments"
              enabled={prefs.emailNotifications}
              onToggle={() => togglePref("emailNotifications")}
            />
            <div className="border-t border-gray-100" />
            <PreferenceRow
              label="SMS Reminders"
              desc="Get text reminders 24h before"
              enabled={prefs.smsReminders}
              onToggle={() => togglePref("smsReminders")}
            />
            <div className="border-t border-gray-100" />
            <PreferenceRow
              label="Dark Mode"
              desc="Use dark theme across the app"
              enabled={prefs.darkMode}
              onToggle={() => togglePref("darkMode")}
            />
          </div>
        </div>
      </div>

      {/* Payment Methods + Danger Zone */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Payment Methods */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <svg className="h-5 w-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
            <h3 className="text-[15px] font-extrabold text-gray-900">Payment Methods</h3>
          </div>

          <div className="space-y-3">
            {paymentMethods.map((pm) => (
              <div
                key={pm.id}
                className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white">
                    <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                      <line x1="1" y1="10" x2="23" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-gray-800">
                      {pm.brand} ending in {pm.last4}
                    </p>
                    <p className="text-[11px] text-gray-400 font-medium">Expires {pm.expiry}</p>
                  </div>
                </div>
                {pm.isDefault ? (
                  <span className="rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold text-white">
                    Default
                  </span>
                ) : (
                  <button className="text-gray-400 transition hover:text-gray-600">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="5" r="1" />
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="12" cy="19" r="1" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-[13px] font-bold text-gray-500 transition hover:border-emerald-300 hover:text-emerald-600">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add New Payment Method
          </button>
        </div>

        {/* Danger Zone */}
        <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <svg className="h-5 w-5 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <h3 className="text-[15px] font-extrabold text-red-600">Danger Zone</h3>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <p className="text-[14px] font-bold text-gray-800">Log Out</p>
                <p className="mt-0.5 text-[12px] text-gray-400 font-medium">
                  Sign out of your account on this device
                </p>
              </div>
              <button onClick={onLogout} className="rounded-xl border border-gray-200 px-4 py-2.5 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50 active:scale-95">
                Log Out
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[14px] font-bold text-red-500">Delete Account</p>
                <p className="mt-0.5 text-[12px] text-gray-400 font-medium">
                  Permanently remove your account and data
                </p>
              </div>
              <button className="rounded-xl bg-red-500 px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-red-600 active:scale-95">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreferenceRow({
  label,
  desc,
  enabled,
  onToggle,
}: {
  label: string;
  desc: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[14px] font-bold text-gray-800">{label}</p>
        <p className="mt-0.5 text-[12px] text-gray-400 font-medium">{desc}</p>
      </div>
      <button
        onClick={onToggle}
        className={`toggle-switch shrink-0 ${enabled ? "active" : ""}`}
      />
    </div>
  );
}
