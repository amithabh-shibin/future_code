/* =====================================================================
   COURSE DATA – the ONLY place you need to edit fees and course details.
   This is a plain JavaScript file (not JSON) so the site works when you
   double-click index.html.

   HOW TO EDIT
   • Fee:        change the number in  fee: 9500   (AED, no commas, no quotes)
   • Duration:   weeks + hours (hours is used for sorting) and durationLabel
   • Add course: copy one whole { ... }, block, paste it below, give it a NEW unique id
   • Remove:     delete its whole { ... }, block
   • Hide from the home page: set featured: false
   • Category must be one of the ids in COURSE_CATEGORIES below.
   • Keep the commas and quotation marks exactly as in the examples.
   ===================================================================== */

/* Sample batch timings used by the courses below. Edit once, applies everywhere. */
var BATCH_MORNING = "Weekday mornings · 9:30 AM – 12:30 PM";
var BATCH_EVENING = "Weekday evenings · 6:30 PM – 9:30 PM";
var BATCH_WEEKEND = "Weekends (Sat & Sun) · 10:00 AM – 2:00 PM";
var BATCH_ONLINE  = "Online live evenings · 7:00 PM – 9:00 PM";

var CERT_LINE = "Certificate of completion by Future Code, awarded on successful completion of the course and required attendance.";

window.COURSE_CATEGORIES = [
  { id: "programming", title: "Programming & Software", icon: "code",
    blurb: "Learn to think like a developer, from first lines of code to complete applications." },
  { id: "web", title: "Web Design & Development", icon: "globe",
    blurb: "Design and build modern, responsive websites and web applications." },
  { id: "social", title: "Social Media Apps & Management", icon: "message",
    blurb: "Build social-style applications and manage brand channels with the right tools." },
  { id: "embedded", title: "Electronic Chips & Equipment Software", icon: "cpu",
    blurb: "Program microcontrollers and design the software that runs real equipment." },
  { id: "systems", title: "Computer Systems & Communication", icon: "network",
    blurb: "Understand computers, networks and communication systems end to end." },
  { id: "security", title: "Cyber Security", icon: "shield",
    blurb: "Learn to defend systems, design secure architecture and test safely." }
];

/* Small helper to keep the syllabus lines short:  m("Module title", "topic", "topic", ...) */
function m(title) { return { title: title, topics: Array.prototype.slice.call(arguments, 1) }; }

window.COURSES = [
  /* ---------------------------- PROGRAMMING ---------------------------- */
  {
    id: "programming-coding-fundamentals",
    title: "Programming & Coding Fundamentals",
    category: "programming",
    fee: 3000, weeks: 6, hours: 36, durationLabel: "6 weeks · 36 hours",
    level: "Beginner", mode: "Hybrid",
    batches: [BATCH_MORNING, BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "Start from zero and learn how programs think: logic, variables, loops and problem solving.",
    long: "A friendly first step into software. You will learn core programming concepts that apply to every language, then practise them by building small programs and simple games. By the end you will be ready to choose a language or career path with confidence.",
    syllabus: [
      m("How computers and programs work", "Hardware, software and operating systems", "Algorithms and flowcharts", "Setting up your coding tools"),
      m("Variables and data types", "Numbers, text and booleans", "Input and output", "Operators and expressions"),
      m("Making decisions", "Conditions and comparisons", "if / else logic", "Combining conditions"),
      m("Loops and repetition", "for and while loops", "Patterns and counters", "Avoiding common loop errors"),
      m("Functions and organising code", "Writing reusable functions", "Parameters and return values", "Breaking big problems into small ones"),
      m("Debugging and mini project", "Reading error messages", "Testing your code", "Build and present a small program")
    ],
    outcomes: ["Explain how programs are structured and executed", "Write simple programs using variables, conditions, loops and functions", "Break a problem into steps and turn it into code", "Find and fix common errors", "Choose a suitable next course with confidence"],
    prerequisites: ["No prior coding experience needed", "Basic computer skills (typing, files, browsing)", "A laptop is recommended for practice"],
    certificate: CERT_LINE
  },
  {
    id: "python-programming",
    title: "Python Programming",
    category: "programming",
    fee: 3500, weeks: 8, hours: 48, durationLabel: "8 weeks · 48 hours",
    level: "Beginner", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND, BATCH_ONLINE],
    featured: true,
    short: "Learn Python, one of the most popular languages, by writing real scripts and small tools.",
    long: "Python is readable, powerful and used in automation, data work, web back-ends and security tooling. This course teaches the language step by step with hands-on exercises, then finishes with a practical project you can show others.",
    syllabus: [
      m("Python basics", "Installing Python and an editor", "Variables, numbers and strings", "Input, output and formatting"),
      m("Control flow", "Conditions and loops", "Ranges and iteration", "Simple problem-solving exercises"),
      m("Data structures", "Lists and tuples", "Dictionaries and sets", "Choosing the right structure"),
      m("Functions and modules", "Defining functions", "Importing and using modules", "Organising a project into files"),
      m("Files and errors", "Reading and writing files", "Exceptions and error handling", "Working with CSV data"),
      m("Object-oriented basics", "Classes and objects", "Methods and attributes", "Simple inheritance"),
      m("Automation scripts", "Working with folders and text", "Calling web services (APIs)", "Scheduling simple tasks"),
      m("Final project", "Plan and build a tool", "Testing and cleanup", "Present your project")
    ],
    outcomes: ["Write clear, working Python programs", "Use lists, dictionaries, functions and modules confidently", "Read and write files and handle errors", "Automate small everyday tasks with scripts", "Complete a portfolio-ready mini project"],
    prerequisites: ["Basic computer skills", "No programming experience required", "Own laptop recommended"],
    certificate: CERT_LINE
  },
  {
    id: "software-applications-development",
    title: "Software Applications Development",
    category: "programming",
    fee: 8000, weeks: 16, hours: 96, durationLabel: "16 weeks · 96 hours",
    level: "Intermediate", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "Design, build and test complete desktop and web-connected applications using professional practices.",
    long: "Move beyond small scripts and learn how real software is planned and delivered. You will work with requirements, databases, user interfaces, version control and testing while building an application from idea to working release.",
    syllabus: [
      m("Software development lifecycle", "Requirements and user stories", "Planning and estimation", "Agile working basics"),
      m("Application design", "Structuring code in layers", "Designing screens and flows", "Basic design patterns"),
      m("Databases", "Relational database design", "SQL queries", "Connecting an app to a database"),
      m("Building the application", "User interface components", "Business logic", "Validation and error handling"),
      m("Working with APIs", "Consuming web services", "Authentication basics", "Handling data formats (JSON)"),
      m("Version control and teamwork", "Git fundamentals", "Branching and merging", "Code review habits"),
      m("Testing and quality", "Unit testing", "Manual test plans", "Fixing defects"),
      m("Capstone application", "Build a full application", "Package and document it", "Demo day")
    ],
    outcomes: ["Plan an application from requirements to release", "Design and query a relational database", "Build an application with a database and external APIs", "Use Git and basic testing in a project", "Document and present a finished application"],
    prerequisites: ["Basic programming knowledge in any language (or completion of Python Programming or Programming & Coding Fundamentals)", "Own laptop"],
    certificate: CERT_LINE
  },

  /* ------------------------------- WEB -------------------------------- */
  {
    id: "web-design-ui-ux",
    title: "Web Design & UI/UX",
    category: "web",
    fee: 4500, weeks: 10, hours: 50, durationLabel: "10 weeks · 50 hours",
    level: "Beginner", mode: "Hybrid",
    batches: [BATCH_MORNING, BATCH_WEEKEND, BATCH_ONLINE],
    featured: true,
    short: "Learn visual design, user experience and prototyping to create websites people enjoy using.",
    long: "Great websites start with clear thinking and good design. You will learn layout, colour, typography and user-experience principles, then design and prototype a complete website for a real or sample business.",
    syllabus: [
      m("Design foundations", "Layout, spacing and hierarchy", "Colour and contrast", "Typography"),
      m("User experience basics", "Understanding users", "User journeys and sitemaps", "Wireframing"),
      m("Interface design", "Designing buttons, forms and navigation", "Design systems and components", "Accessibility basics"),
      m("Prototyping", "Clickable prototypes", "Mobile-first layouts", "Usability testing"),
      m("From design to web", "Handing off to developers", "Images and graphics for the web", "Intro to HTML and CSS"),
      m("Portfolio project", "Design a complete website", "Gather feedback and refine", "Present your design")
    ],
    outcomes: ["Apply layout, colour and typography principles", "Create wireframes and interactive prototypes", "Design for mobile and desktop screens", "Consider accessibility from the start", "Present a complete website design"],
    prerequisites: ["No design experience needed", "Basic computer skills", "A laptop is recommended"],
    certificate: CERT_LINE
  },
  {
    id: "responsive-web-design-html-css-js",
    title: "Responsive Web Design with HTML, CSS & JS",
    category: "web",
    fee: 3800, weeks: 8, hours: 40, durationLabel: "8 weeks · 40 hours",
    level: "Beginner", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND, BATCH_ONLINE],
    featured: false,
    short: "Build fast, mobile-friendly websites from scratch using HTML, CSS and JavaScript.",
    long: "Learn the three core web technologies by building pages that look right on phones, tablets and desktops. Every lesson includes practice, and the course ends with a multi-page responsive website of your own.",
    syllabus: [
      m("HTML essentials", "Page structure and semantic tags", "Links, images, lists and tables", "Forms"),
      m("CSS fundamentals", "Selectors and the box model", "Colours, fonts and backgrounds", "Styling forms and buttons"),
      m("Layout with Flexbox and Grid", "Flexbox for rows and columns", "Grid for page layouts", "Spacing and alignment"),
      m("Responsive design", "Mobile-first approach", "Media queries", "Flexible images and units"),
      m("JavaScript basics", "Variables, functions and events", "Changing the page with the DOM", "Form validation"),
      m("Interactive features", "Menus, sliders and accordions", "Working with simple data", "Accessibility checks"),
      m("Publish your website", "Optimising images and performance", "Basic SEO", "Uploading to a web host")
    ],
    outcomes: ["Write clean, semantic HTML and CSS", "Create layouts that adapt to any screen", "Add interactivity with JavaScript", "Test a site for accessibility and performance basics", "Publish a multi-page website"],
    prerequisites: ["Basic computer skills", "No coding experience required"],
    certificate: CERT_LINE
  },
  {
    id: "full-stack-web-development",
    title: "Full-Stack Web Development",
    category: "web",
    fee: 9500, weeks: 20, hours: 120, durationLabel: "20 weeks · 120 hours",
    level: "Intermediate", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: true,
    short: "Go from front-end to back-end: build, connect and deploy complete database-driven web applications.",
    long: "A project-based programme covering both sides of a web application. You will build responsive interfaces, create server-side logic and APIs, work with databases and deploy a complete application. Suitable for learners who already know the basics of HTML, CSS and programming.",
    syllabus: [
      m("Front-end foundations", "HTML, CSS and responsive layouts", "Modern JavaScript", "Working with the browser"),
      m("Front-end frameworks", "Component-based thinking", "State and data flow", "Routing and forms"),
      m("Server-side programming", "Setting up a server", "Routes and middleware", "Authentication and sessions"),
      m("Databases", "Relational and document databases", "Designing schemas", "Queries and relationships"),
      m("APIs", "Designing REST APIs", "Validation and error handling", "Securing endpoints"),
      m("Tools and teamwork", "Git and collaboration", "Testing basics", "Debugging in the browser and server"),
      m("Deployment", "Environment settings", "Hosting a web app", "Monitoring and maintenance basics"),
      m("Capstone project", "Plan and build a full application", "Code review", "Final presentation")
    ],
    outcomes: ["Build responsive front-ends with JavaScript", "Create server-side logic and REST APIs", "Design and use databases in an application", "Apply basic security practices to web apps", "Deploy and present a complete web application"],
    prerequisites: ["Basic HTML, CSS and programming knowledge (for example our Responsive Web Design course)", "Own laptop"],
    certificate: CERT_LINE
  },

  /* -------------------------- SOCIAL MEDIA --------------------------- */
  {
    id: "social-media-application-development",
    title: "Social Media Application Development",
    category: "social",
    fee: 7500, weeks: 14, hours: 84, durationLabel: "14 weeks · 84 hours",
    level: "Intermediate", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "Learn how social platforms work and build your own feed-based app with profiles, posts and messaging.",
    long: "Social applications share common building blocks: user accounts, feeds, interactions and notifications. You will design and develop these features step by step, with a focus on usability, privacy and performance, and finish with a working social-style application.",
    syllabus: [
      m("How social platforms work", "Core features and user flows", "Data models for users and posts", "Privacy and safety considerations"),
      m("User accounts", "Sign-up and login", "Profiles and settings", "Password and session security"),
      m("Posts and feeds", "Creating and displaying posts", "Likes, comments and sharing", "Paging and performance"),
      m("Media handling", "Uploading images", "Resizing and storage", "Basic content moderation ideas"),
      m("Messaging and notifications", "Direct messages", "Real-time updates", "Notification design"),
      m("Mobile-friendly interface", "Responsive and app-like layouts", "Touch-friendly design", "Offline-friendly basics"),
      m("Analytics and growth tools", "Tracking usage", "Reading simple metrics", "Improving engagement ethically"),
      m("Capstone application", "Build a working social app", "Test with real users", "Present and document")
    ],
    outcomes: ["Design data models for users, posts and interactions", "Build login, profile and feed features", "Handle image uploads and notifications", "Apply privacy and security basics", "Deliver a working social-style application"],
    prerequisites: ["Basic web development knowledge (HTML, CSS, JavaScript)", "Own laptop"],
    certificate: CERT_LINE
  },
  {
    id: "social-media-management-digital-marketing-tech",
    title: "Social Media Management & Digital Marketing Tech",
    category: "social",
    fee: 4000, weeks: 8, hours: 40, durationLabel: "8 weeks · 40 hours",
    level: "Beginner", mode: "Hybrid",
    batches: [BATCH_MORNING, BATCH_WEEKEND, BATCH_ONLINE],
    featured: false,
    short: "Plan, publish and measure content across social channels using professional tools.",
    long: "Learn how businesses manage their social presence. You will plan content calendars, create simple graphics and videos, schedule posts, run basic paid campaigns and read analytics to improve results. The focus is on tools and processes.",
    syllabus: [
      m("Social media strategy", "Goals and audiences", "Choosing channels", "Brand voice and style"),
      m("Content planning", "Content calendars", "Post formats and ideas", "Writing captions"),
      m("Creating content", "Graphics with design tools", "Short video basics", "Using templates and brand kits"),
      m("Publishing and scheduling tools", "Managing multiple accounts", "Scheduling and automation", "Community management"),
      m("Paid campaigns", "Campaign structure", "Targeting and budgets", "Ad creatives and testing"),
      m("Analytics and reporting", "Key metrics", "Reading dashboards", "Reporting and improving"),
      m("Website and tracking basics", "Linking social to websites", "Tracking tags and links", "Email and messaging tools")
    ],
    outcomes: ["Create a social media plan and content calendar", "Design simple graphics and short videos", "Schedule and manage posts across channels", "Set up a basic paid campaign", "Report results using analytics tools"],
    prerequisites: ["Basic computer and smartphone skills", "No technical background required"],
    certificate: CERT_LINE
  },

  /* ----------------------- EMBEDDED / EQUIPMENT ----------------------- */
  {
    id: "microcontroller-programming-arduino-esp32",
    title: "Electronic Chips & Microcontroller Programming (Arduino, ESP32)",
    category: "embedded",
    fee: 6500, weeks: 12, hours: 72, durationLabel: "12 weeks · 72 hours",
    level: "Beginner", mode: "Classroom",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: true,
    short: "Program microcontrollers, read sensors and control devices with hands-on Arduino and ESP32 labs.",
    long: "Learn how electronic chips are programmed to sense and act. Using Arduino and ESP32 boards, you will wire circuits, read sensors, drive motors and displays, and connect devices to Wi-Fi, finishing with your own working prototype.",
    syllabus: [
      m("Electronics essentials", "Voltage, current and resistance", "Components and breadboards", "Reading simple circuit diagrams"),
      m("Microcontroller basics", "Architecture of Arduino and ESP32", "Setting up the programming environment", "Your first program: blinking an LED"),
      m("Digital and analog I/O", "Buttons and switches", "Analog sensors", "PWM and dimming"),
      m("Sensors and actuators", "Temperature, light and distance sensors", "Servo and DC motors", "Relays and safety"),
      m("Displays and communication", "LCD and OLED displays", "Serial, I2C and SPI", "Reading data from modules"),
      m("Wi-Fi and IoT with ESP32", "Connecting to Wi-Fi", "Sending data to web services", "Simple control from a phone or browser"),
      m("Power and reliability", "Powering projects safely", "Timers and interrupts", "Debugging hardware and code"),
      m("Prototype project", "Plan and build a device", "Test and refine", "Demonstration")
    ],
    outcomes: ["Read circuit diagrams and wire simple circuits", "Program Arduino and ESP32 boards", "Interface sensors, motors and displays", "Connect a device to Wi-Fi", "Build and demonstrate a working prototype"],
    prerequisites: ["No electronics experience required", "Basic logical thinking", "Kits and boards are provided for in-class use (please confirm when enrolling)"],
    certificate: CERT_LINE
  },
  {
    id: "embedded-systems-professional-diploma",
    title: "Embedded Systems Professional Diploma",
    category: "embedded",
    fee: 11000, weeks: 24, hours: 160, durationLabel: "24 weeks · 160 hours",
    level: "Advanced", mode: "Classroom",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "An in-depth programme on embedded C, real-time design, communication protocols and complete device projects.",
    long: "Designed for learners who want to work seriously with embedded devices. You will write efficient embedded C, work with timers, interrupts and communication buses, use a real-time operating system and build a complete embedded product from specification to testing.",
    syllabus: [
      m("Embedded C in depth", "Pointers and memory", "Bitwise operations and registers", "Code structure for embedded projects"),
      m("Microcontroller architecture", "Core, memory and peripherals", "Clocks, resets and power modes", "Reading datasheets"),
      m("Peripherals", "GPIO, timers and ADC", "Interrupts", "DMA concepts"),
      m("Communication protocols", "UART, I2C and SPI", "CAN bus overview", "Wireless modules (Wi-Fi, Bluetooth)"),
      m("Real-time operating systems", "Tasks and scheduling", "Queues, semaphores and mutexes", "Timing and priorities"),
      m("Hardware design basics", "Schematics and PCB overview", "Power supply design", "Debugging with an oscilloscope and logic analyser"),
      m("Quality and security", "Testing embedded code", "Firmware updates", "Secure design basics"),
      m("Diploma project", "Specify and design a product", "Build and test", "Documentation and final review")
    ],
    outcomes: ["Write structured, efficient embedded C", "Configure and use microcontroller peripherals", "Implement communication protocols", "Design multitasking firmware with an RTOS", "Complete a documented embedded product project"],
    prerequisites: ["Basic programming knowledge (C helpful)", "Basic electronics knowledge, or completion of our Microcontroller Programming course"],
    certificate: CERT_LINE
  },
  {
    id: "equipment-software-design",
    title: "Equipment Software Design",
    category: "embedded",
    fee: 8500, weeks: 16, hours: 96, durationLabel: "16 weeks · 96 hours",
    level: "Intermediate", mode: "Classroom",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "Design the control software behind machines and devices: logic, interfaces, safety and testing.",
    long: "Every piece of equipment, from a vending unit to an industrial controller, relies on well-designed software. This course shows how to turn equipment requirements into reliable control logic, user interfaces and documentation, with simulation and hands-on testing.",
    syllabus: [
      m("Equipment software overview", "Machines, sensors and controllers", "Requirements for equipment software", "Software architecture for devices"),
      m("Control logic", "State machines", "Sequencing and timing", "Fault and recovery handling"),
      m("Device interfaces", "Sensors and actuators in software", "Industrial communication basics", "Data logging"),
      m("Operator interfaces", "Designing display and touch screens", "Alarms and messages", "Usability for operators"),
      m("Safety and reliability", "Fail-safe design principles", "Watchdogs and error handling", "Safety documentation basics"),
      m("Simulation and testing", "Simulating equipment behaviour", "Test plans and test cases", "Fixing and retesting"),
      m("Connectivity and updates", "Remote monitoring concepts", "Software updates", "Basic security for connected equipment"),
      m("Design project", "Specify and design equipment software", "Implement and test", "Present the design documentation")
    ],
    outcomes: ["Turn equipment requirements into a software design", "Model behaviour with state machines", "Design operator interfaces and alarm handling", "Plan testing and basic safety measures", "Document an equipment software design project"],
    prerequisites: ["Basic programming knowledge", "Interest in electronics or machines (Microcontroller Programming is helpful but not required)"],
    certificate: CERT_LINE
  },

  /* ------------------------------ SYSTEMS ------------------------------ */
  {
    id: "computer-systems-networking",
    title: "Computer Systems & Networking",
    category: "systems",
    fee: 5000, weeks: 10, hours: 60, durationLabel: "10 weeks · 60 hours",
    level: "Beginner", mode: "Hybrid",
    batches: [BATCH_MORNING, BATCH_EVENING, BATCH_WEEKEND],
    featured: true,
    short: "Understand computer hardware, operating systems and networks, and learn to set up and troubleshoot them.",
    long: "A practical introduction to IT infrastructure. You will learn how computers are built and configured, how networks connect devices, and how to diagnose common problems, with labs on real equipment and simulators.",
    syllabus: [
      m("Computer hardware", "CPU, memory, storage and peripherals", "Assembling and testing a PC", "Basic maintenance"),
      m("Operating systems", "Installing Windows and Linux", "Users, files and permissions", "System tools and updates"),
      m("Networking fundamentals", "IP addressing and subnetting basics", "Switches, routers and Wi-Fi", "The OSI and TCP/IP models"),
      m("Building a network", "Configuring routers and switches", "DHCP and DNS", "Network cabling basics"),
      m("Services and servers", "File and print sharing", "Web and email services overview", "Backup and recovery"),
      m("Troubleshooting", "Diagnostic tools", "A structured fault-finding method", "Common connectivity problems"),
      m("Basic security", "Firewalls and updates", "Safe user practices", "Small office network project")
    ],
    outcomes: ["Explain how computer hardware and operating systems work", "Install and configure common operating systems", "Plan and configure a small network", "Troubleshoot typical hardware and network faults", "Apply basic security practices"],
    prerequisites: ["Basic computer skills", "No IT experience required"],
    certificate: CERT_LINE
  },
  {
    id: "computer-systems-communication-advanced",
    title: "Computer Systems & Communication (Advanced)",
    category: "systems",
    fee: 7000, weeks: 12, hours: 72, durationLabel: "12 weeks · 72 hours",
    level: "Advanced", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "Design, configure and manage larger networks, servers and communication systems.",
    long: "Take your infrastructure skills to the next level. You will plan multi-site networks, configure routing and VLANs, manage servers and virtualisation, and explore wireless and voice communication systems, with design exercises throughout.",
    syllabus: [
      m("Advanced network design", "Planning multi-site networks", "Addressing schemes and VLSM", "Redundancy and high availability"),
      m("Routing and switching", "Static and dynamic routing", "VLANs and trunking", "Spanning tree concepts"),
      m("Server administration", "Windows and Linux servers", "Directory and user management", "Monitoring and logging"),
      m("Virtualisation and cloud basics", "Virtual machines", "Storage and backup strategies", "Cloud service models"),
      m("Wireless and mobile communication", "Enterprise Wi-Fi design", "Wireless security", "Site surveys"),
      m("Voice and unified communication", "VoIP concepts", "Quality of service", "Video conferencing systems"),
      m("Network security and operations", "Access control and VPNs", "Documentation and change management", "Incident response basics"),
      m("Design project", "Design a company network", "Configure and test in a lab", "Present the design")
    ],
    outcomes: ["Design a multi-site network with redundancy", "Configure routing, VLANs and wireless networks", "Administer servers and virtual machines", "Understand voice and unified communication systems", "Document and present a network design"],
    prerequisites: ["Knowledge equivalent to our Computer Systems & Networking course", "Familiarity with IP addressing"],
    certificate: CERT_LINE
  },

  /* ------------------------------ SECURITY ------------------------------ */
  {
    id: "cyber-security-foundations",
    title: "Cyber Security Foundations",
    category: "security",
    fee: 5500, weeks: 10, hours: 60, durationLabel: "10 weeks · 60 hours",
    level: "Beginner", mode: "Hybrid",
    batches: [BATCH_MORNING, BATCH_EVENING, BATCH_WEEKEND],
    featured: true,
    short: "Learn how attacks happen and how to protect people, devices and data: Learn. Protect. Secure.",
    long: "An approachable start in cyber security. You will learn the core concepts, common threats and everyday defences, then practise on safe lab systems. It is ideal for beginners, IT staff and anyone responsible for protecting information.",
    syllabus: [
      m("Security concepts", "Confidentiality, integrity and availability", "Threats, vulnerabilities and risk", "Security roles and careers"),
      m("Common attacks", "Phishing and social engineering", "Malware and ransomware", "Password and account attacks"),
      m("Securing devices and systems", "Operating system hardening", "Updates and patching", "Endpoint protection"),
      m("Network security basics", "Firewalls and network segmentation", "Secure Wi-Fi and VPNs", "Monitoring traffic"),
      m("Cryptography basics", "Encryption and hashing", "Certificates and HTTPS", "Secure communication"),
      m("Identity and access", "Authentication methods", "Multi-factor authentication", "Least privilege"),
      m("Policies and response", "Security policies and awareness", "Incident response steps", "Backups and recovery"),
      m("Lab project", "Assess a small network in a lab", "Recommend improvements", "Present findings")
    ],
    outcomes: ["Explain core security concepts and common threats", "Harden devices and basic networks", "Use encryption and strong authentication correctly", "Respond to a simple security incident", "Prepare for further cyber security study"],
    prerequisites: ["Basic computer skills", "Networking knowledge is helpful but not required"],
    certificate: CERT_LINE
  },
  {
    id: "ethical-hacking-network-security",
    title: "Ethical Hacking & Network Security",
    category: "security",
    fee: 9000, weeks: 16, hours: 100, durationLabel: "16 weeks · 100 hours",
    level: "Intermediate", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "Learn to test systems the way attackers do, legally, in controlled labs, so you can fix weaknesses first.",
    long: "Ethical hacking means finding security weaknesses with permission so they can be fixed. In a controlled lab environment you will learn reconnaissance, scanning, exploitation concepts and reporting, with a strong focus on law, ethics and professional conduct.",
    syllabus: [
      m("Ethics, law and methodology", "Authorisation and scope", "Legal and ethical responsibilities", "Testing phases and reporting"),
      m("Networking and Linux for security", "Protocols in depth", "Command-line skills", "Setting up a safe lab"),
      m("Reconnaissance and scanning", "Information gathering", "Port and service scanning", "Vulnerability scanning"),
      m("Network attacks and defences", "Common network attack types", "Intrusion detection concepts", "Securing network devices"),
      m("Web application security", "Common web vulnerabilities", "Testing a practice web app", "Fixing and preventing issues"),
      m("Systems and password security", "Operating system weaknesses", "Password policies and cracking concepts", "Privilege and access control"),
      m("Wireless and social engineering", "Wireless security testing in a lab", "Awareness and phishing simulations", "Defensive training"),
      m("Reporting and final assessment", "Writing a professional test report", "Remediation advice", "Lab-based final assessment")
    ],
    outcomes: ["Follow a legal, ethical security-testing methodology", "Scan and assess systems in a controlled lab", "Identify common network and web weaknesses", "Recommend practical fixes", "Write a clear professional security report"],
    prerequisites: ["Networking knowledge (our Computer Systems & Networking course or equivalent)", "Basic Linux and scripting helpful", "All practical work is on authorised lab systems only"],
    certificate: CERT_LINE
  },
  {
    id: "cyber-security-architecture-professional",
    title: "Cyber Security Architecture (Professional)",
    category: "security",
    fee: 12000, weeks: 24, hours: 150, durationLabel: "24 weeks · 150 hours",
    level: "Advanced", mode: "Hybrid",
    batches: [BATCH_EVENING, BATCH_WEEKEND],
    featured: false,
    short: "Design secure systems end to end: architecture, risk, controls, monitoring and governance.",
    long: "A professional programme for those who want to design, not just operate, secure environments. You will learn security architecture principles, risk assessment, secure network and cloud design, monitoring and governance, and apply them in a full architecture case study.",
    syllabus: [
      m("Security architecture principles", "Defence in depth and zero trust", "Security design patterns", "Architecture frameworks overview"),
      m("Risk management", "Asset and threat identification", "Risk assessment methods", "Choosing and prioritising controls"),
      m("Secure network architecture", "Segmentation and perimeter design", "Secure remote access", "Network monitoring design"),
      m("Identity and access architecture", "Directory and single sign-on", "Privileged access management", "Zero-trust identity"),
      m("Secure cloud and application design", "Cloud security models", "Secure software design", "Data protection and encryption design"),
      m("Security operations", "Logging and SIEM concepts", "Detection and response planning", "Vulnerability management"),
      m("Governance and compliance", "Policies, standards and audits", "Data protection principles", "Business continuity and disaster recovery"),
      m("Architecture case study", "Design a secure environment", "Document the architecture", "Present and defend your design")
    ],
    outcomes: ["Apply recognised security architecture principles", "Run a structured risk assessment", "Design secure network, identity and cloud environments", "Plan monitoring and incident response capabilities", "Document and present a full security architecture"],
    prerequisites: ["Networking and security fundamentals (Cyber Security Foundations or equivalent)", "Some IT work experience is helpful"],
    certificate: CERT_LINE
  }
];
