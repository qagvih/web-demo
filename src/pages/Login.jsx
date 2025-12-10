import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('User@1234');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f85718e1-fc6d-4954-bca0-f5eaf78e0842/ea44b42d-8af5-4d9b-8768-1914f4499246/US-en-20230918-popsignuptwoweeks-perspective_alpha_website_large.jpg')] bg-cover bg-no-repeat">
      <div className="bg-black/80 p-8 md:p-12 rounded-lg w-full max-w-md backdrop-blur-sm">
        <h2 className="text-3xl font-bold mb-8 text-white">Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full bg-[#333] p-4 rounded text-white outline-none focus:bg-[#444]"
              value={email} onChange={e => setEmail(e.target.value)} required
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-[#333] p-4 rounded text-white outline-none focus:bg-[#444]"
              value={password} onChange={e => setPassword(e.target.value)} required
            />
          </div>
          <button type="submit" className="w-full bg-accent hover:bg-red-700 text-white font-bold py-3 rounded transition">Sign In</button>
        </form>
        <div className="mt-6 text-gray-400">
          New to CineHub? <Link to="/register" className="text-white hover:underline">Sign up now</Link>
        </div>
        <div className="mt-4 text-sm text-gray-500">
          <p>Demo User: user@example.com / User@1234</p>
          <p>Demo Admin: admin@example.com / Admin@1234</p>
        </div>
      </div>
    </div>
  );
};
export default Login;