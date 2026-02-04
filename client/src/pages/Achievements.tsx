export default function Achievements() {
  const achievements = [
    {
      title: "Enactus Nationals Top 10",
      description: "College finalist in Enactus Nationals 2023 (Mature Stage) with Project Ark proposal",
      icon: "🏆",
    },
    {
      title: "Vahani Scholarship",
      description: "One of 50 recipients across India for meritorious academic track record",
      icon: "⭐",
    },
    {
      title: "NCC B Certificate",
      description: "Earned through strong discipline, teamwork, and leadership skills",
      icon: "🎖️",
    },
    {
      title: "Best Sportsperson Award",
      description: "Rohit Guruwara Award for first-year students at IIT Roorkee",
      icon: "🥇",
    },
  ];

  const leadership = [
    {
      role: "R&D Executive Member",
      organization: "Enactus IIT Roorkee",
      period: "Apr 2024 - Feb 2025",
      description:
        "Contributed to sustainable social entrepreneurship projects (Ark, ReStove, Anushrti) by applying customer insights, design thinking, and technology scouting to drive innovation and new business development.",
    },
    {
      role: "Executive Member, Sports Council",
      organization: "Jawahar Bhawan, IIT Roorkee",
      period: "Oct 2024 - Jun 2025",
      description:
        "Led planning and execution of hostel-level sports events, fostering teamwork, enhancing sports culture, and building skills in leadership, event coordination, communication, and conflict resolution.",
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
            <a href="/experience" className="text-sm font-medium hover:text-accent transition">
              Experience
            </a>
            <a href="/achievements" className="text-sm font-medium text-accent">
              Achievements
            </a>
          </div>
        </div>
      </nav>

      {/* Achievements Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <h1 className="text-5xl font-bold mb-4">Achievements & Awards</h1>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
            Recognition for academic excellence, leadership, and contributions to the community
          </p>

          {/* Awards Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {achievements.map((achievement, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg border border-border hover:border-accent/50 transition-all duration-300 neon-glow"
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                <p className="text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </div>

          {/* Leadership Roles */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold mb-12">Leadership Roles</h2>
            <div className="space-y-8 max-w-4xl">
              {leadership.map((role, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-lg border-l-4 border-accent bg-card hover:bg-card/80 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{role.role}</h3>
                      <p className="text-lg text-accent font-medium">{role.organization}</p>
                    </div>
                    <p className="text-sm text-muted-foreground font-medium mt-2 md:mt-0">
                      {role.period}
                    </p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{role.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-20 p-8 rounded-lg border border-border bg-card">
            <h2 className="text-3xl font-bold mb-6">Education</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-2">B.Tech. in Metallurgical & Materials Engineering</h3>
                <p className="text-accent font-medium mb-1">Indian Institute of Technology, Roorkee</p>
                <p className="text-muted-foreground">
                  Currently in 3rd Year (1st Semester) | CGPA: 8.11/10
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Intermediate (Class XII)</h3>
                <p className="text-accent font-medium mb-1">Jawahar Navodaya Vidyalaya, Bangalore Urban</p>
                <p className="text-muted-foreground">Score: 96.00%</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Matriculate (Class X)</h3>
                <p className="text-accent font-medium mb-1">Jawahar Navodaya Vidyalaya, Bangalore Urban</p>
                <p className="text-muted-foreground">Score: 98.40%</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
