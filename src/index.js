import { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import BlogList from "./blog";
import BlogPreview from "./blog_preview";
import "./index.css";

const supabaseUrl = "https://dpkhwzqdtwxdsymkmagb.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwa2h3enFkdHd4ZHN5bWttYWdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg0NjI5OTAsImV4cCI6MjA4NDAzODk5MH0.bqnZEUHa58zRqvdVGqRYE9syjyU-ow_psWsq9NbKQFo";
const supabase = createClient(supabaseUrl, supabaseKey);

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
    document.body.classList.toggle('dark');
  };

  return (
    <Router>
      <div className={`app-${theme}`}>
        <header>
          <Link to="/" className="logo">
            <img src='logo2.png' className="logo-img"/>
            M Blog
          </Link>
          <ul>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='https://majzoub-alsiddig.github.io/majzoub-link/'>Follow</Link></li>
            <li><Link className='theme-toggle' onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</Link></li>
          </ul>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<BlogList supabase={supabase} />} />
            <Route path="/blog/:id" element={<BlogPreview supabase={supabase} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
