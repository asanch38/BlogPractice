import { Link } from "react-router-dom";
import posts from "../data/posts";
import {useState, useEffect} from "react";


export default function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  //fetch posts from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
      setPosts(data);
      setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching posts: ", error);
      setLoading(false);
    });
  }, []);

  if(loading){
    return(
      <div className="max-w-4xl mx-auto text-center text-slate-700">
        <h1 className="text-4xl font-bold mv-8 text-slate-900">Blog Posts</h1>
        <p>Loading posts...</p>
      </div>
    )
  }

  if(posts.length === 0){
    return(
      <div className="max-w-4xl mx-auto text-center text-slate-700">
        <h1 className="text-4xl font-bold mv-8 text-slate-900">Blog Posts</h1>
        <p>No posts available</p>
      </div>
    )
  }

  return (
   <div className="max-w-4xl mx-auto">
     <h1 className="text-4xl font-bold mb-8 text-slate-900 text-center">Blog Posts</h1>

      {posts.map((post) => (
        <article key={post.id} className="bg-white/30 backdrop-blur-md rounded-2x1 p-6 mb-6 border border-slate-300">
          <h2 className="text-3x1 font-bold text-slate-900 mb-2">
            {post.title}
          </h2>

          <p className = "text-slate-700 mb-4 leading-relaxed">
            {post.body.substring(0,100)}...
          </p>

          <Link to={`/post/${post.id}`} className="inline-flex items-center gap-2 bg-gradient-to-r from-slate-700 text-white font-semibold">
          Read more
          </Link>
        </article>
      ))}
   </div>
 );
}
