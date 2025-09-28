import "./App.css";
import { AddTasks } from "./components/add-tasks";
import { Tasks } from "./components/tasks";

function App() {
  return (
    <div>
      <AddTasks />
      <Tasks />
    </div>
  );
}

export default App;
