// Everything the site says lives here. After editing `projects`, run `npm run seed`.
export const profile = {
  name: "Tulsi Keswani",
  email: "tulsi.keswani.dev@gmail.com",
  links: {
    github: "https://github.com/TulsiKeswani",
    linkedin: "https://www.linkedin.com/in/tulsi-keswani-6b6850329/",
    leetcode: "https://leetcode.com/u/Tulsikeswani/",
  },
  resume: "/Tulsi_Keswani_Resume.pdf",
};

// One entry per glass layer in the 3D stack, front to back.
export const stack = [
  {
    id: "interface",
    title: "Interface",
    text: "Responsive React apps with predictable state, built around the person using them.",
    skills: ["React.js", "Redux", "Tailwind CSS", "JavaScript", "HTML5", "CSS3", "Axios"],
  },
  {
    id: "server",
    title: "Server",
    text: "REST APIs in Node and Express, with JWT authentication and role-based access.",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Java", "Postman"],
  },
  {
    id: "intelligence",
    title: "Intelligence",
    text: "LLM pipelines that can show how they reached an answer, using retrieval and knowledge graphs.",
    skills: ["Python", "Gemini API", "RAG pipelines", "Vector search", "Knowledge graphs", "LLM integration"],
  },
  {
    id: "data",
    title: "Data",
    text: "Document and relational models, on a solid base of data structures and algorithms.",
    skills: ["MongoDB", "Mongoose", "PostgreSQL", "SQL", "MongoDB Atlas", "DSA in Java"],
  },
];

export const projects = [
  {
    slug: "fingraph",
    order: 1,
    featured: true,
    title: "FinGraph",
    tagline: "AI-powered financial intelligence and knowledge graph platform",
    points: [
      "Traces how one piece of financial news cascades across industries, sectors and equities.",
      "Runs a six-stage AI pipeline with Gemini, NLP and vector search over multi-hop NetworkX graphs.",
      "Checks its reasoning against market history from yfinance, with an AI analyst chatbot for follow-ups.",
    ],
    tech: ["Gemini", "NLP", "Vector search", "NetworkX", "Pydantic", "yfinance"],
    links: [
      { label: "Live demo", url: "https://scyp-x-67sx.onrender.com" },
      { label: "Source code", url: "https://github.com/TulsiKeswani/final_hackwave_project" },
    ],
  },
  {
    slug: "stac-bullwise",
    order: 2,
    title: "Stac Bullwise",
    tagline: "Corporate website with its own admin dashboard",
    points: [
      "A responsive site that gives Stac Bullwise Pvt. Ltd. its online presence.",
      "A central dashboard where the company updates jobs, team details and site content.",
    ],
    tech: ["Responsive web", "Admin dashboard"],
    image: "/work/stac.webp",
    links: [
      { label: "Live site", url: "https://www.stacbullwise.com/" },
      { label: "Certificate", url: "https://drive.google.com/file/d/13poI5SpTQzxZEJJOnlgyboVqJsysiUze/view?usp=sharing" },
    ],
  },
  {
    slug: "wanderlust",
    order: 3,
    title: "Wanderlust",
    tagline: "Hotel listing and booking platform with secure accounts",
    points: [
      "Authentication and authorization with Passport.js on Node, Express, EJS and MongoDB.",
      "Interactive Mapbox maps, and listing photos uploaded through Cloudinary.",
    ],
    tech: ["Node.js", "Express.js", "EJS", "MongoDB", "Passport.js", "Mapbox", "Cloudinary"],
    image: "/work/wanderlust.webp",
    links: [
      { label: "Live demo", url: "https://wanderlust-a-listing-website-for-hotels.onrender.com/" },
      { label: "Source code", url: "https://github.com/TulsiKeswani/Wanderlust--Hotel-and-Resort-Listing-Web-Application" },
    ],
  },
];

export const timeline = [
  {
    when: "Jul – Aug 2026",
    title: "Full Stack Developer",
    place: "ACT T Connect Pvt. Ltd.",
    points: [
      "Developed a full-stack MERN application, from architecture and environment setup to Git workflows.",
      "Built JWT authentication, role-based access and REST APIs, plus React and Redux modules with image uploads, search and pagination.",
    ],
  },
  {
    when: "Aug 2023 – May 2027",
    title: "B.Tech, Computer Science and Technology",
    place: "Sage University, Indore",
    points: ["CGPA 8.88"],
  },
  {
    when: "2021",
    title: "Class 12, Maths and Science",
    place: "Saraswati Vidhya Mandir, Harda (MP Board)",
    points: ["94%"],
  },
];

const cert = (id) => `https://d3s27eh1wskpwv.cloudfront.net/placement/verification_photos${id}.pdf`;
// `image` is a preview in client/public/certificates; `url` opens the original.
export const certifications = [
  { title: "OCI 2025 Certified AI Foundations Associate", issuer: "Oracle", when: "May 2026", image: "/certificates/oracle-ai-foundations.webp", url: cert("96fb3b06-e601-491c-820e-01eb9532fc6a") },
  { title: "Website design and development", issuer: "Stac Bullwise Pvt. Ltd.", when: "Apr 2026", image: "/certificates/stac-bullwise.webp", url: "https://drive.google.com/file/d/13poI5SpTQzxZEJJOnlgyboVqJsysiUze/view?usp=sharing" },
  { title: "DSA with Java", issuer: "Apna College", when: "Dec 2024", image: "/certificates/dsa-with-java.webp", url: cert("59742a96-eb25-491a-b341-b9be5247299e") },
  { title: "Full Stack Web Development", issuer: "Apna College", when: "Sep 2024", image: "/certificates/full-stack-web-development.webp", url: cert("b9b9ee80-c2db-4561-bf73-a87d6d2a6514") },
];
