import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Github, Linkedin, Mail, ArrowUpRight, Moon, Sun, Code2, BrainCircuit, Database, Menu, X } from "lucide-react";
import "./styles.css";

const projects = [
  {
    no: "01", category: "AI / DATA", title: "AI Product Analytics Platform",
    description: "An LLM-powered analytics platform that turns natural-language business questions into validated SQL queries and actionable insights.",
    tags: ["Gemini", "Text-to-SQL", "SQL", "Streamlit"],
    outcome: "Schema-aware query generation · KPI analysis · Interactive dashboards",
    link: "https://github.com/neeleshxq/ai-product-analytics"
  },
  {
    no: "02", category: "GENERATIVE AI", title: "Stable Diffusion Video Generation",
    description: "A modular text-to-video pipeline using diffusion transformers and VAE-based latent representations, with spatial-temporal attention.",
    tags: ["PyTorch", "Diffusion Models", "VAE", "Transformers"],
    outcome: "25% improvement in temporal consistency (as reported in project evaluation)",
    link: "https://github.com/neeleshxq"
  },

  {
   no: "03",
   category: "COMPUTER VISION",
   title: "FlakeScope – MoS₂ Image Segmentation",
   description: "An image analysis tool for automatically segmenting MoS₂ flakes and substrate regions from optical microscopy images using intensity-based segmentation.",
   tags: ["Python", "OpenCV", "Image Processing", "Computer Vision"],
   outcome: "Automated region segmentation · Connected-component labeling · Mean intensity and Weber contrast analysis",
   link: "https://github.com/neeleshxq/FlakeScope"
  },

  {
    no: "04", category: "RECOMMENDER SYSTEMS", title: "Hybrid Movie Recommendation System",
    description: "A personalized Top-K recommender combining collaborative filtering, TF-IDF content features and a LightGBM ranking model.",
    tags: ["Python", "TF-IDF", "LightGBM", "Learning-to-Rank"],
    outcome: "Evaluated with temporal Precision@K, Recall@K and NDCG@K",
    link: "https://github.com/neeleshxq"
  },
  {
    no: "05", category: "MACHINE LEARNING", title: "Retail Sales Analytics & Forecasting",
    description: "An end-to-end Walmart store-level sales forecasting pipeline using lag features, rolling windows and an LSTM model.",
    tags: ["TensorFlow", "LSTM", "Time Series", "Pandas"],
    outcome: "WAPE 12.70% · R² 0.9733 · RMSE 3572.45",
    link: "https://github.com/neeleshxq"
  }
];

const skills = [
  { icon: Code2, title: "Programming", items: "Python · C++ · SQL · JavaScript basics" },
  { icon: BrainCircuit, title: "AI & Machine Learning", items: "PyTorch · TensorFlow · Scikit-learn · LLMs · Transformers · RAG · LightGBM" },
  { icon: Database, title: "Data & Backend", items: "PostgreSQL · Pandas · NumPy · FastAPI · Streamlit · Webhooks · n8n" }
];

function App() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [menu, setMenu] = useState(false);
  const categories = ["ALL", "AI / DATA","COMPUTER VISION", "GENERATIVE AI", "RECOMMENDER SYSTEMS", "MACHINE LEARNING",];
  const visible = filter === "ALL" ? projects : projects.filter(p => p.category === filter);

  return (
    <div className={dark ? "site dark" : "site light"}>
      <header className="nav">
        <a className="brand" href="#home">NC<span>.</span></a>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X /> : <Menu />}</button>
        <nav className={menu ? "navlinks open" : "navlinks"}>
          <a href="#about" onClick={() => setMenu(false)}>About</a>
          <a href="#experience" onClick={() => setMenu(false)}>Experience</a>
          <a href="#projects" onClick={() => setMenu(false)}>Projects</a>
          <a href="#skills" onClick={() => setMenu(false)}>Skills</a>
          <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
        </nav>
        <button className="theme" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="eyebrow"><span className="dot"/> OPEN TO SOFTWARE & AI/ML OPPORTUNITIES</div>
          <h1>Hi, I'm <span>Neelesh</span>.<br/>I build software<br/>with data & AI.</h1>
          <p className="hero-copy">Engineering Physics undergraduate at IIT Mandi, interested in building practical software, machine learning systems and AI-powered products.</p>
          <div className="actions">
            <a className="primary-btn" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-btn" href="mailto:neeleshc995@gmail.com">Get in touch <ArrowUpRight size={16}/></a>
          </div>
          <div className="hero-meta"><span>INDIA</span><i/> <span>IIT MANDI · B.TECH 2027</span><i/> <span>SOFTWARE / AI / ML</span></div>
          <div className="scroll-note">SCROLL TO EXPLORE ↓</div>
        </section>

        <section className="section about" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <h2>Curious by nature.<br/><span>Builder by practice.</span></h2>
            <div>
              <p>I'm pursuing a B.Tech. in Engineering Physics at the Indian Institute of Technology, Mandi. I enjoy working at the intersection of software engineering, data and machine learning.</p>
              <p>My work includes LLM-powered analytics, recommendation systems, time-series forecasting and automation. I value practical problem-solving, clean implementation and measurable results.</p>
              <div className="socials">
                <a href="https://github.com/neeleshxq" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
                <a href="https://linkedin.com/in/neeleshchoudhary" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-kicker">02 / EXPERIENCE</div>
          <div className="experience-card">
            <div className="exp-top"><div><div className="exp-company">Everything Fine F&B</div><div className="exp-role">Software Development Intern</div></div><div className="exp-date">JUN 2026 — NOV 2026<br/>GURGAON, INDIA</div></div>
            <ul>
              <li>Automated WhatsApp campaign delivery using n8n and the WhatsApp Business API, and integrated AI-written customer replies using Gemini and FastAPI webhooks.</li>
              <li>Used SQL and PostgreSQL to segment D2C wellness customers by repeat-purchase behaviour and order size, supporting targeted retention campaigns.</li>
            </ul>
            <div className="tags"><span>SQL</span><span>PostgreSQL</span><span>Python</span><span>FastAPI</span><span>n8n</span><span>Gemini API</span><span>Webhooks</span></div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-kicker">03 / SELECTED PROJECTS</div>
          <div className="section-heading"><h2>Things I've <span>built.</span></h2><p>A selection of machine learning, data and AI projects.</p></div>
          <div className="filters">{categories.map(c => <button key={c} className={filter === c ? "active" : ""} onClick={() => setFilter(c)}>{c}</button>)}</div>
          <div className="project-grid">
            {visible.map(p => <article className="project-card" key={p.no}>
              <div className="project-top"><span>{p.no} / {p.category}</span><a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} repository`}><ArrowUpRight/></a></div>
              <h3>{p.title}</h3><p>{p.description}</p>
              <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
              <div className="outcome">{p.outcome}</div>
              <a className="repo-link" href={p.link} target="_blank" rel="noreferrer">VIEW REPOSITORY <ArrowUpRight size={14}/></a>
            </article>)}
          </div>
          <p className="small-note">For projects 02–04, replace the GitHub profile links with the exact repository URLs before publishing.</p>
        </section>

        <section className="section skills" id="skills">
          <div className="section-kicker">04 / TOOLKIT</div>
          <div className="section-heading"><h2>Tools of the <span>trade.</span></h2><p>Technologies and methods I have worked with.</p></div>
          <div className="skill-grid">{skills.map(({icon: Icon, title, items}) => <div className="skill-card" key={title}><Icon size={22}/><h3>{title}</h3><p>{items}</p></div>)}</div>
        </section>

        <section className="section education">
          <div className="section-kicker">05 / EDUCATION</div>
          <div className="education-row"><div><h3>Indian Institute of Technology, Mandi</h3><p>B.Tech. · Engineering Physics</p></div><div className="edu-right">2023 — 2027<br/><strong>CGPA 7.2 / 10</strong></div></div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-kicker">06 / CONTACT</div>
          <h2>Have an interesting<br/><span>problem to solve?</span></h2>
          <p>I'm interested in software development, AI/ML and product-focused engineering opportunities.</p>
          <a className="primary-btn" href="mailto:neeleshc995@gmail.com">Say hello <Mail size={17}/></a>
          <div className="contact-links"><a href="mailto:neeleshc995@gmail.com">neeleshc995@gmail.com</a><a href="https://github.com/neeleshxq" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/neeleshchoudhary" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
        </section>
      </main>
      <footer><span>© 2026 Neelesh Choudhary</span><span>DESIGNED & BUILT WITH REACT</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
