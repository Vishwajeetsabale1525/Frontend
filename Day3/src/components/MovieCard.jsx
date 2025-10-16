export default function MovieCard({ movie }) {
  return (
    <div className="relative group bg-gray-900 rounded-2xl overflow-hidden shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-yellow-500/60">
      
      {/* Poster Container to ensure uniform size */}
      <div className="w-full h-80 overflow-hidden rounded-t-2xl">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover object-center brightness-90 group-hover:brightness-100 transition duration-500"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-90"></div>

      {/* Movie Info */}
      <div className="absolute bottom-0 left-0 w-full p-4 text-white">
        <h2 className="text-2xl font-bold mb-1 group-hover:text-yellow-400 transition-colors duration-300">
          {movie.title}
        </h2>
        <div className="flex justify-between items-center text-sm text-gray-300 mb-2">
          <span className="italic">{movie.genre || "Drama"}</span>
          <span>{movie.year || "2023"}</span>
        </div>
        <p className="text-yellow-400 font-semibold text-lg mb-2">⭐ {movie.rating}</p>

        {/* View Details Button */}
        <button className="opacity-0 group-hover:opacity-100 transition duration-300 w-full bg-yellow-400 text-gray-900 font-semibold py-2 rounded-lg hover:bg-yellow-500">
          View Details
        </button>
      </div>
    </div>
  );
}
