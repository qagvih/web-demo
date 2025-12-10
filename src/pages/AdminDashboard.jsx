import { useState } from 'react';
import { api } from '../services/mockApi';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [form, setForm] = useState({
    title: '', year: '', genres: '', description: '', poster: '', backdrop: '', videoUrl: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newMovie = {
        ...form,
        year: parseInt(form.year),
        genres: form.genres.split(',').map(g => g.trim()),
        rating: 0
      };
      await api.createMovie(newMovie);
      toast.success("Movie added successfully!");
      setForm({ title: '', year: '', genres: '', description: '', poster: '', backdrop: '', videoUrl: '' });
    } catch (error) {
      toast.error("Failed to add movie");
    }
  };

  return (
    <div className="min-h-screen pt-24 container mx-auto px-4">
      <h1 className="text-3xl font-bold mb-8 text-highlight">Admin Dashboard</h1>
      
      <div className="bg-secondary p-8 rounded-xl max-w-2xl">
        <h2 className="text-xl font-bold mb-6">Add New Movie</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required className="w-full bg-primary border border-gray-700 p-3 rounded text-white" placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          <div className="grid grid-cols-2 gap-4">
            <input required type="number" className="w-full bg-primary border border-gray-700 p-3 rounded text-white" placeholder="Year" value={form.year} onChange={e => setForm({...form, year: e.target.value})} />
            <input required className="w-full bg-primary border border-gray-700 p-3 rounded text-white" placeholder="Genres (comma separated)" value={form.genres} onChange={e => setForm({...form, genres: e.target.value})} />
          </div>
          <textarea required className="w-full bg-primary border border-gray-700 p-3 rounded text-white h-32" placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})}></textarea>
          <input required className="w-full bg-primary border border-gray-700 p-3 rounded text-white" placeholder="Poster URL" value={form.poster} onChange={e => setForm({...form, poster: e.target.value})} />
          <input required className="w-full bg-primary border border-gray-700 p-3 rounded text-white" placeholder="Backdrop URL (Optional)" value={form.backdrop} onChange={e => setForm({...form, backdrop: e.target.value})} />
          <input required className="w-full bg-primary border border-gray-700 p-3 rounded text-white" placeholder="Video/Trailer URL (Embed Link)" value={form.videoUrl} onChange={e => setForm({...form, videoUrl: e.target.value})} />
          
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded transition">Add Movie</button>
        </form>
      </div>
    </div>
  );
};
export default AdminDashboard;