import { useFormik } from "formik";
import { FiX, FiImage } from "react-icons/fi";

function AddBookmark({
  onClose,
  onAdd,
  editingBookmark,
  onUpdate,
  collections = [],
  isDarkMode = false,
}) {
  const currentCategory = editingBookmark?.category || "";

  const availableCollections = [
    ...collections,
    ...(currentCategory && !collections.includes(currentCategory)
      ? [currentCategory]
      : []),
  ];

  const inputClass = `w-full rounded-lg border px-3 py-3 text-sm outline-none transition focus:border-vault-primary focus:ring-2 focus:ring-vault-primary-pale ${
    isDarkMode
      ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
      : "bg-white border-slate-200 text-slate-800 placeholder-slate-400"
  }`;

  const labelClass = `block text-sm font-medium mb-2 ${
    isDarkMode ? "text-slate-200" : "text-slate-700"
  }`;

  const formik = useFormik({
    initialValues: {
      url: editingBookmark?.url || "",
      title: editingBookmark?.title || "",
      description: editingBookmark?.description || "",
      image: editingBookmark?.image || "",
      category: currentCategory,
      notes: editingBookmark?.notes || "",
    },

    onSubmit: (values) => {
      const domain = new URL(values.url).hostname;

      const bookmarkData = {
        ...editingBookmark,
        ...values,
        category: values.category || "Uncategorized",
        domain,
        image: values.image.trim(),
      };

      if (editingBookmark) {
        onUpdate(bookmarkData);
      } else {
        onAdd({
          ...bookmarkData,
          id: Date.now(),
          isFavorite: false,
        });
      }

      onClose();
    },
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${
          isDarkMode ? "bg-slate-900" : "bg-white"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`sticky top-0 z-10 flex items-center justify-between border-b px-6 py-4 ${
            isDarkMode
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-slate-100"
          }`}
        >
          <h2
            className={`text-lg font-bold ${
              isDarkMode ? "text-white" : "text-slate-900"
            }`}
          >
            {editingBookmark ? "Edit Bookmark" : "Add Bookmark"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className={`rounded-lg p-2 transition ${
              isDarkMode
                ? "text-slate-400 hover:bg-slate-800"
                : "text-slate-400 hover:bg-slate-100"
            }`}
          >
            <FiX size={20} />
          </button>
        </div>

        <form
          onSubmit={formik.handleSubmit}
          className="p-6 space-y-4"
        >
          {/* URL */}
          <div>
            <label htmlFor="url" className={labelClass}>
              URL <span className="text-vault-danger">*</span>
            </label>

            <input
              id="url"
              type="url"
              name="url"
              required
              autoComplete="url"
              value={formik.values.url}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="https://example.com/article"
              className={inputClass}
            />
          </div>

          {/* Title */}
          <div>
            <label htmlFor="title" className={labelClass}>
              Title <span className="text-vault-danger">*</span>
            </label>

            <input
              id="title"
              type="text"
              name="title"
              required
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Page title"
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className={labelClass}>
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Short summary..."
              rows={3}
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* Cover Image URL */}
          <div>
            <label htmlFor="image" className={labelClass}>
              Cover Image URL
            </label>

            <div className="relative">
              <FiImage
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />

              <input
                id="image"
                type="url"
                name="image"
                value={formik.values.image}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="https://example.com/og-image.png"
                className={`${inputClass} pl-9`}
              />
            </div>

            {formik.values.image && (
              <div className="mt-3">
                <img
                  src={formik.values.image}
                  alt="Bookmark preview"
                  className="w-full h-36 object-cover rounded-lg border border-slate-200"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>

          {/* Collection */}
          <div>
            <label htmlFor="category" className={labelClass}>
              Collection
            </label>

            <select
              id="category"
              name="category"
              value={formik.values.category}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={inputClass}
            >
              <option value="">No collection</option>

              {availableCollections.map((collection) => (
                <option key={collection} value={collection}>
                  {collection}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className={labelClass}>
              Notes
            </label>

            <textarea
              id="notes"
              name="notes"
              value={formik.values.notes}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Personal notes or key takeaways..."
              rows={3}
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* Footer */}
          <div
            className={`flex justify-end gap-3 border-t pt-4 ${
              isDarkMode ? "border-slate-700" : "border-slate-100"
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                isDarkMode
                  ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                  : "border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50"
            >
              {editingBookmark ? "Update Bookmark" : "Save Bookmark"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBookmark;