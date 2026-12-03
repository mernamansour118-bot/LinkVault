import { useState, useEffect } from "react";
import { FiAlertTriangle, FiTrash2, FiX } from "react-icons/fi";

import DashboardLayout from "../../components/layout/DashboardLayout";
import BookmarkCard from "../../components/ui/BookmarkCard";
import AddBookmark from "../../components/ui/AddBookmark";
import { bookmarks as initialBookmarks } from "../../store/bookmarks";

function Dashboard() {
  const defaultCollections = [
    "Frontend & React",
    "AI & Tools",
    "Reading List",
  ];

  // Load Bookmarks
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const savedBookmarks = localStorage.getItem("linkvault_bookmarks");

      return savedBookmarks
        ? JSON.parse(savedBookmarks)
        : initialBookmarks;
    } catch (error) {
      console.error("Error loading bookmarks:", error);
      return initialBookmarks;
    }
  });

  // Load Collections
  const [collections, setCollections] = useState(() => {
    try {
      const savedCollections = localStorage.getItem("linkvault_collections");

      return savedCollections
        ? JSON.parse(savedCollections)
        : defaultCollections;
    } catch (error) {
      console.error("Error loading collections:", error);
      return defaultCollections;
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState(null);
  const [bookmarkToDelete, setBookmarkToDelete] = useState(null);

  // View Mode
  const [viewMode, setViewMode] = useState(() => {
    const savedViewMode = localStorage.getItem("linkvault_view_mode");

    return savedViewMode === "list" ? "list" : "grid";
  });

  // Active Filter
  const [activeFilter, setActiveFilter] = useState({
    type: "all",
    value: "all",
  });

  // Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("linkvault_theme") === "dark";
  });

  // Save Bookmarks
  useEffect(() => {
    localStorage.setItem(
      "linkvault_bookmarks",
      JSON.stringify(bookmarks)
    );
  }, [bookmarks]);

  // Save Collections
  useEffect(() => {
    localStorage.setItem(
      "linkvault_collections",
      JSON.stringify(collections)
    );
  }, [collections]);

  // Save Theme
  useEffect(() => {
    localStorage.setItem(
      "linkvault_theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  // Save View Mode
  useEffect(() => {
    localStorage.setItem("linkvault_view_mode", viewMode);
  }, [viewMode]);

  // Close Delete Modal with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setBookmarkToDelete(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Toggle Dark Mode
  const handleToggleDarkMode = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  // Change View Mode
  const handleViewModeChange = (mode) => {
    if (mode === "grid" || mode === "list") {
      setViewMode(mode);
    }
  };

  // Add Collection
  const handleAddCollection = (collectionName) => {
    const newName = collectionName.trim();

    if (!newName) return;

    const alreadyExists = collections.some(
      (collection) =>
        collection.toLowerCase() === newName.toLowerCase()
    );

    if (alreadyExists) {
      alert("This collection already exists!");
      return;
    }

    setCollections((prevCollections) => [
      ...prevCollections,
      newName,
    ]);
  };

  // Delete Collection
  const handleDeleteCollection = (collectionName) => {
    setCollections((prevCollections) =>
      prevCollections.filter(
        (collection) => collection !== collectionName
      )
    );

    setBookmarks((prevBookmarks) =>
      prevBookmarks.map((bookmark) =>
        bookmark.category === collectionName
          ? {
              ...bookmark,
              category: "Uncategorized",
            }
          : bookmark
      )
    );

    if (
      activeFilter.type === "collection" &&
      activeFilter.value === collectionName
    ) {
      setActiveFilter({
        type: "all",
        value: "all",
      });
    }
  };

  // Toggle Favorite
  const handleToggleFavorite = (id) => {
    setBookmarks((prevBookmarks) =>
      prevBookmarks.map((bookmark) =>
        bookmark.id === id
          ? {
              ...bookmark,
              isFavorite: !bookmark.isFavorite,
            }
          : bookmark
      )
    );
  };

  // Open Delete Confirmation
  const handleDelete = (id) => {
    const selectedBookmark = bookmarks.find(
      (bookmark) => bookmark.id === id
    );

    if (!selectedBookmark) return;

    setBookmarkToDelete(selectedBookmark);
  };

  // Confirm Bookmark Deletion
  const handleConfirmDelete = () => {
    if (!bookmarkToDelete) return;

    setBookmarks((prevBookmarks) =>
      prevBookmarks.filter(
        (bookmark) => bookmark.id !== bookmarkToDelete.id
      )
    );

    setBookmarkToDelete(null);
  };

  // Add Bookmark
  const handleAddBookmark = (newBookmark) => {
    setBookmarks((prevBookmarks) => [
      newBookmark,
      ...prevBookmarks,
    ]);
  };

  // Open Edit Modal
  const handleEdit = (bookmark) => {
    setEditingBookmark(bookmark);
    setIsAddModalOpen(true);
  };

  // Update Bookmark
  const handleUpdateBookmark = (updatedBookmark) => {
    setBookmarks((prevBookmarks) =>
      prevBookmarks.map((bookmark) =>
        bookmark.id === updatedBookmark.id
          ? updatedBookmark
          : bookmark
      )
    );
  };

  // Close Add / Edit Modal
  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setEditingBookmark(null);
  };

  // Dynamic Counts
  const favoritesCount = bookmarks.filter(
    (bookmark) => bookmark.isFavorite
  ).length;

  const collectionCounts = bookmarks.reduce((counts, bookmark) => {
    counts[bookmark.category] =
      (counts[bookmark.category] || 0) + 1;

    return counts;
  }, {});

  // Sort Bookmarks
  const sortedBookmarks = [...bookmarks].sort((a, b) => {
    switch (sortOrder) {
      case "oldest":
        return a.id - b.id;

      case "az":
        return a.title.localeCompare(b.title);

      case "za":
        return b.title.localeCompare(a.title);

      case "newest":
      default:
        return b.id - a.id;
    }
  });

  // Filter Bookmarks
  const filteredByCategory = sortedBookmarks.filter((bookmark) => {
    if (activeFilter.type === "favorites") {
      return bookmark.isFavorite;
    }

    if (activeFilter.type === "collection") {
      return bookmark.category === activeFilter.value;
    }

    return true;
  });

  // Search
  const search = searchTerm.toLowerCase();

  const filteredBookmarks = filteredByCategory.filter((bookmark) => {
    return (
      bookmark.title.toLowerCase().includes(search) ||
      bookmark.domain.toLowerCase().includes(search) ||
      bookmark.url.toLowerCase().includes(search) ||
      bookmark.description.toLowerCase().includes(search)
    );
  });

  // Page Title
  const pageTitle =
    activeFilter.type === "favorites"
      ? "Favorites"
      : activeFilter.type === "collection"
      ? activeFilter.value
      : "All Bookmarks";

  return (
    <DashboardLayout
      onSearch={setSearchTerm}
      onSortChange={setSortOrder}
      onAddClick={() => {
        setEditingBookmark(null);
        setIsAddModalOpen(true);
      }}
      onToggleDarkMode={handleToggleDarkMode}
      isDarkMode={isDarkMode}
      onSelectFilter={setActiveFilter}
      activeFilter={activeFilter}
      bookmarksCount={bookmarks.length}
      favoritesCount={favoritesCount}
      collectionCounts={collectionCounts}
      collections={collections}
      onAddCollection={handleAddCollection}
      onDeleteCollection={handleDeleteCollection}
      viewMode={viewMode}
      onViewModeChange={handleViewModeChange}
    >
      {/* Page Header */}
      <div
        className={`mb-8 ${
          isDarkMode ? "text-white" : "text-slate-900"
        }`}
      >
        <h1 className="text-2xl font-bold">
          {pageTitle}
        </h1>

        <p
          className={`text-sm mt-2 ${
            isDarkMode ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {filteredBookmarks.length} bookmarks found
        </p>
      </div>

      {/* Bookmarks Grid / List */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
            : "flex flex-col gap-4"
        }
      >
        {filteredBookmarks.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            bookmark={bookmark}
            onToggleFavorite={handleToggleFavorite}
            onDelete={handleDelete}
            onEdit={handleEdit}
            isDarkMode={isDarkMode}
            viewMode={viewMode}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredBookmarks.length === 0 && (
        <div className="text-center py-20">
          <h2
            className={`text-xl font-semibold ${
              isDarkMode ? "text-slate-200" : "text-slate-700"
            }`}
          >
            No bookmarks found
          </h2>

          <p
            className={`mt-2 ${
              isDarkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Try searching with another keyword.
          </p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {isAddModalOpen && (
        <AddBookmark
          onClose={handleCloseModal}
          onAdd={handleAddBookmark}
          editingBookmark={editingBookmark}
          onUpdate={handleUpdateBookmark}
          collections={collections}
          isDarkMode={isDarkMode}
        />
      )}

      {/* Delete Bookmark Confirmation Modal */}
      {bookmarkToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setBookmarkToDelete(null)}
        >
          <div
            className={`w-full max-w-md rounded-2xl p-6 shadow-2xl ${
              isDarkMode
                ? "bg-slate-800 text-white"
                : "bg-white text-slate-900"
            }`}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-bookmark-title"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-vault-danger-soft text-vault-danger-dark">
                  <FiAlertTriangle size={24} />
                </div>

                <div>
                  <h2
                    id="delete-bookmark-title"
                    className="text-lg font-bold"
                  >
                    Delete Bookmark
                  </h2>

                  <p
                    className={`mt-1 text-sm ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBookmarkToDelete(null)}
                className={`rounded-lg p-2 transition ${
                  isDarkMode
                    ? "text-slate-400 hover:bg-slate-700"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Modal Message */}
            <div
              className={`my-6 rounded-xl p-4 ${
                isDarkMode ? "bg-slate-700/60" : "bg-slate-50"
              }`}
            >
              <p
                className={`text-sm ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Are you sure you want to delete:
              </p>

              <p className="mt-2 font-semibold wrap-break-word">
                {bookmarkToDelete.title}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setBookmarkToDelete(null)}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                  isDarkMode
                    ? "bg-slate-700 text-slate-200 hover:bg-slate-600"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex items-center gap-2 rounded-xl bg-vault-danger-dark px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-vault-danger-strong"
              >
                <FiTrash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default Dashboard;