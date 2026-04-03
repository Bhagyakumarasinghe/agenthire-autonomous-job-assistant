import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import JobCard from '../components/JobCard';

export default function JobMatchesPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const generateMatches = async () => {
    setLoading(true);
    setError('');

    try {
      const cvId = localStorage.getItem('agenthire_latest_cv_id');
      const response = await apiClient.post('/match-jobs', cvId ? { cvId } : {});
      setJobs(response.data.jobs || []);
    } catch (submissionError) {
      setError(submissionError.response?.data?.message || 'Job matching failed');
    } finally {
      setLoading(false);
    }
  };

  const saveToTracker = async (job) => {
    await apiClient.post('/track-applications', {
      jobId: job._id,
      title: job.title,
      company: job.company,
      status: 'ready',
      expectedSalary: job.expectedSalary,
      notes: 'Saved from job matches'
    });
  };

  const openCoverLetter = (job) => {
    navigate('/cover-letter', { state: { job } });
  };

  return (
    <div className="page-stack">
      <div className="section-head">
        <h3>Job Matches</h3>
        <button className="primary-button" onClick={generateMatches} disabled={loading}>
          {loading ? 'Matching jobs...' : 'Fetch matches'}
        </button>
      </div>

      {error ? <p className="form-error">{error}</p> : null}

      <div className="job-grid">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} onSave={saveToTracker} onCoverLetter={openCoverLetter} />
        ))}
      </div>

      {!loading && jobs.length === 0 ? <p className="empty-state">Generate matches to see LinkedIn-style jobs scored against your CV.</p> : null}
    </div>
  );
}
