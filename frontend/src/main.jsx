import React, { useEffect, useMemo, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import Lottie from "lottie-react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Monitor,
  Briefcase,
  Star,
  GraduationCap,
  Cpu,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  Building2,
  Lightbulb,
  MonitorPlay,
  Home,
  Info,
  BookOpen,
  Image as ImageIcon
} from "lucide-react";
import "./styles.css";

function OptimizedLottie({ animationData, style, className }) {
  const containerRef = useRef(null);
  const lottieRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { rootMargin: '200px' });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lottieRef.current) {
      if (isVisible) {
        lottieRef.current.play();
      } else {
        lottieRef.current.pause();
      }
    }
  }, [isVisible]);

  return (
    <div ref={containerRef} className={className} style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      {animationData && <Lottie lottieRef={lottieRef} animationData={animationData} loop={true} style={style} />}
    </div>
  );
}


// --- Data ---

const whyChooseDDIIT = [
  {
    icon: Monitor,
    title: "Modern Tech Education",
    text: "High-quality practical learning with modern technology-based computer education."
  },
  {
    icon: GraduationCap,
    title: "Experienced Faculty",
    text: "Learn from highly skilled, experienced professionals dedicated to your success."
  },
  {
    icon: MonitorPlay,
    title: "1:1 Computer Ratio",
    text: "One computer for one student ensures focused, uninterrupted hands-on practice."
  },
  {
    icon: Building2,
    title: "Premium Lab Facilities",
    text: "High-quality practical lab facilities for real-world project-based training."
  },
  {
    icon: Lightbulb,
    title: "Smart Classrooms",
    text: "Audio-visual classes with projector support for interactive learning."
  },
  {
    icon: Briefcase,
    title: "Industry-Oriented",
    text: "Practical training focused on real jobs and future career opportunities."
  }
];

const specialBenefits = [
  { title: "Special Discounts for SC, ST & OBC Students" },
  { title: "Free Spoken English Course" },
  { title: "CBT Exam Short-Term Training" },
  { title: "24 Hours Electricity Facility" },
  { title: "Free Wi-Fi Campus" },
  { title: "Special Discount on One-Time Fee Payment" }
];

const courses = [
  {
    category: "Basic Computer Courses",
    items: ["Computer Fundamentals", "MS Word", "MS Excel", "MS PowerPoint", "Internet & Email"],
    color: "mellow"
  },
  {
    category: "Advanced Computer Courses",
    items: ["Advanced Office Applications", "Computer Applications", "Data Management", "Practical Project Training"],
    color: "paled-blue"
  },
  {
    category: "Professional Development",
    items: ["Spoken English", "Personality Development", "Interview Preparation", "CBT Examination Training"],
    color: "soft-orange"
  },
  {
    category: "Emerging Technology Programs",
    items: ["Artificial Intelligence (AI)", "Robotics", "Technology Innovation Programs"],
    color: "mint"
  }
];

// --- Utilities ---
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal], [data-section]");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function useHashScroll() {
  useEffect(() => {
    if (!window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return;
    const scrollToTarget = behavior => {
      window.scrollTo({
        top: target.offsetTop,
        behavior
      });
    };
    const firstTimer = window.setTimeout(() => scrollToTarget("smooth"), 180);
    const settleTimer = window.setTimeout(() => scrollToTarget("auto"), 950);
    return () => {
      window.clearTimeout(firstTimer);
      window.clearTimeout(settleTimer);
    };
  }, []);
}

function KineticWord({ children }) {
  return (
    <span className="kinetic-word" aria-label={children}>
      {children.split("").map((letter, index) => (
        <span aria-hidden="true" key={`${letter}-${index}`} style={{ "--i": index }}>
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </span>
  );
}

function Sticker({ className, variant = "burst" }) {
  return <span aria-hidden="true" className={`sticker sticker-${variant} ${className || ""}`} />;
}

function Badge({ children, color = "cream", style }) {
  return <span className={`badge badge-${color}`} style={style}>{children}</span>;
}

function Button({ children, variant = "primary" }) {
  return (
    <button className={`button button-${variant}`} type="button">
      {children}
      <ArrowRight size={16} strokeWidth={3} />
    </button>
  );
}

// --- Components ---

function BrowserMockup() {
  const [lottieData, setLottieData] = useState(null);

  useEffect(() => {
    fetch('/Ai-powered marketing tools abstract.json')
      .then(res => res.json())
      .then(data => setLottieData(data))
      .catch(err => console.error("Error loading Lottie JSON:", err));
  }, []);

  return (
    <div className="browser-shell reveal-tilt" data-reveal>
      <div className="browser-top">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
        <nav>
          <a href="#about">About DDIIT</a>
          <a href="#courses">Courses</a>
          <a href="#benefits">Benefits</a>
        </nav>
        <a href="tel:+917908843259" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Button>Call Now</Button>
        </a>
      </div>
      <div className="browser-content has-lottie">
        <div className="brand-mark" style={{ top: '32px', left: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--blue-violet)', fontSize: '0.8rem', fontWeight: '800' }}>NYCTA Affiliated</span>
        </div>
        
        <div className="lottie-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
          {lottieData && <OptimizedLottie animationData={lottieData} style={{ width: '100%', maxWidth: '520px' }} />}
        </div>

        <div className="hero-copy" style={{ marginTop: '20px' }}>
          <h1>
            <KineticWord>Dream</KineticWord> <span className="event-pill" style={{ background: 'var(--paled-blue)' }}>Digital</span><br />Institute
          </h1>
          <p>
            Learn Future Technologies with Industry-Oriented Training.
            We help students develop practical skills through live projects, preparing them for future careers.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-start' }}>
            <a href="#courses" style={{ textDecoration: 'none' }}><Button>Explore Courses</Button></a>
          </div>
        </div>
        <div className="avatar-row" aria-label="Accreditations">
          <span>ISO</span>
          <span>AI</span>
          <span>1:1</span>
        </div>
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="phone reveal-tilt" data-reveal style={{ "--delay": "150ms", borderColor: 'var(--blue-violet)', background: 'var(--blue-violet)' }}>
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="phone-logo" style={{ color: 'var(--tangelo)' }}>Learn.<br />Build.<br />Grow.</div>
        <h2>Your <span className="event-pill">Future</span><br />Starts Here</h2>
        <p>Expert Instructors, Modern Tech, Practical Learning.</p>
        <Button>Join Us</Button>
      </div>
    </div>
  );
}

function WhyChooseSection() {
  const [lottieData, setLottieData] = useState(null);

  useEffect(() => {
    fetch('/Data analytics techniques.json')
      .then(res => res.json())
      .then(data => setLottieData(data))
      .catch(err => console.error("Error loading Lottie JSON:", err));
  }, []);

  return (
    <section className="section purple-band" id="about" data-section>
      <Sticker className="feature-star-left" variant="sun" />
      <Sticker className="feature-star-right" variant="burst" />
      <div className="section-inner" style={{ maxWidth: '1200px', width: 'min(1200px, 100%)' }}>
        <div data-reveal>
          <Badge color="mint">Why Choose DDIIT?</Badge>
        </div>
        <h2 data-reveal style={{ marginTop: '24px' }}>Modern Technology-Based Education</h2>
        
        <div className="why-choose-layout" style={{ marginTop: '48px' }}>
          <div className="lottie-wrapper" data-reveal style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {lottieData && <OptimizedLottie animationData={lottieData} style={{ width: '100%', transform: 'scale(1.45)', transformOrigin: 'center center' }} />}
          </div>
          
          <div className="feature-grid layout-2col">
            {whyChooseDDIIT.map((card, index) => {
              const Icon = card.icon;
              return (
                <article className="feature-card" data-reveal key={card.title} style={{ "--delay": `${index * 70}ms` }}>
                  <span className="icon-chip"><Icon size={22} strokeWidth={2.8} /></span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function AIRoboticsBanner() {
  const [lottieData, setLottieData] = useState(null);

  useEffect(() => {
    fetch('/robot working.json')
      .then(res => res.json())
      .then(data => setLottieData(data))
      .catch(err => console.error("Error loading Lottie JSON:", err));
  }, []);

  return (
    <section className="section cream-band" data-section>
      <div className="section-inner" style={{ maxWidth: '1200px', width: 'min(1200px, 100%)' }}>
        <div data-reveal>
          <Badge color="orange">Special Highlight</Badge>
        </div>
        <h2 data-reveal style={{ marginTop: '24px' }}>AI & Robotics Program</h2>
        <p className="section-lead" data-reveal>
          Available <strong>FREE</strong> with Selected Courses. Dive into the future with our specialized modules.
        </p>
        
        <div className="robotics-layout" style={{ marginTop: '48px' }}>
          <div className="lottie-wrapper" data-reveal style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {lottieData && <OptimizedLottie animationData={lottieData} style={{ width: '100%', transform: 'scale(1.35)', transformOrigin: 'center center' }} />}
          </div>
          
          <div className="slack-window" data-reveal style={{ gridTemplateColumns: '1fr', maxWidth: '600px', textAlign: 'center', margin: '0 auto' }}>
            <main style={{ background: 'var(--paper)', border: '4px solid var(--line)', borderRadius: '12px' }}>
              <Cpu size={48} color="var(--blue-violet)" style={{ marginBottom: '16px', display: 'inline-block' }} />
              <h3 style={{ marginBottom: '20px' }}>Topics Include:</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                <span className="badge badge-mint" style={{ transform: 'none' }}>Artificial Intelligence (AI)</span>
                <span className="badge badge-blue" style={{ transform: 'none' }}>Robotics Fundamentals</span>
                <span className="badge badge-orange" style={{ transform: 'none' }}>Future Technologies</span>
                <span className="badge badge-cream" style={{ transform: 'none' }}>Practical AI Applications</span>
                <span className="badge badge-mint" style={{ transform: 'none' }}>Industry-Oriented Projects</span>
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}

function CoursesSection() {
  const [lottieData, setLottieData] = useState(null);

  useEffect(() => {
    fetch('/Woman discovering business statistics.json')
      .then(res => res.json())
      .then(data => setLottieData(data))
      .catch(err => console.error("Error loading Lottie JSON:", err));
  }, []);

  return (
    <section className="section mint-band" id="courses" data-section>
      <Sticker className="rules-spark" variant="spark" />
      <div className="section-inner" style={{ maxWidth: '1200px', width: 'min(1200px, 100%)' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: '48px' }}>
          <Badge color="blue">Courses Offered</Badge>
          <h2 style={{ marginTop: '24px' }}>Explore Our Programs</h2>
          <p className="section-lead">
            We don't just teach MS Office. From fundamental computing to emerging technologies, find the perfect path for your career.
          </p>
        </div>
        
        <div className="courses-layout">
          <div className="rule-stack layout-2col">
            {courses.map((course, index) => (
              <article className="rule-card" data-reveal key={course.category} style={{ "--delay": `${index * 90}ms`, transform: 'none', background: `var(--${course.color})` }}>
                <h3>{course.category}</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0 0', textAlign: 'left' }}>
                  {course.items.map((item, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontWeight: '700', color: 'rgba(6,27,39,0.8)' }}>
                      <CheckCircle2 size={18} color="var(--ink)" /> {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="lottie-wrapper" data-reveal style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {lottieData && <OptimizedLottie animationData={lottieData} style={{ width: '100%', transform: 'scale(1.4)', transformOrigin: 'center center' }} />}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecialBenefitsSection() {
  const [lottieData, setLottieData] = useState(null);

  useEffect(() => {
    fetch('/linger_expand.json')
      .then(res => res.json())
      .then(data => setLottieData(data))
      .catch(err => console.error("Error loading Lottie JSON:", err));
  }, []);

  return (
    <section className="section white-band" id="benefits" data-section>
      <div className="section-inner" style={{ maxWidth: '1200px', width: 'min(1200px, 100%)' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2>Special Benefits</h2>
        </div>
        
        <div className="benefits-layout">
          <div className="steps layout-2col">
            {specialBenefits.map((step, index) => (
              <article className="step" data-reveal key={index} style={{ "--delay": `${index * 80}ms` }}>
                <div className="mini-card" style={{ width: 'auto', padding: '8px 12px', display: 'inline-flex', marginBottom: '16px' }}>
                  <Star size={16} style={{ marginRight: '8px' }} />
                  <span>Benefit #{index + 1}</span>
                </div>
                <h3 style={{ fontSize: '1.1rem' }}>{step.title}</h3>
              </article>
            ))}
          </div>

          <div className="lottie-wrapper" data-reveal style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {lottieData && <OptimizedLottie animationData={lottieData} style={{ width: '100%', transform: 'scale(1.35)', transformOrigin: 'center center' }} />}
          </div>
        </div>
      </div>
    </section>
  );
}

function EmploymentAndMission() {
  return (
    <section className="section faq-band" data-section>
      <Sticker className="faq-burst" variant="sun" />
      <div className="section-inner compact">
        <div data-reveal style={{ marginBottom: '64px' }}>
          <Badge color="orange">Career Support</Badge>
          <h2 style={{ marginTop: '24px' }}>Employment Oriented Training</h2>
          <p className="section-lead">
            Our Certificates are widely accepted in: Employment Exchange, Government Recruitment Sectors, Private Organizations, and Various Employment Opportunities.
          </p>
        </div>

        <div className="intro-card" data-reveal style={{ margin: '0 auto', background: 'var(--paper)', transform: 'rotate(1deg)' }}>
          <h2 style={{ fontSize: '2.4rem' }}>Our Mission</h2>
          <p>
            To provide affordable, practical, and industry-focused computer education that empowers students with the skills required for employment, entrepreneurship, and future technologies.
          </p>
        </div>
      </div>
    </section>
  );
}


const galleryImages = [
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.43 PM.jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.46 PM.jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.50 PM.jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.53 PM.jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.54 PM.jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.56 PM.jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.57 PM (1).jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.57 PM.jpeg",
  "/gallery/WhatsApp Image 2026-06-10 at 2.04.58 PM.jpeg"
];

function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selectedImage]);

  return (
    <section className="section gallery-band" id="gallery" data-section>
      <div className="section-inner" style={{ maxWidth: '1200px', width: 'min(1200px, 100%)' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Badge color="rose" style={{ color: 'white' }}>Our Campus</Badge>
          <h2 style={{ marginTop: '24px' }}>Life at DDIIT</h2>
          <p className="section-lead">
            Take a look at our modern facilities and vibrant learning environment.
          </p>
        </div>
        
        <div className="gallery-grid">
          {galleryImages.map((src, index) => (
            <div 
              className="gallery-item" 
              data-reveal 
              key={index} 
              style={{ "--delay": `${(index % 3) * 120}ms` }}
              onClick={() => setSelectedImage(src)}
            >
              <motion.img 
                src={src} 
                alt={`DDIIT Campus ${index + 1}`} 
                loading="lazy"
                className="gallery-img"
                layoutId={`gallery-img-${src}`}
                style={{ cursor: 'pointer' }}
              />
            </div>
          ))}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedImage && (
            <motion.div 
              key="lightbox"
              className="lightbox-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div 
                className="lightbox-content"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  className="lightbox-close"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close lightbox"
                >
                  ✕
                </button>
                <motion.img 
                  src={selectedImage} 
                  alt="Enlarged Campus View"
                  layoutId={`gallery-img-${selectedImage}`}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}

function Footer() {
  const highlights = [
    "AI & Robotics", "Free Spoken English", "1:1 Computer Ratio", "Practical Projects",
    "Job Training", "Expert Faculty", "Free Wi-Fi", "Smart Classes", "Affordable Fees"
  ];
  return (
    <div style={{ position: 'relative', overflow: 'hidden', display: 'block' }}>
      <div className="marquee-wrap" style={{ background: 'var(--ink)', color: 'var(--mellow)', padding: '16px 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div className="marquee-content" style={{ display: 'inline-block', animation: 'marqueeScroll 20s linear infinite', fontSize: '1.1rem', fontWeight: '800' }}>
          {highlights.map(h => <span key={h} style={{ marginRight: '40px' }}>✓ {h}</span>)}
          {highlights.map(h => <span key={h + "2"} style={{ marginRight: '40px' }}>✓ {h}</span>)}
        </div>
      </div>
      <div className="footer-inner" style={{ padding: '80px clamp(18px, 5vw, 72px)', background: 'var(--purple-wash)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '42px', borderTop: '4px solid var(--line)', color: 'var(--ink)' }}>
        <div>
          <div className="footer-brand" style={{ fontSize: '2.5rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img src="/logo.png" alt="DDIIT Logo" style={{ width: '56px', height: '56px', borderRadius: '50%', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }} />
            Dream Digital
          </div>
          <p style={{ fontWeight: '700', opacity: 0.8, maxWidth: '300px' }}>Institute of Information Technology</p>
          <div style={{ marginTop: '20px' }}>
            <Badge color="blue" style={{ transform: 'none' }}>Affiliated to NYCTA</Badge>
            <Badge color="mint" style={{ transform: 'none', marginLeft: '10px' }}>ISO 9001:2015</Badge>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Contact Us</h4>
          <p style={{ fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={18} /> +91 7908843259</p>
          <p style={{ fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={18} /> +91 9800914623</p>
          <p style={{ fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={18} /> dreamdigitalIIT@gmail.com</p>
        </div>
        <div>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Location Guide</h4>
          <p style={{ fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
            <MapPin size={18} style={{ flexShrink: 0, marginTop: '4px' }} />
            <span>Dakshin Mechogram, Panskura,<br />Purba Medinipur, West Bengal</span>
          </p>
          <ul style={{ fontWeight: '700', opacity: 0.8, paddingLeft: '24px', marginTop: '12px' }}>
            <li>Near Indian Oil Petrol Pump</li>
            <li>100 Meters from the Flyover</li>
            <li>2 mins from Mechogram 4-Road Crossing</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function AnimatedTaskbar() {
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "about", icon: Info, label: "About" },
    { id: "courses", icon: BookOpen, label: "Courses" },
    { id: "gallery", icon: ImageIcon, label: "Gallery" },
    { id: "benefits", icon: Star, label: "Benefits" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Call once on mount to set initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div 
      className="taskbar-container"
      initial={{ x: "-50%", y: -100, opacity: 0 }}
      animate={{ x: "-50%", y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
    >
      <div className="taskbar-inner wide">
        <a href="#home" className="taskbar-brand">
          <img src="/logo.png" alt="DDIIT Logo" className="taskbar-logo" />
          <span className="taskbar-brand-text">DDIIT</span>
        </a>

        <div className="taskbar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className={`taskbar-item ${isActive ? 'active' : ''}`}
                aria-label={item.label}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="taskbar-content-wrap"
                >
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="taskbar-label">{item.label}</span>
                </motion.div>
                {isActive && (
                  <motion.div 
                    className="taskbar-active-indicator" 
                    layoutId="activeIndicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="taskbar-action">
          <a href="tel:+917908843259" className="taskbar-cta">Call Now</a>
        </div>
      </div>
    </motion.div>
  );
}

function Preloader() {
  const [lottieData, setLottieData] = useState(null);

  useEffect(() => {
    fetch('/Coding Slide.json')
      .then(res => res.json())
      .then(data => setLottieData(data))
      .catch(err => console.error("Error loading Preloader JSON:", err));
  }, []);

  return (
    <motion.div
      className="preloader-overlay"
      initial={{ y: 0 }}
      exit={{ y: "-100vh", opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="preloader-content">
        {lottieData && (
          <div style={{ width: '100%', maxWidth: '400px' }}>
            <OptimizedLottie animationData={lottieData} />
          </div>
        )}
        <motion.h2 
          className="preloader-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Initializing Environment...
        </motion.h2>
      </div>
    </motion.div>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  useReveal();
  useHashScroll();

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);
    
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <>
      <AnimatePresence>
        {isLoading && <Preloader />}
      </AnimatePresence>
      <main>
      <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress, transformOrigin: "left" }} />
      <section className="hero is-visible" id="home" data-section>
        <div className="grid-bg" />
        <Sticker className="hero-diamond" variant="diamond" />
        <Sticker className="hero-spark" variant="spark" />
        <Sticker className="hero-burst" variant="burst" />
        <Badge>Admissions Open</Badge>
        <div className="mockup-wrap">
          <BrowserMockup />
        </div>
      </section>

      <WhyChooseSection />
      <AIRoboticsBanner />
      <CoursesSection />
      <GallerySection />
      <SpecialBenefitsSection />
      <EmploymentAndMission />

      <section className="section cta-band" data-section style={{ background: 'var(--tangelo)', color: 'white' }}>
        <Sticker className="cta-diamond" variant="diamond" />
        <Sticker className="cta-spark" variant="spark" />
        <div className="section-inner compact">
          <h2 data-reveal>Ready to Build Your Tech Career?</h2>
          <p data-reveal style={{ color: 'rgba(255,255,255,0.9)' }}>Join DDIIT today and learn from the best.</p>
          <div style={{ marginTop: '32px' }}>
            <a href="tel:+917908843259" style={{ textDecoration: 'none' }}><Button variant="light">Call Now: 7908843259</Button></a>
          </div>
        </div>
      </section>

      <AnimatedTaskbar />

      <Footer />
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
