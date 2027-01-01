import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Github, Linkedin, Mail, ArrowUpRight, Moon, Sun, Menu, X } from "lucide-react";
import HeroFolds from "./components/HeroFolds";
import { FilterBar } from "./components/FilterBar";
import { ProjectCard } from "./components/ProjectCard";
import { SearchBar } from "./components/SearchBar";
import { filterOptions, navItems, projects, skills } from "./data";
import { filterProjects } from "./utils/filterProjects";
import type { Filter, Theme } from "./types";
import { ProductPage } from "./product/ProductPage";
import type { ProductRoute } from "./product/ProductPage";
import "./styles.css";

const productRoutes: ProductRoute[] = ["/product", "/product/blinkit-returnsync", "/product/oyo-arrival-assist"];
const productTitles: Record<ProductRoute, string> = {
  "/product": "Product — Neelesh Choudhary",
  "/product/blinkit-returnsync": "ReturnSync — Blinkit PM Case Study",
  "/product/oyo-arrival-assist": "Arrival Assist — OYO Product Teardown",
};

function App() {
  const [path, setPath] = useState<string>(() => window.location.pathname);
  const [theme, setTheme] = useState<Theme>("light");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [query, setQuery] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const siteRef = useRef<HTMLDivElement>(null);

  const navigate = useCallback((next: string): void => {
    if (next !== window.location.pathname || window.location.hash) window.history.pushState(null, "", next);
    setPath(next);
  }, []);

  useEffect(() => {
    const onPopState = (): void => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const productRoute = productRoutes.includes(path as ProductRoute) ? (path as ProductRoute) : null;

  useEffect(() => {
    document.title = productRoute ? productTitles[productRoute] : "Neelesh Choudhary | Portfolio";
    if (productRoute) {
      window.scrollTo({ top: 0, left: 0 });
    } else if (window.location.hash && window.location.hash !== "#home") {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, left: 0 });
    }
  }, [productRoute]);

  useEffect(() => {
    if (productRoute) return;
    const hero = document.getElementById("home");
    const site = siteRef.current;
    if (!hero || !site) return;
    const updateHeroBackgroundHeight = (): void => {
      const main = hero.closest("main") as HTMLElement | null;
      const heroBottom = (main?.offsetTop ?? 0) + hero.offsetTop + hero.offsetHeight;
      site.style.setProperty("--hero-bg-height", `${heroBottom}px`);
    };
    updateHeroBackgroundHeight();
    const resizeObserver = new ResizeObserver(updateHeroBackgroundHeight);
    resizeObserver.observe(hero);
    window.addEventListener("resize", updateHeroBackgroundHeight);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeroBackgroundHeight);
    };
  }, [path, productRoute]);

  useEffect(() => {
    const els = document.querySelectorAll(".section, .hero");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: 0, rootMargin: "0px 0px -100px 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  const smoothTo = (target: number): void => { window.scrollTo({ top: target, behavior: "smooth" }); };
  const handleNavClick = (href: string) => (event: React.MouseEvent): void => {
    closeMenu();
    if (href.startsWith("/")) {
      event.preventDefault();
      navigate(href);
    } else if (path !== "/") {
      event.preventDefault();
      window.history.pushState(null, "", `/${href}`);
      setPath("/");
    } else {
      event.preventDefault();
      window.history.pushState(null, "", href);
      const el=document.querySelector(href); if(el) smoothTo(el.getBoundingClientRect().top + window.scrollY);
    }
  };

  const visible = filterProjects(projects, filter, query);
  const toggleTheme = (): void => setTheme(t => (t === "dark" ? "light" : "dark"));
  const closeMenu = (): void => setMenuOpen(false);

  return (
    <div ref={siteRef} className={`site ${theme}`}>
      {!productRoute && <div className="bg-layer"><HeroFolds theme={theme} /><div className="bg-fade" /></div>}
      <header className="nav">
        <a className="brand" href="#home" onClick={handleNavClick("#home")}>NC<span>.</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(open => !open)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "navlinks open" : "navlinks"}>
          {navItems.map(({ label, href }) => (
            <a key={href} href={href} onClick={handleNavClick(href)}>{label}</a>
          ))}
          <a className="menu-cta" href="mailto:neeleshc995@gmail.com" onClick={closeMenu}>Get in touch <ArrowUpRight size={16}/></a>
        </nav>
        <div className="nav-right">
          <button className="theme" onClick={toggleTheme} aria-label="Toggle theme">{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <a className="desk-cta" href="mailto:neeleshc995@gmail.com">Get in touch <ArrowUpRight size={15}/></a>
        </div>
      </header>

      {productRoute ? (
        <ProductPage route={productRoute} navigate={navigate} />
      ) : (
      <main>
        <section className="hero section" id="home">
          <div className="eyebrow"><span className="dot"/> OPEN TO SDE & AI/ML OPPORTUNITIES</div>
          <h1>Hi, I'm <span>Neelesh</span>.<br/>I build <span className="sw">software</span><br/>with data & AI.</h1>
          <p className="hero-copy">Engineering Physics undergraduate at IIT Mandi, building practical software, machine learning systems and AI-powered products — and in the product thinking behind them.</p>
          <div className="actions">
            <a className="primary-btn" href="#projects" onClick={handleNavClick("#projects")}>Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-btn" href="/product" onClick={(e) => { e.preventDefault(); navigate("/product"); }}>Product work <ArrowUpRight size={16}/></a>
            <a className="text-btn" href="mailto:neeleshc995@gmail.com">Get in touch <ArrowUpRight size={16}/></a>
            <a className="text-btn" href="https://drive.google.com/file/d/1LNiqkwAL1Gks3iJBT9PkUD6ciMK5NNsl/view?usp=drivesdk" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16}/></a>
          </div>
          <div className="hero-meta"><span>INDIA</span><i className="dot" style={{background:"var(--accent)",boxShadow:"0 0 12px var(--accent)"}}/> <span>IIT MANDI</span><i className="dot" style={{background:"var(--accent)",boxShadow:"0 0 12px var(--accent)"}}/><span>B.TECH 2027</span></div>
          <div className="scroll-note"><span className="scroll-label">EXPLORE</span><span className="scroll-circle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg></span></div>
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
          <SearchBar value={query} onChange={setQuery} />
          <FilterBar options={filterOptions} active={filter} onChange={setFilter} />
          <div className="project-grid">
            {visible.map(p => <ProjectCard key={p.no} project={p} />)}
          </div>
          {visible.length === 0 && <p className="no-results">No projects match your search.</p>}
        </section>

        <section className="section skills" id="skills">
          <div className="section-kicker">04 / TOOLKIT</div>
          <div className="section-heading"><h2>Tools of the <span>trade.</span></h2><p>Technologies and methods I have worked with.</p></div>
          <div className="skill-grid">{skills.map(({ icon: Icon, title, items }) => <div className="skill-card" key={title}><Icon size={22}/><h3>{title}</h3><p>{items}</p></div>)}</div>
        </section>

        <section className="section education">
          <div className="section-kicker">05 / EDUCATION</div>
          <div className="education-row"><div><h3>Indian Institute of Technology, Mandi</h3><p>B.Tech. · Engineering Physics</p></div><div className="edu-right">2023 — 2027<br/><strong>CGPA 8.2 / 10</strong></div></div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-kicker">06 / CONTACT</div>
          <h2>Have an interesting<br/><span>problem to solve?</span></h2>
          <p>I'm interested in software development, AI/ML and product-focused engineering opportunities.</p>
          <a className="primary-btn" href="mailto:neeleshc995@gmail.com">Say hello <Mail size={17}/></a>
          <div className="contact-links social-circles"><a href="https://github.com/neeleshxq" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20}/></a><a href="https://linkedin.com/in/neeleshchoudhary" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20}/></a></div>
        </section>
      </main>
      )}
      <footer><span>© 2026 Neelesh Choudhary</span><span>DESIGNED & BUILT WITH REACT</span><a href="#home" onClick={(e) => { e.preventDefault(); smoothTo(0); }}>BACK TO TOP ↑</a></footer>
    </div>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Root element "#root" not found in index.html');
}
createRoot(rootElement).render(<App />);
