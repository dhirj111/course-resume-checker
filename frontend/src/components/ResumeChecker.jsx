import React, { useState } from 'react';
import { Award } from 'lucide-react';

const ResumeChecker = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkResumeScore = async () => {
    if (!resumeText.trim() || !jobTitle.trim()) {
      alert('Please fill in both fields');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/resume/check-score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          jobTitle
        })
      });

      const data = await response.json();

      if (data.success) {
        setScore(data);
      } else {
        alert(data.message || 'Error checking resume');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const resetScore = () => {
    setResumeText('');
    setJobTitle('');
    setScore(null);
  };

  return (
    <section className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Award className="mr-2" />
        Resume Score Checker
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Job Title</label>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g., Full Stack Developer"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Resume Text</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text here..."
            rows="8"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div className="flex gap-4">
          <button
            onClick={checkResumeScore}
            disabled={loading}
            className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:bg-gray-400"
          >
            {loading ? 'Checking...' : 'Check Score'}
          </button>
          <button
            onClick={resetScore}
            className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
          >
            Reset
          </button>
        </div>

        {score && (
          <div className="mt-6 p-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg text-white">
            <h3 className="text-xl font-semibold mb-2">Your Score</h3>
            <div className="text-5xl font-bold mb-2">{score.score}/100</div>
            <div className="text-sm opacity-90 mb-3">{score.feedback}</div>

            <div className="text-sm mt-4 space-y-1">
              <p>✓ Job Title Match: {score.matchedJobTitle ? 'Yes (+50)' : 'No'}</p>
              <p>✓ Keywords Found: {score.foundKeywords.join(', ') || 'None'}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ResumeChecker;
