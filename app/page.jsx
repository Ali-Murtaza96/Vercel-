const experience = [
  {
    role: "Head of Editorial & Content",
    company: "IGN Pakistan",
    period: "2023 — Present",
    number: "01",
    points: [
      "Set editorial vision for gaming, entertainment, and technology coverage.",
      "Oversee commissioning, editing, publishing calendars, and quality standards.",
      "Develop coverage plans around major game releases, esports events, and hardware.",
      "Coordinate audience growth across search, social media, video, and community channels."
    ]
  },
  {
    role: "Senior Gaming Editor",
    company: "Pixel District Media",
    period: "2023 — Present",
    number: "02",
    points: [
      "Managed reviews, previews, features, and news coverage across gaming platforms.",
      "Introduced editorial standards for fact-checking and review consistency.",
      "Mentored junior writers and collaborated with video production teams."
    ]
  },
  {
    role: "Gaming & Technology Writer",
    company: "The Digital Desk",
    period: "2023 — Present",
    number: "03",
    points: [
      "Produced reporting and analysis on gaming hardware, software, and esports.",
      "Developed interviews, product explainers, and long-form editorial features."
    ]
  }
];

const skills = [
  "Editorial Strategy", "Gaming Journalism", "Digital Publishing",
  "Team Leadership", "Audience Development", "Content Operations",
  "Media Partnerships", "SEO & Analytics", "Video & Social Media"
];

const highlights = [
  "Created an editorial roadmap connecting international gaming news with Pakistani audiences.",
  "Established a review framework emphasizing transparency and consistent testing.",
  "Planned community-led coverage featuring local creators, esports organizers, and developers."
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top" aria-label="Ali Murtaza home">AM<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#expertise">Expertise</a>
          <a href="#contact" className="nav-cta">Get in touch <span>↗</span></a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> EDITORIAL LEADERSHIP · GAMING CULTURE · DIGITAL MEDIA</div>
          <h1>Stories shape<br />the <em>culture.</em></h1>
          <p className="hero-intro">I’m Ali Murtaza — Head of IGN Pakistan, focused on building meaningful gaming coverage and connecting global entertainment with local audiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">Explore my work <span>↘</span></a>
            <a className="text-link" href="#about">More about me <span>↗</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract editorial graphic">
          <div className="art-grid"></div>
          <div className="art-ring ring-one"></div>
          <div className="art-ring ring-two"></div>
          <div className="art-cross">✳</div>
          <div className="art-label">INDEPENDENT<br/>PERSPECTIVE<br/><span>PAKISTAN / 2026</span></div>
          <div className="art-index">AM — 001</div>
        </div>
        <div className="hero-bottom">
          <span>BASED IN PAKISTAN</span>
          <span>SCROLL TO EXPLORE <b>↓</b></span>
          <span>01 / 04</span>
        </div>
      </section>

      <section className="about section shell" id="about">
        <div className="section-kicker"><span>01</span> / THE PROFILE</div>
        <div className="about-content">
          <h2>At the intersection of<br/><em>games, media & people.</em></h2>
          <div className="about-text">
            <p className="lead">A media executive with a strong interest in gaming culture, consumer technology, and digital storytelling.</p>
            <p>As Head of Editorial & Content at IGN Pakistan, I guide coverage priorities, develop local industry relationships, and build an audience-first publishing strategy.</p>
            <div className="about-note"><span className="note-line"></span><span>Curiosity first. Clarity always. Community at the center.</span></div>
          </div>
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="shell">
          <div className="section-kicker"><span>02</span> / CAREER</div>
          <div className="section-heading">
            <h2>Experience that<br/><em>moves the story.</em></h2>
            <p>Editorial direction, newsroom craft, and reporting across the gaming and technology landscape.</p>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" key={item.number}>
                <div className="exp-number">{item.number}</div>
                <div className="exp-main">
                  <div className="exp-top"><span>{item.company}</span><span>{item.period}</span></div>
                  <h3>{item.role}</h3>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
                <div className="exp-arrow">↗</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="expertise section shell" id="expertise">
        <div className="section-kicker"><span>03</span> / WHAT I BRING</div>
        <div className="expertise-layout">
          <h2>Good work<br/>needs <em>range.</em></h2>
          <div className="skill-grid">
            {skills.map((skill, i) => <div className="skill" key={skill}><span>0{i + 1}</span>{skill}<b>↗</b></div>)}
          </div>
        </div>
      </section>

      <section className="highlights section">
        <div className="shell">
          <div className="section-kicker"><span>04</span> / SELECTED HIGHLIGHTS</div>
          <div className="highlight-layout">
            <h2>Ideas into<br/><em>impact.</em></h2>
            <div className="highlight-list">
              {highlights.map((item, i) => <div className="highlight" key={item}><span>0{i + 1}</span><p>{item}</p><b>↗</b></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="education section shell">
        <div className="section-kicker"><span>05</span> / EDUCATION</div>
        <div className="education-row">
          <div><span className="muted-label">BACHELOR'S DEGREE</span><h2>Computer Science</h2><p>Bahria University</p></div>
          <div className="education-year">2028</div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="shell">
          <div className="footer-top"><span className="section-kicker"><span>06</span> / THE NEXT CHAPTER</span><span className="footer-mark">AM<span>.</span></span></div>
          <h2>Let’s make<br/><em>something matter.</em></h2>
          <p>Interested in gaming, media, editorial strategy, or building stronger communities? Let’s connect.</p>
          <div className="footer-bottom"><span>ALI MURTAZA · PAKISTAN</span><span>EDITORIAL LEADERSHIP / GAMING MEDIA</span><a href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
