// src/components/CommentsSection.jsx
import { useState } from "react";
import CommentCard from "./CommentCard.jsx";
import CommentForm from "./CommentForm.jsx";
import ConfirmDeleteModal from "./ConfirmDeleteModal.jsx";
import {
  getNextId,
  updateScore,
  addReply,
  updateContent,
  deleteComment,
} from "../utils/commentHelpers.js";

const CommentsSection = ({ initialData }) => {
  const [comments, setComments] = useState(initialData.comments);
  const [currentUser] = useState(initialData.currentUser);

  const [replyTo, setReplyTo] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleVote = (id, delta) => {
    setComments((prev) => updateScore(prev, id, delta));
  };

  const handleAddComment = (content) => {
    if (!content.trim()) return;
    const id = getNextId(comments);
    const newComment = {
      id,
      content,
      createdAt: "Just now",
      score: 0,
      user: currentUser,
      replies: [],
    };
    setComments((prev) => [...prev, newComment]);
  };

  const handleReply = (parentId, username, content) => {
    if (!content.trim()) return;
    const id = getNextId(comments);
    const reply = {
      id,
      content,
      createdAt: "Just now",
      score: 0,
      replyingTo: username,
      user: currentUser,
      replies: [],
    };
    setComments((prev) => addReply(prev, parentId, reply));
    setReplyTo(null);
  };

  const handleEdit = (id, content) => {
    if (!content.trim()) return;
    setComments((prev) => updateContent(prev, id, content));
    setEditTarget(null);
  };

  const handleDeleteConfirm = () => {
    setComments((prev) => deleteComment(prev, deleteTarget));
    setDeleteTarget(null);
  };

  return (
    <>
      <div className="comments-list">
        {comments.map((c) => (
          <CommentCard
            key={c.id}
            comment={c}
            currentUser={currentUser}
            onVote={handleVote}
            onReplyClick={(id, username) => setReplyTo({ id, username })}
            onEditClick={(id, content) => setEditTarget({ id, content })}
            onDeleteClick={(id) => setDeleteTarget(id)}
            replyTo={replyTo}
            editTarget={editTarget}
            onSubmitReply={handleReply}
            onSubmitEdit={handleEdit}
          />
        ))}

        <CommentForm
          currentUser={currentUser}
          buttonLabel="SEND"
          onSubmit={handleAddComment}
        />
      </div>

      {deleteTarget && (
        <ConfirmDeleteModal
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
        />
      )}
    </>
  );
};

export default CommentsSection;
