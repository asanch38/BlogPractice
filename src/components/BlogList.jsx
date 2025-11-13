import BlogPost from "./BlogPost";
import posts from "../data/posts";


export default function BlogList() {
 return (
   <section className="max-w-2xl mx-auto p-6">
     {posts.map((post) => (
       <BlogPost key={post.id} post={post} />
     ))}
   </section>
 );
}
