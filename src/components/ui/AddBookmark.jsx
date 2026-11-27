import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  FiX,
  FiLink,
  FiImage,
  FiStar,
  FiLoader,
} from "react-icons/fi";

function AddBookmark({
  onClose,
  onAdd,
  editingBookmark,
  onUpdate,
  collections = [],
  isDarkMode = false,
}) {
  const [isFetching, setIsFetching] = useState(false);
  const [previewError, setPreviewError] = useState("");

  const currentCategory = editingBookmark?.category || "";

  const availableCollections = [
    ...collections,
    ...(currentCategory && !collections.includes(currentCategory)
      ? [currentCategory]
      : []),
  ];

  const inputClass = `w-full rounded-lg border px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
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

    validationSchema: Yup.object({
      url: Yup.string()
        .url("Enter a valid URL")
        .required("URL is required"),

      title: Yup.string().required("Title is required"),

      description: Yup.string(),

      image: Yup.string().url("Enter a valid image URL").nullable(),

      category: Yup.string(),

      notes: Yup.string(),
    }),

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

  // Fetch website preview
  const handleFetchPreview = async () => {
    const urlError = await formik.validateField("url");

    if (!formik.values.url || urlError) {
      formik.setFieldTouched("url", true);
      return;
    }

    try {
      setIsFetching(true);
      setPreviewError("");

      const response = await fetch(
        `https://api.microlink.io/?url=${encodeURIComponent(
          formik.values.url
        )}`
      );

      if (!response.ok) {
        throw new Error("Could not fetch website preview.");
      }

      const result = await response.json();

      if (result.status !== "success" || !result.data) {
        throw new Error("Preview information is unavailable.");
      }

      const data = result.data;

      if (data.title) {
        formik.setFieldValue("title", data.title);
      }

      if (data.description) {
        formik.setFieldValue("description", data.description);
      }

      if (data.image?.url) {
        formik.setFieldValue("image", data.image.url);
      }

      if (!data.title && !data.description && !data.image?.url) {
        setPreviewError("No preview information was found.");
      }
    } catch (error) {
      console.error("Preview error:", error);
      setPreviewError(
        "Couldn't fetch preview. You can enter the details manually."
      );
    } finally {
      setIsFetching(false);
    }
  };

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
            className={`rounded-lg p-2 transition ${
              isDarkMode
                ? "text-slate-400 hover:bg-slate-800"
                : "text-slate-400 hover:bg-slate-100"
            }`}
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={formik.handleSubmit} className="p-6 space-y-4">
          {/* URL + Fetch Preview */}
          <div>
            <label className={labelClass}>
              URL <span className="text-red-500">*</span>
            </label>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <FiLink
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />

                <input
                  type="url"
                  name="url"
                  value={formik.values.url}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="https://example.com/article"
                  className={`${inputClass} pl-9`}
                />
              </div>

              <button
                type="button"
                onClick={handleFetchPreview}
                disabled={isFetching}
                className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-medium transition disabled:opacity-50 ${
                  isDarkMode
                    ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {isFetching ? (
                  <FiLoader className="animate-spin" />
                ) : (
                  <FiStar className="text-amber-500" />
                )}

                {isFetching ? "Fetching..." : "Fetch Preview"}
              </button>
            </div>

            {formik.touched.url && formik.errors.url && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.url}
              </p>
            )}

            {previewError && (
              <p className="text-amber-500 text-xs mt-2">
                {previewError}
              </p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className={labelClass}>
              Title <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Page title"
              className={inputClass}
            />

            {formik.touched.title && formik.errors.title && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>Description</label>

            <textarea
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
            <label className={labelClass}>Cover Image URL</label>

            <div className="relative">
              <FiImage
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />

              <input
                type="url"
                name="image"
                value={formik.values.image}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="https://example.com/og-image.png"
                className={`${inputClass} pl-9`}
              />
            </div>

            {formik.touched.image && formik.errors.image && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.image}
              </p>
            )}

            {formik.values.image && !formik.errors.image && (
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
            <label className={labelClass}>Collection</label>

            <select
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
            <label className={labelClass}>Notes</label>

            <textarea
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