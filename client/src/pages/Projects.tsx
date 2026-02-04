import { ExternalLink, Github } from "lucide-react";
import { useState } from "react";

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Multimodal Sentiment Analysis",
      problem: "Emotion understanding from combined audio and text inputs",
      tech: ["PyTorch", "wav2vec2", "BERT", "Fusion Models"],
      impact: "18% accuracy improvement, F1 score: 0.8",
      period: "Oct - Nov 2024",
      description:
        "Designed multimodal sentiment system processing spoken audio and text transcripts. Extracted speech features using MFCCs and wav2vec2 embeddings with BERT text processing.",
    },
    {
      id: 2,
      title: "Credit Risk Assessment (MCMC)",
      problem: "Probabilistic credit default prediction with Bayesian inference",
      tech: ["PyMC", "Bayesian Inference", "MCMC Sampling", "Scikit-learn"],
      impact: "87% AUC, 12% false positive reduction",
      period: "Oct - Dec 2024",
      description:
        "Developed probabilistic risk scoring model using MCMC sampling for credit default prediction. Incorporated credit history and income stability variables.",
    },
    {
      id: 3,
      title: "AI Signature Forgery Detection",
      problem: "Secure signature verification for banking applications",
      tech: ["CNN", "Siamese Networks", "FastAPI", "REST APIs"],
      impact: "0.93 AUC-ROC, 22% false positive reduction",
      period: "Sep - Nov 2024",
      description:
        "Built robust signature verification system trained on 12,000+ samples. Deployed secure REST API solution with advanced deep learning architectures.",
    },
    {
      id: 4,
      title: "Meal Demand Prediction",
      problem: "Optimize food supply across 13 campus hostels",
      tech: ["XGBoost", "Random Forest", "Feature Engineering", "Data Pipeline"],
      impact: "25% food wastage reduction, 15% RMSE improvement",
      period: "Jan - Apr 2025",
      description:
        "Developed ML models for precise meal demand forecasting. Processed data from 8,200+ students across all campus hostels.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="text-xl font-bold neon-text-violet">
            Ayush Kumar
          </a>
          <div className="hidden md:flex gap-8">
            <a href="/" className="text-sm font-medium hover:text-accent transition">
              Home
            </a>
            <a href="/projects" className="text-sm font-medium text-accent">
              Projects
            </a>
            <a href="/experience" className="text-sm font-medium hover:text-accent transition">
              Experience
            </a>
            <a href="/achievements" className="text-sm font-medium hover:text-accent transition">
              Achievements
            </a>
          </div>
        </div>
      </nav>

      {/* Projects Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <h1 className="text-5xl font-bold mb-4">Featured Projects</h1>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
            Research-grade projects showcasing expertise in machine learning, deep learning, and applied data science
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground italic">{project.problem}</p>
                </div>

                <div className="mb-4 p-3 bg-accent/10 rounded border border-accent/30">
                  <p className="text-sm font-medium text-accent flex items-center gap-2">
                    <span className="font-bold">→</span>
                    {project.impact}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {hoveredProject === project.id && (
                  <div className="mt-4 pt-4 border-t border-border animate-in fade-in duration-200">
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </div>
                )}

                <p className="text-xs text-muted-foreground mt-4">{project.period}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
