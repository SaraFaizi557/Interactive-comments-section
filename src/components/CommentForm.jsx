// src/components/CommentForm.jsx
import { useState, useEffect } from "react";

const CommentForm = ({
  currentUser,
  buttonLabel,
  onSubmit,
  initialValue = "",
  hideAvatar = false,
}) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(value);
    if (buttonLabel !== "UPDATE") setValue("");
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      {!hideAvatar && (
        <img
          src={currentUser.image.png}
          alt={currentUser.username}
          className="avatar"
        />
      )}
      <textarea
        className="comment-input"
        placeholder="Add a comment..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="primary-btn">
        {buttonLabel}
      </button>
    </form>
  );
};

export default CommentForm;
