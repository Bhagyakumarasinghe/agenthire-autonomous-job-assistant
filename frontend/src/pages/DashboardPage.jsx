import { useEffect, useState } from 'react';
import apiClient from '../api/client';
import StatCard from '../components/StatCard';

export default function DashboardPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTracker = async () => {
      try {
        const response = await apiClient.get('/track-applications');
        setApplications(response.data.applications || []);
      } finally {
        setLoading(false);
      }
    };

    loadTracker();
  }, []);

  const total = applications.length;
  const applied = applications.filter((item) => item.status === 'applied').length;
  const ready = applications.filter((item) => item.status === 'ready').length;
  const strongMatches = applications.filter((item) => (item.job?.matchScore || 0) >= 70).length;

  return (
    <div className="dashboard-grid">
      <section className="hero-summary">
        <div>
          <p className="eyebrow">Mission control</p>
          <h3>Your autonomous application pipeline</h3>
          <p>
            Use the left navigation to upload a CV, score jobs, and generate application assets. The tracker stays in sync with your saved applications.
          </p>
        </div>
        <div className="hero-badge">AI + automation + tracking</div>
      </section>

      <div className="stat-grid">
        <StatCard label="Tracked applications" value={loading ? '...' : total} hint="Stored in your tracker" tone="blue" />
        <StatCard label="Applied jobs" value={loading ? '...' : applied} hint="Status updated by the tracker" tone="green" />
        <StatCard label="Ready to apply" value={loading ? '...' : ready} hint="Cover letter and follow-up ready" tone="amber" />
        <StatCard label="Strong matches" value={loading ? '...' : strongMatches} hint="70%+ compatibility" tone="pink" />
      </div>

      <section className="stack-section">
        <div className="section-head">
          <h4>Recent applications</h4>
          <span>{total} total</span>
        </div>

        <div className="recent-list">
          {applications.slice(0, 4).map((application) => (
            <article key={application._id} className="mini-card">
              <div>
                <strong>{application.title}</strong>
                <p>{application.company}</p>
              </div>
              <div className="mini-meta">
                <span className="score-pill">{application.job?.matchScore || 0}% match</span>
                <span>{application.status}</span>
              </div>
            </article>
          ))}

          {!loading && applications.length === 0 ? <p className="empty-state">No applications yet. Upload a CV and generate job matches to begin.</p> : null}
        </div>
      </section>
    </div>
  );
}
