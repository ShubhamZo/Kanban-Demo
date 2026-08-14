import { TaskBoard } from "./pages/TaskBoard/TaskBoard"
import { TaskProvider } from "./Context/TaskProvider"
import { TaskDetails } from "./pages/TaskDetails/TaskDetails"
import { Routes, Route} from 'react-router-dom';

function App() {

  return (
    <>
    {/* <TaskProvider>
       <TaskBoard />
     </TaskProvider>*/}
     <Routes>
      <Route path="/" element={<TaskDetails />} />
    </Routes>
    </> 
  )
}

export default App
