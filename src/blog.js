import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BlogList({ supabase }) {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    const { data, error } = await supabase
      .from("blogs")
      .select("id, title, intro, author, date")
      .order("date", { ascending: false });

    if (error) console.error(error);
    else setBlogs(data);
  }


  if (!blogs) return (<p className="loading-message">Loading...</p>);

  return (
    <div className="blog-container">
      {blogs.map((blog) => (
        <div key={blog.id} className="blog-card">
          <Link to={`/blog/${blog.id}`}>
            <h2 className="blog-title">{blog.title}</h2>
            <p className="blog-intro">{blog.intro}</p>
            <p className="blog-footer">
              By: {blog.author} | {new Date(blog.date).toDateString()}
            </p>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default BlogList;
