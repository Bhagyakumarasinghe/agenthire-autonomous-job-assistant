import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import apiClient from '../api/client';

export default function CoverLetterPage() {
  const location = useLocation();
  const initialJob = location.state?.job || { title: '', company: '', description: '' };
  const [job, setJob] = useState(initialJob);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setJob({ ...job, [event.target.name]: event.target.value });
  };

  const generateAssets = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const cvId = localStorage.getItem('agenthire_latest_cv_id');
      const response = await apiClient.post('/generate-cover-letter', {
        cvId,
        job,
        questions: ['Why are you interested in this role?', 'Describe a relevant project.']
      });
      setResult(response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="section-head">
        <h3>Cover Letter and Follow-up</h3>
        <span>Generated from the CV + job description</span>
      </div>

      <form onSubmit={generateAssets} className="form-grid">
        <label>
          Job title
          <input name="title" value={job.title || ''} onChange={handleChange} required />
        </label>
        <label>
          Company
          <input name="company" value={job.company || ''} onChange={handleChange} required />
        </label>
        <label className="full-width">
          Job description
          <textarea name="description" rows="7" value={job.description || ''} onChange={handleChange} required />
        </label>
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? 'Generating...' : 'Generate cover letter'}
        </button>
      </form>

      {result ? (
        <div className="two-column-grid">
          <section className="result-panel">
            <h4>Cover letter</h4>
            <pre>{result.coverLetter}</pre>
          </section>
          <section className="result-panel">
            <h4>Follow-up email</h4>
            <pre>{result.followUpEmail}</pre>
            <p className="muted-copy">Expected salary: {result.expectedSalary}</p>
          </section>
          <section className="result-panel full-width">
            <h4>Application answers</h4>
            <pre>{Array.isArray(result.applicationAnswers) ? JSON.stringify(result.applicationAnswers, null, 2) : result.applicationAnswers}</pre>
          </section>
        </div>
      ) : null}
    </div>
  );
}
