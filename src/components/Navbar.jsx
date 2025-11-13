import { Link } from "react-router-dom";


export default function Header() {
 return (
   <header className="bg-gradient-to-r from-pink-500 to-pink-400 text-white py-10 px-4 text-center rounded-b-3xl shadow-lg">
     <h1 className="text-5xl font-bold mb-3">My Blog</h1>
     <p className="text-lg opacity-90 mb-4">Join me on this journey of exploring and learning!</p>
     <nav className="flex justify-center gap-4 mt-4">
       <Link to="/" className="px-6 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-all font-semibold">
         Home
       </Link>
       <Link to="/contact" className="px-6 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-all font-semibold">
         Contact
       </Link>
     </nav>
   </header>
 );
}
