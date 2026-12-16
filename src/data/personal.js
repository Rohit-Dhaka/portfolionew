
import Profile from '../assets/images/Profile.png'
import CVLink from '../assets/pdf/Rohit-resume.pdf'
export const personal = {
  // ==============================
  // BASIC INFORMATION
  // ==============================
  name: "Rohit Dhaka",
  firstName: "Rohit",
  lastName: "Dhaka",

  role: "Web Developer",

  tagline: "Building things that feel alive.",

  shortIntro:
    "I craft modern, interactive, and responsive digital experiences with clean code and thoughtful design.",

  // ==============================
  // HERO IMAGES (3 FIXED IMAGES)
  // ==============================
  images: {
    heroOne: Profile , 
      // "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBvq26wOg0Zi4H-gLYQKJsHN1IhEoteb3j2cn9u__ifA&s=10",

    heroTwo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDkrBKMJLJcd6UL3M_7afCJ6yVyxBK_JN0JfxjP_Sbsg&s=10",

    heroThree:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrRkO5_JmY9h_p_5cUTSCmZDYL5fZXE2JqOWa04ZdBdA&s=10",

    profile:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=80",
  },

  // ==============================
  // ABOUT ME
  // ==============================
  about: {
    heading: "A little about me",

    description:
      "I'm Rohit Dhaka, a passionate Web Developer who loves turning creative ideas into functional, beautiful, and interactive digital experiences. I enjoy working with modern technologies, exploring new tools, solving problems, and continuously improving my development skills.",

    description2:
      "My focus is on building websites that are not only visually appealing but also fast, accessible, responsive, and easy to use. I believe great web experiences come from combining creativity, attention to detail, and clean development practices.",

    experience: "Building & Learning",

    interests: [
      "Web Development",
      "UI/UX Design",
      "Creative Coding",
      "Animations",
      "Technology",
      "Problem Solving",
    ],
  },

  // ==============================
  // PROFESSIONAL INFORMATION
  // ==============================
  professional: {
    title: "Web Developer",

    availability: "Available for work",

    // Dynamic roles for Hero section
    roles: [
      "Web Developer",
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "React Developer",
      "UI Developer",
    ],

    workType: [
      "Freelance",
      "Full-time",
      "Remote",
    ],

    currentlyLearning: [
      "Advanced React",
      "Node.js",
      "Full Stack Development",
    ],

    description:
      "Focused on developing modern websites, interactive interfaces, and full-stack web applications.",
  },

  // ==============================
  // CONTACT INFORMATION
  // ==============================
  contact: {
    email: "rohitdhaka2110@gmail.com",

    phone: "+91 82958 17840",

    location: "India",

    country: "India",

    message:
      "Have an idea, a project, or an opportunity? Let's connect and create something meaningful together.",
  },

  // ==============================
  // SOCIAL MEDIA
  // ==============================
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/Rohit-Dhaka",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/rohit-dhaka-17ba9a253/",
    },
    {
      name: "Twitter",
      url: "https://x.com/RohitDh02392225",
    },
    {
      name: "Discord",
      url: "https://discord.com/users/1128236414723698829",
    },
  ],

  // ==============================
  // NAVIGATION
  // ==============================
  navLinks: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ],

  // ==============================
  // RESUME / CV
  // ==============================
  cvLink: CVLink,

  // ==============================
  // HERO BUTTONS
  // ==============================
  heroButtons: {
    primary: {
      label: "View Projects",
      href: "#projects",
    },

    secondary: {
      label: "Download CV",
      href: CVLink,
    },
  },

  // ==============================
  // FOOTER
  // ==============================
  footer: {
    copyright: "© 2026 Rohit Dhaka. All rights reserved.",
    madeWith: "Designed & developed with ",
  },
};
