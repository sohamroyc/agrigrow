import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { communityAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Users, ThumbsUp, MessageCircle, Share2, Image, Send, Bot, Plus, X } from 'lucide-react';

const PostCard = ({ post, onLike, onComment }) => {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submitComment = async () => {
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      await onComment(post._id, comment);
      setComment('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Author */}
      <div className="flex items-center gap-3 p-4 pb-3">
        <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-bold text-sm flex-shrink-0">
          {post.author?.name?.charAt(0)?.toUpperCase() || '?'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-900 text-sm">{post.author?.name || 'Unknown'}</p>
          <p className="text-xs text-gray-400">{post.author?.location?.state || 'Farmer'} • {new Date(post.createdAt).toLocaleDateString('en-IN')}</p>
        </div>
        {/* AI Tags */}
        <div className="flex gap-1.5 flex-wrap justify-end">
          {post.aiTags?.slice(0, 2).map((tag, i) => (
            <span key={i} className="text-[10px] font-bold px-2 py-0.5 bg-green-50 text-green-700 rounded-full border border-green-100">{tag}</span>
          ))}
        </div>
      </div>

      {/* Text */}
      {post.text && <p className="px-4 pb-3 text-gray-800 text-sm leading-relaxed">{post.text}</p>}

      {/* Image */}
      {post.imageUrl && (
        <img src={post.imageUrl} alt="Post" className="w-full max-h-96 object-cover" />
      )}

      {/* AI Insight */}
      {post.aiInsight && (
        <div className="mx-4 my-3 p-3 bg-green-50 rounded-xl border border-green-100 flex items-start gap-2">
          <div className="w-7 h-7 rounded-full bg-green-700 flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-lime-300" />
          </div>
          <div>
            <p className="text-xs font-bold text-green-700 mb-0.5">AgriGrow AI Insight</p>
            <p className="text-xs text-gray-700">{post.aiInsight}</p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-4">
        <button onClick={() => onLike(post._id)} className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-green-700 transition-colors">
          <ThumbsUp className="w-4 h-4" /> {post.likes?.length || 0}
        </button>
        <button onClick={() => setShowComments(p => !p)} className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors">
          <MessageCircle className="w-4 h-4" /> {post.comments?.length || 0}
        </button>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-purple-600 ml-auto transition-colors">
          <Share2 className="w-4 h-4" /> Share
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="border-t border-gray-100 p-4 space-y-3">
          {post.comments?.slice(-5).map((c, i) => (
            <div key={i} className="flex gap-2">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 flex-shrink-0">
                {c.author?.name?.charAt(0)?.toUpperCase() || '?'}
              </div>
              <div className="bg-gray-50 rounded-xl px-3 py-2 flex-1">
                <p className="text-xs font-bold text-gray-700">{c.author?.name}</p>
                <p className="text-xs text-gray-600 mt-0.5">{c.text}</p>
              </div>
            </div>
          ))}
          <div className="flex gap-2 mt-2">
            <input value={comment} onChange={e => setComment(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && submitComment()}
              placeholder="Add a comment..." className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-green-500" />
            <button onClick={submitComment} disabled={submitting || !comment.trim()}
              className="w-9 h-9 rounded-xl bg-green-700 text-white flex items-center justify-center disabled:opacity-50">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CreatePostModal = ({ onClose, onPost }) => {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!text.trim() && !file) return toast.error('Add text or an image');
    setLoading(true);
    try {
      const fd = new FormData();
      if (text) fd.append('text', text);
      if (file) fd.append('image', file);
      const { data } = await communityAPI.createPost(fd);
      onPost(data.post);
      toast.success('Post shared!');
      onClose();
    } catch {
      toast.error('Could not share post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-gray-900">Share with Community</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
        </div>
        <textarea value={text} onChange={e => setText(e.target.value)}
          placeholder="Share a farming tip, question, or observation..."
          rows={4}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none mb-4" />
        {file && (
          <div className="relative mb-4">
            <img src={URL.createObjectURL(file)} alt="Preview" className="w-full h-40 object-cover rounded-xl" />
            <button onClick={() => setFile(null)} className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1">
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
        <div className="flex gap-3">
          <label className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 text-sm font-medium text-gray-600">
            <Image className="w-4 h-4" /> Add Photo
            <input type="file" accept="image/*" className="hidden" onChange={e => setFile(e.target.files[0])} />
          </label>
          <button onClick={submit} disabled={loading}
            className="flex-1 py-2.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl transition-colors disabled:opacity-60">
            {loading ? 'Posting...' : 'Post to Community'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function CommunityPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  const loadFeed = useCallback(async () => {
    try {
      const { data } = await communityAPI.getFeed();
      setPosts(data.posts || []);
    } catch {
      // Use mock posts when backend is offline
      setPosts([
        {
          _id: 'mock1',
          author: { name: 'Suresh Patil', location: { state: 'Maharashtra' } },
          text: 'Is this wheat rust? Seeing orange spots on my crop. Should I spray something immediately?',
          imageUrl: 'https://images.unsplash.com/photo-1598132915720-3376e3cc7fa7?auto=format&fit=crop&w=800&q=80',
          likes: ['a', 'b', 'c', 'd'],
          comments: [{ author: { name: 'AgriHelper' }, text: 'Yes, looks like leaf rust. Spray Propiconazole immediately!' }],
          aiTags: ['Disease Alert'],
          aiInsight: 'Image analysis suggests Leaf Rust (Puccinia triticina). Recommend Propiconazole 25 EC at 200ml/acre. Act within 48 hours.',
          createdAt: new Date().toISOString(),
        },
        {
          _id: 'mock2',
          author: { name: 'Kamla Devi', location: { state: 'Uttar Pradesh' } },
          text: 'PM-KISAN installment received today! Very happy. Applied through the app and it was so easy.',
          likes: ['a', 'b', 'c', 'd', 'e', 'f'],
          comments: [],
          aiTags: ['Government Scheme'],
          createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadFeed(); }, [loadFeed]);

  const handleLike = async (id) => {
    try {
      await communityAPI.likePost(id);
      setPosts(prev => prev.map(p => {
        if (p._id !== id) return p;
        const liked = p.likes?.includes('current');
        return { ...p, likes: liked ? p.likes.filter(l => l !== 'current') : [...(p.likes || []), 'current'] };
      }));
    } catch {}
  };

  const handleComment = async (id, text) => {
    try {
      const { data } = await communityAPI.addComment(id, text);
      setPosts(prev => prev.map(p =>
        p._id === id ? { ...p, comments: [...(p.comments || []), data.comment] } : p
      ));
    } catch { toast.error('Could not post comment'); }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          Farmer Community
        </h1>
        <button onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-md shadow-green-200">
          <Plus className="w-4 h-4" /> Post
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map(i => <div key={i} className="skeleton h-64 rounded-2xl" />)}
        </div>
      ) : (
        <div className="space-y-5">
          {posts.map(post => (
            <PostCard key={post._id} post={post} onLike={handleLike} onComment={handleComment} />
          ))}
          {posts.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="font-medium">No posts yet. Be the first to share!</p>
            </div>
          )}
        </div>
      )}

      {showCreate && (
        <CreatePostModal
          onClose={() => setShowCreate(false)}
          onPost={(post) => setPosts(prev => [post, ...prev])}
        />
      )}
    </div>
  );
}
