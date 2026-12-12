
const en = {
  name: "Ashish Pal",
  logo: "@ashish-10.dev",

  nav: {
    main: "Main",
    about: "About",
    projects: "Projects",
    contacts: "Contacts",
  },

  menu: "Menu",
  close: "Close",

  hero: {
    t1: "Full-stack",
    t2: "Developer",
    cta: "Explore Projects",
    goal:
      "My goal is to *build scalable, maintainable* and *user-friendly applications* while continuously learning and improving my development skills.",
  },

  social: {
    github: "Github",
    linkedin: "Linkedin",
    telegram: "Telegram",
    facebook: "Facebook",
    instagram: "Instagram",
    x: "X",
    whatsapp: "WhatsApp",
    email: "E-mail",
  },

  about: {
    label: "/About me",
    intro:
      "Hello! I'm Ashish, a *Full-Stack Developer and Computer Science student*. I enjoy building modern web applications, solving problems, and exploring new technologies.",
    caption:
      "Some of my *favorite* technologies, tools, and topics that I work with",
    photo: "Portrait of Ashish Pal",
  },

projects: {
  label: "/Projects",
  prev: "Previous project",
  next: "Next project",
  goto: "Go to project",
  items: [
    {
      id: "resume-rx-ai",
      title: "AI Resume Roast",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "AI API"],
      paragraphs: [
        [
          { text: "AI Resume Roast", highlight: true },
          {
            text: " is an AI-powered resume analysis platform that evaluates resumes and provides ATS scores, strengths, weaknesses, missing skills, and personalized improvement suggestions.",
          },
        ],
      ],
 
      githubUrl: "https://github.com/ashishpal-10/ResumeRx-AI",
      liveUrl: "",
      layout: "media-right",
      images: [
        {
          src: "https://ik.imagekit.io/9alp3jq6v/ResumeRx%20AI.png",
          alt: "AI Resume Roast Dashboard",
        },
      ],
    },
    {
      id: "talkative",
      title: "Talkative",
      tags: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Socket.IO",
        "JWT",
      ],
      paragraphs: [
        [
          { text: "Talkative", highlight: true },
          {
            text: " is a real-time chat application that allows users to connect, exchange messages, share profile information, and view the online status of other users through a modern, responsive interface.",
          },
        ],
      ],
   
      githubUrl: "https://github.com/ashishpal-10/ChatApp",
      liveUrl: "https://chatapp-xc4o.onrender.com",
      layout: "media-left",
      images: [
        {
          src: "https://ik.imagekit.io/9alp3jq6v/talkative.png",
          alt: "Talkative Real-Time Chat Application",
        },
      ],
    },
    {
      id: "tasko",
      title: "Tasko",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
      paragraphs: [
        [
          { text: "Tasko", highlight: true },
          {
            text: " is a full-stack task management application that helps users efficiently organize, create, update, and manage their daily tasks.",
          },
        ],
      ],
   
      githubUrl: "https://github.com/ashishpal-10/Tasko-ByASH",
      liveUrl: "",
      layout: "media-right",
      images: [
        {
          src: "https://ik.imagekit.io/9alp3jq6v/Tasko.png",
          alt: "Tasko Task Management Dashboard",
        },
      ],
    },
    {
      id: "srijan-apex",
      title: "Srijan Apex",
      tags: ["Next.js", "Node.js", "Express.js", "MongoDB", "Mongoose"],
      paragraphs: [
        [
          { text: "Srijan Apex", highlight: true },
          {
            text: " is a modern full-stack blogging platform that allows administrators to create, manage, and publish blog content while providing users with a clean and responsive reading experience.",
          },
        ],
      ],

      githubUrl: "https://github.com/ashishpal-10/Srijan-Apex",
      liveUrl:
        "https://srijan-apex-git-main-aashishpal1001-7123s-projects.vercel.app/",
      layout: "media-left",
      images: [
        {
          src: "https://ik.imagekit.io/9alp3jq6v/Srijan.png",
          alt: "Srijan Apex Blogging Platform",
        },
      ],
    },
    {
      id: "mha-character-explorer",
      title: "MHA Character Explorer",
      tags: ["React", "JavaScript", "API"],
      paragraphs: [
        [
          { text: "MHA Character Explorer", highlight: true },
          {
            text: " is a character exploration application inspired by My Hero Academia, allowing users to browse and discover different characters.",
          },
        ],
      ],
   
      githubUrl: "https://github.com/ashishpal-10/MHA-Character-Book",
      liveUrl: "https://mha-character-book.vercel.app/",
      layout: "media-right",
      images: [
        {
          src: "https://ik.imagekit.io/9alp3jq6v/deku.png",
          alt: "MHA Character Explorer - Deku",
        },
      ],
    },
  ],
},




  contacts: {
    label: "/Contacts",
    site: "Portfolio",
    crafted: "Handcrafted by Ashish",
    designed: "Designed with creativity",
    powered: "Powered by Next.js",
    role: "Full-Stack Developer",
      Hobbie1:"Playing Chess",
  Hobbie2:"Reading Books",
  Hobbie3:"Browsing Web"
    
  },
};

export type Dict = typeof en;
export default en;
