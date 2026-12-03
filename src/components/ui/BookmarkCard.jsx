import { useState } from "react";
import {
  FiStar,
  FiEdit2,
  FiTrash2,
  FiGlobe,
  FiBookmark,
} from "react-icons/fi";

function BookmarkCard({
  bookmark,
  onToggleFavorite,
  onDelete,
  onEdit,
  isDarkMode,
  viewMode = "grid",
}) {
  const [imageError, setImageError] = useState(false);
  const isListView = viewMode === "list";

  return (
    <div
      className={`group rounded-xl border overflow-hidden transition-all duration-200 hover:shadow-lg ${
        isDarkMode
          ? "bg-vault-card border-vault-border hover:border-vault-slate-700"
          : "bg-white border-slate-200 hover:border-slate-300"
      } ${isListView ? "flex flex-col sm:flex-row" : "flex flex-col"}`}
    >
      {/* Preview Image */}
      <div
        className={`relative flex items-center justify-center shrink-0 overflow-hidden ${
          isListView ? "h-40 sm:h-32 sm:w-48" : "h-28.75 w-full"
        } ${isDarkMode ? "bg-vault-bg" : "bg-slate-100"}`}
      >
        {bookmark.image && !imageError ? (
          <img
            src={bookmark.image}
            alt={bookmark.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center ${
              isDarkMode ? "bg-vault-slate-800" : "bg-slate-200"
            }`}
          >
            <FiBookmark
              size={21}
              className={
                isDarkMode ? "text-vault-slate-400" : "text-slate-500"
              }
            />
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex-1 min-w-0 flex flex-col p-3">
        {/* Domain and Collection */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div
            className={`flex items-center gap-1.5 min-w-0 text-xs ${
              isDarkMode ? "text-vault-slate-400" : "text-slate-500"
            }`}
          >
            <FiGlobe size={12} className="shrink-0" />

            <span className="truncate">
              {bookmark.domain}
            </span>
          </div>

          {bookmark.category && (
            <span
              className={`shrink-0 max-w-[45%] truncate text-[10px] px-2 py-1 rounded-full ${
                isDarkMode
                  ? "bg-vault-bg text-vault-slate-300"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {bookmark.category}
            </span>
          )}
        </div>

        {/* Title */}
        <a
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`block text-sm font-semibold leading-snug mb-1 transition-colors hover:text-vault-primary ${
            isDarkMode ? "text-slate-100" : "text-slate-900"
          }`}
        >
          <h3 className="line-clamp-2">
            {bookmark.title}
          </h3>
        </a>

        {/* Description */}
        <p
          className={`text-[11px] leading-relaxed line-clamp-2 ${
            isDarkMode ? "text-vault-slate-400" : "text-slate-500"
          }`}
        >
          {bookmark.description}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 mt-auto pt-3">
          {/* Favorite */}
          <button
            type="button"
            onClick={() => onToggleFavorite(bookmark.id)}
            className={`transition-all duration-200 hover:scale-110 ${
              bookmark.isFavorite
                ? "text-yellow-500"
                : "text-vault-slate-400 hover:text-yellow-500"
            }`}
            title="Favorite"
            aria-label={
              bookmark.isFavorite
                ? "Remove from favorites"
                : "Add to favorites"
            }
            aria-pressed={bookmark.isFavorite}
          >
            <FiStar
              size={15}
              fill={bookmark.isFavorite ? "currentColor" : "none"}
            />
          </button>

          {/* Edit */}
          <button
            type="button"
            onClick={() => onEdit(bookmark)}
            className={`transition-colors hover:text-vault-primary ${
              isDarkMode ? "text-vault-slate-400" : "text-slate-500"
            }`}
            title="Edit"
            aria-label="Edit bookmark"
          >
            <FiEdit2 size={15} />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={() => onDelete(bookmark.id)}
            className={`transition-colors hover:text-vault-danger ${
              isDarkMode ? "text-vault-slate-400" : "text-slate-500"
            }`}
            title="Delete"
            aria-label="Delete bookmark"
          >
            <FiTrash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookmarkCard;