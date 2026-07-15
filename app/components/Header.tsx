import Link from "next/link";

export default function Header() {
  return (
    // z-50 για να είναι ΠΑΝΤΑ πάνω από το βίντεο και το περιεχόμενο
    <header className="fixed top-0 left-0 right-0 p-5 flex justify-between items-center z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      
      {/* Logo */}
      <Link href="/" className="flex items-center gap-1 group">
        <span className="text-2xl font-black text-white uppercase tracking-tighter">
            Barber<span className="text-stone-400 group-hover:text-stone-400 transition">King</span>
        </span>
      </Link>

      {/* Menu / Login */}
      <nav className="flex items-center gap-6">
        <Link href="/admin" className="text-sm font-bold text-gray-300 hover:text-white transition uppercase tracking-widest">
            Admin
        </Link>
      </nav>
    </header>
  );
}