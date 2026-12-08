import { useState, useEffect } from "react";
import BlogForm from "../components/BlogForm";
import BlogList from "../components/BlogList";

const SAMPLE_BLOGS = [
  {
    id: 1735689600001,
    title: "Building Modular React Components at Scale",
    author: "Ruksana B",
    image: "",
    createdAt: "1/1/2026, 10:00:00 AM",
    content:
      "<p>Breaking interfaces into focused, composable React components improves testability and keeps state predictable. Pair clean component boundaries with <strong>React Query</strong> or <strong>Redux</strong> for maintainable apps.</p><ul><li>Keep presentation separate from side effects</li><li>Validate props and edge states early</li><li>Cover critical user flows with React Testing Library</li></ul>",
  },
  {
    id: 1735776000002,
    title: "Optimizing Frontend Performance in Single-Page Apps",
    author: "Ruksana B",
    image: "",
    createdAt: "1/2/2026, 11:30:00 AM",
    content:
      "<p>Fast initial loads and smooth interactions start with route-level code splitting, lazy loading heavy views, and avoiding unnecessary re-renders.</p>",
  },
];

function loadInitialBlogs() {
  try {
    const raw = localStorage.getItem("blogs");
    if (raw === null) return SAMPLE_BLOGS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SAMPLE_BLOGS;
  } catch {
    return SAMPLE_BLOGS;
  }
}

export default function Home() {
  const [blogs, setBlogs] = useState(loadInitialBlogs);
  const [editBlog, setEditBlog] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("blogs", JSON.stringify(blogs));
    } catch {
      // Ignore storage quota errors
    }
  }, [blogs]);

  const addBlog = (blog) => {
    setBlogs((prev) => [{ id: Date.now(), ...blog }, ...prev]);
  };

  const updateBlog = (updated) => {
    setBlogs((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    setEditBlog(null);
  };

  const deleteBlog = (id) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    setEditBlog((prev) => (prev?.id === id ? null : prev));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredBlogs = normalizedQuery
    ? blogs.filter(
        (b) =>
          b.title.toLowerCase().includes(normalizedQuery) ||
          b.author.toLowerCase().includes(normalizedQuery)
      )
    : blogs;

  return (
    <div className="max-w-4xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
        Blog Application
      </h1>

      <BlogForm
        key={editBlog?.id ?? "new"}
        addBlog={addBlog}
        editBlog={editBlog}
        updateBlog={updateBlog}
        onCancelEdit={() => setEditBlog(null)}
      />

      <div className="mb-4">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search posts by title or author..."
          aria-label="Search posts by title or author"
          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <BlogList
        blogs={filteredBlogs}
        deleteBlog={deleteBlog}
        setEditBlog={setEditBlog}
      />
    </div>
  );
}
