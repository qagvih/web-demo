import { v4 as uuidv4 } from 'uuid';
import { initialMovies, initialUsers } from '../data/initialData';

// Helper to simulate delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Initialize LocalStorage if empty
const initializeDB = () => {
  if (!localStorage.getItem('cinehub_movies')) {
    localStorage.setItem('cinehub_movies', JSON.stringify(initialMovies));
  }
  if (!localStorage.getItem('cinehub_users')) {
    localStorage.setItem('cinehub_users', JSON.stringify(initialUsers));
  }
  if (!localStorage.getItem('cinehub_comments')) {
    localStorage.setItem('cinehub_comments', JSON.stringify([]));
  }
};

initializeDB();

export const api = {
  // AUTH
  login: async (email, password) => {
    await delay(500);
    const users = JSON.parse(localStorage.getItem('cinehub_users'));
    // In real app: bcrypt.compareSync(password, user.password)
    // Here: simple string check for demo (assuming seeded passwords are used directly)
    const user = users.find(u => u.email === email && (u.password === `hashed_${password}` || u.password === password));
    
    if (!user) throw new Error("Invalid credentials");
    
    const token = `fake-jwt-token-${user.id}`;
    const { password: _, ...userWithoutPass } = user;
    return { user: userWithoutPass, token };
  },

  register: async (name, email, password) => {
    await delay(500);
    const users = JSON.parse(localStorage.getItem('cinehub_users'));
    if (users.find(u => u.email === email)) throw new Error("Email already exists");

    const newUser = {
      id: uuidv4(),
      name,
      email,
      password: `hashed_${password}`,
      role: 'user',
      watchlist: []
    };
    users.push(newUser);
    localStorage.setItem('cinehub_users', JSON.stringify(users));
    return newUser;
  },

  // MOVIES
  getMovies: async () => {
    await delay(300);
    return JSON.parse(localStorage.getItem('cinehub_movies'));
  },

  getMovieById: async (id) => {
    await delay(200);
    const movies = JSON.parse(localStorage.getItem('cinehub_movies'));
    return movies.find(m => m.id === id);
  },

  createMovie: async (movieData) => {
    await delay(500);
    const movies = JSON.parse(localStorage.getItem('cinehub_movies'));
    const newMovie = { ...movieData, id: uuidv4(), rating: 0 };
    movies.unshift(newMovie); // Add to top
    localStorage.setItem('cinehub_movies', JSON.stringify(movies));
    return newMovie;
  },

  // WATCHLIST
  toggleWatchlist: async (userId, movieId) => {
    const users = JSON.parse(localStorage.getItem('cinehub_users'));
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) return;

    const user = users[userIndex];
    if (user.watchlist.includes(movieId)) {
      user.watchlist = user.watchlist.filter(id => id !== movieId);
    } else {
      user.watchlist.push(movieId);
    }
    users[userIndex] = user;
    localStorage.setItem('cinehub_users', JSON.stringify(users));
    return user.watchlist;
  },

  // COMMENTS
  getComments: async (movieId) => {
    const comments = JSON.parse(localStorage.getItem('cinehub_comments'));
    return comments.filter(c => c.movieId === movieId).sort((a,b) => new Date(b.date) - new Date(a.date));
  },

  addComment: async (movieId, userId, userName, text) => {
    const comments = JSON.parse(localStorage.getItem('cinehub_comments'));
    const newComment = {
      id: uuidv4(),
      movieId,
      userId,
      userName,
      text,
      date: new Date().toISOString()
    };
    comments.push(newComment);
    localStorage.setItem('cinehub_comments', JSON.stringify(comments));
    return newComment;
  }
};