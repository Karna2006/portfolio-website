export default function Experience() {
  const internships = [
    {
      role: "Research Internship",
      company: "Prof. Jitin Singla, IIT Roorkee",
      period: "May 2025 - Present",
      achievements: [
        "Improved OCR and translation accuracy by designing advanced pipelines combining modern LLMs with vision models",
        "Fine-tuned LLaMA-3.1 using LoRA on Samayik dataset, achieving 40% BLEU improvement",
        "Conducted extensive exploration of Sanskrit manuscript errors and developed post-OCR correction strategies",
        "Collaborated with research mentors to generate insights that contributed to India's most accurate Sanskrit OCR system",
      ],
    },
    {
      role: "Data Science Intern",
      company: "QuantIQ Analytics",
      period: "Jan - Apr 2025",
      achievements: [
        "Built and deployed end-to-end ML models for churn prediction, improving retention metrics and business forecasting accuracy",
        "Designed and executed controlled A/B experiments that boosted user engagement by 12% and conversions by 7%",
        "Automated ETL workflows and delivered weekly dashboards to five stakeholder teams, enabling faster data-driven decision-making",
        "Discovered key behavioral insights through deep data exploration that directly influenced product strategy",
      ],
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
            <a href="/projects" className="text-sm font-medium hover:text-accent transition">
              Projects
            </a>
            <a href="/experience" className="text-sm font-medium text-accent">
              Experience
            </a>
            <a href="/achievements" className="text-sm font-medium hover:text-accent transition">
              Achievements
            </a>
          </div>
        </div>
      </nav>

      {/* Experience Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <h1 className="text-5xl font-bold mb-4">Professional Experience</h1>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
            Internships and research positions focused on real-world impact and measurable outcomes
          </p>

          <div className="space-y-12 max-w-4xl">
            {internships.map((internship, idx) => (
              <div
                key={idx}
                className="border-l-4 border-accent pl-8 py-4 hover:border-primary transition-colors duration-300 neon-glow rounded-r-lg p-6 ml-0"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">{internship.role}</h2>
                    <p className="text-lg text-accent font-medium">{internship.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium mt-2 md:mt-0">
                    {internship.period}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Key Achievements
                  </p>
                  <ul className="space-y-2">
                    {internship.achievements.map((achievement, aidx) => (
                      <li key={aidx} className="text-muted-foreground flex gap-3">
                        <span className="text-accent font-bold mt-1 text-lg">◆</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
