import { useEffect, useState } from 'react';
import apiClient from '../api/client';

const statusOptions = ['draft', 'ready', 'applied', 'follow-up-sent', 'rejected', 'accepted'];

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApplications = async () => {
    const response = await apiClient.get('/track-applications');
    setApplications(response.data.applications || []);
    setLoading(false);
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const updateStatus = async (applicationId, status) => {
    await apiClient.patch(`/track-applications/${applicationId}`, { status });
    await loadApplications();
  };

  return (
    <div className="page-stack">
      <div className="section-head">
        <h3>Application Tracker</h3>
        <span>{applications.length} records</span>
      </div>

      <div className="tracker-list">
        {applications.map((application) => (
          <article key={application._id} className="tracker-card">
            <div>
              <p className="job-company">{application.company}</p>
              <h4>{application.title}</h4>
              <p className="muted-copy">{application.coverLetter ? 'Cover letter prepared' : 'No cover letter yet'}</p>
            </div>
            <div className="tracker-actions">
              <span className="score-pill">{application.job?.matchScore || 0}% match</span>
              <select value={application.status} onChange={(event) => updateStatus(application._id, event.target.value)}>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </article>
        ))}

        {!loading && applications.length === 0 ? <p className="empty-state">No saved applications yet.</p> : null}
      </div>
    </div>
  );
}
