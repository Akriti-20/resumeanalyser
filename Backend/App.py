from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz  # PyMuPDF
import os

app = Flask(__name__)
CORS(app)

def extract_text_from_pdf(file_path):
    text = ""
    with fitz.open(file_path) as doc:
        for page in doc:
            text += page.get_text()
    return text

# Home route
@app.route('/')
def home():
    return "AI Resume Analyzer Backend is Running"

# Resume analysis route
@app.route('/analyze', methods=['POST'])
def analyze_resume():
    if 'resume' not in request.files:
        return jsonify({"error": "No resume uploaded"}), 400
    
    resume_file = request.files['resume']
    job_description = request.form.get('job_description', '')

    file_path = "temp_resume.pdf"
    resume_file.save(file_path)

    try:
        resume_text = extract_text_from_pdf(file_path)

        score = 75
        suggestions = [
            "Add more quantifiable achievements.",
            "Include keywords like 'React' or 'Agile' found in the job description."
        ]

        return jsonify({
            "score": score,
            "text_preview": resume_text[:200] + "...",
            "suggestions": suggestions
        })

    finally:
        if os.path.exists(file_path):
            os.remove(file_path)

if __name__ == "__main__":
    app.run(debug=True, port=5000)