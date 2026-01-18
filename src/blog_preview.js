import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function BlogPreview({ supabase }) {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [nextBlog, setNextBlog] = useState(null);
  const [prevBlog, setPrevBlog] = useState(null);

  useEffect(() => {
    fetchBlog(id);
  }, [id]);

  async function fetchBlog(blogId) {
    const { data, error } = await supabase.from("blogs").select("*").eq("id", blogId).single();
    if (error) console.error(error);
    else {
      setBlog(data);
      console.log(data);
      fetchAdjacentBlogs(blogId);
    }
  }

  async function fetchAdjacentBlogs(blogId) {
    const { data } = await supabase.from("blogs").select("id, title").order("id");
    if (data) {
      const index = data.findIndex((b) => b.id === parseInt(blogId));
      setPrevBlog(data[index - 1] || null);
      setNextBlog(data[index + 1] || null);
    }
  }

  if (!blog) return <p className="Loading-message">Loading blog...</p>;

  return (
    <div className="blog-preview">
      <h2 className="blog-title">{blog.title}</h2>
      <p className="blog-content  blog-article">{blog.content}</p>
      <p className="blog-footer"><em>{new Date(blog.date).toDateString()}</em>  By: {blog.author}</p>

      <div className="navigation">
        {prevBlog && <Link to={`/blog/${prevBlog.id}`} className="nav-button">Read Prevous blog</Link>}
        {' '}
        {nextBlog && <Link to={`/blog/${nextBlog.id}`} className="nav-button">Read Next Blog</Link>}
      </div>
    </div>
  );
}

export default BlogPreview;
