import { useState, useEffect } from 'react';
import { api } from '../services/mockApi';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const CommentSection = ({ movieId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    api.getComments(movieId).then(setComments);
  }, [movieId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (!user) return toast.error("Login to comment");

    const newComment = await api.addComment(movieId, user.id, user.name, text);
    setComments([newComment, ...comments]);
    setText('');
    toast.success("Comment added!");
  };

  return (
    <div className="mt-10 max-w-3xl">
      <h3 className="text-2xl font-bold mb-6">Comments</h3>
      
      {user ? (
        <form onSubmit={handleSubmit} className="mb-8 flex gap-4">
          <input 
            type="text" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..." 
            className="flex-1 bg-secondary border border-gray-700 rounded-lg p-3 text-white focus:border-accent outline-none"
          />
          <button type="submit" className="bg-highlight text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-600">Post</button>
        </form>
      ) : (
        <p className="text-gray-400 mb-6">Please log in to leave a comment.</p>
      )}

      <div className="space-y-4">
        {comments.map(c => (
          <div key={c.id} className="bg-secondary p-4 rounded-lg">
            <div className="flex justify-between mb-2">
              <span className="font-bold text-accent">{c.userName}</span>
              <span className="text-xs text-gray-500">{new Date(c.date).toLocaleDateString()}</span>
            </div>
            <p className="text-gray-300">{c.text}</p>
          </div>
        ))}
        {comments.length === 0 && <p className="text-gray-500 italic">No comments yet.</p>}
      </div>
    </div>
  );
};
export default CommentSection;