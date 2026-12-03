import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  FiBookmark,
  FiStar,
  FiFolder,
  FiPlus,
  FiGrid,
  FiCheck,
  FiX,
  FiTrash2,
  FiAlertTriangle,
} from "react-icons/fi";

function Sidebar({
  isDarkMode,
  onSelectFilter,
  activeFilter,
  bookmarksCount = 0,
  favoritesCount = 0,
  collectionCounts = {},
  collections = [],
  onAddCollection,
  onDeleteCollection,
  isMobileOpen = false,
  onClose,
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState("");
  const [collectionToDelete, setCollectionToDelete] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    if (isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  const isActive = (type, value) => {
    return (
      activeFilter?.type === type &&
      activeFilter?.value === value
    );
  };

  const getButtonStyle = (active) => {
    if (active) {
      return isDarkMode
        ? "bg-slate-800 text-white"
        : "bg-slate-100 text-slate-900";
    }

    return isDarkMode
      ? "text-slate-300 hover:bg-slate-800"
      : "text-slate-600 hover:bg-slate-100";
  };

  const handleSelectFilter = (filter) => {
    onSelectFilter(filter);
    onClose?.();
  };

  const handleSaveCollection = () => {
    const name = newCollectionName.trim();

    if (!name) return;

    const alreadyExists = collections.some(
      (collection) =>
        collection.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      alert("This collection already exists!");
      inputRef.current?.focus();
      return;
    }

    onAddCollection(name);

    setNewCollectionName("");
    setIsAdding(false);
  };

  const handleCancel = () => {
    setNewCollectionName("");
    setIsAdding(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSaveCollection();
    }

    if (event.key === "Escape") {
      handleCancel();
    }
  };

  const handleConfirmDelete = () => {
    if (!collectionToDelete) return;

    onDeleteCollection(collectionToDelete);
    setCollectionToDelete(null);
  };

  const handleCancelDelete = () => {
    setCollectionToDelete(null);
  };

  useEffect(() => {
    if (!collectionToDelete) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        handleCancelDelete();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [collectionToDelete]);

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 min-h-screen border-r p-5 overflow-y-auto transition-transform duration-300 ease-in-out md:sticky md:top-0 md:translate-x-0 md:z-auto md:h-screen ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      } ${
        isDarkMode
          ? "bg-slate-900 border-slate-700"
          : "bg-white border-slate-200"
      }`}
    >
      {/* Logo and Mobile Close Button */}
      <div className="flex items-center justify-between mb-10">
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center gap-3"
        >
          <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center">
            <FiBookmark className="text-white text-xl" />
          </div>

          <h1
            className={`text-lg font-bold ${
              isDarkMode ? "text-white" : "text-slate-900"
            }`}
          >
            LinkVault
          </h1>
        </Link>

        <button
          type="button"
          onClick={onClose}
          className={`md:hidden p-2 rounded-lg transition ${
            isDarkMode
              ? "text-slate-300 hover:bg-slate-800"
              : "text-slate-600 hover:bg-slate-100"
          }`}
          aria-label="Close navigation menu"
        >
          <FiX size={20} />
        </button>
      </div>

      {/* Smart Views */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-slate-400 uppercase mb-3">
          Smart Views
        </p>

        {/* All Bookmarks */}
        <button
          type="button"
          onClick={() =>
            handleSelectFilter({ type: "all", value: "all" })
          }
          className={`w-full flex items-center justify-between p-2 rounded-lg mb-1 transition ${getButtonStyle(
            isActive("all", "all")
          )}`}
        >
          <div className="flex items-center gap-3">
            <FiGrid />
            <span className="text-sm">All Bookmarks</span>
          </div>

          <span className="text-xs text-slate-400">
            {bookmarksCount}
          </span>
        </button>

        {/* Favorites */}
        <button
          type="button"
          onClick={() =>
            handleSelectFilter({
              type: "favorites",
              value: "favorites",
            })
          }
          className={`w-full flex items-center gap-3 p-2 rounded-lg transition ${getButtonStyle(
            isActive("favorites", "favorites")
          )}`}
        >
          <FiStar />

          <span className="text-sm">Favorites</span>

          <span className="ml-auto text-xs text-slate-400">
            {favoritesCount}
          </span>
        </button>
      </div>

      {/* Collections */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold text-slate-400 uppercase">
            Collections
          </p>

          <button
            type="button"
            onClick={() => setIsAdding(true)}
            disabled={isAdding}
            className={`flex items-center gap-1 text-xs transition disabled:opacity-40 ${
              isDarkMode
                ? "text-slate-400 hover:text-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <FiPlus />
            New
          </button>
        </div>

        {/* New Collection Input */}
        {isAdding && (
          <div className="flex items-center gap-1 mb-3">
            <input
              ref={inputRef}
              type="text"
              value={newCollectionName}
              onChange={(event) =>
                setNewCollectionName(event.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Collection name..."
              className={`w-full min-w-0 text-xs p-2 rounded-lg border outline-none focus:ring-2 focus:ring-vault-primary ${
                isDarkMode
                  ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
                  : "bg-white border-slate-200 text-slate-900 placeholder-slate-400"
              }`}
            />

            <button
              type="button"
              onClick={handleSaveCollection}
              title="Save collection"
              aria-label="Save collection"
              className="p-2 rounded-lg text-vault-action-success hover:bg-vault-action-success/10"
            >
              <FiCheck />
            </button>

            <button
              type="button"
              onClick={handleCancel}
              title="Cancel"
              aria-label="Cancel adding collection"
              className="p-2 rounded-lg text-vault-danger hover:bg-vault-danger/10"
            >
              <FiX />
            </button>
          </div>
        )}

        {/* Collections List */}
        <div className="space-y-1">
          {collections.map((collection) => (
            <div
              key={collection}
              className={`group flex items-center gap-2 p-2 rounded-lg transition ${getButtonStyle(
                isActive("collection", collection)
              )}`}
            >
              <button
                type="button"
                onClick={() =>
                  handleSelectFilter({
                    type: "collection",
                    value: collection,
                  })
                }
                className="flex items-center gap-3 flex-1 min-w-0"
              >
                <FiFolder
                  className={
                    isDarkMode
                      ? "text-slate-500"
                      : "text-slate-400"
                  }
                />

                <span className="text-sm flex-1 text-left truncate">
                  {collection}
                </span>

                <span className="text-xs text-slate-400">
                  {collectionCounts[collection] || 0}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setCollectionToDelete(collection)}
                title={`Delete ${collection}`}
                aria-label={`Delete ${collection}`}
                className="p-1 rounded text-vault-danger opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:bg-vault-danger/10 transition"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {collectionToDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={handleCancelDelete}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-collection-title"
            onClick={(event) => event.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl p-6 shadow-2xl ${
              isDarkMode
                ? "bg-slate-900 border border-slate-700"
                : "bg-white border border-slate-200"
            }`}
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-vault-danger/10 flex items-center justify-center mb-4">
              <FiAlertTriangle className="text-vault-danger text-2xl" />
            </div>

            {/* Title */}
            <h2
              id="delete-collection-title"
              className={`text-lg font-bold mb-2 ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Delete Collection?
            </h2>

            {/* Description */}
            <p
              className={`text-sm leading-6 mb-6 ${
                isDarkMode ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Are you sure you want to delete{" "}
              <span className="font-semibold text-vault-danger">
                "{collectionToDelete}"
              </span>
              ? Bookmarks inside it will be moved to Uncategorized.
            </p>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCancelDelete}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  isDarkMode
                    ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-vault-danger hover:bg-vault-danger-dark transition flex items-center gap-2"
              >
                <FiTrash2 />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;