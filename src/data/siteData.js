/**
 * ============================================================================
 * VIDHYA COACHING CENTER - CONFIGURATION DATA & SITE CONTENT
 * ============================================================================
 * All client-specific text, contact numbers, course offerings, faculty details,
 * and result achievements can be updated directly in this file.
 */

export const siteData = {
  // 1. Institute Primary Details
  institute: {
    name: "Vidhya Coaching Center",
    displayName: "Vidhya Coaching Center",
    tagline: "Your Journey to NEET & JEE Top Ranks Starts Here",
    subtagline: "Expert faculty from IITs & Top Medical Colleges, structured learning, regular CBT tests, and personal mentorship.",
    aboutHeading: "Building Strong Academic Foundations for Future Doctors & Engineers",
    aboutDescription: "Established with a commitment to academic excellence, Vidhya Coaching Center provides comprehensive classroom coaching, rigorous testing, and empathetic mentorship for NEET-UG, JEE Main, JEE Advanced, and Foundation aspirants.",
    
    // Contact Information (Configurable Placeholder Numbers & Links)
    contact: {
      phone: "+91 98250 12345",
      rawPhone: "919825012345",
      whatsapp: "+91 98250 12345",
      rawWhatsapp: "919825012345",
      whatsappDefaultMessage: "Hi, I want to enquiry about NEET/JEE coaching at Vidhya Coaching Center",
      email: "contact@vidhyacoaching.com",
      address: "Vidhya Academic Complex, 3rd Floor, Opposite University Campus Gate, CG Road, Ahmedabad, Gujarat - 380009",
      workingHours: "Mon - Sat: 7:30 AM - 8:30 PM | Sun: 8:00 AM - 2:00 PM",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697920194883!2d72.5545!3d23.0333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f555555555%3A0x123456789abcdef!2sCG%20Road%2C%20Ahmedabad!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
    }
  },

  // 2. Navigation Menu Links
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "About Us", href: "#about" },
    { label: "Courses", href: "#courses" },
    { label: "Why Us", href: "#why-choose-us" },
    { label: "Faculty", href: "#faculty" },
    { label: "Results", href: "#results" },
    { label: "Facilities", href: "#facilities" },
    { label: "Contact", href: "#contact" }
  ],

  // 3. About Section Highlights
  aboutHighlights: [
    {
      icon: "graduation-cap",
      title: "Experienced Senior Faculty",
      description: "Learn directly from top IITians, Doctors, and senior educators with 12+ years of dedicated coaching experience."
    },
    {
      icon: "book-open",
      title: "NCERT-Synced Study Material",
      description: "Meticulously researched, exam-oriented modules updated annually per latest NEET & NTA JEE patterns."
    },
    {
      icon: "clipboard-check",
      title: "Regular Test Series & CBT Portal",
      description: "Weekly topic tests, part-syllabus tests, and computer-based full mock exams with granular rank analysis."
    },
    {
      icon: "users-three",
      title: "Personalised Mentorship",
      description: "One-on-one academic counselling, continuous progress tracking, and supportive motivation."
    }
  ],

  // 4. Academic Courses & Programs
  courses: [
    {
      id: "neet-prep",
      title: "NEET Preparation Programme",
      category: "Medical Entrance",
      targetStudents: "Class 11, 12 & Droppers Aspirants",
      description: "Comprehensive classroom coaching covering Physics, Chemistry, and Biology (Botany & Zoology) strictly aligned with NCERT and NTA NEET-UG syllabus.",
      features: [
        "In-depth NCERT line-by-line coverage",
        "Daily Practice Problems (DPP) & Video Solutions",
        "Weekly NEET pattern mock tests & All India Rank comparison",
        "Special Biology speed & accuracy workshops"
      ],
      badge: "Most Popular for Medical"
    },
    {
      id: "jee-main",
      title: "JEE Main Preparation",
      category: "Engineering Entrance",
      targetStudents: "Class 11, 12 & Repeater Students",
      description: "Rigorous concept building in Physics, Chemistry, and Mathematics designed to master speed, accuracy, and problem-solving techniques for NTA JEE Main.",
      features: [
        "Core concept mastery with numerical problem drills",
        "CBT (Computer-Based Test) simulation portal",
        "Detailed topic-wise error analysis reports",
        "Formula memorization & shortcut technique sessions"
      ],
      badge: "Target 99+ Percentile"
    },
    {
      id: "jee-advanced",
      title: "JEE Advanced Pinnacle Batch",
      category: "IIT Entrance",
      targetStudents: "High-Performing Class 11, 12 & Droppers",
      description: "Advanced problem-solving strategies, multi-concept problems, and deep analytical training targeting top ranks in JEE Advanced and admissions to premier IITs.",
      features: [
        "Subject-matter specialization by veteran IITians",
        "Multi-correct, integer, and comprehension question drills",
        "Previous 20-year JEE Advanced archive breakdown",
        "Dedicated elite batch peer learning environment"
      ],
      badge: "Elite IIT Batch"
    },
    {
      id: "foundation-9-10",
      title: "Foundation Programme (Classes 9 & 10)",
      category: "Early Start",
      targetStudents: "Students entering Class 9 or 10",
      description: "Build a bulletproof foundation in Science and Math while excelling in school exams, Olympiads (NSEJS, PRMO), and NTSE.",
      features: [
        "Strong Science & Math conceptual grounding",
        "School syllabus sync with competitive edge",
        "Analytical thinking & IQ development modules",
        "Early exposure to NEET/JEE problem formats"
      ],
      badge: "Strong Basics"
    },
    {
      id: "integrated-11-12",
      title: "Class 11 & 12 Integrated Programme",
      category: "Board + Competitive",
      targetStudents: "Students moving into Class 11",
      description: "A synchronized 2-year classroom program covering CBSE/State Board exams along with dual target prep for both NEET and JEE.",
      features: [
        "Dual coverage: School Boards + Entrance Exam",
        "Balanced timetable to minimize academic stress",
        "Regular subjective test series for board exam prep",
        "Comprehensive 24-month structured roadmap"
      ],
      badge: "2-Year Comprehensive"
    }
  ],

  // 5. Value Propositions / Why Choose Us
  whyChooseUs: [
    {
      icon: "award",
      title: "Expert & Dedicated Faculty",
      description: "Full-time highly qualified faculty members who are accessible beyond lecture hours for individual guidance."
    },
    {
      icon: "brain",
      title: "Concept-Based Learning",
      description: "We focus on deep fundamental clarity rather than rote memorization, enabling students to tackle novel exam questions."
    },
    {
      icon: "chart-bar",
      title: "Regular Tests & Performance Analysis",
      description: "Detailed microscopic performance reports highlighting weak areas, accuracy percentage, and time management."
    },
    {
      icon: "user-check",
      title: "Small Batch Attention",
      description: "Limited batch sizes ensure every student gets individual attention, seat monitoring, and active participation."
    },
    {
      icon: "life-buoy",
      title: "Doubt-Solving Support",
      description: "Daily dedicated doubt counters and assistance so no query remains unresolved before moving ahead."
    },
    {
      icon: "shield-check",
      title: "Parent Progress Updates",
      description: "Regular parent-teacher meetings (PTM), attendance tracking alerts, and transparent performance sharing."
    }
  ],

  // 6. Faculty Team
  faculty: [
    {
      id: "fac-1",
      name: "Dr. Rajesh Sharma",
      subject: "Physics Specialization",
      qualification: "Ph.D. in Physics (Ex-IIT Delhi Senior HOD)",
      experience: "16+ Years Experience",
      bio: "Specialist in Mechanics and Electrodynamics. Has mentored 150+ students into Top 500 AIR ranks in JEE Advanced and NEET Physics.",
      photo: "/faculty-1.png"
    },
    {
      id: "fac-2",
      name: "Prof. Ananya Verma",
      subject: "Organic & Physical Chemistry",
      qualification: "M.Tech in Chemical Engineering (IIT Bombay)",
      experience: "12+ Years Experience",
      bio: "Renowned for simplifying complex organic reaction mechanisms, visual reaction maps, and physical chemistry numerical shortcuts.",
      photo: "/faculty-2.png"
    },
    {
      id: "fac-3",
      name: "Dr. Vikram Malhotra",
      subject: "Botany & Zoology (Biology)",
      qualification: "M.B.B.S (Senior Medical Educator)",
      experience: "14+ Years Experience",
      bio: "NCERT memory master. Known for helping medical aspirants achieve 340+ marks out of 360 in NEET Biology with visual mnemonics.",
      photo: "/faculty-3.png"
    },
    {
      id: "fac-4",
      name: "Prof. Suresh Nair",
      subject: "Higher Mathematics",
      qualification: "M.Sc Mathematics (IIT Madras)",
      experience: "15+ Years Experience",
      bio: "Master trainer for Calculus, Coordinate Geometry, and Vectors. Focuses on speed building and problem elimination techniques.",
      photo: "/faculty-4.png"
    }
  ],

  // 7. Results & Top Performers
  results: [
    {
      id: "res-1",
      studentName: "Aarav Sharma",
      exam: "NEET-UG 2025",
      scoreRank: "Score: 715 / 720 | AIR 42",
      description: "Classroom 2-Year Integrated Program student. Admitted to AIIMS New Delhi.",
      photo: "/student-1.png"
    },
    {
      id: "res-2",
      studentName: "Priya Patel",
      exam: "JEE Advanced 2025",
      scoreRank: "AIR 118 | Top 200 AIR",
      description: "Pinnacle Batch student. Admitted to IIT Bombay Computer Science Engineering.",
      photo: "/student-2.png"
    },
    {
      id: "res-3",
      studentName: "Rohan Verma",
      exam: "JEE Main 2025",
      scoreRank: "99.92 Percentile",
      description: "Achieved 100 percentile in Mathematics through regular topic test series.",
      photo: "/student-3.png"
    },
    {
      id: "res-4",
      studentName: "Ananya Iyer",
      exam: "NEET-UG 2025",
      scoreRank: "Score: 695 / 720 | AIR 184",
      description: "Secured seat in premier Government Medical College (AIIMS target batch).",
      photo: "/student-4.png"
    }
  ],

  // 8. Testimonials
  testimonials: [
    {
      id: "t-1",
      quote: "Vidhya Coaching Center completely transformed my preparation. The structured daily test series and immediate doubt clearing sessions helped me improve my NEET score to 715! Dr. Vikram Sir and Dr. Rajesh Sir were constant pillars of support.",
      author: "Aarav Sharma",
      role: "NEET AIR 42 Ranker (AIIMS New Delhi)",
      rating: 5
    },
    {
      id: "t-2",
      quote: "As a parent, choosing Vidhya Coaching for my daughter Priya was our best decision. The regular PTMs, weekly performance cards, and caring faculty gave us total trust throughout her 2-year JEE Advanced journey.",
      author: "Mahesh Patel",
      role: "Parent of Priya Patel (IIT Bombay CS)",
      rating: 5
    },
    {
      id: "t-3",
      quote: "The concept clarity given in Organic Chemistry by Ananya Ma'am and Calculus tricks by Suresh Sir made JEE Main numericals so approachable. The CBT lab test portal feels exactly like the actual NTA exam environment!",
      author: "Rohan Verma",
      role: "JEE Main 99.92%ile Student",
      rating: 5
    }
  ],

  // 9. Facilities & Infrastructure
  facilities: [
    {
      icon: "monitor",
      title: "Smart Digital Classrooms",
      description: "Equipped with interactive smartboards, high-resolution visualizers, and air conditioning for comfortable learning.",
      image: "/classroom.png"
    },
    {
      icon: "book",
      title: "Library & Quiet Study Hall",
      description: "Air-conditioned reading hall stocked with reference books, previous 20-year question banks, and quiet study booths.",
      image: "/library.png"
    },
    {
      icon: "file-text",
      title: "CBT Mock Test Computer Lab",
      description: "State-of-the-art Computer Based Testing (CBT) labs reproducing exact NTA NEET and JEE exam interfaces.",
      image: "/cbt-lab.png"
    },
    {
      icon: "help-circle",
      title: "Dedicated Doubt Counters",
      description: "Daily personalized doubt-solving desks staffed by subject faculty after classroom hours.",
      image: "/classroom.png"
    },
    {
      icon: "folder",
      title: "Comprehensive Study Modules",
      description: "Printed modules, daily practice problem (DPP) booklets, and formula quick revision sheets.",
      image: "/library.png"
    },
    {
      icon: "heart-handshake",
      title: "Mentorship & Stress Management",
      description: "Personalised academic counselling, periodic motivation seminars, and time allocation strategies.",
      image: "/classroom.png"
    }
  ]
};
