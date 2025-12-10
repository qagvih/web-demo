import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/mockApi';
import MovieCard from '../components/MovieCard';

const Profile = () => {
  const { user } = useAuth();
  const [watchlistMovies, setWatchlistMovies] = useState([]);

  useEffect(() => {
    const fetchWatchlist = async () => {
      if (user && user.watchlist.length > 0) {
        const allMovies = await api.getMovies();
        const filtered = allMovies.filter(m => user.watchlist.includes(m.id));
        setWatchlistMovies(filtered);
      } else {
        setWatchlistMovies([]);
      }
    };
    fetchWatchlist();
  }, [user]);

  return (
    <div className="min-h-screen pt-24 container mx-auto px-4">
      <div className="bg-secondary p-8 rounded-xl flex items-center gap-6 mb-10">
        <div className="w-20 h-20 bg-highlight rounded-full flex items-center justify-center text-3xl font-bold text-white">
          {user?.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{user?.name}</h2>
          <p className="text-gray-400">{user?.email}</p>
          <span className="inline-block mt-2 text-xs bg-gray-700 px-2 py-1 rounded uppercase">{user?.role}</span>
        </div>
      </div>

      <h3 className="text-2xl font-bold mb-6 border-l-4 border-accent pl-3">My Watchlist</h3>
      {watchlistMovies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {watchlistMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      ) : (
        <p className="text-gray-500">Your watchlist is empty.</p>
      )}
    </div>
  );
};
export default Profile;