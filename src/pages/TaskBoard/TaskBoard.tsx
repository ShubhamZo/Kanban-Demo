import './TaskBoard.css'
import { TopBar } from '../../components/TopBar/TopBar'
import { Column } from '../../components/Column/Column'

export const TaskBoard = () => {

    return (
        <>
            <div className="taskBoardContainer">
                <div className="headerTaskBoard">
                    <TopBar />
                </div>
                <div className="mainContentTaskBoard">
                    <div className="horizantalMainContentTaskBoard">
                        <div className="horizantalContainer">
                            <div className='taskContainer'>
                                <Column title="todo" />
                            </div>
                            <div className='taskContainer'>
                                <Column title="in_progress" />
                            </div>
                            <div className='taskContainer'>
                                <Column title="completed" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}