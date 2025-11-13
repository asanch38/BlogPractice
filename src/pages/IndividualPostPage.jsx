import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import CommentForm from "../components/CommentForm";


export default function IndividualPostPage() {
  const { id } = useParams();
  const[post, setPost] = useState(null);
  const[user, setUser] = useState(null);
  const[comments, setComments] = useState([]);
  const[loadingComments, setLoadingComments] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    .then((res) => res.json())
    .then((data) => {
      setPost(data);
      return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
    })
    .then((res) => res.json())
    .then((userData) => setUser(userData))
    .catch((err) => console.error("Error fetching post: ", err));
  }, [id]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`)
    .then((res) => res.json())
    .then((data) => {
      setComments(data);
      setLoadingComments(false);
    })
    .catch((err) => {
      console.error("Error fetching comments: ", err);
      setLoadingComments(false);
    });
  }, [id]);

  if(!post){
    return(
      <div className="text-center mt-10 text-gray-700">
        <p>Loading post...</p>
      </div>
    );
  }

  return(
    <div className="max-w-3xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-2">
        {post.title}
      </h1>
      {user && (
        <p className="text-gray-600 mb-4">
          {user.name} ({user.email})
        </p>
      )}
      <p className="mb-6 text-slate-800">
        {post.body}
      </p>

      <CommentForm 
      postId={id}
      onCommentAdded={(newComment) => setComments((prev) => [newComment, ...prev])}
      />

      <div className="comment-box mt-8">
        <h3 className="text-xl font-semibold mb-2">Comments</h3>
        {loadingComments ? (
          <p>Loading Comments...</p>
        ) : comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          <ul>
            {comments.map((comment) => (
              <li key={comment.id} className="mb-4 border-b pb-2">
                <strong>{comment.name}</strong>
                <p className="text-sm text-gray-600">{comment.email}</p>
                <p>{comment.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
