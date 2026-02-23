import { useState, useEffect } from 'react';
import { getCandidate, getJobs } from './services/api';
import JobList from './components/JobList';

export default function App() {
  const [candidate, setCandidate] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [candidateData, jobsData] = await Promise.all([
          getCandidate(),
          getJobs(),
        ]);
        setCandidate(candidateData);
        setJobs(jobsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <div className="min-h-screen w-full py-12 px-4" style={{ backgroundColor: '#2E1A47' }}>
      <div className="mx-auto w-full" style={{ maxWidth: '600px' }}>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-white text-2xl font-bold tracking-tight">
            Nimble Challenge
          </h1>
          {candidate && (
            <p className="mt-1 text-white/60 text-sm">
              Applying as{' '}
              <span className="text-white font-medium">
                {candidate.firstName} {candidate.lastName}
              </span>
            </p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center gap-3 text-white/50 text-sm">
            <span className="inline-block w-4 h-4 rounded-full border-2 border-white/20 border-t-white/60 animate-spin" />
            Loading positions…
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl px-5 py-4 text-red-400 text-sm" style={{ backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
            {error}
          </div>
        )}

        {/* Job list */}
        {!loading && !error && (
          <>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-4 font-medium">
              Open positions ({jobs.length})
            </p>
            <JobList jobs={jobs} candidate={candidate} />
          </>
        )}

      </div>
    </div>
  );
}
