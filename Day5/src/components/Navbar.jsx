import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 px-6 py-4 flex justify-between items-center text-white shadow-md">
      <h1 className="text-2xl font-bold">🎫 TicketMaster</h1>
      <ul className="flex gap-6 text-lg">
        <li>
          <Link to="/" className="hover:text-yellow-400">Home</Link>
        </li>
        <li>
          <Link to="/book-ticket" className="hover:text-yellow-400">Book Ticket</Link>
        </li>
      </ul>
    </nav>
  );
}
