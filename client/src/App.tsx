import { useState } from 'react';
import axios from 'axios';

interface IdeaSubmission {
  title: string;
  description: string;
  industry: string;
}

interface AnalysisResult {
  score: number;
  feedback: string;
  estimatedTime: string;
  recommendedTech: string[];
}

function App() {
  const [idea, setIdea] = useState<IdeaSubmission>({ title: '', description: '', industry: 'Technology' });
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // In a real production environment, this URL would be an environment variable
      const response = await axios.post('http://localhost:3000/api/validate', idea);
      setResult(response.data);
    } catch (error) {
      console.error("Error validating idea", error);
      alert("Failed to connect to the Unicraft API. Make sure the backend server is running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-unicraft-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">U</div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Unicraft Tech</span>
          </div>
          <nav>
            <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">Careers</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Validate Your Startup Idea
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-xl text-slate-500">
            Use our AI-powered engine to analyze viability, estimate timeline, and get tech stack recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-slate-800">Submit Concept</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-md border-slate-300 shadow-sm focus:border-unicraft-500 focus:ring-unicraft-500 py-3 px-4 bg-slate-50 border"
                    placeholder="e.g. Uber for Dog Walking"
                    value={idea.title}
                    onChange={(e) => setIdea({ ...idea, title: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                  <select
                    className="w-full rounded-md border-slate-300 shadow-sm focus:border-unicraft-500 focus:ring-unicraft-500 py-3 px-4 bg-slate-50 border"
                    value={idea.industry}
                    onChange={(e) => setIdea({ ...idea, industry: e.target.value })}
                  >
                    <option>Technology</option>
                    <option>Healthcare</option>
                    <option>Finance (FinTech)</option>
                    <option>E-commerce</option>
                    <option>AI</option>
                    <option>Blockchain</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full rounded-md border-slate-300 shadow-sm focus:border-unicraft-500 focus:ring-unicraft-500 py-3 px-4 bg-slate-50 border"
                    placeholder="Describe your solution, target audience, and key features..."
                    value={idea.description}
                    onChange={(e) => setIdea({ ...idea, description: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-unicraft-600 hover:bg-unicraft-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-unicraft-500 transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </span>
                  ) : 'Validate Idea'}
                </button>
              </form>
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-slate-50 flex flex-col justify-center">
            {result ? (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 transform transition-all duration-500 ease-out">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-800">Analysis Report</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${result.score > 75 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {result.score}/100 Viability
                  </span>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">AI Feedback</h4>
                    <p className="text-slate-700 leading-relaxed">{result.feedback}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <h4 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-1">Time to MVP</h4>
                      <p className="font-medium text-slate-900">{result.estimatedTime}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <h4 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-1">Complexity</h4>
                      <p className="font-medium text-slate-900">Medium-High</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-3">Recommended Architecture</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.recommendedTech.map((tech, i) => (
                        <span key={i} className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-unicraft-50 text-unicraft-900 border border-unicraft-100">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-slate-300">
                <div className="mx-auto h-12 w-12 text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="mt-2 text-sm font-medium text-slate-900">No Idea Analyzed</h3>
                <p className="mt-1 text-sm text-slate-500">Submit your project details to unleash the power of Unicraft AI.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Features Grid (Bottom) */}
      <section className="bg-white mt-12 py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mx-auto h-10 w-10 text-unicraft-600 mb-4">
                <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-slate-900">Rapid Development</h3>
              <p className="mt-2 text-sm text-slate-500">From concept to code in record time.</p>
            </div>
            <div>
              <div className="mx-auto h-10 w-10 text-unicraft-600 mb-4">
                <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-slate-900">Secure & Scalable</h3>
              <p className="mt-2 text-sm text-slate-500">Built on future-proof architecture.</p>
            </div>
            <div>
              <div className="mx-auto h-10 w-10 text-unicraft-600 mb-4">
                <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-slate-900">AI-Powered Insights</h3>
              <p className="mt-2 text-sm text-slate-500">Data-driven decisions for your startup.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
