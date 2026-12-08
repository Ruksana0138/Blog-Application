import { useParams, Link } from "react-router-dom";
import { isSafeImageUrl, sanitizeHtml } from "../utils/html";

export default function BlogDetail() {
  const { id } = useParams();

  let blogs = [];
  try {
    const parsed = JSON.parse(localStorage.getItem("blogs"));
    if (Array.isArray(parsed)) blogs = parsed;
  } catch {
    blogs = [];
  }

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto px-4 text-center mt-10">
        <p className="text-gray-600 mb-4">Blog not found.</p>
        <Link
          to="/"
          className="inline-block px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
        >
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  const safeContent = sanitizeHtml(blog.content);
  const safeImage = isSafeImageUrl(blog.image) ? blog.image : "";

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
      <div className="flex flex-wrap justify-between items-center gap-2 text-sm text-gray-500 mb-4">
        <div>✍️ {blog.author}</div>
        <div className="text-right">
          {blog.createdAt && <p>📅 {blog.createdAt}</p>}
          {blog.updatedAt && <p>✏️ Updated: {blog.updatedAt}</p>}
        </div>
      </div>

      <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
        {blog.title}
      </h1>

      {safeImage && (
        <img
          src={safeImage}
          alt={blog.title}
          className="w-full h-72 object-cover rounded-lg mb-6"
        />
      )}

      <div
        className="prose max-w-none mt-6 text-gray-800"
        dangerouslySetInnerHTML={{ __html: safeContent }}
      />

      <Link
        to="/"
        className="inline-block mt-8 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
      >
        ← Back to Blogs
      </Link>
    </div>
  );
}
