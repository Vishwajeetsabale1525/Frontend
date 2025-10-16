export default function MovieCard({ movie }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-yellow-400 transition duration-300">
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-bold mb-1">{movie.title}</h2>
        <p className="text-gray-600 mb-1">{movie.genre}</p>
        <p className="text-gray-500 mb-2">{movie.year}</p>
        <p className="text-yellow-400 font-semibold">⭐ {movie.rating}</p>
      </div>
    </div>
  );
}
