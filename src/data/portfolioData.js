import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";


export const personalInfo = {
    name: "Shubhanshu Nayak",
    email: "nayakshubhanshu9@gmail.com",
    phone: "+91 9977618388",
    location: "Raipur, Chhattisgarh, India",
    about: "I am Shubhanshu Nayak, a passionate fullstack developer from Raipur, Chhattisgarh. I completed my BSc-IT from Govt. Nagarjuna Post Graduate College of Science, Raipur and currently pursuing MSc-IT from the same college. I am doing my internship at YashviTech Pvt. Limited where I am building real-world projects and sharpening my React skills. I love creating pixel-perfect, responsive and premium looking web applications.",
    education: [
        {
            degree: "MSc-IT (Pursuing)",
            college: "Govt. Nagarjuna Post Graduate College of Science, Raipur",
            year: "Currently Pursuing",
        },
        {
            degree: "BSc-IT",
            college: "Govt. Nagarjuna Post Graduate College of Science, Raipur",
            year: "Completed",
        },
    ],
    experience: [
        {
            role: "Fullstack Developer Intern",
            company: "YashviTech Pvt. Limited IT Solotion",
            description:
                "Working on real-world frontend projects using React JS, building responsive UI components and learning industry-level coding practices.",
            status: "Currently Working",
        },
    ],
    highlights: [
        "React JS Development",
        "Responsive Web Design",
        "Clean Code Structure",
        "UI/UX Focused Approach",
    ],
    socialLinks: [
        { label: "GitHub", url: "https://github.com/yourusername" },
        { label: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
        { label: "Instagram", url: "https://instagram.com/yourusername" },
    ],
    stats: [
        { number: "MSc-IT", label: "Currently Pursuing" },
        { number: "BSc-IT", label: "Completed" },
        { number: "Intern", label: "YashviTech Pvt. Ltd." },
        { number: "100%", label: "Dedication" },
    ],
};

export const skills = [
    {
        category: "Frontend Development",
        description:
            "Building modern, responsive and interactive user interfaces for web applications.",
        items: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
            "React.js",
            "Tailwind CSS",
            "Responsive Design",
        ],
    },
    {
        category: "Backend Development",
        description:
            "Creating secure server-side logic, APIs and scalable application architecture.",
        items: [
            "Node.js",
            "REST APIs",
            "JWT Authentication",
            "Middleware",
            "MVC Architecture",
            "API Integration",

        ],
    },
    {
        category: "Tools & Version Control",
        description:
            "Using modern developer tools for collaboration, testing and productivity.",
        items: [
            "Git",
            "GitHub",
            "VS Code",
            "Postman",
            "NPM",
            "Vite",
        ],
    },
];

export const projects = [
  {
    title: "Portfolio Website",
    description:
      "A modern personal portfolio website built with React to showcase my skills, projects and contact details.",
    status: "Completed",
    image: image2,
    tech: ["React", "CSS", "JavaScript", "Responsive Design"],
    live: "https://your-live-link.com",
    github: "https://github.com/yourusername/portfolio",
  },
  {
    title: "E-Commerce App",
    description:
      "A full stack e-commerce application with product listing, cart functionality and secure backend APIs.",
    status: "In Progress",
    image: image1,
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "#",
    github: "https://github.com/yourusername/ecommerce-app",
  },
  {
    title: "Task Manager",
    description:
      "A task management web app for tracking daily work with CRUD operations and authentication.",
    status: "Completed",
    image: image3,
    tech: ["React", "Express", "MongoDB", "JWT"],
    live: "https://your-task-app.com",
    github: "https://github.com/yourusername/task-manager",
  },
];