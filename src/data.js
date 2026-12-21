// Edit this file to update the whole portfolio.
export const profile = {
  name: "Abdul Kalam M",
  role: "Python Full Stack Developer",
  location: "Chennai",
  email: "abdulkalamak0814@gmail.com",
  phone: "9943579793",
  whatsapp: "919943579793",
  github: "", // add your GitHub profile link, e.g. "https://github.com/yourname"
  linkedin: "", // add your LinkedIn link
  summary:
    "BCA graduate with a one-year Python Full Stack internship at Besant Technologies. I build end-to-end web applications with React.js and Python, with responsive interfaces and reliable backend integration. Available for freelance website and web app projects.",
};

export const skills = [
  { group: "Languages", items: ["Python", "JavaScript", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["React.js", "Responsive Web Design", "Form Validation"] },
  { group: "Backend", items: ["Python backend logic", "REST APIs", "CRUD operations", "State management"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code"] },
];

export const services = [
  { title: "Business websites", text: "A clear, responsive site with your services, about page and contact details." },
  { title: "Landing pages", text: "One focused page that explains your offer and collects enquiries." },
  { title: "Web apps", text: "CRUD tools such as inventory and expense trackers that replace manual records." },
  { title: "APIs and backend", text: "Python server logic and REST API endpoints connected to your frontend." },
];

export const experience = {
  title: "Python Full Stack Developer Intern",
  company: "Besant Technologies, Chennai",
  period: "1 year",
  points: [
    "Built dynamic, responsive interfaces and reusable components in React.js, with client-side form validation and state management.",
    "Wrote Python server-side logic and API endpoints to handle requests and CRUD operations, and connected them to frontend views.",
    "Tested, debugged and refined applications across the full stack for clean layouts and reliable performance.",
  ],
};

export const projects = [
  {
    name: "Inventory Management System",
    summary: "A full-stack app to streamline product tracking, stock updates and day-to-day inventory work, replacing manual stock tracking.",
    details: [
      ["Frontend", "Responsive interface in HTML, CSS, JavaScript and React.js, with reusable components to add, edit, view and delete product records."],
      ["Backend", "Python server logic that processes inventory requests, manages product data and handles full CRUD operations."],
      ["Outcome", "An end-to-end web application connecting a React.js frontend to a Python backend."],
    ],
    tags: ["React.js", "Python", "JavaScript", "CRUD"],
    link: "", // add your GitHub or live demo link
  },
  {
    name: "Expense Tracker System",
    summary: "An interactive app to record, organise and monitor income and daily expenses in one place.",
    details: [
      ["Frontend", "Responsive UI components that let users log, categorise, edit and filter transactions."],
      ["Backend", "Python logic for transaction storage, updates and structured data exchange between client and server."],
      ["Experience", "Clean layout, clear data presentation and form validation across screen sizes."],
    ],
    tags: ["React.js", "Python", "JavaScript", "Form validation"],
    link: "",
  },
];

export const education = [
  { title: "BCA (Bachelor of Computer Application)", place: "Nandha Arts and Science College, Erode, Bharathiar University", period: "Sept 2022 to May 2025" },
  { title: "Python Full Stack Development Course", place: "Besant Technologies", period: "Frontend (HTML, CSS, JavaScript, React.js) and Python backend" },
];
