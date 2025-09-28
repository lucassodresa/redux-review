import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNewTask } from "../store/tasks";

export const AddTasks = () => {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const handleOnChange = ({ target }) => setTask(target.value);

  const handleSubmit = (event) => {
    event.preventDefault();

    dispatch(addNewTask({ task }));
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="task"
        placeholder="Enter new task..."
        value={task}
        onChange={handleOnChange}
      />
      <button type="submit">Add task</button>
    </form>
  );
};
