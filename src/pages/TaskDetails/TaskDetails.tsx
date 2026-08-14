import './TaskDetails.css'
import iconBack from '../../assets/iconBack.svg'
import { Link } from 'react-router-dom'
import iconDelete from '../../assets/iconDelete.svg'


export const TaskDetails = () => {
    return (
        <>
            <div className="headerTaskDetails">
                <div className="topBarHeader">
                    <img src={iconBack} /><Link to="/">Back to Board</Link>
                </div>
                <button className="actionButton">Save Changes</button>
            </div>
            <div className='mainContentContainer'>
                <div className='container'>
                    <div className='primaryContainer'>
                        <div className='titleEdit'>
                            <p>Finalize q3 marketing stategies presentation</p>
                        </div>
                        <div className='descriptionEdit'>
                            <p>DESCRIPTION</p>
                            <p>
                                Review the latest metrics from the paid social campaigns and integrate them into
                                the final slide deck. Ensure the budget breakdown aligns with the new Q4
                                projections provided by Finance.
                                Key deliverables:
                                - Updated ROI charts
                                - Competitor analysis summary
                                - Finalized budget spreadsheet link
                            </p>
                        </div>
                    </div>
                    <div className='sideBarcontainer'>
                        <div className='statusPriority'>
                            Show Status
                        </div>
                        <div className='updatedDetails'>
                            show Updated details
                        </div>
                        <button className='actionDelete'><img src={iconDelete}/>{" "}Delete</button>
                    </div>
                </div>
            </div>
        </>
    )
}