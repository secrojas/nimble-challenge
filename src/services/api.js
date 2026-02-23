const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const EMAIL = import.meta.env.VITE_CANDIDATE_EMAIL;

export async function getCandidate() {
  const res = await fetch(`${BASE_URL}/api/candidate/get-by-email?email=${EMAIL}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Could not fetch candidate data.');
  return data;
}

export async function getJobs() {
  const res = await fetch(`${BASE_URL}/api/jobs/get-list`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Could not fetch job listings.');
  return data;
}

export async function applyToJob({ uuid, candidateId, applicationId, jobId, repoUrl }) {
  const res = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uuid, candidateId, applicationId, jobId, repoUrl }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Application submission failed.');
  return data;
}
