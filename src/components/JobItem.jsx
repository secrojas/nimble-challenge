import { useState, useEffect } from 'react';
import { applyToJob } from '../services/api';

export default function JobItem({ job, candidate, isActive, onActivate }) {
  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // When another item becomes active, clear this item's feedback
  useEffect(() => {
    if (!isActive) {
      setSuccess(false);
      setError(null);
    }
  }, [isActive]);

  async function handleSubmit(e) {
    e.preventDefault();
    onActivate();

    if (!repoUrl.trim() || !repoUrl.trim().startsWith('https://github.com/')) {
      setError('Please enter a valid GitHub repository URL.');
      setSuccess(false);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await applyToJob({
        uuid: candidate.uuid,
        candidateId: candidate.candidateId,
        applicationId: candidate.applicationId,
        jobId: job.id,
        repoUrl: repoUrl.trim(),
      });
      setSuccess(true);
      setRepoUrl('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
      <h3 className="text-white font-semibold text-lg mb-4">{job.title}</h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="url"
          placeholder="https://github.com/your-username/your-repo"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          disabled={loading}
          className="w-full rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none disabled:opacity-50"
          style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-[#2E1A47] transition-opacity disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
          style={{ backgroundColor: '#e8a317' }}
        >
          {loading ? 'Submitting…' : 'Apply'}
        </button>
      </form>

      {success && (
        <p className="mt-3 text-sm text-green-400">
          Application submitted successfully!
        </p>
      )}
      {error && (
        <p className="mt-3 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
