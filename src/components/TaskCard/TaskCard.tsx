import './TaskCard.css';
import { Job } from '../Job/Job';
import { Badge } from '../Badge/Badge';
import { Time } from '../Time/Time';
import type { JobType } from '../../types/types';

type TaskCardPropsType = {
  job: JobType;
};

export const TaskCard = ({ job }: TaskCardPropsType) => {
  return (
    <div className="taskCardContainer">
      <div className="cardItems">
        <Badge priority={job.priority} />
        <Job jobList={job} />
        <Time lastModified={job.lastModified} />
      </div>
    </div>
  );
};