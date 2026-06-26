import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// 1. PROJECT DATA SOURCE (Featured Projects)
// ==========================================
const projectsData = [
  {
    id: "project_brewlog",
    title: "BrewLog Web Application",
    subtitle: "Web & Full-Stack • 2026",
    category: "Full-Stack Web App",
    icon: "fa-beer-mug-empty",
    description: "An elegant, responsive web logging application tailored for tracking and analyzing home brewing statistics. Employs modern JavaScript architectures to handle complex frontend states.",
    technologies: ["React", "Supabase", "Vite", "Git", "Vercel", "Local Storage", "Vanilla CSS"],
    features: [
      "Real-time database integration with relational cloud storage (Supabase)",
      "Vibrant glassmorphism components with seamless responsive layouts",
      "State preservation mechanisms across browser sessions using robust local storage features"
    ],
    lessonsLearned: "Learned how to design secure Row-Level Security (RLS) rules in Supabase, sync state in real-time across multiple components, and manage offline data fallback using localStorage.",
    githubLink: "https://github.com/jeshina013/brewlog-fullstack"
  },
  {
    id: "project_kindergarten",
    title: "Kindergarten Management System",
    subtitle: "Academic Capstone (FYP) • 2023",
    category: "Desktop Enterprise",
    icon: "fa-school",
    description: "Designed and engineered a complete management system as a Final Year Project, designed to run administrative processes for early childhood learning schools.",
    technologies: ["C# (.NET)", "Microsoft SQL Server", "Entity Framework", "ADO.NET", "Relational Database"],
    features: [
      "Complete student, teacher, and administrative registration workflow",
      "Attendance logs and basic grading sheets linked to core database tables",
      "Planned and built complete Entity-Relationship diagram maps",
      "Role-based authorization rules to limit system controls"
    ],
    lessonsLearned: "Strengthened my understanding of relational database normalization, transaction integrity, object-relational mapping (ORM) with Entity Framework, and building robust authentication systems in .NET.",
    githubLink: "https://github.com/jeshina013" // Fallback profile link
  },
  {
    id: "project_report_system",
    title: "Intervention Report Generator",
    subtitle: "Web & Full-Stack • 2026",
    category: "Automation System",
    icon: "fa-file-invoice",
    description: "Developed a secure and optimized automation workflow to parse frontend form inputs and structure document templates dynamically. Integrated relational database configurations to log structures and template layouts.",
    technologies: ["React", "Supabase", "Vite", "Git", "Vercel", "Tailored CSS", "PDF Layouts"],
    features: [
      "Form validation schemas to parse form payloads dynamically",
      "Supabase backend database storage for structural templates and logs",
      "Client-side printing styles optimized for clean PDF prints without browser headers/footers",
      "Fully versioned via Git workflows and automatically deployed using Vercel pipelines"
    ],
    lessonsLearned: "Discovered techniques for writing specific CSS `@media print` rules, preventing canvas loss during signature-pad printing shifts, and building dynamic validator schemas.",
    githubLink: "https://github.com/jeshina013"
  },
  {
    id: "project_portfolio",
    title: "Portfolio Website",
    subtitle: "Frontend Web Design • 2026",
    category: "Frontend Web Design",
    icon: "fa-user-tie",
    description: "A modern, premium, and interactive developer portfolio website highlighting professional capabilities, career journey, and key software projects.",
    technologies: ["React", "Vite", "Vanilla CSS", "Local Storage", "Keyframe Animations"],
    features: [
      "Premium glassmorphism design elements with dynamic background particle blobs",
      "Light/Dark mode preference toggle remembered in local storage",
      "Typing subtitles, smooth reading progress bar, copy-to-clipboard email toast, and CV download success animations"
    ],
    lessonsLearned: "Mastered lightweight DOM manipulation using React hooks, handled complex theme switching using CSS variables, and structured styling entirely with Vanilla CSS for fast loading times.",
    githubLink: "https://github.com/jeshina013/Nandini-Portfolio"
  }
];

// ==========================================
// 2. TIMELINE/JOURNEY DATA SOURCE
// ==========================================
const journeyData = [
  {
    year: "2020",
    icon: "🎓",
    title: "Started BSc Software Engineering",
    subtitle: "University of Technology, Mauritius",
    details: "Laid down the foundations of programming, studying OOP (Java, C#), database engineering, software testing, systems analysis, and web architectures."
  },
  {
    year: "2022",
    icon: "💼",
    title: "ERP Technical Internship",
    subtitle: "Business At Work, Mauritius",
    details: "First exposure to enterprise application systems. Learned PeopleSoft architectures, configured schemas, and developed a modular database integration project."
  },
  {
    year: "2023–2025",
    icon: "🏢",
    title: "Enterprise Application Development",
    subtitle: "Technical Functional Consultant • Business At Work",
    details: "Customized and optimized Oracle PeopleSoft modules (AP, PO, GL, Inventory) using PeopleCode, Application Designer, and database query procedures (Oracle SQL / MS SQL Server). Provided Level 2/3 production support and liaised with French clients."
  },
  {
    year: "2025–2026",
    icon: "🧩",
    title: "Personal Projects & Growth",
    subtitle: "Focusing on Modern Web & C# .NET",
    details: "Spent time developing full-stack projects to strengthen backend APIs, designing web applications with React & Supabase, and working with modern .NET architectures."
  },
  {
    year: "Today",
    icon: "🚀",
    title: "Transitioning into Software Development",
    subtitle: "Backend / Full Stack Developer Role Search",
    details: "Actively building scale-focused C# .NET solutions, learning REST APIs, exploring backend architectures, and seeking my next opportunity to deliver reliable, enterprise-grade software."
  }
];

// ==========================================
// 3. CAPABILITY/SKILLS DATA SOURCE
// ==========================================
const skillsData = [
  {
    title: "C# & .NET",
    icon: "fa-code",
    experience: "Months (Currently Learning)",
    desc: "Developing robust backend APIs and business logic using modern .NET and Entity Framework Core.",
    color: "var(--accent-blue)"
  },
  {
    title: "SQL & Databases",
    icon: "fa-database",
    experience: "2+ Years",
    desc: "Designing schemas, writing complex query procedures, and tuning performance on Oracle & MS SQL Server.",
    color: "var(--accent-orange)"
  },
  {
    title: "Oracle PeopleSoft",
    icon: "fa-network-wired",
    experience: "2+ Years",
    desc: "Customizing enterprise ERP workflows, coding PeopleCode modules, and supporting production systems.",
    color: "var(--accent-purple)"
  },
  {
    title: "React & Web Dev",
    icon: "fa-react",
    experience: "Months (Currently Learning)",
    desc: "Creating modern, responsive user interfaces, handling complex state, and optimizing styling with Vanilla CSS.",
    color: "var(--accent-cyan)"
  },
  {
    title: "REST APIs & Web Services",
    icon: "fa-link",
    experience: "Months (Currently Learning)",
    desc: "Building RESTful endpoints, validating data contracts, and consuming APIs securely.",
    color: "var(--accent-blue)"
  },
  {
    title: "Software Architecture",
    icon: "fa-cubes",
    experience: "Months (Currently Learning)",
    desc: "Structuring projects using repository patterns, dependency injection, and clean coding principles.",
    color: "var(--accent-purple)"
  }
];

// ==========================================
// 4. ANIMATED TYPING SUBTITLE COMPONENT
// ==========================================
// Cycles through different titles using a sleek typewriter effect.
const TypingText = ({ phrases }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    // If typing reaches the end of the phrase, pause, then reverse
    if (subIndex === phrases[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    // If reversing reaches the start, switch to the next phrase
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    // Interval for typing / erasing characters
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index, phrases]);

  useEffect(() => {
    setText(phrases[index].substring(0, subIndex));
  }, [subIndex, index, phrases]);

  return (
    <span className="typing-text">
      {text}
      <span className="typing-cursor">|</span>
    </span>
  );
};

// ==========================================
// 5. ANIMATED NUMBER COUNTER COMPONENT
// ==========================================
// Counts up from 0 to the target number when visible in viewport.
const Counter = ({ end, duration = 1500, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Start counting when the stat card enters the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const increment = end / (duration / 16); // 16ms is roughly 60 FPS
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, end, duration]);

  return <span ref={elementRef} className="counter-number">{count}{suffix}</span>;
};

// ==========================================
// 5.5 SPACE AND NETWORKING CANVAS BACKGROUND
// ==========================================
// Renders a high-fidelity twinkling starfield with a central lensed black hole (Interstellar style)
// and orbiting/free networking nodes connecting dynamically.
const SpaceNetworkBackground = ({ isDarkMode }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const particleCount = 65;
    const connectionDistance = 110;
    const spaceParticles = [];
    
    // Twinkling stars
    const starCount = 100;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5,
        twinkleSpeed: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Black hole positions
    const getBlackHoleCenter = () => {
      const isMobile = window.innerWidth <= 768;
      return {
        x: isMobile ? canvas.width * 0.5 : canvas.width * 0.72,
        y: isMobile ? canvas.height * 0.35 : canvas.height * 0.42,
        radius: isMobile ? 35 : 55
      };
    };

    let bh = getBlackHoleCenter();

    // Orbiting particles (accretion disk)
    const diskParticleCount = 70;
    const diskParticles = [];
    const diskTilt = 0.28; // radians

    for (let i = 0; i < diskParticleCount; i++) {
      const r = bh.radius * 1.25 + Math.random() * (bh.radius * 2.2);
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.012 + (1 / r) * 1.6;
      diskParticles.push({
        r,
        angle,
        speed,
        size: 1 + Math.random() * 1.8,
        color: i % 3 === 0 ? 'rgba(59, 130, 246, ' : (i % 3 === 1 ? 'rgba(139, 92, 246, ' : 'rgba(6, 182, 212, ')
      });
    }

    // Networking free particles
    for (let i = 0; i < particleCount; i++) {
      spaceParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: 1.2 + Math.random() * 1.8,
        color: i % 2 === 0 ? 'rgba(59, 130, 246, ' : 'rgba(139, 92, 246, '
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bh = getBlackHoleCenter();

      // Stars
      if (isDarkMode) {
        stars.forEach(star => {
          star.phase += star.twinkleSpeed;
          const alpha = 0.15 + Math.abs(Math.sin(star.phase)) * 0.75;
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Compute disk positions (with simple gravitational lensing bending behind the black hole)
      const computedDisk = diskParticles.map(p => {
        p.angle += p.speed;
        const x3d = p.r * Math.cos(p.angle);
        const y3d = p.r * Math.sin(p.angle) * Math.sin(diskTilt);
        const z3d = p.r * Math.sin(p.angle) * Math.cos(diskTilt);
        
        let lensedY = y3d;
        if (z3d < 0) {
          const dist2D = Math.sqrt(x3d * x3d + y3d * y3d);
          if (dist2D < bh.radius * 1.4) {
            lensedY = y3d > 0 ? y3d + bh.radius * 0.25 : y3d - bh.radius * 0.25;
          }
        }

        return {
          x: bh.x + x3d,
          y: bh.y + lensedY,
          z: z3d,
          size: p.size,
          color: p.color
        };
      });

      // Draw background part of disk (behind the horizon)
      computedDisk.filter(p => p.z < 0).forEach(p => {
        const opacity = isDarkMode ? 0.55 : 0.25;
        ctx.fillStyle = `${p.color}${opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Event Horizon (Black center)
      ctx.beginPath();
      ctx.arc(bh.x, bh.y, bh.radius, 0, Math.PI * 2);
      ctx.fillStyle = isDarkMode ? '#030014' : '#f8fafc';
      ctx.fill();
      
      // Horizon glow
      const grad = ctx.createRadialGradient(bh.x, bh.y, bh.radius, bh.x, bh.y, bh.radius * 1.35);
      if (isDarkMode) {
        grad.addColorStop(0, 'rgba(139, 92, 246, 0.65)');
        grad.addColorStop(0.3, 'rgba(59, 130, 246, 0.3)');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      } else {
        grad.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
        grad.addColorStop(0.3, 'rgba(37, 99, 235, 0.15)');
        grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
      }
      ctx.beginPath();
      ctx.arc(bh.x, bh.y, bh.radius * 1.35, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Draw foreground part of disk (in front of the horizon)
      computedDisk.filter(p => p.z >= 0).forEach(p => {
        const opacity = isDarkMode ? 0.9 : 0.55;
        ctx.fillStyle = `${p.color}${opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.1, 0, Math.PI * 2);
        ctx.fill();
      });

      // Networking nodes
      const allNodes = [];
      spaceParticles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Sluggish gravitational attraction to make the nodes feel linked to the cosmic vortex
        const dx = bh.x - p.x;
        const dy = bh.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > bh.radius * 1.4 && dist < bh.radius * 6) {
          const pull = 0.015;
          p.vx += (dx / dist) * pull;
          p.vy += (dy / dist) * pull;
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (speed > 0.8) {
            p.vx = (p.vx / speed) * 0.8;
            p.vy = (p.vy / speed) * 0.8;
          }
        }

        allNodes.push({ x: p.x, y: p.y, isAccretion: false, color: p.color });
      });

      computedDisk.forEach((p, idx) => {
        if (idx % 2 === 0) {
          allNodes.push({ x: p.x, y: p.y, isAccretion: true, color: p.color });
        }
      });

      // Connect lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < allNodes.length; i++) {
        for (let j = i + 1; j < allNodes.length; j++) {
          const dx = allNodes[i].x - allNodes[j].x;
          const dy = allNodes[i].y - allNodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * (isDarkMode ? 0.14 : 0.07);
            ctx.strokeStyle = isDarkMode ? `rgba(99, 102, 241, ${alpha})` : `rgba(37, 99, 235, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(allNodes[i].x, allNodes[i].y);
            ctx.lineTo(allNodes[j].x, allNodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw node points
      allNodes.forEach(node => {
        if (!node.isAccretion) {
          const opacity = isDarkMode ? 0.65 : 0.35;
          ctx.fillStyle = `${node.color}${opacity})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isDarkMode]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -15,
        pointerEvents: 'none'
      }}
    />
  );
};

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '19px', height: '19px' }}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '19px', height: '19px' }}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

// ==========================================
// 6. MAIN APPLICATION COMPONENT
// ==========================================
export default function App() {
  // Theme state: dark mode by default, remembered in localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  // UI state variables
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeProject, setActiveProject] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [cvDownloading, setCvDownloading] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // Track expanded state for Dayforce and BusinessAtWork cards
  const [expandedExperience, setExpandedExperience] = useState({
    dayforce: false,
    baw: false
  });

  // Toggle theme utility
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  // Sync theme class with document root element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode');
      document.documentElement.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light-mode');
      document.documentElement.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Scroll details listener
  useEffect(() => {
    const handleScroll = () => {
      // 1. Detect if scrolled from top for sticky navbar styles
      setIsScrolled(window.scrollY > 40);

      // 2. Back to top button visibility threshold
      setShowBackToTop(window.scrollY > 400);

      // 3. Calculate reading progress percentage
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight > 0) {
        setScrollPercentage((window.scrollY / totalHeight) * 100);
      }

      // 4. Highlight active section link in navigation
      const sections = ['home', 'journey', 'skills', 'experience', 'projects', 'contact'];
      let currentSection = 'home';
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offset = element.offsetTop - 180;
          if (window.scrollY >= offset) {
            currentSection = sectionId;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync body scroll bar when a modal is open to prevent background scrolling
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [activeProject]);

  // Copy Email to Clipboard helper
  const copyEmailAddress = () => {
    navigator.clipboard.writeText('nandinimungah@gmail.com');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  // Download CV helper with custom feedback animation
  const downloadCV = (e) => {
    setCvDownloading(true);
    // Success feedback remains visible for 3 seconds before resetting
    setTimeout(() => {
      setCvDownloading(false);
    }, 3000);
  };

  // Close modal when user clicks outside the modal box
  const handleOutsideClick = (e) => {
    if (e.target.id === 'projectModal') {
      setActiveProject(null);
    }
  };

  // 3D Card Hover Tilt Effect for desktop users
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate relative to card
    const y = e.clientY - rect.top;  // y coordinate relative to card
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 15; // adjust rotation scale
    const rotateY = (x - centerX) / 15;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    card.style.setProperty('--glow-x', `${x}px`);
    card.style.setProperty('--glow-y', `${y}px`);
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
  };

  // Magnetic Button Effect on Hero desktop hover
  const handleMagneticMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  const handleMagneticLeave = (e) => {
    const btn = e.currentTarget;
    btn.style.transform = 'translate(0, 0)';
  };

  // Scroll back to the top of the viewport smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };


  return (
    <>
      {/* 1. TOP READING PROGRESS BAR */}
      <div className="scroll-progress" style={{ width: `${scrollPercentage}%` }} />

      {/* 2. AMBIENT BACKGROUND GRADIENT BLOBS & CANVAS BACKGROUND */}
      <SpaceNetworkBackground isDarkMode={isDarkMode} />
      <div className="bg-grid-glow">
        <div className="glow-blob blob-indigo" />
        <div className="glow-blob blob-blue" />
        <div className="glow-blob blob-purple" />
      </div>

      {/* 3. STICKY NAVBAR */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="logo" onClick={() => setIsMenuOpen(false)}>
            Nandini<span className="logo-dot">.</span>
          </a>

          {/* Nav Links List */}
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#journey" className={activeSection === 'journey' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                Journey
              </a>
            </li>
            <li>
              <a href="#skills" className={activeSection === 'skills' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                Skills
              </a>
            </li>
            <li>
              <a href="#experience" className={activeSection === 'experience' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                Experience
              </a>
            </li>
            <li>
              <a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                Contact
              </a>
            </li>
            
            {/* Theme Toggle in Mobile / Desktop list */}
            <li>
              <button className="theme-toggle-btn" onClick={() => { toggleTheme(); setIsMenuOpen(false); }} aria-label="Toggle Theme">
                {isDarkMode ? <SunIcon /> : <MoonIcon />}
              </button>
            </li>
          </ul>

          {/* Navigation Controls Wrapper */}
          <div className="nav-actions">
            {/* Desktop Theme Toggle Shortcut */}
            <button className="theme-toggle-desktop" onClick={toggleTheme} aria-label="Toggle Theme">
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Mobile Hamburger toggle */}
            <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </nav>

      {/* ==========================================
          7. HERO SECTION
          ========================================== */}
      <header id="home" className="hero-section">
        <div className="hero-grid">
          <div className="hero-info-card">
            <div className="hero-badge">
              <span className="badge-pulse"></span>
              Available for Backend / Full-Stack Opportunities
            </div>
            <h1>Hi, I'm Nandini.</h1>
            
            {/* Animated Typing subtitle */}
            <div className="hero-subtitle">
              I am a <TypingText phrases={["Software Engineer", "Backend Developer", ".NET Developer", "SQL Enthusiast"]} />
            </div>

            {/* User Intro Description */}
            <p className="hero-desc">
              I'm a Software Engineering graduate with over two years of experience working on enterprise applications, 
              where I developed technical solutions, investigated production issues, analysed SQL data, and customised Oracle PeopleSoft systems.
            </p>
            <p className="hero-desc secondary">
              While my professional background has been in enterprise software, my passion has always been software development. 
              I enjoy building personal projects with C#, .NET, React and modern web technologies to strengthen my development skills 
              and continuously challenge myself.
            </p>
            <p className="hero-desc transition-statement">
              I'm currently looking for opportunities to transition into a backend or full-stack development role where I can 
              combine my enterprise experience with my passion for building reliable, scalable software.
            </p>

            {/* Hero CTAs */}
            <div className="hero-ctas">
              <a 
                href="#projects" 
                className="btn btn-primary"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                <span>View Projects</span>
                <i className="fas fa-arrow-right"></i>
              </a>
              <a 
                href="/Nandini_Mungah_CV.pdf" 
                download="Nandini_Mungah_CV.pdf"
                onClick={downloadCV}
                className={`btn btn-secondary ${cvDownloading ? 'btn-download-success' : ''}`}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                {cvDownloading ? (
                  <>
                    <i className="fas fa-check-circle success-bounce"></i>
                    <span>CV Saved!</span>
                  </>
                ) : (
                  <>
                    <i className="fas fa-arrow-down-to-line"></i>
                    <span>Download CV</span>
                  </>
                )}
              </a>
            </div>

            {/* Hero Social Icons */}
            <div className="hero-socials">
              <a href="https://www.linkedin.com/in/nandini-mungah-5a4bb71b1" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/jeshina013" target="_blank" rel="noopener noreferrer" title="GitHub">
                <i className="fab fa-github"></i>
              </a>
              <a href="mailto:nandinimungah@gmail.com" title="Email Direct">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>

          {/* Interactive CSS Code Block Container */}
          <div className="hero-visual-card">
            <div className="code-editor-mockup">
              <div className="editor-titlebar">
                <div className="dots-group">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="editor-filename"><i className="fa-brands fa-markdown text-blue"></i> NANDINI.md</span>
              </div>
              <div className="editor-body">
                <pre><code>
<span className="code-comment"># Profile Summary</span>
<span className="code-key">const</span> developer = &#123;
  name: <span className="code-string">"Nandini Mungah"</span>,
  role: <span className="code-string">"Backend / Full Stack Engineer"</span>,
  experience: <span className="code-string">"2+ Years Enterprise"</span>,
  location: <span className="code-string">"Mauritius"</span>
&#125;;

<span className="code-comment">// Core Philosophy</span>
<span className="code-key">function</span> <span className="code-fn">buildSoftware</span>() &#123;
  <span className="code-key">return</span> writeCleanCode()
    .then(optimizeSQL)
    .then(applyDesignPatterns)
    .catch(rootCauseAnalysis);
&#125;

<span className="code-comment">// Current Stack Focus</span>
<span className="code-key">const</span> stack = [
  <span className="code-string">"C# .NET"</span>, <span className="code-string">"ASP.NET Core"</span>,
  <span className="code-string">"React"</span>, <span className="code-string">"Oracle SQL"</span>,
  <span className="code-string">"PeopleSoft ERP"</span>
];
                </code></pre>
              </div>
            </div>
          </div>
        </div>


      </header>

      {/* ==========================================
          8. MY JOURNEY SECTION (Roadmap)
          ========================================== */}
      <section id="journey" className="section-padding">
        <div className="section-header">
          <h2>My <span>Journey</span></h2>
          <p className="section-subtitle">A visual roadmap showing my transition from academic fundamentals to enterprise engineering.</p>
        </div>

        <div className="roadmap-container">
          {journeyData.map((item, index) => (
            <div key={index} className="roadmap-card-wrapper">
              <div className="roadmap-badge-circle">
                <span className="roadmap-icon">{item.icon}</span>
                <span className="roadmap-year-label">{item.year}</span>
              </div>
              
              <div className="roadmap-card glass-card">
                <h3>{item.title}</h3>
                <h4>{item.subtitle}</h4>
                <p>{item.details}</p>
              </div>
              {index < journeyData.length - 1 && (
                <div className="roadmap-line">
                  <div className="roadmap-line-progress"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CURRENT FOCUS BLOCK */}
        <div className="current-focus-wrapper">
          <div className="focus-card glass-card">
            <h3><i className="fas fa-bullseye text-orange"></i> Current Focus</h3>
            <div className="focus-grid">
              <div className="focus-item">
                <span className="focus-check">✔</span>
                <p>Building enterprise-inspired .NET applications</p>
              </div>
              <div className="focus-item">
                <span className="focus-check">✔</span>
                <p>Strengthening backend architecture skills</p>
              </div>
              <div className="focus-item">
                <span className="focus-check">✔</span>
                <p>Exploring ASP.NET Core Web APIs</p>
              </div>
              <div className="focus-item">
                <span className="focus-check">✔</span>
                <p>Practising SQL optimisation and database design</p>
              </div>
              <div className="focus-item">
                <span className="focus-check">✔</span>
                <p>Creating projects with React and Supabase</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          9. TECHNICAL SKILLS SECTION
          ========================================== */}
      <section id="skills" className="section-padding">
        <div className="section-header">
          <h2>Technical <span>Skills</span></h2>
          <p className="section-subtitle">My core stack and capabilities, with professional experience and context.</p>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <div 
              key={index} 
              className="skill-card glass-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ '--accent-color': skill.color }}
            >
              <div className="skill-glow-effect"></div>
              <div className="skill-header">
                <div className="skill-icon-wrap" style={{ color: skill.color }}>
                  <i className={`fas ${skill.icon}`}></i>
                </div>
                <span className="skill-xp-badge">{skill.experience}</span>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          10. ACHIEVEMENTS STATS SECTION
          ========================================== */}
      <section className="stats-section section-padding">
        <div className="stats-grid">
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap"><i className="fas fa-briefcase"></i></div>
            <div className="stat-number">
              <Counter end={2} suffix="+" />
            </div>
            <div className="stat-title">Years Enterprise Experience</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap"><i className="fas fa-folder-open"></i></div>
            <div className="stat-number">
              <Counter end={4} suffix="+" />
            </div>
            <div className="stat-title">Personal Projects</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap"><i className="fas fa-network-wired"></i></div>
            <div className="stat-number">
              <span className="counter-number">Oracle</span>
            </div>
            <div className="stat-title">PeopleSoft ERP Specialist</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon-wrap"><i className="fas fa-database"></i></div>
            <div className="stat-number">
              <span className="counter-number">SQL</span>
            </div>
            <div className="stat-title">Expert Database & Backend</div>
          </div>
        </div>
      </section>

      {/* ==========================================
          11. PROFESSIONAL EXPERIENCE (Expandable)
          ========================================== */}
      <section id="experience" className="section-padding">
        <div className="section-header">
          <h2>Professional <span>Experience</span></h2>
          <p className="section-subtitle">Click the cards to expand and inspect detailed responsibilities and achievements.</p>
        </div>

        <div className="experience-list">
          {/* Dayforce Job Card */}
          <div 
            className={`experience-expand-card glass-card ${expandedExperience.dayforce ? 'expanded' : ''}`}
            onClick={() => setExpandedExperience(prev => ({ ...prev, dayforce: !prev.dayforce }))}
          >
            <div className="card-header-main">
              <div className="header-info">
                <h3>Application Analyst</h3>
                <h4><i className="fas fa-building"></i> Dayforce, Mauritius</h4>
              </div>
              <div className="header-meta">
                <span className="date-tag">Sep 2025 – Mar 2026</span>
                <button className="expand-indicator-btn" aria-label="Expand details">
                  <i className={`fas ${expandedExperience.dayforce ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </button>
              </div>
            </div>

            {/* Expandable Body */}
            <div className="experience-expand-body">
              <ul className="bullet-details">
                <li>Resolved complex application incidents through SQL analysis, database queries, and debugging to guarantee application availability.</li>
                <li>Performed root-cause analysis for system anomalies, collaborating with QA and systems engineering teams to deliver structured fixes.</li>
                <li>Managed client ticket lifecycles using JIRA, ServiceNow, and Salesforce pipelines, keeping operations well within SLA thresholds.</li>
              </ul>
            </div>
          </div>

          {/* Business At Work Job Card */}
          <div 
            className={`experience-expand-card glass-card ${expandedExperience.baw ? 'expanded' : ''}`}
            onClick={() => setExpandedExperience(prev => ({ ...prev, baw: !prev.baw }))}
          >
            <div className="card-header-main">
              <div className="header-info">
                <h3>Technical Functional Consultant (ERP – PeopleSoft)</h3>
                <h4><i className="fas fa-building"></i> Business At Work, Mauritius</h4>
              </div>
              <div className="header-meta">
                <span className="date-tag">Mar 2023 – Aug 2025</span>
                <button className="expand-indicator-btn" aria-label="Expand details">
                  <i className={`fas ${expandedExperience.baw ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </button>
              </div>
            </div>

            {/* Expandable Body */}
            <div className="experience-expand-body">
              <ul className="bullet-details">
                <li>Customized, scaled, and maintained Oracle PeopleSoft ERP modules (AP, PO, GL, Stock/Inventory) using PeopleCode, Application Designer, and SQL.</li>
                <li>Created custom Application Engine batch programs, automated scripts (Data Mover DMS), and generated business reports with SQR and BI Publisher templates.</li>
                <li>Offered Level 2/3 production support, resolved data corruption conflicts, and successfully aided systems integration upgrades and data migrations.</li>
                <li>Liaised with French-speaking enterprise clients to translate business rules into robust relational database structures and system requirements.</li>
                <li>
                  <strong>ERP Technical Intern (Sep 2022 – Nov 2022):</strong> Acquired grounding in ERP architectures, completed relational database mini-projects, and presented insights to corporate leadership.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          12. PROJECTS SECTION
          ========================================== */}
      <section id="projects" className="section-padding">
        <div className="section-header">
          <h2>Featured <span>Projects</span></h2>
          <p className="section-subtitle">A collection of custom applications I have designed and engineered.</p>
        </div>

        <div className="projects-card-grid">
          {projectsData.map((project) => (
            <div 
              key={project.id} 
              className="project-premium-card glass-card"
              onClick={() => setActiveProject(project)}
            >
              {/* Card Header Illustration / Mockup */}
              <div className="project-card-mockup">
                <div className="mockup-header">
                  <span className="mockup-dot"></span>
                  <span className="mockup-dot"></span>
                  <span className="mockup-dot"></span>
                  <span className="mockup-title">{project.title.toLowerCase().replace(/\s+/g, '-')}</span>
                </div>
                <div className="mockup-body">
                  <i className={`fas ${project.icon}`}></i>
                </div>
              </div>

              {/* Card Content */}
              <div className="project-card-details">
                <div className="project-card-meta">
                  <span className="project-card-category">{project.category}</span>
                  <span className="project-card-date">{project.subtitle.split('•').pop().trim()}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-card-tech-badges">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="tech-badge-more">+{project.technologies.length - 4}</span>
                  )}
                </div>

                <div className="project-card-action">
                  <span>View Details & Lessons</span>
                  <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          13. CURRENTLY LEARNING SECTION
          ========================================== */}
      <section className="learning-section section-padding">
        <div className="focus-card glass-card">
          <h3><i className="fas fa-graduation-cap text-purple"></i> Currently Learning</h3>
          <p className="learning-intro">Expanding my capabilities daily to stay updated with modern backend practices and patterns.</p>
          <div className="learning-badges-container">
            <span className="learning-badge"><i className="fa-solid fa-cloud"></i> ASP.NET Core</span>
            <span className="learning-badge"><i className="fa-solid fa-microchip"></i> Modern .NET</span>
            <span className="learning-badge"><i className="fa-solid fa-network-wired"></i> REST APIs</span>
            <span className="learning-badge"><i className="fa-brands fa-react"></i> React</span>
            <span className="learning-badge"><i className="fa-solid fa-gauge-high"></i> SQL Performance</span>
            <span className="learning-badge"><i className="fa-solid fa-sitemap"></i> Backend Architecture</span>
          </div>
        </div>
      </section>

      {/* ==========================================
          14. CONTACT SECTION
          ========================================== */}
      <section id="contact" className="section-padding">
        <div className="section-header">
          <h2>Get in <span>Touch</span></h2>
          <p className="section-subtitle">Let's discuss how my enterprise support background can integrate with your software engineering goals.</p>
        </div>

        <div className="contact-card-outer">
          <div className="contact-main-card glass-card">
            <div className="contact-details-grid">
              
              {/* Copy Email Card */}
              <div className="contact-method-card" onClick={copyEmailAddress}>
                <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                <div className="contact-info">
                  <h4>Email Address</h4>
                  <p>nandinimungah@gmail.com</p>
                </div>
                <button className="copy-btn" aria-label="Copy Email">
                  <i className="far fa-copy"></i>
                </button>
              </div>

              {/* WhatsApp & Call Card */}
              <a 
                href="https://wa.me/23058157540" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contact-method-card"
              >
                <div className="contact-icon" style={{ color: '#25D366' }}><i className="fab fa-whatsapp"></i></div>
                <div className="contact-info">
                  <h4>Call / WhatsApp</h4>
                  <p>+230 5815 7540</p>
                </div>
                <div className="contact-arrow"><i className="fas fa-phone"></i></div>
              </a>

              {/* LinkedIn Card */}
              <a 
                href="https://www.linkedin.com/in/nandini-mungah-5a4bb71b1" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contact-method-card"
              >
                <div className="contact-icon"><i className="fab fa-linkedin-in"></i></div>
                <div className="contact-info">
                  <h4>LinkedIn Profile</h4>
                  <p>linkedin.com/in/nandini-mungah-5a4bb71b1</p>
                </div>
                <div className="contact-arrow"><i className="fas fa-external-link-alt"></i></div>
              </a>

              {/* GitHub Card */}
              <a 
                href="https://github.com/jeshina013" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contact-method-card"
              >
                <div className="contact-icon"><i className="fab fa-github"></i></div>
                <div className="contact-info">
                  <h4>GitHub Repository</h4>
                  <p>github.com/jeshina013</p>
                </div>
                <div className="contact-arrow"><i className="fas fa-external-link-alt"></i></div>
              </a>
            </div>

            {/* Downloader block in Contact Card */}
            <div className="contact-footer-download">
              <p>Looking for a printed overview? Grab my updated CV sheet:</p>
              <a 
                href="/Nandini_Mungah_CV.pdf" 
                download="Nandini_Mungah_CV.pdf" 
                onClick={downloadCV}
                className={`btn btn-primary ${cvDownloading ? 'btn-download-success' : ''}`}
              >
                {cvDownloading ? (
                  <>
                    <i className="fas fa-check-circle success-bounce"></i>
                    <span>Saved to Downloads</span>
                  </>
                ) : (
                  <>
                    <i className="fas fa-file-pdf"></i>
                    <span>Download PDF CV</span>
                  </>
                )}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          15. ELEGANT MINIMAL FOOTER
          ========================================== */}
      <footer className="footer-elegant">
        <div className="footer-container">
          <div className="footer-left">
            <span className="footer-logo">Nandini.</span>
            <p>&copy; {new Date().getFullYear()} Nandini Mungah. All rights reserved.</p>
          </div>
          <div className="footer-right">
            <div className="footer-social-links">
              <a href="https://www.linkedin.com/in/nandini-mungah-5a4bb71b1" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
              <a href="https://github.com/jeshina013" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
              <a href="mailto:nandinimungah@gmail.com"><i className="fas fa-envelope"></i></a>
            </div>
            <p className="footer-region">Mauritius</p>
          </div>
        </div>
      </footer>

      {/* ==========================================
          16. FLOATING ACTIONS & UTILITIES
          ========================================== */}
      {/* Scroll to Top floating indicator */}
      <button 
        className={`back-to-top-btn ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <i className="fas fa-arrow-up"></i>
      </button>

      {/* Copied to clipboard notification toast */}
      <div className={`toast-notification ${showToast ? 'visible' : ''}`}>
        <i className="fas fa-check-circle text-green"></i>
        <span>Copied email address to clipboard!</span>
      </div>

      {/* ==========================================
          17. INTERACTIVE PROJECT DETAILS MODAL
          ========================================== */}
      <div 
        id="projectModal" 
        className={`modal-overlay ${activeProject ? 'visible' : ''}`} 
        onClick={handleOutsideClick}
      >
        {activeProject && (
          <div className="modal-container-box glass-card animate-zoom-in">
            {/* Modal title bar */}
            <div className="modal-top-bar">
              <span className="modal-category-label">{activeProject.category}</span>
              <button className="modal-close-x" onClick={() => setActiveProject(null)} aria-label="Close modal">
                &times;
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-scroll-body">
              <div className="modal-core-header">
                <div className="modal-avatar-icon">
                  <i className={`fas ${activeProject.icon}`}></i>
                </div>
                <div>
                  <h2>{activeProject.title}</h2>
                  <span className="modal-year-details">{activeProject.subtitle}</span>
                </div>
              </div>

              <div className="modal-section">
                <h3>Description</h3>
                <p>{activeProject.description}</p>
              </div>

              <div className="modal-section">
                <h3>Key Features</h3>
                <ul className="modal-bullets-list">
                  {activeProject.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="bullet-check">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Lessons Learned</h3>
                <p className="lessons-text">{activeProject.lessonsLearned}</p>
              </div>

              <div className="modal-section">
                <h3>Technologies Used</h3>
                <div className="modal-tech-flex">
                  {activeProject.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge-large">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer actions */}
            <div className="modal-footer-actions">
              {activeProject.githubLink && (
                <a 
                  href={activeProject.githubLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary"
                >
                  <i className="fab fa-github"></i>
                  <span>View Repository</span>
                </a>
              )}
              <button className="btn btn-secondary" onClick={() => setActiveProject(null)}>
                <span>Close Details</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
