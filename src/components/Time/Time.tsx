import './Time.css'
import iconTimer from '../../assets/iconTimer.svg'

type TimePropsType = {
    lastModified : string
}

export const Time = (props : TimePropsType) => {

    const calculateTimeDifference = () => {
        const lastModifiedTime = new Date(props.lastModified);
        const currentTime = new Date();
        const differenceInTime = currentTime.getTime() - lastModifiedTime.getTime();

        const differenceInMinutes = Math.floor(differenceInTime / (1000 * 60) );
        
        if( differenceInMinutes < 60 )
            return `Updated ${differenceInMinutes} minute${differenceInMinutes === 1 ? "" : "s"} ago`;

        const differenceInHours = Math.floor( differenceInMinutes / 60);
            return `Updated ${differenceInHours} hour${differenceInHours < 1 ? "" : "s"} ago`;

    }

    return (
        <div className='timeContainer'>
        <span className='time'><img src={iconTimer} alt='timer' /> {calculateTimeDifference()}</span>
        </div>
    )
}