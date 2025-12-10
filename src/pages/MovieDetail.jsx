import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/mockApi';
import { useAuth } from '../context/AuthContext';
import { FaPlay, FaPlus, FaCheck, FaStar } from 'react-icons/fa';
import VideoModal from '../components/VideoModal';
import CommentSection from '../components/CommentSection';
import { toast } from 'react-toastify';

const MovieDetail = () => {
  const { id } = useParams();
  const { user, updateUserWatchlist } = useAuth();
  const [movie, setMovie] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);

  useEffect(() => {
    api.getMovieById(id).then(setMovie);
  }, [id]);

  useEffect(() => {
    if (user && movie) {
      setInWatchlist(user.watchlist.includes(movie.id));
    }
  }, [user, movie]);

  const handleWatchlist = async () => {
    if (!user) return toast.error("Login to use watchlist");
    const updatedWatchlist = await api.toggleWatchlist(user.id, movie.id);
    updateUserWatchlist(updatedWatchlist);
    setInWatchlist(!inWatchlist);
    toast.success(inWatchlist ? "Removed from watchlist" : "Added to watchlist");
  };

  if (!movie) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-primary pb-20">
      {/* Backdrop */}
      <div className="h-[60vh] relative">
        <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="w-full md:w-1/4 flex-shrink-0">
            <img src={movie.poster} alt={movie.title} className="w-full rounded-xl shadow-2xl border-4 border-secondary" />
          </div>

          {/* Info */}
          <div className="flex-1 pt-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{movie.title}</h1>
            <div className="flex items-center gap-4 text-gray-400 mb-6">
              <span>{movie.year}</span>
              <span>•</span>
              <div className="flex gap-2">{movie.genres.map(g => <span key={g} className="bg-secondary px-2 py-1 rounded text-xs border border-gray-700">{g}</span>)}</div>
              <span>•</span>
              <div className="flex items-center gap-1 text-yellow-400"><FaStar /> {movie.rating}</div>
            </div>

            <p className="text-lg text-gray-300 mb-8 leading-relaxed">{movie.description}</p>

            <div className="flex gap-4 mb-10">
              <button 
                onClick={() => setIsPlaying(true)}
                className="flex items-center gap-2 bg-accent hover:bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg transition shadow-lg shadow-red-900/20"
              >
                <FaPlay /> Play Trailer
              </button>
              <button 
                onClick={handleWatchlist}
                className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-lg transition border ${inWatchlist ? 'bg-green-600 border-green-600 text-white' : 'border-gray-500 hover:bg-gray-800 text-white'}`}
              >
                {inWatchlist ? <><FaCheck /> Added</> : <><FaPlus /> Watchlist</>}
              </button>
            </div>

            <CommentSection movieId={movie.id} />
          </div>
        </div>
      </div>

      {isPlaying && <VideoModal url={movie.videoUrl} onClose={() => setIsPlaying(false)} />}
    </div>
  );
};
export default MovieDetail;