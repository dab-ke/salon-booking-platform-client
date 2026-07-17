import { useState } from "react";
import { favoriteSalons } from "../data";
import type { FavoriteListing } from "../types";

type FilterType = "All" | "Barbershop" | "Hair Salon";

export default function Favorites() {
  const [favorites, setFavorites] = useState<FavoriteListing[]>(favoriteSalons);
  const [filter, setFilter] = useState<FilterType>("All");
  const [search, setSearch] = useState("");

  const filtered = favorites.filter((f) => {
    const matchFilter =
      filter === "All" ||
      (filter === "Barbershop" && f.type === "Barbershop") ||
      (filter === "Hair Salon" && (f.type === "Hair Salon" || f.type === "Spa"));
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const barbershopCount = favorites.filter((f) => f.type === "Barbershop").length;
  const salonCount = favorites.filter((f) => f.type === "Hair Salon" || f.type === "Spa").length;

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-white px-8 py-8 pb-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[28px] font-extrabold text-gray-900">Favorites</h1>
        <p className="mt-1 text-[13px] text-gray-400 font-medium">Your saved salons and barbershops</p>
      </div>

      {/* Filters + Search */}
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5">
          <button
            onClick={() => setFilter("All")}
            className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
              filter === "All" ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            All ({favorites.length})
          </button>
          <button
            onClick={() => setFilter("Barbershop")}
            className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
              filter === "Barbershop" ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            Barbershops ({barbershopCount})
          </button>
          <button
            onClick={() => setFilter("Hair Salon")}
            className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
              filter === "Hair Salon" ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            Salons ({salonCount})
          </button>
        </div>
        <div className="relative">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search favorites..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-52 rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-4 text-[13px] focus:border-emerald-300 focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((fav) => (
          <FavoriteCard key={fav.id} fav={fav} onRemove={() => removeFavorite(fav.id)} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center py-20 text-gray-400">
          <svg className="mb-3 h-14 w-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <p className="font-semibold">No favorites yet</p>
          <p className="mt-1 text-sm">Salons you save will appear here</p>
        </div>
      )}
    </div>
  );
}

function FavoriteCard({ fav, onRemove }: { fav: FavoriteListing; onRemove: () => void }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={fav.image}
          alt={fav.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {/* Heart button */}
        <button
          onClick={onRemove}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
        >
          <svg className="h-5 w-5 fill-red-500 text-red-500" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-extrabold text-gray-900 text-[15px] leading-snug">{fav.name}</h3>
          <div className="flex shrink-0 items-center gap-1">
            <svg className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-[13px] font-bold text-gray-800">{fav.rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="mt-1 flex items-center gap-1 text-[12px] text-gray-400">
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="10" r="3" />
            <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z" />
          </svg>
          {fav.location}
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {fav.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-4 flex gap-2.5">
          <button className="flex-1 rounded-xl bg-emerald-500 py-2.5 text-[13px] font-bold text-white transition hover:bg-emerald-600 active:scale-95">
            Book Now
          </button>
          <a
            href={`https://wa.me/${fav.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-2.5 text-[13px] font-bold text-white transition hover:bg-emerald-600 active:scale-95"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
