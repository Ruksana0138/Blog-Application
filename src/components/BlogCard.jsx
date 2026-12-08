import { Link } from "react-router-dom";
import { stripHtml } from "../utils/html";

export default function BlogCard({ blog, deleteBlog, setEditBlog }) {
  const previewText = stripHtml(blog.content);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-gray-800">{blog.title}</h3>

      <p className="text-gray-600 mt-2 line-clamp-2">{previewText}</p>

      <div className="text-sm text-gray-500 mt-4 space-y-1">
        <p>✍️ {blog.author}</p>
        <p>📅 {blog.createdAt}</p>
        {blog.updatedAt && <p>✏️ Updated: {blog.updatedAt}</p>}
      </div>

      <div className="flex flex-wrap gap-3 mt-5">
        <button
          type="button"
          onClick={() => setEditBlog(blog)}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => deleteBlog(blog.id)}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium"
        >
          Delete
        </button>

        <Link
          to={`/blog/${blog.id}`}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
