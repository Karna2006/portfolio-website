import { Github, Linkedin, Mail, Download, Instagram } from "lucide-react";
import { useState } from "react";

/**
 * Redesigned Portfolio - Matching Reference Design
 * Dark Theme with Cyan/Teal Accents
 * Feature cards in About section, reorganized skills by category
 */

export default function Home() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [collegePhotoUrl, setCollegePhotoUrl] = useState<string | null>(null);
  const [schoolPhotoUrl, setSchoolPhotoUrl] = useState<string | null>(null);
  const [projectPhotos, setProjectPhotos] = useState<{ [key: number]: string }>({});
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const skillCategories = [
    {
      title: "Programming & Analytics",
      skills: ["Python", "C++", "SQL", "Pandas", "NumPy", "Scikit-learn", "SciPy", "Statsmodels"],
    },
    {
      title: "AI & LLMs",
      skills: ["LLM Fine-tuning", "LoRA/QLoRA", "LLaMA-3.1", "BERT", "HuggingFace", "Bayesian Inference", "MCMC", "RAG", "Prompt Engineering"],
    },
    {
      title: "Deep Learning & Vision",
      skills: ["PyTorch", "TensorFlow", "CNNs", "Siamese Networks", "Computer Vision", "OCR", "Image Classification", "Transformers"],
    },
    {
      title: "Data Visualization & BI",
      skills: ["PowerBI", "Tableau", "Matplotlib", "Seaborn", "Plotly", "Excel", "Data Storytelling", "Looker Studio"],
    },
    {
      title: "Databases & Cloud",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "AWS S3", "AWS EC2", "Azure ML", "Google Cloud", "Firebase"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git/GitHub", "Docker", "FastAPI", "Jupyter", "VS Code", "JIRA", "Confluence", "Vercel", "Hugging Face"],
    },
  ];

  const projects = [
    {
      title: "Enterprise Middleware and API Integration Platform",
      description: "Scalable middleware platform for seamless API integration and LLM-powered mapping",
      impact: "40% reduction in integration time, 35% fewer configuration errors",
      tech: ["FastAPI", "JWT Authentication", "LLM Integration", "Real-time Dashboards"],
      period: "Tech GC, Students Technical Council",
      details: "Led development of scalable middleware platform successfully cutting integration time by 40%. Implemented intelligent LLM-powered mapping system reducing manual configuration errors by 35%. Built comprehensive JWT authentication with real-time dashboards and advanced monitoring capabilities.",
    },
    {
      title: "Deep Learning based Carbohydrate Active Enzyme Prediction",
      description: "Advanced CNN models for accurate enzyme prediction and data preprocessing",
      impact: "70% improvement in data quality",
      tech: ["TensorFlow", "CNN", "Python", "Data Preprocessing"],
      period: "IIT Roorkee",
      details: "Developed comprehensive Python scripts for efficient CAZyme data preprocessing and cleaning workflows. Implemented advanced CNN models using TensorFlow framework for highly accurate enzyme prediction. Achieved substantial 70% improvement in overall data quality for enhanced model training.",
    },
    {
      title: "Multimodal Sentiment Analysis",
      description: "Emotion understanding from combined audio and text inputs",
      impact: "18% accuracy improvement, F1 score: 0.8",
      tech: ["PyTorch", "wav2vec2", "BERT", "Fusion Models"],
      period: "Oct - Nov 2024",
    },
    {
      title: "Credit Risk Assessment (MCMC)",
      description: "Probabilistic credit default prediction with Bayesian inference",
      impact: "87% AUC, 12% false positive reduction",
      tech: ["PyMC", "Bayesian Inference", "MCMC", "Scikit-learn"],
      period: "Oct - Dec 2024",
    },
    {
      title: "AI Signature Forgery Detection",
      description: "Secure signature verification for banking applications",
      impact: "0.93 AUC-ROC, 22% false positive reduction",
      tech: ["CNN", "Siamese Networks", "FastAPI", "REST APIs"],
      period: "Sep - Nov 2024",
    },
    {
      title: "Meal Demand Prediction",
      description: "Optimize food supply across 13 campus hostels",
      impact: "25% food wastage reduction, 15% RMSE improvement",
      tech: ["XGBoost", "Random Forest", "Feature Engineering"],
      period: "Jan - Apr 2025",
    },
  ];

  const experiences = [
    {
      role: "Research Internship",
      company: "Prof. Jitin Singla, IIT Roorkee",
      period: "May 2025 - Dec 2025",
      description: "Improving OCR and translation accuracy using advanced LLM pipelines and vision models",
    },
  ];

  const education = [
    {
      degree: "B.Tech. from Indian Institute of Technology, Roorkee",
      details: "Currently in 3rd Year | CGPA: 8.11/10",
      photoUrl: collegePhotoUrl,
      setPhotoUrl: setCollegePhotoUrl,
    },
    {
      degree: "Intermediate (Class XII)",
      school: "Jawahar Navodaya Vidyalaya, Bangalore Urban",
      details: "Score: 96.00%",
      photoUrl: schoolPhotoUrl,
      setPhotoUrl: setSchoolPhotoUrl,
    },
  ];

  const achievements = [
    "Top 10 College finalist in Enactus Nationals 2023 under Mature Stage project with the proposal of Project Ark",
    "One of the 50 recipients across India of Vahani Scholarship based on meritorious academic track record",
    "Earned NCC B Certificate reflecting strong discipline, teamwork, and leadership skills",
    "Recipient of the Rohit Guruwara Award for Best Sportsperson among first-year students at IIT Roorkee",
    "Secured silver medal in Cricket at 56th INTER IIT SPORTS MEET 2023-24",
  ];

  const porsAndLeadership = [
    {
      role: "Research and Development Executive Member",
      organization: "Enactus, IIT Roorkee",
      description: "Contributed to sustainable social entrepreneurship projects (Ark, ReStove, Anushrti) by applying customer insights, design thinking, and technology scouting to drive innovation and new business development.",
    },
    {
      role: "Executive Member, Public Relations Vertical",
      organization: "Student Technical Council",
      description: "Spearheaded outreach and partnership initiatives for IIT Roorkee's technical fest, leveraging strategic communication and stakeholder engagement to execute high-impact events in collaboration with internal and external partners.",
    },
    {
      role: "Executive Member, Sports Council",
      organization: "Jawahar Bhawan, IIT Roorkee",
      description: "Led planning and execution of hostel-level sports events, fostering teamwork, enhancing sports culture, and building skills in leadership, event coordination, communication, and conflict resolution.",
    },
    {
      role: "Executive Member",
      organization: "Hostel Council, IIT Roorkee",
      description: "Coordinated welfare and community engagement initiatives for hostel residents, acting as a liaison with administration and developing strong leadership, organizational, and conflict resolution skills.",
    },
  ];

  const handleProjectPhotoUpload = (projectIdx: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      setProjectPhotos(prev => ({
        ...prev,
        [projectIdx]: event.target?.result as string
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");

    try {
      // Send message to backend API
      const response = await fetch("/api/trpc/contact.sendMessage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          json: {
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
          },
        }),
        credentials: "include",
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setFormStatus("idle"), 3000);
      } else {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 3000);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <a href="#home" className="text-xl font-bold cyan-text hover:opacity-80 transition">
            Ayush
          </a>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#about" className="text-sm font-medium hover:cyan-text transition">
              About
            </a>
            <a href="#skills" className="text-sm font-medium hover:cyan-text transition">
              Skills
            </a>
            <a href="#experience" className="text-sm font-medium hover:cyan-text transition">
              Experience
            </a>
            <a href="#projects" className="text-sm font-medium hover:cyan-text transition">
              Projects
            </a>
            <a href="#pors" className="text-sm font-medium hover:cyan-text transition">
              Leadership
            </a>
            <a href="#achievements" className="text-sm font-medium hover:cyan-text transition">
              Achievements
            </a>
            <a href="#education" className="text-sm font-medium hover:cyan-text transition">
              Education
            </a>
            <a href="#contact" className="text-sm font-medium hover:cyan-text transition">
              Contact
            </a>
            <a
              href="https://files.manuscdn.com/user_upload_by_module/session_file/310519663334853164/gGIWLKdGnfXzNSGw.pdf"
              download="Ayush_Kumar-CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-background font-medium hover:shadow-lg transition-all"
            >
              <Download size={16} />
              Resume
            </a>
            <a href="#contact" className="cta-button">
              Get in Touch
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <p className="text-cyan-text text-sm font-semibold mb-4 hero-subtitle">Hi, I am</p>
              <h1 className="text-5xl md:text-6xl font-bold mb-4 hero-title">
                Ayush Kumar
                <br />
                <span className="cyan-text">Poddar</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-2 hero-subtitle">AI & Data Science Enthusiast</p>
              <p className="text-muted-foreground mb-8 max-w-xl leading-relaxed hero-description">
                Based in India 🇮🇳. I build intelligent systems—LLM fine-tuning, computer vision models, and ML pipelines. My focus is on research-driven development, rigorous experimentation, and delivering measurable impact. I enjoy breaking complex problems into simple, scalable solutions.
              </p>

              <div className="flex flex-wrap gap-3 mb-8 hero-buttons">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent text-cyan-text text-sm font-medium">
                  🤖 AI/ML
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent text-cyan-text text-sm font-medium">
                  🧠 LLMs
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent text-cyan-text text-sm font-medium">
                  📊 Data Science
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 hero-buttons">
                <a href="#projects" className="cta-button inline-flex items-center justify-center gap-2">
                  View Projects
                </a>
                <a href="https://files.manuscdn.com/user_upload_by_module/session_file/310519663334853164/gGIWLKdGnfXzNSGw.pdf" download className="cta-button secondary inline-flex items-center justify-center gap-2">
                  <Download size={18} />
                  Resume
                </a>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 mt-8 hero-social">
                <a href="https://github.com/Karna2006" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:cyan-text transition">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/ayush-kumar-poddar-b09b692a2/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:cyan-text transition">
                  <Linkedin size={24} />
                </a>
                <a href="https://www.instagram.com/ayushkumarp_23/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:cyan-text transition">
                  <Instagram size={24} />
                </a>
                <a href="mailto:ayushkumarpoddar23@gmail.com" className="text-muted-foreground hover:cyan-text transition">
                  <Mail size={24} />
                </a>
              </div>
            </div>

            {/* Photo Section - Circular */}
            <div className="flex justify-center profile-pic-wrapper">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                {photoUrl ? (
                  <div className="w-full h-full profile-pic-container glow-animate border-2 border-accent">
                    <img
                      src={photoUrl}
                      alt="Ayush Kumar Poddar"
                      className="profile-pic-circle w-full h-full"
                    />
                    <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-background font-medium text-sm">
                      🟢 Open to Work
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full profile-pic-container glow-animate border-2 border-accent/50 bg-card">
                    <div className="text-center">
                      <div className="text-6xl mb-4">📸</div>
                      <p className="text-muted-foreground mb-4">Add your photo</p>
                      <label className="cta-button cursor-pointer inline-block">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                setPhotoUrl(event.target?.result as string);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                        Upload Photo
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-28 bg-card/30">
        <div className="container">
          <h2 className="text-4xl font-bold mb-4">
            About <span className="cyan-text">Me</span>
          </h2>
          <p className="text-muted-foreground mb-16 max-w-2xl">
            Crafting data-driven solutions & intelligent systems
          </p>

          <div className="max-w-4xl">
            <h3 className="text-xl font-bold cyan-text mb-4">Background</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              With a passion for AI and data science, I've been building intelligent systems that solve real-world problems. My work spans LLM fine-tuning, computer vision, and applied machine learning. Currently researching advanced OCR and translation pipelines at IIT Roorkee, contributing to India's most accurate Sanskrit OCR system.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in research-driven development, rigorous experimentation, and delivering measurable impact. Beyond AI, I'm involved in Enactus (sustainable entrepreneurship) and Sports Council leadership at IIT Roorkee.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-28 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-4">
            Skills & <span className="cyan-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground mb-16 max-w-2xl">
            Technologies I've worked with in real-world projects and professional environments
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <div key={idx} className="bg-card/50 p-6 rounded-lg border border-border">
                <h3 className="text-lg font-semibold cyan-text mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 md:py-28 bg-card/30">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">
            Professional <span className="cyan-text">Journey</span>
          </h2>

          <div className="space-y-8 max-w-4xl">
            {experiences.map((exp, idx) => (
              <div key={idx} className="border-l-4 border-accent pl-8 py-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-lg cyan-text font-medium">{exp.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium mt-2 md:mt-0">{exp.period}</p>
                </div>
                <p className="text-muted-foreground">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-28 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">
            Featured <span className="cyan-text">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                {/* Project Photo Upload */}
                <div className="mb-4">
                  {projectPhotos[idx] ? (
                    <div className="w-full h-48 rounded-lg overflow-hidden border border-border mb-4">
                      <img
                        src={projectPhotos[idx]}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <label className="w-full h-48 rounded-lg border-2 border-dashed border-border hover:border-accent transition cursor-pointer flex items-center justify-center bg-card/50 mb-4">
                      <div className="text-center">
                        <div className="text-3xl mb-2">📸</div>
                        <p className="text-xs text-muted-foreground">Click to add project image</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleProjectPhotoUpload(idx, file);
                          }
                        }}
                      />
                    </label>
                  )}
                </div>

                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground italic mb-4">{project.description}</p>

                <div className="mb-4 p-3 bg-accent/10 rounded border border-accent/30">
                  <p className="text-sm font-medium cyan-text flex items-center gap-2">
                    <span className="font-bold">→</span>
                    {project.impact}
                  </p>
                </div>

                {project.details && (
                  <p className="text-sm text-muted-foreground mb-4">{project.details}</p>
                )}

                <div className="mb-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">{project.period}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORs and Leadership Section */}
      <section id="pors" className="py-20 md:py-28 bg-card/30">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">
            Positions of Responsibility & <span className="cyan-text">Leadership</span>
          </h2>

          <div className="space-y-8 max-w-4xl">
            {porsAndLeadership.map((por, idx) => (
              <div key={idx} className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-bold mb-2">{por.role}</h3>
                <p className="text-lg cyan-text font-medium mb-3">{por.organization}</p>
                <p className="text-muted-foreground leading-relaxed">{por.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 md:py-28 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">
            Achievements & <span className="cyan-text">Awards</span>
          </h2>

          <div className="max-w-4xl space-y-4">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="p-6 rounded-lg border border-border bg-card/50 hover:border-accent transition-all">
                <div className="flex gap-4">
                  <div className="text-2xl flex-shrink-0">🏆</div>
                  <p className="text-foreground leading-relaxed">{achievement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 md:py-28 bg-card/30">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">
            <span className="cyan-text">Education</span>
          </h2>

          <div className="space-y-12 max-w-4xl">
            {education.map((edu, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-8 items-start">
                {/* Education Info */}
                <div className="p-6 rounded-lg border border-border bg-card">
                  <h3 className="text-xl font-bold mb-2">{edu.degree}</h3>
                  {edu.school && <p className="text-lg cyan-text font-medium mb-2">{edu.school}</p>}
                  <p className="text-muted-foreground">{edu.details}</p>
                </div>

                {/* Photo Upload */}
                <div>
                  {edu.photoUrl ? (
                    <div className="w-full h-64 rounded-lg overflow-hidden border-2 border-accent cyan-glow">
                      <img
                        src={edu.photoUrl}
                        alt={edu.degree}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <label className="w-full h-64 rounded-lg border-2 border-dashed border-border hover:border-accent transition cursor-pointer flex items-center justify-center bg-card/50">
                      <div className="text-center">
                        <div className="text-4xl mb-3">📷</div>
                        <p className="text-sm text-muted-foreground">Click to add {idx === 0 ? "college" : "school"} photo</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              edu.setPhotoUrl(event.target?.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-4 text-center">
              Let's <span className="cyan-text">Connect</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-16 text-center">
              Have a project in mind or want to discuss AI/ML opportunities? I'd love to hear from you!
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold cyan-text mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <a href="mailto:ayushkumarpoddar23@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:cyan-text transition">
                      <Mail size={20} />
                      <span>ayushkumarpoddar23@gmail.com</span>
                    </a>
                    <a href="mailto:ayush_kp@mt.iitr.ac.in" className="flex items-center gap-3 text-muted-foreground hover:cyan-text transition">
                      <Mail size={20} />
                      <span>ayush_kp@mt.iitr.ac.in</span>
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold cyan-text mb-4">Follow Me</h3>
                  <div className="flex gap-4">
                    <a href="https://github.com/Karna2006" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:cyan-text transition" title="GitHub">
                      <Github size={24} />
                    </a>
                    <a href="https://www.linkedin.com/in/ayush-kumar-poddar-b09b692a2/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:cyan-text transition" title="LinkedIn">
                      <Linkedin size={24} />
                    </a>
                    <a href="https://www.instagram.com/ayushkumarp_23/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:cyan-text transition" title="Instagram">
                      <Instagram size={24} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Subject of your message"
                    value={formData.subject}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={handleFormChange}
                    rows={5}
                    className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent resize-none"
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="cta-button w-full"
                  disabled={formStatus === "loading"}
                >
                  {formStatus === "loading" ? "Sending..." : formStatus === "success" ? "Message Sent! ✓" : "Send Message"}
                </button>
                {formStatus === "error" && (
                  <p className="text-sm text-red-500">Error sending message. Please try again.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <p className="font-semibold text-lg">
                Ayush Kumar <span className="cyan-text">Poddar</span>
              </p>
              <p className="text-muted-foreground">AI & Data Science Enthusiast | IIT Roorkee</p>
            </div>
            <p className="text-muted-foreground text-sm mt-6 md:mt-0">
              © 2025 Ayush Kumar Poddar. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
