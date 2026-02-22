import { Star, Clock } from 'lucide-react';
import { MovieWithGenres } from '../lib/supabase';

interface MovieCardProps {
  movie: MovieWithGenres;
  onClick: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-700">
        {movie.poster_url ? (
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            No Image
          </div>
        )}
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm font-semibold">{movie.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold text-lg line-clamp-1 mb-2">
          {movie.title}
        </h3>

        <div className="flex items-center gap-3 text-sm text-gray-400 mb-2">
          <span>{movie.release_year}</span>
          {movie.duration > 0 && (
            <>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{movie.duration} min</span>
              </div>
            </>
          )}
        </div>

        {movie.genres && movie.genres.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {movie.genres.slice(0, 3).map((genre) => (
              <span
                key={genre.id}
                className="px-2 py-1 bg-slate-700 text-gray-300 text-xs rounded-full"
              >
                {genre.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
