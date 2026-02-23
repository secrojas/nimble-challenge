import { useState } from 'react';
import JobItem from './JobItem';

export default function JobList({ jobs, candidate }) {
  const [activeJobId, setActiveJobId] = useState(null);

  return (
    <div>
      {jobs.map((job) => (
        <JobItem
          key={job.id}
          job={job}
          candidate={candidate}
          isActive={activeJobId === job.id}
          onActivate={() => setActiveJobId(job.id)}
        />
      ))}
    </div>
  );
}
