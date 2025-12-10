import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="block group relative rounded-lg overflow-hidden bg-secondary card-hover-effect">
      <div className="aspect-[2/3] overflow-hidden">
        <img 
          src={movie.poster} 
          alt={movie.title} 
          className="w-full h-full object-cover group-hover:opacity-80 transition"
          loading="lazy"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-lg font-bold text-white truncate">{movie.title}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-sm text-gray-300">{movie.year}</span>
          <div className="flex items-center text-yellow-400 gap-1">
            <FaStar size={12} />
            <span className="text-sm font-bold">{movie.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default MovieCard;