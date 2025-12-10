import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      toast.success("Account created! Please login.");
      navigate('/login');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="bg-secondary p-8 md:p-12 rounded-lg w-full max-w-md border border-gray-800">
        <h2 className="text-3xl font-bold mb-8 text-white">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="text" placeholder="Full Name" className="w-full bg-primary p-4 rounded text-white border border-gray-700" value={name} onChange={e => setName(e.target.value)} required />
          <input type="email" placeholder="Email" className="w-full bg-primary p-4 rounded text-white border border-gray-700" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" className="w-full bg-primary p-4 rounded text-white border border-gray-700" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="w-full bg-highlight hover:bg-blue-600 text-white font-bold py-3 rounded transition">Sign Up</button>
        </form>
        <div className="mt-6 text-gray-400">
          Already have an account? <Link to="/login" className="text-highlight hover:underline">Login</Link>
        </div>
      </div>
    </div>
  );
};
export default Register;