import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between shadow-md bg-white">
      
      {/* Logo */}
      <div className="text-xl font-bold text-gray-800">
        MyApp
      </div>

      {/* Links */}
      <div className="flex gap-6 text-gray-700 font-medium">
        <Link href="/" className="hover:text-black transition">
          Home
        </Link>
        <Link href="/about" className="hover:text-black transition">
          About
        </Link>
        <Link href="/services" className="hover:text-black transition">
          Services
        </Link>
        <Link href="/contact" className="hover:text-black transition">
          Contact
        </Link>
      </div>

    </nav>
  );
}