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
        ? "bg-blue-600 border-blue-600 text-white"
        : isDarkMode
        ? "border-slate-700 text-slate-300 hover:bg-slate-800"
        : "border-slate-200 text-slate-600 hover:bg-slate-100"
    }
  `;

  return (
    <nav
      className={`w-full min-h-20 border-b flex flex-wrap items-center justify-between gap-4 px-8 py-4 transition-colors ${
        isDarkMode
          ? "bg-slate-900 border-slate-700"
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
          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg outline-none focus:border-blue-500 text-sm transition-colors ${
            isDarkMode
              ? "bg-slate-800 border-slate-700 text-white placeholder-slate-400"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">

        {/* Sort */}
        <select
          onChange={(e) => onSortChange(e.target.value)}
          className={`border px-3 py-2 rounded-lg text-sm outline-none cursor-pointer transition-colors ${
            isDarkMode
              ? "bg-slate-800 border-slate-700 text-white"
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
          onClick={onToggleDarkMode}
          className={`p-2 border rounded-lg transition-colors ${
            isDarkMode
              ? "bg-slate-700 border-slate-600 text-yellow-400"
              : "bg-white border-slate-200 text-slate-600"
          }`}
          title={isDarkMode ? "Light Mode" : "Dark Mode"}
        >
          {isDarkMode ? <FiSun /> : <FiMoon />}
        </button>

        {/* Add Link */}
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
        >
          <FiPlus />
          Add Link
        </button>

      </div>
    </nav>
  );
}

export default Navbar;