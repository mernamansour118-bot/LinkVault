import { useState } from "react";
import { FiMenu } from "react-icons/fi";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout({
  children,
  onSearch,
  onAddClick,
  onSortChange,
  onToggleDarkMode,
  isDarkMode,
  onSelectFilter,
  activeFilter,
  bookmarksCount,
  favoritesCount,
  collectionCounts,
  collections,
  onAddCollection,
  onDeleteCollection,
  viewMode,
  onViewModeChange,
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div
      className={`min-h-screen flex transition-colors ${
        isDarkMode ? "bg-vault-bg" : "bg-vault-bg-light"
      }`}
    >
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div className="shrink-0">
        <Sidebar
          isDarkMode={isDarkMode}
          onSelectFilter={onSelectFilter}
          activeFilter={activeFilter}
          bookmarksCount={bookmarksCount}
          favoritesCount={favoritesCount}
          collectionCounts={collectionCounts}
          collections={collections}
          onAddCollection={onAddCollection}
          onDeleteCollection={onDeleteCollection}
          isMobileOpen={isSidebarOpen}
          onClose={closeSidebar}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Mobile Menu Button */}
        <div
          className={`md:hidden flex items-center px-4 py-3 border-b ${
            isDarkMode
              ? "bg-vault-card border-vault-border"
              : "bg-white border-slate-200"
          }`}
        >
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode
                ? "text-white hover:bg-vault-slate-800"
                : "text-slate-700 hover:bg-slate-100"
            }`}
            aria-label="Open navigation menu"
            aria-expanded={isSidebarOpen}
          >
            <FiMenu size={22} />
          </button>

          <span
            className={`ml-3 font-semibold ${
              isDarkMode ? "text-white" : "text-slate-900"
            }`}
          >
            LinkVault
          </span>
        </div>

        <Navbar
          onSearch={onSearch}
          onAddClick={onAddClick}
          onSortChange={onSortChange}
          onToggleDarkMode={onToggleDarkMode}
          isDarkMode={isDarkMode}
          viewMode={viewMode}
          onViewModeChange={onViewModeChange}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;