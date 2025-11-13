import {useEffect, useState} from "react";
import CommentForm from "./CommentForm";

export default function CommentsSection({ postId}) {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
        .then((res) => {
            if(!res.ok) throw new Error("Network response not ok");
            return res.json();
        })
        .then((data) => {
            setComments(data);
            setLoading(false);
        })
        .catch((err) => {
            console.error("Error fetching comments: ", err);
            setError("Faled to load comments");
            setLoading(false)
        });
    }, [postId]);

    const handleCommentAdded = (newComment) => {
        setComments((prev) => [newComment, ...prev]);
    };

    return(
        <div className="comments-section">
            <h2>Comments</h2>
            {loading && <p>Loading comments...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && comments.length === 0 && <p>No comments yet.</p>}

            <ul>
                {comments.map((c) => (
                    <li key={c.id} className="comment">
                        <strong>{c.name}</strong>
                        <p>{c.body}</p>
                    </li>
                ))}
            </ul>
            <CommentForm postId={postId} onCommentAdded={handleCommentAdded} />
        </div>
    )
}