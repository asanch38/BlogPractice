import { Link } from "react-router-dom";
import posts from "../data/posts";

export default function BlogPostsPage() {
 return (
   <div className="max-w-4xl mx-auto">
     <h1 className="text-4xl font-bold mb-8 text-red-500 text-center">TEST - Blog Posts</h1>
     {posts.map((post) => (
       <article key={post.id} className="bg-red-500 rounded-2xl p-6 mb-6">
         <h2 className="text-3xl font-bold text-white mb-2">{post.title}</h2>
         <p className="text-white text-sm mb-3">
           {post.author} • {post.date}
         </p>
         <p className="text-white mb-4">{post.excerpt}</p>
         <Link
           to={`/post/${post.id}`}
           className="bg-blue-500 text-white px-6 py-2 rounded-full inline-block"
         >
           Read more →
         </Link>
       </article>
     ))}
   </div>
 );
}
