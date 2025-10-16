export default function Navbar() {
  return (
    <nav className="bg-gray-800 px-6 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold text-yellow-400">🎬 MovieVerse</h1>
      <ul className="hidden md:flex gap-6 text-lg">
        <li className="hover:text-yellow-400 cursor-pointer">Home</li>
        <li className="hover:text-yellow-400 cursor-pointer">Movies</li>
        <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
      </ul>
      <button className="md:hidden text-yellow-400 text-2xl">☰</button>
    </nav>
  );
}
