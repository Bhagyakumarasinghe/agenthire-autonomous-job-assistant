import { BadgeCheck, Mail, Save } from 'lucide-react';

export default function JobCard({ job, onSave, onCoverLetter }) {
  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <p className="job-company">{job.company}</p>
          <h3>{job.title}</h3>
        </div>
        <div className="score-pill">{job.matchScore}% match</div>
      </div>

      <p className="job-location">{job.location}</p>
      <p className="job-description">{job.description}</p>

      <div className="skill-row">
        {(job.matchedSkills || []).slice(0, 4).map((skill) => (
          <span key={skill} className="skill-chip success">
            <BadgeCheck size={14} /> {skill}
          </span>
        ))}
        {(job.missingSkills || []).slice(0, 2).map((skill) => (
          <span key={skill} className="skill-chip muted">
            {skill}
          </span>
        ))}
      </div>

      <div className="job-meta">
        <span>Salary: {job.expectedSalary}</span>
        <span>{job.reason}</span>
      </div>

      <div className="card-actions">
        <button className="primary-button" onClick={() => onCoverLetter(job)}>
          <Mail size={16} />
          Cover letter
        </button>
        <button className="ghost-button" onClick={() => onSave(job)}>
          <Save size={16} />
          Save to tracker
        </button>
      </div>
    </article>
  );
}
