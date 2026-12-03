import {
  FiSearch,
  FiPlus,
  FiGrid,
  FiList,
  FiMoon,
  FiSun,
} from "react-icons/fi";

function Navbar({
  onSearch,
  onAddClick,
  onSortChange,
  onToggleDarkMode,
  isDarkMode,
  viewMode = "grid",
  onViewModeChange,
}) {
  const viewButtonClass = (mode) => `
    p-2 border rounded-lg transition-colors
    ${
      viewMode === mode
        ? "bg-vault-primary-dark border-vault-primary-dark text-white"
        : isDarkMode
        ? "border-vault-slate-700 text-vault-slate-300 hover:bg-vault-slate-800"
        : "border-slate-200 text-slate-600 hover:bg-slate-100"
    }
  `;

  return (
    <nav
      className={`w-full min-h-20 border-b flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4 transition-colors ${
        isDarkMode
          ? "bg-vault-card border-vault-border"
          : "bg-white border-slate-200"
      }`}
    >
      {/* Search */}
      <div className="relative w-full max-w-md">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

        <input
          type="text"
          placeholder="Search titles, URLs, notes..."
          onChange={(e) => onSearch(e.target.value)}
          aria-label="Search bookmarks"
          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg outline-none focus:border-vault-primary text-sm transition-colors ${
            isDarkMode
              ? "bg-vault-bg border-vault-border text-white placeholder-slate-400"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Sort */}
        <select
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort bookmarks"
          className={`border px-3 py-2 rounded-lg text-sm outline-none cursor-pointer transition-colors ${
            isDarkMode
              ? "bg-vault-bg border-vault-border text-white"
              : "bg-white border-slate-200 text-slate-600"
          }`}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="az">A - Z</option>
          <option value="za">Z - A</option>
        </select>

        {/* Grid View */}
        <button
          type="button"
          onClick={() => onViewModeChange?.("grid")}
          className={viewButtonClass("grid")}
          title="Grid View"
          aria-label="Grid View"
          aria-pressed={viewMode === "grid"}
        >
          <FiGrid size={18} />
        </button>

        {/* List View */}
        <button
          type="button"
          onClick={() => onViewModeChange?.("list")}
          className={viewButtonClass("list")}
          title="List View"
          aria-label="List View"
          aria-pressed={viewMode === "list"}
        >
          <FiList size={18} />
        </button>

        {/* Dark Mode */}
        <button
          type="button"
          onClick={onToggleDarkMode}
          className={`p-2 border rounded-lg transition-colors ${
            isDarkMode
              ? "bg-vault-slate-800 border-vault-slate-700 text-yellow-400"
              : "bg-white border-slate-200 text-slate-600"
          }`}
          title={isDarkMode ? "Light Mode" : "Dark Mode"}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDarkMode}
        >
          {isDarkMode ? <FiSun /> : <FiMoon />}
        </button>

        {/* Add Link */}
        <button
          type="button"
          onClick={onAddClick}
          className="flex items-center gap-2 bg-vault-primary-dark text-white px-4 py-2 rounded-lg text-sm hover:bg-vault-primary transition"
        >
          <FiPlus />
          Add Link
        </button>
      </div>
    </nav>
  );
}

export default Navbar;