import React, { useEffect, useState } from "react";
import { get_comments } from "../Services/AuthServices"; // ❌ كنت جايبها من فايل تاني، خليه موحّد

export default function CommentList({ postId }) {
  const [firstComment, setFirstComment] = useState(null);

  useEffect(() => {
    async function fetchComments() {
      const data = await get_comments(postId);
      if (data.comments?.length > 0) {
        setFirstComment(data.comments[0]);
      }
    }
    fetchComments();
  }, [postId]);

  if (!firstComment) return <p className="text-gray-500 text-sm">No comments yet</p>;

  return (
    <div className="bg-gray-100 p-2 rounded-lg mt-2">
      <p className="text-sm">
        <span className="font-semibold">{firstComment.user.name}:</span>{" "}
        {firstComment.text}
      </p>
    </div>
  );
}
