import { useState } from "react";
import { clientAppointments } from "../data";
import type { ClientAppointment } from "../types";

type Tab = "upcoming" | "completed" | "cancelled";

export default function Appointments() {
  const [tab, setTab] = useState<Tab>("upcoming");
  const [search, setSearch] = useState("");

  const filtered = clientAppointments.filter(
    (a) =>
      a.status === tab &&
      (a.salonName.toLowerCase().includes(search.toLowerCase()) ||
        a.serviceName.toLowerCase().includes(search.toLowerCase()))
  );

  const upcomingCount = clientAppointments.filter((a) => a.status === "upcoming").length;

  const tabLabel: Record<Tab, string> = {
    upcoming: `Upcoming (${upcomingCount})`,
    completed: "Completed",
    cancelled: "Canceled",
  };

  return (
    <div className="min-h-screen bg-white px-8 py-8 pb-24">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[28px] font-extrabold text-gray-900">Appointments</h1>
          <p className="mt-1 text-[13px] text-gray-400 font-medium">Manage your upcoming bookings and history</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-emerald-600 active:scale-95">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Book new appointment
        </button>
      </div>

      {/* Tabs + Search */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5">
          {(["upcoming", "completed", "cancelled"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
                tab === t
                  ? "bg-gray-900 text-white"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {tabLabel[t]}
            </button>
          ))}
        </div>
        <div className="relative">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search bookings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-52 rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-4 text-[13px] focus:border-emerald-300 focus:outline-none"
          />
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid gap-5 sm:grid-cols-2">
        {filtered.map((appt) => (
          <AppointmentCard key={appt.id} appt={appt} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center py-20 text-gray-400">
          <svg className="mb-3 h-14 w-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <p className="font-semibold">No {tab} appointments</p>
          <p className="mt-1 text-sm">Your {tab} appointments will appear here</p>
        </div>
      )}
    </div>
  );
}

function AppointmentCard({ appt }: { appt: ClientAppointment }) {
  const isPending = appt.confirmationStatus === "pending";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Top row — date + status badge */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-500">
              {appt.month}
            </span>
            <span className="text-[22px] font-extrabold leading-none text-gray-900">{appt.day}</span>
          </div>
          <div>
            <p className="font-extrabold text-[15px] text-gray-900">{appt.dateLabel}</p>
            <p className="text-[12px] font-medium text-gray-400 mt-0.5">{appt.dateContext}</p>
          </div>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[12px] font-bold ${
            isPending
              ? "bg-amber-100 text-amber-600"
              : "bg-emerald-100 text-emerald-600"
          }`}
        >
          {isPending ? "Pending" : "Confirmed"}
        </span>
      </div>

      {/* Salon info */}
      <div className="mb-4 flex items-center gap-3">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gray-200">
          <img src={appt.salonImage} alt={appt.salonName} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="font-extrabold text-[15px] text-gray-900">{appt.salonName}</p>
          <p className="text-[12px] text-gray-400 font-medium">{appt.salonAddress}</p>
        </div>
      </div>

      {/* Details grid */}
      <div className="mb-5 grid grid-cols-2 gap-x-6 gap-y-2.5 rounded-xl bg-gray-50 p-4">
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
          </svg>
          <span className="text-[12px] font-semibold text-gray-600">
            {appt.timeStart} – {appt.timeEnd}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" />
            <line x1="20" y1="4" x2="8.12" y2="15.88" /><line x1="14.47" y1="14.48" x2="20" y2="20" />
            <line x1="8.12" y1="8.12" x2="12" y2="12" />
          </svg>
          <span className="text-[12px] font-semibold text-gray-600">{appt.serviceName}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
          </svg>
          <span className="text-[12px] font-semibold text-gray-600">
            {appt.staffName} ({appt.staffRole})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
          <span className="text-[12px] font-semibold text-gray-600">
            ${appt.price.toFixed(2)} • {appt.priceLabel}
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2">
        {appt.status === "upcoming" && (
          <>
            {isPending ? (
              <button className="flex-1 rounded-xl border border-gray-200 py-2.5 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50">
                Cancel Request
              </button>
            ) : (
              <>
                <button className="flex-1 rounded-xl border border-gray-200 py-2.5 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50">
                  Reschedule
                </button>
                <button className="flex-1 rounded-xl border border-gray-200 py-2.5 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50">
                  Cancel
                </button>
              </>
            )}
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-[13px] font-bold text-white transition hover:bg-emerald-600">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Message
            </button>
          </>
        )}
        {appt.status === "completed" && (
          <>
            <button className="flex-1 rounded-xl border border-gray-200 py-2.5 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50">
              Book Again
            </button>
            <button className="flex-1 rounded-xl border border-gray-200 py-2.5 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50">
              Leave Review
            </button>
          </>
        )}
        {appt.status === "cancelled" && (
          <button className="flex-1 rounded-xl bg-emerald-500 py-2.5 text-[13px] font-bold text-white transition hover:bg-emerald-600">
            Book Again
          </button>
        )}
      </div>
    </div>
  );
}
