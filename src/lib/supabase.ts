import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Genre {
  id: string;
  name: string;
  created_at: string;
}

export interface Movie {
  id: string;
  title: string;
  description: string;
  release_year: number;
  poster_url: string;
  backdrop_url: string;
  rating: number;
  duration: number;
  director: string;
  created_at: string;
}

export interface MovieWithGenres extends Movie {
  genres?: Genre[];
}
