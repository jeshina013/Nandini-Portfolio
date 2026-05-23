import React, { useState, useEffect } from 'react';

// Unified Projects Data Source
const projectsData = {
    project_report_system: {
        id: "project_report_system",
        title: "Structured Report Generation System",
        subtitle: "Web & Full-Stack • 2026",
        category: "web",
        icon: "fa-file-invoice",
        year: "2026",
        description: "Developed a secure and optimized automation workflow to parse frontend form inputs and structure document templates dynamically. Integrated relational database configurations to log structures, download history, and template layouts.",
        technologies: ["React", "Supabase", "Vite", "Git", "Vercel", "Tailored CSS"],
        features: [
            "Form validation schemas to parse form payloads dynamically",
            "Supabase backend database storage for structural templates and logs",
            "Client-side printing styles optimized for clean PDF prints",
            "Fully versioned via Git workflows and automatically deployed using Vercel pipelines"
        ]
    },
    project_brewlog: {
        id: "project_brewlog",
        title: "BrewLog Web Application",
        subtitle: "Web & Full-Stack • 2026",
        category: "web",
        icon: "fa-beer",
        year: "2026",
        description: "Built an elegant, responsive web logging application tailored for tracking and analyzing home brewing statistics. Employs modern JavaScript architectures to handle complex frontend states.",
        technologies: ["React", "Supabase", "Vite", "Git", "Vercel", "Local Storage"],
        features: [
            "Real-time database integration with relational cloud storage (Supabase)",
            "Vibrant glassmorphism components with seamless responsive layouts",
            "State preservation mechanisms across browser sessions using robust local storages",
            "Direct github link: https://github.com/jeshina013/brewlog-fullstack"
        ],
        link: "https://github.com/jeshina013/brewlog-fullstack"
    },
    project_kindergarten: {
        id: "project_kindergarten",
        title: "Kindergarten Management System",
        subtitle: "Academic Capstone (FYP) • 2023",
        category: "web",
        icon: "fa-school",
        year: "2023",
        description: "Designed and engineered a complete management system as a Final Year Project, designed to run administrative processes for early childhood learning schools.",
        technologies: ["C# (.NET)", "Microsoft SQL Server", "Entity Framework", "ADO.NET", "Relational Database"],
        features: [
            "Complete student, teacher, and administrative registration workflow",
            "Attendance logs and basic grading sheets linked to core database tables",
            "Planned and built complete Entity-Relationship diagram maps",
            "Role-based authorization rules to limit system controls"
        ]
    },
    project_nuclear: {
        id: "project_nuclear",
        title: "Nuclear Ride Physics Game",
        subtitle: "Physics Game Engineering • 2023",
        category: "games",
        icon: "fa-atom",
        year: "2023",
        description: "Created an engaging 2D puzzle physics game themed around balancing unstable reactors across gravity-shifting surfaces.",
        technologies: ["Construct 3", "HTML5 Game Engine", "Physics Engine", "Adobe Illustrator"],
        features: [
            "Custom center-of-gravity shifts calculating vehicle balance on active slopes",
            "Multi-tiered level progressions with checkpoints and environmental hazards",
            "Vector animations, particle explosions, and dynamic camera bounds",
            "Fluid UI interfaces rendering seamlessly on mobile and desktop viewports"
        ]
    },
    project_monster: {
        id: "project_monster",
        title: "Monster Chaos Platformer",
        subtitle: "Game Prototyping • 2023",
        category: "games",
        icon: "fa-gamepad",
        year: "2023",
        description: "Developed a 2D side-scroller game featuring customized assets, automated enemies, checkpoints, and integrated social features.",
        technologies: ["Construct 3", "Sprite Editing", "Vector Graphics", "Audio Assets"],
        features: [
            "Asset sprite sheets modified and scaled inside Adobe Illustrator",
            "Automated enemy pathfinding loops and player life/shield mechanics",
            "Social media sharing scripts and leaderboard support integrations",
            "Seamless audio mixer handling background tracks and dynamic sound effects"
        ]
    },
    project_ml: {
        id: "project_ml",
        title: "Machine Learning Model Pipelines",
        subtitle: "Academic Research • 2023",
        category: "academic",
        icon: "fa-robot",
        year: "2023",
        description: "Implemented standard machine learning pipelines inside Jupyter Notebooks to clean, evaluate, and predict outcomes on massive real-world databases.",
        technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib"],
        features: [
            "Implemented Linear Regression and Classification models on Kaggle sets",
            "Constructed complete data-cleaning sequences resolving null items and outliers",
            "Cross-validation algorithms auditing predictions against test subdivisions",
            "Visual accuracy dashboards plotting regression lines and classification matrices"
        ]
    },
    project_crowd: {
        id: "project_crowd",
        title: "COVID-19 Crowd Density Tracker",
        subtitle: "Academic Research Paper • 2022",
        category: "academic",
        icon: "fa-virus-slash",
        year: "2022",
        description: "Engineered an intelligent crowd monitoring concept using deep learning libraries to enforce automated social distancing verification on live feeds.",
        technologies: ["Python", "YOLOv5 Object Detector", "PyTorch", "NumPy", "OpenCV", "MS COCO dataset"],
        features: [
            "Real-time person boundary identification in custom environments",
            "Relative spatial calculations to evaluate social distancing compliance levels",
            "Dynamic heatmap overlays showing high-congestion zones in frames",
            "Successfully authored and presented as part of advanced computer vision coursework"
        ]
    },
    project_rest: {
        id: "project_rest",
        title: "REST Web API & Client Portal",
        subtitle: "Academic Web Services • 2022",
        category: "web",
        icon: "fa-code",
        year: "2022",
        description: "Built a complete RESTful web service API in PHP from scratch, designed to output clean payloads, paired with an interactive frontend consumer portal.",
        technologies: ["PHP", "MySQL", "JSON", "XML Support", "REST Architecture"],
        features: [
            "Complete CRUD service endpoints (GET, POST, PUT, DELETE)",
            "Native support for both XML and JSON payload return types",
            "Input sanitation rules to block SQL injections and cross-script vulnerabilities",
            "Lightweight frontend admin client utilizing Fetch APIs"
        ]
    },
    project_diabetes: {
        id: "project_diabetes",
        title: "Diabetes Health Check Companion",
        subtitle: "Mobile Engineering Project • 2022",
        category: "web",
        icon: "fa-notes-medical",
        year: "2022",
        description: "Built a health companion hybrid mobile app designed to help users record symptoms and gain localized guidance.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Apache Cordova", "Hybrid App Design"],
        features: [
            "Offline-first diagnostic checklists built entirely client-side",
            "Structured logic trees validating user symptoms against threshold templates",
            "Modern, clean dashboard built for fluid touch controls",
            "Lightweight app footprint optimized for legacy Android environments"
        ]
    },
    project_quiz: {
        id: "project_quiz",
        title: "General Knowledge Android Quiz",
        subtitle: "Mobile Engineering Project • 2022",
        category: "games",
        icon: "fa-question-circle",
        year: "2022",
        description: "Developed an interactive educational game featuring dynamic question pools, countdown timers, and persistence dashboards.",
        technologies: ["Java", "Android SDK", "XML layouts", "SQLite database"],
        features: [
            "Randomized query engines fetching questions across multiple difficulty categories",
            "Countdown timing systems with automatic score deductions",
            "SQLite storage persistence tracking user high-scores",
            "Clean, responsive layouts handling landscape and portrait rotations smoothly"
        ]
    },
    project_cpu: {
        id: "project_cpu",
        title: "CPU Scheduling Algorithm Simulator",
        subtitle: "Systems Simulation • 2021",
        category: "games",
        icon: "fa-microchip",
        year: "2021",
        description: "Built a Java desktop utility modeling standard CPU process selectors to calculate scheduling efficiencies.",
        technologies: ["Java", "Java Swing UI", "Scheduling Algorithms", "Gantt Charts"],
        features: [
            "Simulated First-Come-First-Serve (FCFS) and Shortest-Job-First (SJF) schedules",
            "Dynamic Gantt chart rendering mapping process allocations over clock ticks",
            "Detailed calculation panels parsing waiting times and average turnaround loops",
            "Supports bulk process imports and randomized parameter configurations"
        ]
    },
    project_winners: {
        id: "project_winners",
        title: "Winners Supermarket Management System",
        subtitle: "Systems Design • 2021",
        category: "academic",
        icon: "fa-store",
        year: "2021",
        description: "Designed a desktop management application for managing products, tracking sales transactions, and updating inventory database records.",
        technologies: ["Java Swing GUI", "MySQL Database", "JDBC Integration", "CRUD Systems"],
        features: [
            "Full CRUD product interfaces enabling real-time barcode catalog edits",
            "Safe receipt generation mechanisms saving transaction histories as text archives",
            "Database modeling isolating transaction histories under normalized schemas",
            "Secure manager validation panels limiting product deletion permissions"
        ]
    },
    project_access: {
        id: "project_access",
        title: "Supermarket Invoice System",
        subtitle: "Systems Design • 2020",
        category: "erp",
        icon: "fa-file-invoice-dollar",
        year: "2020",
        description: "Built an invoice compiling tool designed around standard Microsoft Access database tables, automated invoice drafts, and customer histories.",
        technologies: ["Microsoft Access", "VBA scripting", "Database Modeling (ERD)", "Access SQL"],
        features: [
            "Designed relational tables mapping customers, product prices, and orders",
            "Automated billing generators computing final discounts, VATs, and totals",
            "Built clean print structures outputting detailed invoicing sheets on query clicks",
            "Pre-filled input forms checking inventory stocks before billing final drafts"
        ]
    }
};

const projectsList = Object.values(projectsData);

// Sort chronologically descending: 2026 first, down to 2020
const sortedProjectsList = [...projectsList].sort((a, b) => parseInt(b.year) - parseInt(a.year));

export default function App() {
    // States
    const [isScrolled, setIsScrolled] = useState(false);
    const [scrollPercentage, setScrollPercentage] = useState(0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [selectedYear, setSelectedYear] = useState('all');
    const [activeProject, setActiveProject] = useState(null);

    // Sync body overflow when project modal is active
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

    // Interactive mouse tracking glow
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [mouseActive, setMouseActive] = useState(false);

    // Cosmic orbit selection state
    const [activePlanet, setActivePlanet] = useState(null);

    // Handle mouse move to display glowing cursor nebulae
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            setMouseActive(true);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Scroll listeners
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }

            const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (totalHeight > 0) {
                const scrolled = (window.scrollY / totalHeight) * 100;
                setScrollPercentage(scrolled);
            }

            const sections = ['home', 'skills', 'experience', 'projects', 'education', 'contact'];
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

    // Filter projects based on year
    const filteredProjects = sortedProjectsList.filter(project => {
        return selectedYear === 'all' || project.year === selectedYear;
    });

    // Handle outside modal clicks
    const handleOutsideClick = (e) => {
        if (e.target.id === 'projectModal') {
            setActiveProject(null);
        }
    };

    // Telemetry information for active planet nodes
    const telemetryScans = {
        erp: {
            title: "ERP Enterprise Specialist",
            specs: "PeopleCode • App Engine • SQR • BI Publisher",
            desc: "Customizing and maintaining complex enterprise rules inside Oracle PeopleSoft AP, PO, GL, and Inventory workflows. Optimizing corporate software logic to guarantee high client SLA compliance."
        },
        dev: {
            title: "Software Engineering Core",
            specs: "React • JS (ES6+) • C# .NET • Java • PHP Web APIs",
            desc: "Engineering high-performance application layers, clean reactive user interfaces, and structured backend APIs integrated with relational SQL database schemas."
        },
        bridge: {
            title: "Bilingual Client Integrator",
            specs: "Fluent English • Native French (C2 Certified)",
            desc: "Liaising directly with French-speaking enterprise clients, translating custom functional business goals into solid relational data models and comprehensive technical designs."
        }
    };

    return (
        <>
            {/* Interactive Cursor Nebula Glow */}
            {mouseActive && (
                <div
                    className="cursor-glow"
                    style={{
                        left: `${mousePos.x}px`,
                        top: `${mousePos.y}px`
                    }}
                />
            )}

            {/* Scroll Progress Bar */}
            <div className="scroll-progress" style={{ width: `${scrollPercentage}%` }}></div>

            {/* Ambient Starry Globs */}
            <div className="ambient-blob blob-1"></div>
            <div className="ambient-blob blob-2"></div>
            <div className="ambient-blob blob-3"></div>

            {/* Navbar */}
            <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
                <div className="nav-container">
                    <a href="#home" className="logo" onClick={() => setIsMenuOpen(false)}>
                        Nandini<span className="logo-cyan">.</span>
                    </a>

                    <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="navLinks">
                        <li>
                            <a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                                <i className="fas fa-globe navbar-ico"></i> Home
                            </a>
                        </li>
                        <li>
                            <a href="#skills" className={activeSection === 'skills' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                                <i className="fas fa-list navbar-ico"></i> Capabilities
                            </a>
                        </li>
                        <li>
                            <a href="#experience" className={activeSection === 'experience' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                                <i className="fas fa-history navbar-ico"></i> Journey
                            </a>
                        </li>
                        <li>
                            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                                <i className="fas fa-code navbar-ico"></i> Works
                            </a>
                        </li>
                        <li>
                            <a href="#education" className={activeSection === 'education' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                                <i className="fas fa-graduation-cap navbar-ico"></i> Academics
                            </a>
                        </li>
                        <li>
                            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
                                <i className="fas fa-envelope navbar-ico"></i> Connect
                            </a>
                        </li>
                    </ul>

                    <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header id="home" className="section">
                <div className="home-section space-hero-layout">
                    <div className="home-content">
                        <h1>Nandini Mungah</h1>
                        <h2 className="glitch-title">ERP Technical Consultant & Software Engineering Graduate</h2>

                        <p className="hero-description">
                            Bilingual Software Engineering graduate with over two years of experience as a Technical Functional Consultant in enterprise ERP environments, specializing in PeopleSoft systems. I bridge the gap between technical complexity and functional business requirements, specializing in backend optimization, database engineering (Oracle, MS SQL, Supabase), and robust full-stack web applications. Beyond enterprise systems, I am deeply passionate about building full-stack personal projects, with a strong focus on software development, performance analysis, and deep-dive debugging.
                        </p>

                        <div className="cta-group">
                            <a href="#skills" className="btn btn-primary">
                                <span>Explore Capabilities</span>
                                <i className="fas fa-chevron-down"></i>
                            </a>
                            <a
                                href="/Nandini_Mungah_CV.pdf"
                                download="Nandini_Mungah_CV.pdf"
                                className="btn btn-secondary btn-cv-single"
                            >
                                <i className="fas fa-file-download"></i>
                                <span>Download CV</span>
                            </a>
                        </div>
                    </div>

                    {/* Interactive Cosmic Solar System ("Space stuff in the side") */}
                    <div className="space-system-outer">
                        <div className="space-system-viewport">
                            {/* Stars background */}
                            <div className="starfield-overlay"></div>

                            {/* Orbits */}
                            <div className="orbit-line line-1"></div>
                            <div className="orbit-line line-2"></div>
                            <div className="orbit-line line-3"></div>

                            {/* Center Star Core */}
                            <div className="central-core">
                                <div className="corona-glow"></div>
                                <div className="core-scanner"></div>
                                <img src="/images/nandini-profile.jpg" alt="Nandini Core" className="core-avatar" />
                            </div>

                            {/* Orbiting Planetary Nodes */}
                            <div
                                className={`planet-node planet-erp ${activePlanet === 'erp' ? 'focused' : ''}`}
                                onMouseEnter={() => setActivePlanet('erp')}
                                onMouseLeave={() => setActivePlanet(null)}
                            >
                                <div className="planet-body"><i className="fas fa-network-wired"></i></div>
                                <span className="planet-label">ERP Specialist</span>
                            </div>

                            <div
                                className={`planet-node planet-dev ${activePlanet === 'dev' ? 'focused' : ''}`}
                                onMouseEnter={() => setActivePlanet('dev')}
                                onMouseLeave={() => setActivePlanet(null)}
                            >
                                <div className="planet-body"><i className="fas fa-code"></i></div>
                                <span className="planet-label">Software Eng</span>
                            </div>

                            <div
                                className={`planet-node planet-bridge ${activePlanet === 'bridge' ? 'focused' : ''}`}
                                onMouseEnter={() => setActivePlanet('bridge')}
                                onMouseLeave={() => setActivePlanet(null)}
                            >
                                <div className="planet-body"><i className="fas fa-language"></i></div>
                                <span className="planet-label">Bilingual</span>
                            </div>
                        </div>

                        {/* Space Telemetry HUD Panel */}
                        <div className="telemetry-hud">
                            <div className="hud-border-glow"></div>
                            <div className="hud-header">
                                <span className="hud-status-blink"></span>
                                <span className="hud-title">COSMIC TELEMETRY SYSTEM</span>
                            </div>
                            <div className="hud-content">
                                {activePlanet ? (
                                    <div className="hud-data-entry animate-fade-in">
                                        <h4>{telemetryScans[activePlanet].title}</h4>
                                        <div className="hud-spec-tag">{telemetryScans[activePlanet].specs}</div>
                                        <p>{telemetryScans[activePlanet].desc}</p>
                                    </div>
                                ) : (
                                    <div className="hud-data-placeholder">
                                        <h4>System State: Standby</h4>
                                        <p>Hover over the orbiting planetary nodes to scan and display technical telemetry outlines.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Technical Capabilities Section */}
            <section id="skills" className="section">
                <div className="section-header">
                    <h2>Technical <span>Capabilities</span></h2>
                    <p className="section-subtitle">Showcase of my technical capabilities and expertise.</p>
                </div>

                {/* Simplified Professional skills grid table */}
                <div className="telemetry-table-wrapper">
                    <table className="telemetry-table">
                        <thead>
                            <tr>
                                <th><i className="fas fa-rocket"></i> Domain / Capability</th>
                                <th><i className="fas fa-globe"></i> Core Specialization</th>
                                <th><i className="fas fa-cogs"></i> Key Technologies & Frameworks</th>
                                <th><i className="fas fa-briefcase"></i> Professional Application</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="module-field"><span className="status-indicator-dot green"></span> ERP Consulting</td>
                                <td>Enterprise Workflows</td>
                                <td>PeopleCode, Application Designer, App Engine, SQR, DMS scripts, PeopleSoft AP/PO/GL Modules</td>
                                <td>Active Level 2/3 Enterprise Support</td>
                            </tr>
                            <tr>
                                <td className="module-field"><span className="status-indicator-dot blue"></span> Database Engineering</td>
                                <td>Relational Models</td>
                                <td>Oracle SQL, Microsoft SQL Server, Supabase, MySQL, schemas, indexing tuning, custom triggers</td>
                                <td>Production Query Optimization</td>
                            </tr>
                            <tr>
                                <td className="module-field"><span className="status-indicator-dot cyan"></span> Software Development</td>
                                <td>Full-Stack Applications</td>
                                <td>React, Vite, CSS Grid, JavaScript (ES6+), C# (.NET), Entity Framework, Java Swing, PHP REST Web APIs, Python ML</td>
                                <td>Active Core Systems Development</td>
                            </tr>
                            <tr>
                                <td className="module-field"><span className="status-indicator-dot purple"></span> Bilingual Integration</td>
                                <td>Technical Translation</td>
                                <td>Translating complex French corporate operations into solid database models, bilingual SLA documentation</td>
                                <td>Active Stakeholder Liaison</td>
                            </tr>
                            <tr>
                                <td className="module-field"><span className="status-indicator-dot gold"></span> Operations Analysis</td>
                                <td>Incident Resolution</td>
                                <td>ServiceNow, JIRA, Salesforce, root cause diagnosis, Agile Standups, cross-functional sprints</td>
                                <td>Active SLA & Ticket Management</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="section">
                <div className="section-header">
                    <h2>Professional <span>Journey</span></h2>
                    <p className="section-subtitle">Chronological timeline of enterprise applications consulting and system validation history.</p>
                </div>

                <div className="experience-container">
                    <div className="experience-timeline">
                        {/* Experience Item 1 */}
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <div className="timeline-title-area">
                                        <h3>Application Analyst</h3>
                                        <div className="timeline-company"><i className="fas fa-building"></i> Dayforce, Mauritius</div>
                                    </div>
                                    <span className="timeline-date">Sep 2025 – Mar 2026</span>
                                </div>
                                <ul className="timeline-bullets">
                                    <li>Resolved complex application incidents through robust SQL analysis, targeted system debugging, and deep log reviews to guarantee rapid issue isolation and high application stability.</li>
                                    <li>Performed core root-cause analysis for functional anomalies, delivering technical and business-aligned fixes within strict operational guidelines.</li>
                                    <li>Managed end-to-end incident lifecycles via JIRA, ServiceNow, and Salesforce ticketing systems, maintaining consistent SLA compliance and driving performance improvements.</li>
                                </ul>
                            </div>
                        </div>

                        {/* Experience Item 2 */}
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <div className="timeline-title-area">
                                        <h3>Technical Functional Consultant (ERP – PeopleSoft)</h3>
                                        <div className="timeline-company"><i className="fas fa-building"></i> Business At Work, Mauritius</div>
                                    </div>
                                    <span className="timeline-date">Mar 2023 – Aug 2025</span>
                                </div>
                                <ul className="timeline-bullets">
                                    <li>Customized, scaled, and optimized Oracle PeopleSoft ERP modules (AP, PO, GL, Stock/Inventory Management) using PeopleCode, Application Designer, and high-performance Oracle/MS SQL scripts.</li>
                                    <li>Built complex Application Engine background processes, structured Data Mover (DMS) configuration scripts, and generated dynamic BI Publisher and SQR business reports.</li>
                                    <li>Provided Level 2/3 production support, handled critical incident resolutions, analyzed system architecture bugs, and successfully contributed to version upgrades and data migrations.</li>
                                    <li>Liaised natively with French-speaking enterprise clients, converting custom business requirements into bulletproof technical structures, validation scripts, and comprehensive functional documentation.</li>
                                </ul>
                            </div>
                        </div>

                        {/* Experience Item 3 */}
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <div className="timeline-title-area">
                                        <h3>ERP Technical Intern</h3>
                                        <div className="timeline-company"><i className="fas fa-building"></i> Business At Work, Mauritius</div>
                                    </div>
                                    <span className="timeline-date">Sep 2022 – Nov 2022</span>
                                </div>
                                <ul className="timeline-bullets">
                                    <li>Acquired initial practical grounding in ERP environments, system configurations, database logic, and specialized PeopleSoft designer architectures.</li>
                                    <li>Developed a mini modular system setup demonstrating an solid technical understanding of database queries, data schemas, and relational integrations.</li>
                                    <li>Prepared and delivered a technical presentation on system findings to senior leadership, showing strong learning agility, professionalism, and initiative.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects & Works Section */}
            <section id="projects" className="section">
                <div className="section-header">
                    <h2>Projects & <span>Works</span></h2>
                    <p className="section-subtitle">A chronological timeline displaying development projects sorted from modern 2026 systems down to 2020.</p>
                </div>

                {/* Time-based Filter Bar */}
                <div className="projects-filter-bar">
                    <button className={`filter-btn ${selectedYear === 'all' ? 'active' : ''}`} onClick={() => setSelectedYear('all')}>
                        All Years
                    </button>
                    <button className={`filter-btn ${selectedYear === '2026' ? 'active' : ''}`} onClick={() => setSelectedYear('2026')}>
                        2026
                    </button>
                    <button className={`filter-btn ${selectedYear === '2023' ? 'active' : ''}`} onClick={() => setSelectedYear('2023')}>
                        2023
                    </button>
                    <button className={`filter-btn ${selectedYear === '2022' ? 'active' : ''}`} onClick={() => setSelectedYear('2022')}>
                        2022
                    </button>
                    <button className={`filter-btn ${selectedYear === '2021' ? 'active' : ''}`} onClick={() => setSelectedYear('2021')}>
                        2021
                    </button>
                    <button className={`filter-btn ${selectedYear === '2020' ? 'active' : ''}`} onClick={() => setSelectedYear('2020')}>
                        2020
                    </button>
                </div>

                {/* Projects Grid */}
                <div className="projects-grid" id="projectsGrid">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="project-card" onClick={() => {
                            setActiveProject(project);
                        }}>
                            <div className="project-card-image">
                                <i className={`fas ${project.icon}`}></i>
                                <span className="project-year">{project.year}</span>
                            </div>
                            <div className="project-card-body">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-card-tags">
                                    {project.technologies.slice(0, 4).map((tech, index) => (
                                        <span key={index} className="project-card-tag">{tech}</span>
                                    ))}
                                </div>
                                <span className="project-card-link">
                                    View Details <i className="fas fa-chevron-right"></i>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Education & Certifications Section */}
            <section id="education" className="section">
                <div className="section-header">
                    <h2>Academic <span>Grounding</span></h2>
                    <p className="section-subtitle">Qualifications, certifications, and academic benchmarks.</p>
                </div>

                <div className="edu-cert-container">
                    {/* Education Column */}
                    <div className="edu-column">
                        <h3><i className="fas fa-graduation-cap"></i> Education</h3>

                        <div className="edu-card">
                            <div className="edu-card-header">
                                <span className="edu-card-year">2020 - 2023</span>
                            </div>
                            <div className="edu-card-title">BSc (Hons) in Software Engineering</div>
                            <div className="edu-card-sub">University of Technology, Mauritius</div>
                            <p className="edu-card-desc" style={{ marginTop: '0.75rem' }}>
                                Graduated with <strong>Second Class, First Division</strong>. Covered object-oriented programming, software validation, system engineering, relational database structures, and dynamic web application logic.
                            </p>
                        </div>

                        <div className="edu-card">
                            <div className="edu-card-header">
                                <span className="edu-card-year">2019</span>
                            </div>
                            <div className="edu-card-title">Higher School Certificate (HSC)</div>
                            <div className="edu-card-sub">Simadree Virahsawmy SSS</div>
                            <p className="edu-card-desc" style={{ marginTop: '0.75rem' }}>
                                Focused major studies on English, Mathematics, and Computer Science. Laid the analytical foundations for algorithmic thinking and computer systems design.
                            </p>
                        </div>
                    </div>

                    {/* Certifications Column */}
                    <div className="cert-column">
                        <h3><i className="fas fa-award"></i> Certifications</h3>

                        <div className="cert-card">
                            <div className="cert-card-header">
                                <span className="cert-card-year">Dec 2024</span>
                            </div>
                            <div className="cert-card-title">Formalic 7-Speaking (French)</div>
                            <div className="cert-card-sub">Business At Work</div>
                            <p className="cert-card-desc" style={{ marginTop: '0.5rem' }}>
                                Fluent in professional, technical French (C2 level). Certified in corporate translation and French-speaking client communications.
                            </p>
                        </div>

                        <div className="cert-card">
                            <div className="cert-card-header">
                                <span className="cert-card-year">Mar 2023</span>
                            </div>
                            <div className="cert-card-title">SecNum Académie</div>
                            <div className="cert-card-sub">ANSSI (France)</div>
                            <p className="cert-card-desc" style={{ marginTop: '0.5rem' }}>
                                Certified in fundamental principles of cybersecurity, server shielding, access regulations, and data confidentiality guidelines.
                            </p>
                        </div>

                        <div className="cert-card">
                            <div className="cert-card-header">
                                <span className="cert-card-year">2021</span>
                            </div>
                            <div className="cert-card-title">Agile Project Management</div>
                            <div className="cert-card-sub">Google (via Coursera / UTM)</div>
                            <p className="cert-card-desc" style={{ marginTop: '0.5rem' }}>
                                Practical training covering sprint planning, daily standups, backlog prioritizing, and team-based velocity charting.
                            </p>
                        </div>

                        <div className="cert-card">
                            <div className="cert-card-header">
                                <span className="cert-card-year">2021</span>
                            </div>
                            <div className="cert-card-title">SMAC 2021 Competitor</div>
                            <div className="cert-card-sub">UTM Mobile Apps Comp</div>
                            <p className="cert-card-desc" style={{ marginTop: '0.5rem' }}>
                                Competed in the Student Mobile Application Competition, prototyping an interactive, portal utility designed for administrative UTM services.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="section">
                <div className="section-header">
                    <h2>Establish <span>Connection</span></h2>
                    <p className="section-subtitle">Get in touch for  ERP consultant roles, software developer roles, or professional consulting inquiries.</p>
                </div>

                <div className="contact-grid">
                    {/* Email */}
                    <a href="mailto:nandinimungah@gmail.com" className="contact-card">
                        <div className="contact-icon-wrap">
                            <i className="fas fa-envelope"></i>
                        </div>
                        <div className="contact-info-block">
                            <h4>Email Direct</h4>
                            <p>nandinimungah@gmail.com</p>
                        </div>
                    </a>

                    {/* LinkedIn */}
                    <a href="https://www.linkedin.com/in/nandini-mungah-5a4bb71b1" target="_blank" rel="noopener noreferrer" className="contact-card">
                        <div className="contact-icon-wrap">
                            <i className="fab fa-linkedin-in"></i>
                        </div>
                        <div className="contact-info-block">
                            <h4>LinkedIn</h4>
                            <p>linkedin.com/in/nandini-mungah-5a4bb71b1</p>
                        </div>
                    </a>

                    {/* GitHub */}
                    <a href="https://github.com/jeshina013" target="_blank" rel="noopener noreferrer" className="contact-card">
                        <div className="contact-icon-wrap">
                            <i className="fab fa-github"></i>
                        </div>
                        <div className="contact-info-block">
                            <h4>GitHub</h4>
                            <p>github.com/jeshina013</p>
                        </div>
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-socials">
                    <a href="https://www.linkedin.com/in/nandini-mungah-5a4bb71b1" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
                    <a href="https://github.com/jeshina013" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
                    <a href="mailto:nandinimungah@gmail.com"><i className="fas fa-envelope"></i></a>
                </div>
                <p>&copy; 2026 Nandini Mungah. All rights reserved.</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Esperance Piton, Mauritius | +230 58157540</p>
            </footer>

            {/* Interactive Project Modal */}
            <div id="projectModal" className={`modal ${activeProject ? 'modal-active' : ''}`} onClick={handleOutsideClick}>
                {activeProject && (
                    <div className="modal-container">
                        <span className="modal-close" onClick={() => {
                            setActiveProject(null);
                        }}>&times;</span>

                        <div className="modal-visual">
                            <i className={`fas ${activeProject.icon}`}></i>
                        </div>

                        <div className="modal-body">
                            <div className="modal-subtitle">{activeProject.subtitle}</div>
                            <h2>{activeProject.title}</h2>
                            <div className="modal-description">{activeProject.description}</div>

                            <h3 className="modal-section-title">Technologies</h3>
                            <div className="modal-tech-stack">
                                {activeProject.technologies.map((tech, index) => (
                                    <span key={index} className="project-card-tag" style={{ fontSize: '0.85rem', padding: '0.3rem 0.75rem' }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <h3 className="modal-section-title">Key Accomplishments</h3>
                            <ul className="modal-features">
                                {activeProject.features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>

                            {activeProject.link && (
                                <div style={{ marginTop: '1.5rem' }}>
                                    <a href={activeProject.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}>
                                        <i className="fab fa-github"></i> View GitHub Repository
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
