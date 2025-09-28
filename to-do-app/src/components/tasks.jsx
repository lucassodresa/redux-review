import { useEffect, useState } from "react";
import { loadTasks } from "../store/tasks";
import { useDispatch, useSelector } from "react-redux";

export const Tasks = () => {
  const dispatch = useDispatch(loadTasks());
  const { tasks, loading } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(loadTasks());
  }, []);

  if (loading) return <p>loading...</p>;

  return (
    <div>
      {tasks.map((task) => (
        <p key={task.id}>{task.task}</p>
      ))}
    </div>
  );
};
