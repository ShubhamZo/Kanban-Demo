import './TaskBoard.css'
import { TopBar } from '../../components/TopBar/TopBar'
import { Column } from '../../components/Column/Column'

export const TaskBoard = () => {

    // const jobToDo = jobList.filter((todo) => (todo.status === "To-Do"))
    // const jobInProgress = jobList.filter((inprogress) => (inprogress.status === 'In-Progress'))
    // const jobCompleted = jobList.filter((completed) => (completed.status === 'Completed'))

    // const toDoCount = jobToDo.length;
    // const inprogressCount = jobInProgress.length;
    // const completedCount = jobCompleted.length;

    // console.log("To-Do:", jobToDo); 
    // console.log(`ToDo Count: ${toDoCount}`);
    // console.log(`In-Progress: ${jobInProgress} Count: ${inprogressCount}` )
    // console.log(`Completed: ${jobCompleted} Count: ${completedCount}` )

    return (
        <>
            <div className="headerTaskBoard">
                <TopBar />
            </div>
            <div className='taskBoardContainer'>
                <div className='taskContainer'>
                    <Column title="To-Do"/>
                </div>
                <div className='taskContainer'>
                    {/* <Column jobList={jobInProgress} title="In-Progress" count={inprogressCount} /> */}
                    <Column title="In-Progress"/>
                </div>
                <div className='taskContainer'>
                    <Column title="Completed" />
                </div>
            </div>
        </>
    )
}