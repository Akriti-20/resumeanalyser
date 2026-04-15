import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UploadCloud, FileText, Sparkles, CheckCircle, 
  AlertCircle, FileCheck2, Sun, Moon 
} from "lucide-react";

export default function App() {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Theme state
  const [theme, setTheme] = useState("dark");
  const [isHoveringDrag, setIsHoveringDrag] = useState(false);

  useEffect(() => {
    // Apply theme attribute to body for global scrollbars & background color transitions
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  const analyzeResume = async () => {
    if (!file || !jd) {
      alert("Please upload a resume and paste a job description.");
      return;
    }
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jd);

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/analyze", formData);
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Something went wrong while analyzing the resume.");
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsHoveringDrag(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsHoveringDrag(false);
  }

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHoveringDrag(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  // Stagger variants for the results
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="app-container" data-theme={theme}>
      
      {/* Header Row */}
      <motion.div 
        className="header-row"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="title-main">
          <Sparkles className="icon-main" style={{ color: "var(--accent-glow)", width: 48, height: 48 }} />
          AI Resume Analyzer PRO
        </h1>
        
        <motion.button 
          className="theme-toggle-btn" 
          onClick={toggleTheme}
          whileTap={{ scale: 0.8 }}
          layout
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === "dark" ? (
              <motion.div
                key="moon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>

      <div className="layout-grid">
        {/* LEFT PANEL: UPLOAD & INPUT */}
        <motion.div
          className="glass-panel"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        >
          <h2 className="section-title">
            <UploadCloud />
            Upload Details
          </h2>

          <div
            className={`file-upload-wrapper ${isHoveringDrag ? 'drag-active' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              accept=".pdf,.doc,.docx"
            />
            
            <AnimatePresence mode="wait">
              {!file ? (
                <motion.div key="empty" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <FileText style={{ width: 48, height: 48, margin: '0 auto 1rem', color: "var(--text-placeholder)" }} />
                  <p className="text-sub">Drag & Drop your resume here</p>
                  <p className="text-sub" style={{ fontSize: '0.85rem' }}>or click to browse (.pdf, .doc)</p>
                </motion.div>
              ) : (
                <motion.div key="filled" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <FileCheck2 style={{ width: 48, height: 48, margin: '0 auto 1rem', color: "var(--success)" }} />
                  <p style={{ color: "var(--success)", fontWeight: 600 }}>{file.name}</p>
                  <p className="text-sub" style={{ fontSize: '0.85rem' }}>Ready to analyze</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <textarea
            placeholder="Paste Job Description here..."
            className="textarea-field"
            value={jd}
            onChange={(e) => setJd(e.target.value)}
          />

          <motion.button
            whileHover={(!loading && file && jd.trim()) ? { scale: 1.02, y: -2 } : {}}
            whileTap={(!loading && file && jd.trim()) ? { scale: 0.98 } : {}}
            onClick={analyzeResume}
            className="btn-primary"
            disabled={loading || !file || !jd.trim()}
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Analyzing...
                </motion.div>
              ) : (
                <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Sparkles size={20} />
                  Analyze Resume
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>

        {/* RIGHT PANEL: RESULTS */}
        <motion.div
          className="glass-panel"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{ textAlign: "center", paddingTop: "4rem" }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                  <UploadCloud style={{ width: 64, height: 64, color: "var(--glass-border)" }} />
                </div>
                <h2 className="section-title" style={{ justifyContent: "center" }}>Waiting for Input</h2>
                <p className="text-sub">Upload a resume and job description to see your AI-generated score and feedback.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="loader-container"
              >
                <div className="spinner"></div>
                <p className="text-primary" style={{ marginTop: '1.5rem', fontWeight: 500 }}>Our AI is deep-reading your profile.</p>
                <p className="text-sub" style={{ fontSize: '0.85rem' }}>This only takes a moment...</p>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div
                key="results"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <h2 className="section-title">
                  <CheckCircle color="var(--success)" />
                  Analysis Results
                </h2>

                <motion.div 
                  className="score-circle" 
                  style={{ "--score-deg": `${(result.score / 100) * 360}deg` }}
                  variants={itemVariants}
                >
                  <span className="score-value">{result.score}%</span>
                </motion.div>
                <p style={{ textAlign: "center", marginBottom: "2rem" }} className="text-sub">Match Score</p>

                <motion.div variants={itemVariants} style={{ marginBottom: "1.5rem" }}>
                  <h3 style={{ marginBottom: "0.5rem" }} className="text-primary">Top Matched Skills</h3>
                  <div className="badge-container">
                    {result.matched_skills?.map((skill, i) => (
                      <motion.span 
                        whileHover={{ scale: 1.1, y: -2 }}
                        key={i} 
                        className="badge badge-success"
                      >
                        {skill}
                      </motion.span>
                    ))}
                    {(!result.matched_skills || result.matched_skills.length === 0) && (
                      <span className="text-sub" style={{ fontSize: '0.85rem' }}>No direct matches found.</span>
                    )}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} style={{ marginBottom: "1.5rem" }}>
                  <h3 style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "6px" }} className="text-primary">
                    <AlertCircle size={18} color="var(--error)" />
                    Missing Skills
                  </h3>
                  <div className="badge-container">
                    {result.missing_skills?.map((skill, i) => (
                      <motion.span 
                        whileHover={{ scale: 1.1, y: -2 }}
                        key={i} 
                        className="badge badge-error"
                      >
                        {skill}
                      </motion.span>
                    ))}
                    {(!result.missing_skills || result.missing_skills.length === 0) && (
                      <span className="text-sub" style={{ fontSize: '0.85rem' }}>Looking good! No major missing skills.</span>
                    )}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <h3 style={{ marginBottom: "0.5rem" }} className="text-primary">Suggestions to Improve</h3>
                  <ul className="list-items">
                    {result.suggestions?.map((s, i) => (
                      <motion.li 
                        whileHover={{ x: 6 }}
                        key={i} 
                        className="list-item"
                      >
                        {s}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}