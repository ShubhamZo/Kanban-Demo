import { TaskBoard } from "./pages/TaskBoard/TaskBoard"
import { TaskProvider } from "./Context/TaskProvider"

function App() {

  return (
    <TaskProvider>
      <TaskBoard />
    </TaskProvider>

  )
}

export default App
