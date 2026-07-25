import { useState } from "react";
import { businessListings } from "../data";
import type { BusinessListing, ClientService } from "../types";
const CATEGORIES = ["All", "Barbershop", "Hair Salon", "Nail Art"];
interface Props {
  isAuthenticated?: boolean;
  onRequireAuth?: () => void;
}
export default function Discover({ isAuthenticated, onRequireAuth }: Props = {}) {
  const [selected, setSelected] = useState<BusinessListing>(businessListings[0]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set(["1", "3"]));
  const [bookedService, setBookedService] = useState<ClientService | null>(null);

  const filtered = businessListings.filter((b) => {
    const matchSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.location.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || b.type === category;
    return matchSearch && matchCat;
  });

  const handleRequireAuth = () => {
    if (!isAuthenticated && onRequireAuth) {
      onRequireAuth();
      return true;
    }
    return false;
  };
  const toggleFav = (id: string) => {
    if (handleRequireAuth()) return;
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };
  const handleSelect = (service: ClientService) => {
    if (handleRequireAuth()) return;
    setBookedService(service);
    setTimeout(() => setBookedService(null), 2000);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Left panel: list ── */}
      <div className="flex w-[400px] shrink-0 flex-col border-r border-gray-100 bg-white">
        {/* Search */}
        <div className="px-5 pt-5 pb-4">
          <div className="relative">
            <svg
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
            >
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search salons, barbers, services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl bg-gray-50 py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto px-5 pb-5 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                category === cat
                  ? "bg-gray-900 text-white"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Listing rows */}
        <div className="flex-1 overflow-y-auto px-4">
          {filtered.map((biz) => (
            <button
              key={biz.id}
              onClick={() => setSelected(biz)}
              className={`flex w-full items-center gap-4 rounded-2xl border-b border-gray-50 px-5 py-4 text-left transition hover:bg-gray-50 ${
                selected.id === biz.id ? "bg-gray-50" : ""
              }`}
            >
              <div className="h-[74px] w-[74px] shrink-0 overflow-hidden rounded-xl bg-gray-200">
                <img src={biz.image} alt={biz.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-gray-900 text-[14px] leading-snug">{biz.name}</p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="text-[12px] font-medium text-gray-500">{biz.type}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span className="text-[12px] text-gray-400">{biz.distance}</span>
                </div>
                <div className="mt-1 flex items-center gap-1">
                  <svg className="h-3 w-3 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="10" r="3" />
                    <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z" />
                  </svg>
                  <span className="truncate text-[12px] text-gray-400">{biz.location}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-1">
                  <svg className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-[12px] font-bold text-gray-800">{biz.rating.toFixed(1)}</span>
                  <span className="text-[12px] text-gray-400">({biz.reviews})</span>
                </div>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-16 text-gray-400">
              <svg className="mb-2 h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
              <p className="text-sm font-medium">No results found</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Right panel: detail ── */}
      <div className="flex-1 overflow-y-auto bg-white">
        {/* Cover photo */}
        <div className="relative h-80 w-full overflow-hidden bg-gray-200">
          <img
            src={selected.coverImage}
            alt={selected.name}
            className="h-full w-full object-cover"
          />
          {/* Logo badge bottom-left */}
          <div className="absolute -bottom-10 left-10 h-24 w-24 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-md">
            {selected.logo ? (
              <img src={selected.logo} alt="logo" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-100">
                <svg className="h-8 w-8 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="6" cy="6" r="2" />
                  <circle cx="6" cy="18" r="2" />
                  <line x1="19" y1="4" x2="8" y2="15.88" />
                  <line x1="13" y1="14" x2="19" y2="20" />
                  <line x1="8" y1="8" x2="12" y2="12" />
                </svg>
              </div>
            )}
          </div>
        </div>

        <div className="px-8 pb-16 pt-14">
          {/* Action buttons row */}
          <div className="flex items-center justify-end gap-3 mb-5">
            <a
              href={`https://wa.me/${selected.whatsapp}?text=Hi ${selected.name}, I'd like to book an appointment.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600 active:scale-95"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
            <button onClick={() => handleRequireAuth()} className="rounded-xl bg-emerald-500 px-8 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600 active:scale-95">
              Book Now
            </button>
            <button
              onClick={() => toggleFav(selected.id)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:bg-gray-50"
            >
              <svg
                className={`h-5 w-5 transition ${favoriteIds.has(selected.id) ? "fill-red-500 text-red-500" : "fill-none text-gray-500"}`}
                viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          {/* Title block */}
          <h1 className="text-[28px] font-extrabold leading-tight text-gray-900">{selected.name}</h1>
          <div className="mt-2 flex items-center gap-1.5 text-[13px] text-gray-500 font-medium">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="10" r="3" />
              <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z" />
            </svg>
            {selected.location}
          </div>

          {/* Rating / Open / Badge row */}
          <div className="mt-4 flex flex-wrap items-center gap-5 text-[13px]">
            <div className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="font-bold text-gray-900">{selected.rating.toFixed(1)}</span>
              <span className="text-gray-400">({selected.reviews} Reviews)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
              </svg>
              <div className="flex items-center gap-1 font-medium">
                <span className={selected.isOpen ? "text-emerald-600" : "text-red-500"}>
                  {selected.isOpen ? "Open" : "Closed"}
                </span>
                {selected.isOpen && (
                  <>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-500 font-normal">Closes {selected.openUntil}</span>
                  </>
                )}
              </div>
            </div>
            {selected.isTopRated && (
              <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-[12px] font-bold text-emerald-600">
                Top Rated
              </span>
            )}
          </div>

          <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-gray-400 font-medium">
            {selected.description}
          </p>

          {/* Services */}
          <div className="mt-10">
            <h2 className="text-[18px] font-extrabold text-gray-900">Services</h2>
            <div className="mt-5 space-y-3">
              {selected.services.map((svc) => (
                <div
                  key={svc.id}
                  className="flex items-center justify-between rounded-2xl border border-gray-100 px-5 py-4 transition hover:border-gray-200 hover:shadow-sm"
                >
                  <div>
                    <p className="font-bold text-gray-900 text-[15px]">{svc.name}</p>
                    <p className="mt-0.5 text-[12px] font-medium text-gray-400">{svc.duration}</p>
                  </div>
                  <div className="flex items-center gap-5">
                    <span className="font-extrabold text-gray-900 text-[15px]">
                      {svc.currency} {svc.price}
                    </span>
                    <button
                      onClick={() => handleSelect(svc)}
                      className={`rounded-lg px-5 py-2 text-[13px] font-bold transition ${
                        bookedService?.id === svc.id
                          ? "bg-emerald-500 text-white"
                          : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                      }`}
                    >
                      {bookedService?.id === svc.id ? "✓ Added" : "Select"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
