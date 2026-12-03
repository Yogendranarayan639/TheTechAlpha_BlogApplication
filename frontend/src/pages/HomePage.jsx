import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, User as UserIcon } from 'lucide-react';
import api from '../api';

const CATEGORIES = ['All', 'Technology', 'Web Dev', 'Career', 'Tutorial', 'Design'];

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      const res = await api.get('/posts', { params });
      setPosts(res.data);
    } catch (err) {
      console.error('Failed to fetch posts', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchPosts, 200);
    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div className="container main-content">
      <section className="hero">
        <h1>Stories, Tutorials & Engineering Notes</h1>
        <p>
          A full-stack MERN blogging platform built for The Tech Alpha Consultancy Services.
          Sign in to publish, edit, and manage your articles.
        </p>
      </section>

      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search articles by title, content, or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p style={{ color: 'var(--muted)' }}>Loading posts...</p>
      ) : posts.length === 0 ? (
        <div className="empty-state">
          <h3>No blog posts found</h3>
          <p style={{ marginTop: 8 }}>Be the first to publish an article!</p>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <Link to={`/posts/${post._id}`} key={post._id} className="card">
              {post.coverImage && (
                <img src={post.coverImage} alt={post.title} className="card-cover" />
              )}
              <div className="card-body">
                <div className="card-meta">
                  <span className="badge">{post.category || 'Technology'}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Calendar size={13} />
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="card-title">{post.title}</h2>
                <p className="card-summary">
                  {post.summary || post.content?.slice(0, 120) + '...'}
                </p>
                <div className="card-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <UserIcon size={14} />
                    {post.authorName}
                  </span>
                  <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Read more →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
