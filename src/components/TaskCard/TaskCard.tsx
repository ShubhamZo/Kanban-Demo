import './TaskCard.css';
import { Job } from '../Job/Job';
import { Badge } from '../Badge/Badge';
import { Time } from '../Time/Time';
import type { JobType } from '../../types/types';
import { useNavigate } from 'react-router-dom';

type TaskCardPropsType = {
  job: JobType;
};

export const TaskCard = ({ job }: TaskCardPropsType) => {

  const navigate = useNavigate();

  const handleTaskClick = () => {
    navigate(`/task-details/${job.jobId}`);
  };

  return (
    <div className="taskCardContainer" onClick={handleTaskClick}>
      <div className="cardItems">
        <Badge priority={job.priority} />
        <Job jobList={job} />
        <Time lastModified={job.lastModified} />
      </div>
    </div>
  );
};