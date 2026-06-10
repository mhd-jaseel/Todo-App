import { useState } from "react";

function TodoItem({
  todo,
  handleDelete,
  handleUpdate,
}) {
  const [isEditing, setIsEditing] =
    useState(false);

  const [editTitle, setEditTitle] =
    useState(todo.title);

  const handleSave = async () => {
    if (!editTitle.trim()) return;

    await handleUpdate(
      todo._id,
      {
        title: editTitle,
      }
    );

    setIsEditing(false);
  };

  const handleToggleComplete =
    async () => {
      await handleUpdate(
        todo._id,
        {
          completed:
            !todo.completed,
        }
      );
    };

  return (
    <li className="todo-item">
  <div className="todo-content">
    {isEditing ? (
      <input
        className="edit-input"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
      />
    ) : (
      <span
        className={
          todo.completed
            ? "todo-text completed"
            : "todo-text"
        }
      >
        {todo.title}
      </span>
    )}
  </div>

  <div className="todo-actions">
    {isEditing ? (
      <button
        className="btn btn-edit"
        onClick={async () => {
          await handleUpdate(todo._id, {
            title: editTitle,
          });
          setIsEditing(false);
        }}
      >
        Save
      </button>
    ) : (
      <button
        className="btn btn-edit"
        onClick={() => setIsEditing(true)}
      >
        Edit
      </button>
    )}

    <button
      className="btn btn-complete"
      onClick={async () => {
        await handleUpdate(todo._id, {
          completed: !todo.completed,
        });
      }}
    >
      {todo.completed ? "Undo" : "Complete"}
    </button>

    <button
      className="btn btn-delete"
      onClick={() => handleDelete(todo._id)}
    >
      Delete
    </button>
  </div>
</li>
  );
}

export default TodoItem;