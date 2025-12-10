import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';

const Hero = ({ movies }) => {
  const [featured, setFeatured] = useState(null);

  useEffect(() => {
    if (movies.length > 0) setFeatured(movies[Math.floor(Math.random() * movies.length)]);
  }, [movies]);

  if (!featured) return <div className="h-[70vh] bg-secondary animate-pulse"></div>;

  return (
    <div className="relative h-[80vh] w-full">
      <div className="absolute inset-0">
        <img src={featured.backdrop} alt={featured.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 pb-24">
        <div className="max-w-2xl animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">{featured.title}</h1>
          <p className="text-gray-300 text-lg mb-6 line-clamp-3">{featured.description}</p>
          <div className="flex gap-4">
            <Link to={`/movie/${featured.id}`} className="flex items-center gap-2 bg-accent hover:bg-red-600 text-white px-6 py-3 rounded-lg font-bold transition">
              <FaPlay /> Watch Now
            </Link>
            <Link to={`/movie/${featured.id}`} className="flex items-center gap-2 bg-gray-600/50 hover:bg-gray-600/70 backdrop-blur-md text-white px-6 py-3 rounded-lg font-bold transition">
              <FaInfoCircle /> More Info
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Hero;