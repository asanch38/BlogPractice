import { useState } from "react";


export default function CommentForm({postId, onCommentAdded}) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

 const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim() || !comment.trim()) {
      setError("Name and comment cannot be empty");
      return;
   }
 
 const newComment={
  postId: parseInt(postId),
  name,
  body: comment,
  email: `${name.toLowerCase().replace(/\s+/g, "")}@example.com`
 };

 console.log("Submitting comment: ", newComment);

 fetch("https://jsonplaceholder.typicode.com/comments", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(newComment),
 })
  .then((res) => {
    if(!res.ok) {
      throw new Error("Network response was not ok");
    }
    return res.json();
  })
    .then((data) => {
      //Use the response data to ensure it has an ID
      const postedComment = {
        ...newComment,
        id: data.id || Math.floor(Math.random() * 10000),
      };
      onCommentAdded(postedComment);
      setName("");
      setComment("");
      setError("");
    })
      .catch((err) => {
        console.error("Fetch error: ", err);
        setError("Failed to post comment. Try again.");
      });
  };

 return (
    <div className="comment-box">
      <h3>Leave a Comment</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Your comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit">
          Submit
        </button>
      </form>
   </div>
 );
}
