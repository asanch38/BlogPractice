export default function Header() {
  return (
    <header className="bg-gradient-to-r from-pink-500 via-rose-400 to-pink-400 text-white py-8 px-6 text-center shadow-md border-b border-white/20">
      <h1 className="text-5xl font-extrabold tracking-tight mb-2 drop-shadow-md">My Blog</h1>
      <p className="text-lg opacity-90 mb-5">Join me on this journey of exploring and learning!</p>
      <nav className="flex justify-center gap-3">
        <a href="/" className="px-5 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-full backdrop-blur-md transition-all font-semibold">
          Home
        </a>
        <a href="/contact" className="px-5 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-full backdrop-blur-md transition-all font-semibold">
          Contact
        </a>
     </nav>
   </header>
 );
}
