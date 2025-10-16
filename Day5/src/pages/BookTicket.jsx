import { useState } from "react";

export default function BookTicket() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    movie: "",
    tickets: 1,
  });

  const [errors, setErrors] = useState({});

  const movies = ["3 Idiots", "Dangal", "Baahubali", "RRR", "KGF: Chapter 2"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.movie) newErrors.movie = "Please select a movie";
    if (formData.tickets < 1) newErrors.tickets = "At least 1 ticket required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      alert(`Tickets booked successfully for ${formData.movie}!`);
      setFormData({ name: "", email: "", movie: "", tickets: 1 });
      setErrors({});
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Book Your Ticket</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block font-semibold">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        <div>
          <label className="block font-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        <div>
          <label className="block font-semibold">Movie</label>
          <select
            name="movie"
            value={formData.movie}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select a movie</option>
            {movies.map((m, index) => (
              <option key={index} value={m}>{m}</option>
            ))}
          </select>
          {errors.movie && <p className="text-red-500 text-sm">{errors.movie}</p>}
        </div>

        <div>
          <label className="block font-semibold">Number of Tickets</label>
          <input
            type="number"
            name="tickets"
            value={formData.tickets}
            min="1"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
          {errors.tickets && <p className="text-red-500 text-sm">{errors.tickets}</p>}
        </div>

        <button
          type="submit"
          className="bg-yellow-400 text-gray-900 font-bold py-2 rounded-lg hover:bg-yellow-500 transition"
        >
          Book Tickets
        </button>
      </form>
    </div>
  );
}
