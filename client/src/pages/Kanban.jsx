import { useEffect, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import toast from "react-hot-toast";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import {
  getTasks,
  updateTask,
} from "../services/task.service";

export default function Kanban() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= LOAD =================

  const loadTasks = async () => {
    try {
      const response = await getTasks();

      setTasks(response.tasks || []);
    } catch (error) {
      console.error(error);

      toast.error("Unable to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // ================= COLUMNS =================

  const columns = {
    Todo: [],
    "In Progress": [],
    Review: [],
    Done: [],
  };

  tasks.forEach((task) => {
    if (columns[task.status]) {
      columns[task.status].push(task);
    }
  });

  // ================= DRAG =================

  const handleDragEnd = async (result) => {
    const { destination, source } = result;

    if (!destination) return;

    if (
      destination.droppableId ===
      source.droppableId
    )
      return;

    const taskId = result.draggableId;

    const previousTasks = [...tasks];

    const updatedTasks = tasks.map((task) =>
      task._id === taskId
        ? {
            ...task,
            status: destination.droppableId,
          }
        : task
    );

    setTasks(updatedTasks);

    try {
      await updateTask(taskId, {
        status: destination.droppableId,
      });

      toast.success("Task Updated");
    } catch (error) {
      console.error(error);

      setTasks(previousTasks);

      toast.error("Unable to update task");
    }
  };

  if (loading) {
    return (
      <MainLayout title="Kanban Board">
        <div className="loading-container">
          <h2>Loading Board...</h2>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Kanban Board">

      {/* HEADER */}

      <section className="page-header">

        <div>

          <h1 className="page-title">
            📋 Kanban Board
          </h1>

          <p className="page-subtitle">
            Organize your workflow by dragging tasks between stages.
          </p>

        </div>

      </section>

      {/* STATS */}

      <section className="stats-grid">

        <div className="stat-card">

          <h3>Total Tasks</h3>

          <h1>{tasks.length}</h1>

        </div>

        <div className="stat-card">

          <h3>Todo</h3>

          <h1>{columns.Todo.length}</h1>

        </div>

        <div className="stat-card">

          <h3>In Progress</h3>

          <h1>
            {columns["In Progress"].length}
          </h1>

        </div>

        <div className="stat-card">

          <h3>Review</h3>

          <h1>{columns.Review.length}</h1>

        </div>

        <div className="stat-card">

          <h3>Done</h3>

          <h1>{columns.Done.length}</h1>

        </div>

      </section>

      <DragDropContext
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">

          {Object.keys(columns).map(
            (column) => (
              <Droppable
                key={column}
                droppableId={column}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`kanban-column ${
                      snapshot.isDraggingOver
                        ? "drag-over"
                        : ""
                    }`}
                  >
                    {/* Column Header */}

                    <div className="kanban-column-header">

                      <h2>{column}</h2>

                      <span className="task-count">

                        {
                          columns[column]
                            .length
                        }

                      </span>

                    </div>

                    {/* Empty */}

                    {columns[column]
                      .length === 0 && (
                      <div className="empty-column">

                        <p>
                          No Tasks
                        </p>

                      </div>
                    )}

                    {/* Cards */}

                    <div className="kanban-task-list">

                      {columns[column].map(
                        (
                          task,
                          index
                        ) => (
                          <Draggable
                            key={task._id}
                            draggableId={
                              task._id
                            }
                            index={index}
                          >
                            {(
                              provided,
                              snapshot
                            ) => (
                              <div
                                ref={
                                  provided.innerRef
                                }
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`kanban-card ${
                                  snapshot.isDragging
                                    ? "dragging"
                                    : ""
                                }`}
                              >
                                {/* Top */}

                                <div className="kanban-card-top">

                                  <div
                                    className="kanban-color"
                                    style={{
                                      background:
                                        task
                                          .project
                                          ?.color ||
                                        "#2563EB",
                                    }}
                                  />

                                  <span
                                    className={`priority-badge ${task.priority.toLowerCase()}`}
                                  >
                                    {
                                      task.priority
                                    }
                                  </span>

                                </div>

                                {/* Title */}

                                <h3>
                                  {
                                    task.title
                                  }
                                </h3>

                                <p className="kanban-description">

                                  {task.description ||
                                    "No description available."}

                                </p>

                                {/* Project */}

                                <div className="kanban-info">

                                  📂{" "}
                                  {
                                    task
                                      .project
                                      ?.name
                                  }

                                </div>

                                {/* Assignee */}

                                <div className="kanban-info">

                                  👤{" "}

                                  {task.assignee
                                    ? `${task.assignee.firstName} ${task.assignee.lastName}`
                                    : "Unassigned"}

                                </div>

                                {/* Due Date */}

                                <div className="kanban-info">

                                  📅{" "}

                                  {task.dueDate
                                    ? new Date(
                                        task.dueDate
                                      ).toLocaleDateString()
                                    : "No Due Date"}

                                </div>

                                {/* Status */}

                                <div
                                  className="kanban-info"
                                  style={{
                                    marginTop:
                                      "10px",
                                  }}
                                >

                                  <span
                                    className={`status-badge ${task.status
                                      .replace(
                                        /\s+/g,
                                        "-"
                                      )
                                      .toLowerCase()}`}
                                  >
                                    {
                                      task.status
                                    }
                                  </span>

                                </div>

                                {/* Progress */}

                                <div className="kanban-progress">

                                  <div
                                    style={{
                                      display:
                                        "flex",
                                      justifyContent:
                                        "space-between",
                                      marginBottom:
                                        "6px",
                                    }}
                                  >
                                    <span>

                                      Progress

                                    </span>

                                    <strong>

                                      {task.status ===
                                      "Done"
                                        ? "100%"
                                        : task.status ===
                                          "Review"
                                        ? "80%"
                                        : task.status ===
                                          "In Progress"
                                        ? "55%"
                                        : "20%"}

                                    </strong>

                                  </div>

                                  <div className="progress-bar">

                                    <div
                                      className="progress-fill"
                                      style={{
                                        width:
                                          task.status ===
                                          "Done"
                                            ? "100%"
                                            : task.status ===
                                              "Review"
                                            ? "80%"
                                            : task.status ===
                                              "In Progress"
                                            ? "55%"
                                            : "20%",
                                      }}
                                    />

                                  </div>

                                </div>

                              </div>
                            )}
                          </Draggable>
                        )
                      )}

                      {
                        provided.placeholder
                      }

                    </div>
                  </div>
                )}
              </Droppable>
            )
          )}

        </div>
      </DragDropContext>

    </MainLayout>
  );
}