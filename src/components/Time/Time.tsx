import './Time.css'
import iconTimer from '../../assets/iconTimer.svg'
import { calculateTimeDifference } from '../../utility/timeUtile'

type TimePropsType = {
    lastModified : string
}

export const Time = (props : TimePropsType) => {

    return (
        <div className='timeContainer'>
        <span className='time'>
            <img src={iconTimer} alt='timer' />{" "}{calculateTimeDifference(props.lastModified)}</span>
        </div>
    )
}