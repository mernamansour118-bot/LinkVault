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
  return (
    <div
      className={`min-h-screen flex transition-colors ${
        isDarkMode ? "bg-slate-950" : "bg-slate-50"
      }`}
    >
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
      />

      <div className="flex-1 min-w-0">
        <Navbar
          onSearch={onSearch}
          onAddClick={onAddClick}
          onSortChange={onSortChange}
          onToggleDarkMode={onToggleDarkMode}
          isDarkMode={isDarkMode}
          viewMode={viewMode}
          onViewModeChange={onViewModeChange}
        />

        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;