import { Genre } from '../lib/supabase';

interface GenreFilterProps {
  genres: Genre[];
  selectedGenre: string | null;
  onGenreSelect: (genreId: string | null) => void;
}

export default function GenreFilter({ genres, selectedGenre, onGenreSelect }: GenreFilterProps) {
  return (
    <div className="bg-slate-900 border-b border-slate-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => onGenreSelect(null)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              selectedGenre === null
                ? 'bg-red-500 text-white'
                : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
            }`}
          >
            All
          </button>
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => onGenreSelect(genre.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                selectedGenre === genre.id
                  ? 'bg-red-500 text-white'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              {genre.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
