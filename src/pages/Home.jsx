import { useState, useEffect } from 'react';
import { api } from '../services/mockApi';
import Hero from '../components/Hero';
import MovieCard from '../components/MovieCard';
import { FaSearch } from 'react-icons/fa';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');

  useEffect(() => {
    api.getMovies().then(data => {
      setMovies(data);
      setFiltered(data);
    });
  }, []);

  useEffect(() => {
    let result = movies;
    if (genre !== 'All') {
      result = result.filter(m => m.genres.includes(genre));
    }
    if (search) {
      result = result.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
    }
    setFiltered(result);
  }, [search, genre, movies]);

  const allGenres = ['All', ...new Set(movies.flatMap(m => m.genres))];

  return (
    <div className="min-h-screen pb-20">
      <Hero movies={movies} />
      
      <div className="container mx-auto px-4 -mt-12 relative z-10">
        <div className="bg-secondary p-6 rounded-xl shadow-xl mb-10 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search movies..." 
              className="w-full bg-primary border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:border-accent outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            className="bg-primary border border-gray-700 rounded-lg px-4 py-3 text-white outline-none w-full md:w-auto cursor-pointer"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            {allGenres.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <h2 className="text-2xl font-bold mb-6 border-l-4 border-accent pl-3">Trending Now</h2>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filtered.map(movie => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">No movies found</div>
        )}
      </div>
    </div>
  );
};
export default Home;