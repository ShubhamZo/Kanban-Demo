import { TaskBoard } from "./pages/TaskBoard/TaskBoard"
//import { TaskProvider } from "./Context/TaskProvider"
import { TaskDetails } from "./pages/TaskDetails/TaskDetails"
import { Routes, Route } from 'react-router-dom';
import { EmptyTask } from "./components/EmptyTask/EmptyTask";

function App() {

  return (
    <>
      {/* <TaskProvider> */}
        <Routes>
          <Route path="/" element={<TaskBoard />} />
          <Route path="/task-details/:jobId" element={<TaskDetails />} />
          {/*<Route path="*" element={<EmptyTask />} /> */}
        </Routes>
      {/* </TaskProvider> */}
    </>
  )
}

export default App
