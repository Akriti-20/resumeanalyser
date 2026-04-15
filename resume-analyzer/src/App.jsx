import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { UploadCloud, FileText, Sparkles } from "lucide-react";

export default function App() {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeResume = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jd);

    try {
      const res = await axios.post("http://localhost:5000/analyze", formData);
      setResult(res.data);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-indigo-950 text-white p-6">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold flex justify-center items-center gap-2">
          🤖 AI Resume Analyzer
        </h1>
        <p className="text-gray-400 mt-2">
          Smart ATS scoring • Skill detection • AI insights
        </p>
      </motion.div>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">

        {/* LEFT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl"
        >

          <div className="flex items-center gap-2 mb-4">
            <UploadCloud />
            <h2 className="text-xl font-semibold">Upload Resume</h2>
          </div>

          {/* FILE UPLOAD */}
          <label className="border-2 border-dashed border-indigo-400 rounded-xl p-6 text-center cursor-pointer hover:bg-white/5 transition block">
            <input
              type="file"
              className="hidden"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <FileText className="mx-auto mb-2" />
            {file ? file.name : "Drag & Drop or Click to Upload"}
          </label>

          {/* JOB DESCRIPTION */}
          <textarea
            placeholder="Paste Job Description (Optional)"
            className="w-full mt-4 p-3 rounded-xl bg-black/40 border border-gray-700 outline-none focus:border-indigo-400 transition"
            rows={6}
            onChange={(e) => setJd(e.target.value)}
          />

          {/* BUTTON */}
          <button
            onClick={analyzeResume}
            className="mt-5 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            <Sparkles size={18} />
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </motion.div>

        {/* RIGHT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl"
        >

          {!result ? (
            <div className="text-gray-400 text-center mt-20">
              Upload a resume to see AI-powered insights
            </div>
          ) : (
            <div>

              {/* SCORE CARD */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold">ATS Score</h2>
                <div className="text-5xl font-extrabold text-indigo-400 mt-2">
                  {result.score}%
                </div>
              </div>

              {/* MATCHED */}
              <div className="mb-4">
                <h3 className="text-green-400 font-semibold mb-2">Matched Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {result.matched_skills.map((s, i) => (
                    <span key={i} className="bg-green-500/20 px-3 py-1 rounded-full text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* MISSING */}
              <div className="mb-4">
                <h3 className="text-red-400 font-semibold mb-2">Missing Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {result.missing_skills.map((s, i) => (
                    <span key={i} className="bg-red-500/20 px-3 py-1 rounded-full text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* SUGGESTIONS */}
              <div>
                <h3 className="text-yellow-300 font-semibold mb-2">
                  AI Suggestions
                </h3>
                <ul className="space-y-2 text-gray-300">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="bg-white/5 p-2 rounded-lg">
                      • {s}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}