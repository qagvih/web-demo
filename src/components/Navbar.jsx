import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSearch, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/95 backdrop-blur-md shadow-lg' : 'bg-gradient-to-b from-primary to-transparent'}`}>
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-3xl font-heading font-bold text-accent tracking-wider">CINE<span className="text-white">HUB</span></Link>
        
        <div className="flex items-center gap-6">
          <Link to="/" className="text-textMain hover:text-accent transition hidden md:block">Home</Link>
          {user && <Link to="/profile" className="text-textMain hover:text-accent transition hidden md:block">Watchlist</Link>}
          {user?.role === 'admin' && <Link to="/admin" className="text-highlight hover:text-blue-300 transition font-semibold">Admin Panel</Link>}
          
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium hidden md:block">Hi, {user.name}</span>
              <button onClick={handleLogout} className="text-textMain hover:text-accent"><FaSignOutAlt size={20}/></button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-textMain hover:text-accent">Login</Link>
              <Link to="/register" className="bg-accent px-4 py-1.5 rounded-md text-white font-medium hover:bg-red-600 transition">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;