export const initialMovies = [
  {
    id: "m1",
    title: "Inception",
    year: 2010,
    genres: ["Sci-Fi", "Action"],
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster: "images\poster1.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    videoUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
    rating: 8.8
  },
  {
    id: "m2",
    title: "The Dark Knight",
    year: 2008,
    genres: ["Action", "Drama"],
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
    videoUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
    rating: 9.0
  },
  {
    id: "m3",
    title: "Interstellar",
    year: 2014,
    genres: ["Sci-Fi", "Adventure"],
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniL6C8z1dY4uvReqETvjnZ.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xJHokMBLkbke0um54U7XvCpGW2x.jpg",
    videoUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
    rating: 8.6
  },
  {
    id: "m4",
    title: "Dune: Part Two",
    year: 2024,
    genres: ["Sci-Fi", "Adventure"],
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    videoUrl: "https://www.youtube.com/embed/Way9Dexny3w",
    rating: 8.5
  },
  {
    id: "m5",
    title: "Oppenheimer",
    year: 2023,
    genres: ["Drama", "History"],
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    videoUrl: "https://www.youtube.com/embed/uYPbbksJxIg",
    rating: 8.9
  }
];

export const initialUsers = [
  {
    id: "u1",
    name: "Admin User",
    email: "admin@example.com",
    password: "hashed_Admin@1234", // Simple simulation
    role: "admin",
    watchlist: []
  },
  {
    id: "u2",
    name: "Regular User",
    email: "user@example.com",
    password: "hashed_User@1234",
    role: "user",
    watchlist: []
  }
];