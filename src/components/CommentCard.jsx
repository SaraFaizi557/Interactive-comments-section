// src/components/CommentCard.jsx
import CommentForm from "./CommentForm.jsx";

const CommentCard = ({
  comment,
  currentUser,
  onVote,
  onReplyClick,
  onEditClick,
  onDeleteClick,
  replyTo,
  editTarget,
  onSubmitReply,
  onSubmitEdit,
  level = 0,
}) => {
  const isCurrentUser = comment.user.username === currentUser.username;
  const isReplyingHere = replyTo?.id === comment.id;
  const isEditingHere = editTarget?.id === comment.id;

  return (
    <div className="comment-block">
      {/* main comment */}
      <div className="comment">
        {/* votes - desktop */}
        <div className="comment-votes desktop-only">
          <button onClick={() => onVote(comment.id, +1)}>+</button>
          <span>{comment.score}</span>
          <button onClick={() => onVote(comment.id, -1)}>-</button>
        </div>

        <div className="comment-main">
          {/* header */}
          <div className="comment-header">
            <div className="user-info">
              <img
                src={comment.user.image.png}
                alt={comment.user.username}
                className="avatar"
              />
              <span className="username">{comment.user.username}</span>
              {isCurrentUser && <span className="you-badge">you</span>}
              <span className="time">{comment.createdAt}</span>
            </div>

            <div className="comment-actions desktop-only">
              {isCurrentUser ? (
                <>
                  <button
                    className="delete-btn"
                    onClick={() => onDeleteClick(comment.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="edit-btn"
                    onClick={() =>
                      onEditClick(comment.id, comment.content)
                    }
                  >
                    Edit
                  </button>
                </>
              ) : (
                <button
                  className="reply-btn"
                  onClick={() =>
                    onReplyClick(comment.id, comment.user.username)
                  }
                >
                  Reply
                </button>
              )}
            </div>
          </div>

          {/* body / edit */}
          <div className="comment-body">
            {isEditingHere ? (
              <CommentForm
                currentUser={currentUser}
                initialValue={editTarget.content}
                buttonLabel="UPDATE"
                hideAvatar
                onSubmit={(val) => onSubmitEdit(comment.id, val)}
              />
            ) : (
              <p>
                {comment.replyingTo && (
                  <span className="mention">@{comment.replyingTo} </span>
                )}
                {comment.content}
              </p>
            )}
          </div>

          {/* votes + actions - mobile */}
          <div className="mobile-row mobile-only">
            <div className="comment-votes">
              <button onClick={() => onVote(comment.id, +1)}>+</button>
              <span>{comment.score}</span>
              <button onClick={() => onVote(comment.id, -1)}>-</button>
            </div>
            <div className="comment-actions">
              {isCurrentUser ? (
                <>
                  <button
                    className="delete-btn"
                    onClick={() => onDeleteClick(comment.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="edit-btn"
                    onClick={() =>
                      onEditClick(comment.id, comment.content)
                    }
                  >
                    Edit
                  </button>
                </>
              ) : (
                <button
                  className="reply-btn"
                  onClick={() =>
                    onReplyClick(comment.id, comment.user.username)
                  }
                >
                  Reply
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* reply form */}
      {isReplyingHere && (
        <div className="reply-form-wrapper">
          <CommentForm
            currentUser={currentUser}
            buttonLabel="REPLY"
            initialValue={`@${replyTo.username} `}
            onSubmit={(val) =>
              onSubmitReply(comment.id, replyTo.username, val)
            }
          />
        </div>
      )}

      {/* replies */}
      {comment.replies?.length > 0 && (
        <div className="replies-wrapper">
          <div className="replies-line desktop-only" />
          <div className="replies-list">
            {comment.replies.map((reply) => (
              <CommentCard
                key={reply.id}
                comment={reply}
                currentUser={currentUser}
                onVote={onVote}
                onReplyClick={onReplyClick}
                onEditClick={onEditClick}
                onDeleteClick={onDeleteClick}
                replyTo={replyTo}
                editTarget={editTarget}
                onSubmitReply={onSubmitReply}
                onSubmitEdit={onSubmitEdit}
                level={level + 1}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentCard;
