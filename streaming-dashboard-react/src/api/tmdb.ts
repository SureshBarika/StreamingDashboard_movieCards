const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE = 'https://api.themoviedb.org/3';

async function fetchJSON(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Network response was not ok');
  return res.json();
}

export async function getPopular(page = 1) {
  return fetchJSON(`${BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`);
}

export async function getNowPlaying(page = 1) {
  return fetchJSON(`${BASE}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=${page}`);
}

export async function getTopRated(page = 1) {
  return fetchJSON(`${BASE}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`);
}

export async function getMovieById(id: string) {
  return fetchJSON(`${BASE}/movie/${id}?api_key=${API_KEY}&language=en-US`);
}

export function getImageUrl(path: string | null, size = 'w500') {
  if (!path) return '/placeholder.jpg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
