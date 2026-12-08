// ITEC 3020 Assignment 2 — Student Study Planner (React via CDN)

const h = React.createElement;
const { useState, useEffect } = React;

const STORAGE_KEY = "study_planner_tasks_v1";

const COLUMNS = [
  { id: "todo", title: "To Do", className: "column-todo" },
  { id: "in-progress", title: "In Progress", className: "column-in-progress" },
  { id: "done", title: "Done", className: "column-done" }
];

// Load saved tasks from localStorage on first render
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Could not load tasks from localStorage:", error);
  }
  return [
    {
      id: 1,
      title: "Review Lecture 6 PHP slides",
      description: "Go through form handling and server-side basics.",
      status: "todo"
    },
    {
      id: 2,
      title: "Practise React useState and useEffect",
      description: "Test saving and loading tasks in localStorage.",
      status: "in-progress"
    },
    {
      id: 3,
      title: "Set up project folder and CSS layout",
      description: "Create index.html, styles.css, app.js, and README.md.",
      status: "done"
    }
  ];
}

// TaskCard Component
function TaskCard(props) {
  const {
    task,
    isDragging,
    onEdit,
    onMove,
    onDelete,
    onDragStart,
    onDragEnd
  } = props;

  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  function handleSave(event) {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (trimmed !== "") {
      onEdit(task.id, trimmed);
    }
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftTitle(task.title);
    setIsEditing(false);
  }

  function handleStartEdit() {
    setDraftTitle(task.title);
    setIsEditing(true);
  }

  const cardClass = isDragging ? "task-card dragging" : "task-card";

  if (isEditing) {
    return h(
      "div",
      { className: cardClass },
      h(
        "form",
        { className: "edit-form", onSubmit: handleSave },
        h("input", {
          type: "text",
          className: "edit-input",
          value: draftTitle,
          "aria-label": "Edit task title",
          onChange: function (e) {
            setDraftTitle(e.target.value);
          },
          autoFocus: true
        }),
        h(
          "div",
          { className: "edit-actions" },
          h("button", { type: "submit", className: "btn primary-btn" }, "Save"),
          h(
            "button",
            { type: "button", className: "btn secondary-btn", onClick: handleCancel },
            "Cancel"
          )
        )
      ),
      task.description
        ? h("p", { className: "task-description" }, task.description)
        : null
    );
  }

  return h(
    "div",
    {
      className: cardClass,
      draggable: true,
      onDragStart: function (e) {
        e.dataTransfer.setData("text/plain", String(task.id));
        onDragStart(task.id);
      },
      onDragEnd: onDragEnd
    },
    h("h3", { className: "task-title" }, task.title),
    task.description
      ? h("p", { className: "task-description" }, task.description)
      : null,
    h(
      "div",
      { className: "card-controls" },
      h(
        "select",
        {
          className: "move-select",
          value: task.status,
          "aria-label": "Move task to column",
          onChange: function (e) {
            onMove(task.id, e.target.value);
          }
        },
        COLUMNS.map(function (col) {
          return h("option", { key: col.id, value: col.id }, col.title);
        })
      ),
      h(
        "div",
        { className: "card-buttons" },
        h(
          "button",
          { type: "button", className: "btn secondary-btn", onClick: handleStartEdit },
          "Edit"
        ),
        h(
          "button",
          {
            type: "button",
            className: "btn delete-btn",
            onClick: function () {
              onDelete(task.id);
            }
          },
          "Delete"
        )
      )
    )
  );
}

// TaskColumn Component
function TaskColumn(props) {
  const {
    column,
    tasks,
    draggedId,
    isDragOver,
    onEdit,
    onMove,
    onDelete,
    onDragStart,
    onDragEnd,
    onDragOverColumn,
    onDragLeaveColumn,
    onDropColumn
  } = props;

  const columnClass =
    "column " + column.className + (isDragOver ? " drag-over" : "");

  return h(
    "section",
    {
      className: columnClass,
      "aria-label": column.title,
      onDragOver: function (e) {
        e.preventDefault();
        onDragOverColumn(column.id);
      },
      onDragLeave: function (e) {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          onDragLeaveColumn(column.id);
        }
      },
      onDrop: function (e) {
        e.preventDefault();
        const droppedId = Number(e.dataTransfer.getData("text/plain")) || draggedId;
        if (droppedId) {
          onDropColumn(droppedId, column.id);
        }
      }
    },
    h(
      "div",
      { className: "column-header" },
      h("h2", null, column.title),
      h("span", { className: "column-count" }, tasks.length)
    ),
    h(
      "div",
      { className: "column-list" },
      tasks.length === 0
        ? h("p", { className: "empty-message" }, "No tasks in " + column.title + " yet.")
        : tasks.map(function (task) {
            return h(TaskCard, {
              key: task.id,
              task: task,
              isDragging: draggedId === task.id,
              onEdit: onEdit,
              onMove: onMove,
              onDelete: onDelete,
              onDragStart: onDragStart,
              onDragEnd: onDragEnd
            });
          })
    )
  );
}

// Main App Component
function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  // Save tasks whenever the task list changes
  useEffect(
    function () {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error("Could not save tasks to localStorage:", error);
      }
    },
    [tasks]
  );

  function addTask(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (trimmedTitle === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      description: description.trim(),
      status: "todo"
    };

    setTasks(function (prevTasks) {
      return prevTasks.concat(newTask);
    });
    setTitle("");
    setDescription("");
  }

  function editTask(taskId, newTitle) {
    setTasks(function (prevTasks) {
      return prevTasks.map(function (task) {
        return task.id === taskId ? Object.assign({}, task, { title: newTitle }) : task;
      });
    });
  }

  function moveTask(taskId, newStatus) {
    setTasks(function (prevTasks) {
      return prevTasks.map(function (task) {
        return task.id === taskId ? Object.assign({}, task, { status: newStatus }) : task;
      });
    });
  }

  function deleteTask(taskId) {
    setTasks(function (prevTasks) {
      return prevTasks.filter(function (task) {
        return task.id !== taskId;
      });
    });
  }

  function handleDropColumn(taskId, columnId) {
    moveTask(taskId, columnId);
    setDraggedId(null);
    setDragOverColumn(null);
  }

  return h(
    "div",
    { className: "app" },
    h(
      "header",
      { className: "app-header" },
      h("h1", null, "Student Study Planner"),
      h(
        "p",
        { className: "app-subtitle" },
        "Keep track of your readings, labs, and assignments across three simple stages."
      ),
      h("div", { className: "total-badge" }, "Total Tasks: " + tasks.length)
    ),
    h(
      "main",
      { className: "main-content" },
      h(
        "section",
        { className: "form-section" },
        h("h2", null, "Add a New Study Task"),
        h(
          "form",
          { className: "task-form", onSubmit: addTask },
          h(
            "div",
            { className: "form-group" },
            h("label", { htmlFor: "task-title" }, "Task Title"),
            h("input", {
              id: "task-title",
              type: "text",
              placeholder: "e.g., Read Chapter 5 notes",
              value: title,
              onChange: function (e) {
                setTitle(e.target.value);
              },
              required: true
            })
          ),
          h(
            "div",
            { className: "form-group" },
            h("label", { htmlFor: "task-description" }, "Description (optional)"),
            h("input", {
              id: "task-description",
              type: "text",
              placeholder: "Add due date or quick notes",
              value: description,
              onChange: function (e) {
                setDescription(e.target.value);
              }
            })
          ),
          h("button", { type: "submit", className: "btn primary-btn" }, "Add Task")
        )
      ),
      h(
        "div",
        { className: "board" },
        COLUMNS.map(function (col) {
          const columnTasks = tasks.filter(function (task) {
            return task.status === col.id;
          });

          return h(TaskColumn, {
            key: col.id,
            column: col,
            tasks: columnTasks,
            draggedId: draggedId,
            isDragOver: dragOverColumn === col.id,
            onEdit: editTask,
            onMove: moveTask,
            onDelete: deleteTask,
            onDragStart: function (id) {
              setDraggedId(id);
            },
            onDragEnd: function () {
              setDraggedId(null);
              setDragOverColumn(null);
            },
            onDragOverColumn: function (colId) {
              setDragOverColumn(colId);
            },
            onDragLeaveColumn: function (colId) {
              setDragOverColumn(function (prev) {
                return prev === colId ? null : prev;
              });
            },
            onDropColumn: handleDropColumn
          });
        })
      )
    ),
    h(
      "footer",
      { className: "app-footer" },
      h("p", null, "ITEC 3020 — Student Study Planner · Tasks are saved in your browser.")
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App));
