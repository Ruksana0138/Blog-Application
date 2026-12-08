import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import { isSafeImageUrl } from "../utils/html";

const EMPTY_FORM = {
  title: "",
  content: "",
  author: "",
  image: "",
};

function getInitialForm(editBlog) {
  if (!editBlog) return EMPTY_FORM;
  return {
    id: editBlog.id,
    title: editBlog.title || "",
    content: editBlog.content || "",
    author: editBlog.author || "",
    image: editBlog.image || "",
    createdAt: editBlog.createdAt || new Date().toLocaleString(),
  };
}

export default function BlogForm({ addBlog, editBlog, updateBlog, onCancelEdit }) {
  const [form, setForm] = useState(() => getInitialForm(editBlog));
  const [error, setError] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: "Write your blog content...",
      }),
    ],
    content: editBlog?.content || "",
    onUpdate: ({ editor: ed }) => {
      setForm((prev) => ({
        ...prev,
        content: ed.getHTML(),
      }));
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = form.title.trim();
    const author = form.author.trim();
    const image = form.image.trim();
    const plainText = editor ? editor.getText().trim() : "";

    if (!title || !plainText || !author) {
      setError("Please provide a title, blog content, and author name.");
      return;
    }

    if (!isSafeImageUrl(image)) {
      setError("Image URL must start with https://, http://, or /.");
      return;
    }

    setError("");

    if (editBlog) {
      updateBlog({
        ...form,
        title,
        author,
        image,
        createdAt: form.createdAt || editBlog.createdAt || new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
      });
    } else {
      addBlog({
        title,
        content: form.content,
        author,
        image,
        createdAt: new Date().toLocaleString(),
      });
    }

    setForm(EMPTY_FORM);
    editor?.commands.clearContent();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-6 mb-8"
      noValidate
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-gray-700">
          {editBlog ? "Edit Blog" : "Create Blog"}
        </h2>
        {editBlog && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 underline"
          >
            Cancel Edit
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Blog Title"
          aria-label="Blog Title"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        {editor && (
          <div className="flex flex-wrap gap-2 border-b pb-2">
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`px-3 py-1 border rounded ${
                editor.isActive("bold") ? "bg-indigo-600 text-white" : ""
              }`}
            >
              Bold
            </button>

            <button
              type="button"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`px-3 py-1 border rounded ${
                editor.isActive("italic") ? "bg-indigo-600 text-white" : ""
              }`}
            >
              Italic
            </button>

            <button
              type="button"
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              className={`px-3 py-1 border rounded ${
                editor.isActive("underline") ? "bg-indigo-600 text-white" : ""
              }`}
            >
              Underline
            </button>

            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className={`px-3 py-1 border rounded ${
                editor.isActive("bulletList") ? "bg-indigo-600 text-white" : ""
              }`}
            >
              • List
            </button>

            <button
              type="button"
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              className={`px-3 py-1 border rounded ${
                editor.isActive("orderedList") ? "bg-indigo-600 text-white" : ""
              }`}
            >
              1. List
            </button>
          </div>
        )}

        <div className="border border-gray-300 rounded-lg min-h-[160px] focus-within:ring-2 focus-within:ring-indigo-400">
          <EditorContent editor={editor} />
        </div>

        <input
          type="text"
          placeholder="Author Name"
          aria-label="Author Name"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />

        <input
          type="url"
          placeholder="Image URL (optional)"
          aria-label="Image URL"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
      >
        {editBlog ? "Update Blog" : "Publish Blog"}
      </button>
    </form>
  );
}
