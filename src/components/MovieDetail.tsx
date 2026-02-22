import { X, Star, Clock, Calendar, User } from 'lucide-react';
import { MovieWithGenres } from '../lib/supabase';

interface MovieDetailProps {
  movie: MovieWithGenres;
  onClose: () => void;
}

export default function MovieDetail({ movie, onClose }: MovieDetailProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="relative">
          {movie.backdrop_url ? (
            <div className="relative h-64 md:h-96 overflow-hidden rounded-t-2xl">
              <img
                src={movie.backdrop_url}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
            </div>
          ) : (
            <div className="h-64 md:h-96 bg-slate-800 rounded-t-2xl" />
          )}

          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {movie.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-gray-200">
              <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{movie.rating.toFixed(1)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{movie.release_year}</span>
              </div>
              {movie.duration > 0 && (
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{movie.duration} min</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {movie.genres && movie.genres.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                Genres
              </h3>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {movie.director && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                Director
              </h3>
              <div className="flex items-center gap-2 text-white">
                <User className="w-5 h-5 text-gray-400" />
                <span className="text-lg">{movie.director}</span>
              </div>
            </div>
          )}

          {movie.description && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                Overview
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {movie.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
