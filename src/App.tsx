import { useState, useEffect } from 'react';
import { supabase, MovieWithGenres, Genre } from './lib/supabase';
import Header from './components/Header';
import GenreFilter from './components/GenreFilter';
import MovieCard from './components/MovieCard';
import MovieDetail from './components/MovieDetail';
import { Loader2 } from 'lucide-react';

function App() {
  const [movies, setMovies] = useState<MovieWithGenres[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [filteredMovies, setFilteredMovies] = useState<MovieWithGenres[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<MovieWithGenres | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGenres();
    fetchMovies();
  }, []);

  useEffect(() => {
    filterMovies();
  }, [movies, selectedGenre, searchQuery]);

  async function fetchGenres() {
    const { data } = await supabase
      .from('genres')
      .select('*')
      .order('name');

    if (data) {
      setGenres(data);
    }
  }

  async function fetchMovies() {
    setLoading(true);
    const { data: moviesData } = await supabase
      .from('movies')
      .select('*')
      .order('rating', { ascending: false });

    if (moviesData) {
      const moviesWithGenres = await Promise.all(
        moviesData.map(async (movie) => {
          const { data: genreData } = await supabase
            .from('movie_genres')
            .select('genre_id, genres(id, name)')
            .eq('movie_id', movie.id);

          const genres = genreData?.map((item: any) => item.genres).filter(Boolean) || [];
          return { ...movie, genres };
        })
      );

      setMovies(moviesWithGenres);
    }
    setLoading(false);
  }

  function filterMovies() {
    let filtered = [...movies];

    if (selectedGenre) {
      filtered = filtered.filter(movie =>
        movie.genres?.some(genre => genre.id === selectedGenre)
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.description.toLowerCase().includes(query) ||
        movie.director.toLowerCase().includes(query)
      );
    }

    setFilteredMovies(filtered);
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <GenreFilter
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreSelect={setSelectedGenre}
      />

      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-red-500 animate-spin" />
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">
              {searchQuery || selectedGenre ? 'No movies found' : 'No movies available'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => setSelectedMovie(movie)}
              />
            ))}
          </div>
        )}
      </main>

      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App;
