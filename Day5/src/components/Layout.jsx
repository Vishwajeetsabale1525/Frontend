import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-10">
        <Outlet />
      </main>
    </>
  );
}
