import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, User as UserIcon } from 'lucide-react';
import api from '../api';
import { useAuth } from '../AuthContext';

export default function PostDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch(() => setError('Post not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this blog post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete post');
    }
  };

  if (loading) return <div className="container main-content">Loading post...</div>;
  if (error || !post) return <div className="container main-content">{error || 'Not found'}</div>;

  const isAuthor = user && user.id === post.author;

  return (
    <div className="container main-content">
      <article className="post-detail">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Link to="/" className="btn btn-outline">
            <ArrowLeft size={16} /> Back to Feed
          </Link>
          {isAuthor && (
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to={`/edit/${post._id}`} className="btn btn-outline">
                <Edit size={16} /> Edit
              </Link>
              <button onClick={handleDelete} className="btn btn-danger">
                <Trash2 size={16} /> Delete
              </button>
            </div>
          )}
        </div>

        <span className="badge">{post.category}</span>
        <h1 style={{ fontSize: '2rem', marginTop: 12, marginBottom: 10 }}>{post.title}</h1>

        <div style={{ display: 'flex', gap: 18, color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 16 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <UserIcon size={15} /> {post.authorName}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Calendar size={15} /> {new Date(post.createdAt).toLocaleString()}
          </span>
        </div>

        {post.coverImage && (
          <img src={post.coverImage} alt={post.title} className="post-detail-cover" />
        )}

        <div className="post-content">{post.content}</div>

        {post.tags && post.tags.length > 0 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 28 }}>
            {post.tags.map((tag, idx) => (
              <span key={idx} className="pill">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
