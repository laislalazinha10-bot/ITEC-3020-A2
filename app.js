// ITEC 3020 Assignment 2 - Student Study Planner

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
  } catch (err) {
    console.log("Could not load tasks from localStorage:", err);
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
  const [isEditing, setIsEditing] = React.useState(false);
  const [draftTitle, setDraftTitle] = React.useState(props.task.title);

  function handleSave(event) {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (trimmed !== "") {
      props.onEdit(props.task.id, trimmed);
    }
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftTitle(props.task.title);
    setIsEditing(false);
  }

  function handleStartEdit() {
    setDraftTitle(props.task.title);
    setIsEditing(true);
  }

  const cardClass = props.isDragging ? "task-card dragging" : "task-card";

  if (isEditing) {
    return React.createElement(
      "div",
      { className: cardClass },
      React.createElement(
        "form",
        { className: "edit-form", onSubmit: handleSave },
        React.createElement("input", {
          type: "text",
          className: "edit-input",
          value: draftTitle,
          onChange: function (e) {
            setDraftTitle(e.target.value);
          },
          autoFocus: true
        }),
        React.createElement(
          "div",
          { className: "edit-actions" },
          React.createElement(
            "button",
            { type: "submit", className: "btn primary-btn" },
            "Save"
          ),
          React.createElement(
            "button",
            { type: "button", className: "btn secondary-btn", onClick: handleCancel },
            "Cancel"
          )
        )
      ),
      props.task.description
        ? React.createElement("p", { className: "task-description" }, props.task.description)
        : null
    );
  }

  return React.createElement(
    "div",
    {
      className: cardClass,
      draggable: true,
      onDragStart: function (e) {
        e.dataTransfer.setData("text/plain", String(props.task.id));
        props.onDragStart(props.task.id);
      },
      onDragEnd: props.onDragEnd
    },
    React.createElement("h3", { className: "task-title" }, props.task.title),
    props.task.description
      ? React.createElement("p", { className: "task-description" }, props.task.description)
      : null,
    React.createElement(
      "div",
      { className: "card-controls" },
      React.createElement(
        "select",
        {
          className: "move-select",
          value: props.task.status,
          onChange: function (e) {
            props.onMove(props.task.id, e.target.value);
          }
        },
        COLUMNS.map(function (col) {
          return React.createElement(
            "option",
            { key: col.id, value: col.id },
            col.title
          );
        })
      ),
      React.createElement(
        "div",
        { className: "card-buttons" },
        React.createElement(
          "button",
          { type: "button", className: "btn secondary-btn", onClick: handleStartEdit },
          "Edit"
        ),
        React.createElement(
          "button",
          {
            type: "button",
            className: "btn delete-btn",
            onClick: function () {
              props.onDelete(props.task.id);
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
  const columnClass =
    "column " + props.column.className + (props.isDragOver ? " drag-over" : "");

  return React.createElement(
    "section",
    {
      className: columnClass,
      onDragOver: function (e) {
        e.preventDefault();
        props.onDragOverColumn(props.column.id);
      },
      onDragLeave: function (e) {
        if (e.target === e.currentTarget) {
          props.onDragLeaveColumn(props.column.id);
        }
      },
      onDrop: function (e) {
        e.preventDefault();
        const droppedId = Number(e.dataTransfer.getData("text/plain")) || props.draggedId;
        if (droppedId) {
          props.onDropColumn(droppedId, props.column.id);
        }
      }
    },
    React.createElement(
      "div",
      { className: "column-header" },
      React.createElement("h2", null, props.column.title),
      React.createElement("span", { className: "column-count" }, props.tasks.length)
    ),
    React.createElement(
      "div",
      { className: "column-list" },
      props.tasks.length === 0
        ? React.createElement(
            "p",
            { className: "empty-message" },
            "No tasks in " + props.column.title + " yet."
          )
        : props.tasks.map(function (task) {
            return React.createElement(TaskCard, {
              key: task.id,
              task: task,
              isDragging: props.draggedId === task.id,
              onEdit: props.onEdit,
              onMove: props.onMove,
              onDelete: props.onDelete,
              onDragStart: props.onDragStart,
              onDragEnd: props.onDragEnd
            });
          })
    )
  );
}

// Main App Component
function App() {
  const [tasks, setTasks] = React.useState(loadTasks);
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [draggedId, setDraggedId] = React.useState(null);
  const [dragOverColumn, setDragOverColumn] = React.useState(null);

  // Save tasks whenever the task list changes
  React.useEffect(
    function () {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (err) {
        console.log("Could not save tasks to localStorage:", err);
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

    setTasks(tasks.concat(newTask));
    setTitle("");
    setDescription("");
  }

  function editTask(taskId, newTitle) {
    const updatedTasks = tasks.map(function (task) {
      if (task.id === taskId) {
        return {
          id: task.id,
          title: newTitle,
          description: task.description,
          status: task.status
        };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function moveTask(taskId, newStatus) {
    const updatedTasks = tasks.map(function (task) {
      if (task.id === taskId) {
        return {
          id: task.id,
          title: task.title,
          description: task.description,
          status: newStatus
        };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function deleteTask(taskId) {
    const remainingTasks = tasks.filter(function (task) {
      return task.id !== taskId;
    });
    setTasks(remainingTasks);
  }

  function handleDropColumn(taskId, columnId) {
    moveTask(taskId, columnId);
    setDraggedId(null);
    setDragOverColumn(null);
  }

  return React.createElement(
    "div",
    { className: "app" },
    React.createElement(
      "header",
      { className: "app-header" },
      React.createElement("h1", null, "Student Study Planner"),
      React.createElement(
        "p",
        { className: "app-subtitle" },
        "Keep track of your readings, labs, and assignments across three simple stages."
      ),
      React.createElement("div", { className: "total-badge" }, "Total Tasks: " + tasks.length)
    ),
    React.createElement(
      "main",
      { className: "main-content" },
      React.createElement(
        "section",
        { className: "form-section" },
        React.createElement("h2", null, "Add a New Study Task"),
        React.createElement(
          "form",
          { className: "task-form", onSubmit: addTask },
          React.createElement(
            "div",
            { className: "form-group" },
            React.createElement("label", { htmlFor: "task-title" }, "Task Title"),
            React.createElement("input", {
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
          React.createElement(
            "div",
            { className: "form-group" },
            React.createElement("label", { htmlFor: "task-description" }, "Description (optional)"),
            React.createElement("input", {
              id: "task-description",
              type: "text",
              placeholder: "Add due date or quick notes",
              value: description,
              onChange: function (e) {
                setDescription(e.target.value);
              }
            })
          ),
          React.createElement(
            "button",
            { type: "submit", className: "btn primary-btn" },
            "Add Task"
          )
        )
      ),
      React.createElement(
        "div",
        { className: "board" },
        COLUMNS.map(function (col) {
          const columnTasks = tasks.filter(function (task) {
            return task.status === col.id;
          });

          return React.createElement(TaskColumn, {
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
              if (dragOverColumn === colId) {
                setDragOverColumn(null);
              }
            },
            onDropColumn: handleDropColumn
          });
        })
      )
    ),
    React.createElement(
      "footer",
      { className: "app-footer" },
      React.createElement(
        "p",
        null,
        "ITEC 3020 - Student Study Planner | Tasks are saved in your browser."
      )
    )
  );
}

const rootElement = document.getElementById("root");
ReactDOM.render(React.createElement(App, null), rootElement);