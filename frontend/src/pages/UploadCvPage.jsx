import { useState } from 'react';
import apiClient from '../api/client';

export default function UploadCvPage() {
  const [file, setFile] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      setError('Choose a PDF, DOCX, or TXT file first.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('cv', file);

      const uploadResponse = await apiClient.post('/upload-cv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const cvId = uploadResponse.data.cv.id;
      localStorage.setItem('agenthire_latest_cv_id', cvId);
      setUploadResult(uploadResponse.data.cv);

      const analysisResponse = await apiClient.post('/analyze-cv', { cvId });
      setAnalysis(analysisResponse.data.analysis);
    } catch (submissionError) {
      setError(submissionError.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="section-head">
        <h3>Upload CV</h3>
        <span>PDF, DOCX, or TXT</span>
      </div>

      <form onSubmit={handleSubmit} className="upload-panel">
        <label className="file-dropzone">
          <input type="file" accept=".pdf,.doc,.docx,.txt" onChange={(event) => setFile(event.target.files?.[0] || null)} />
          <strong>{file ? file.name : 'Click to choose a CV file'}</strong>
          <p>The backend extracts text, stores the CV, and triggers analysis.</p>
        </label>

        {error ? <p className="form-error">{error}</p> : null}
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? 'Processing CV...' : 'Upload and analyze'}
        </button>
      </form>

      {uploadResult ? (
        <section className="result-panel">
          <h4>Upload saved</h4>
          <p>{uploadResult.fileName}</p>
          <pre>{uploadResult.rawText.slice(0, 800)}</pre>
        </section>
      ) : null}

      {analysis ? (
        <section className="result-panel">
          <h4>CV analysis</h4>
          <p>{analysis.summary}</p>
          <div className="tag-cloud">
            {(analysis.skills || []).map((skill) => (
              <span key={skill} className="skill-chip success">{skill}</span>
            ))}
          </div>
          <p className="muted-copy">Strengths: {(analysis.strengths || []).join(' | ')}</p>
        </section>
      ) : null}
    </div>
  );
}
