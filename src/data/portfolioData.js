/**
 * Portfolio Data Configuration
 * ----------------------------
 * Edit this file to update your personal details, profile photo,
 * skills, projects, education dates/CGPA, and contact links.
 */

export const personalInfo = {
  name: 'Manjunath',
  logoText: 'MANJUNATH',
  greeting: "Hi, I'm Manjunath",
  headline: 'Computer Science Student & Aspiring Web Developer',
  title: 'Aspiring Web Developer | CSE Student',
  heroDescription:
    "I'm a B.Tech Computer Science and Engineering student at KL University, passionate about web development and building modern, responsive, and user-friendly websites. I enjoy learning new technologies and turning creative ideas into digital experiences.",
  // Replace `null` with '/images/profile.jpg' after placing your photo in `public/images/profile.jpg`
  profileImage: '/images/profile.jpg',
  aboutParagraphs: [
    "Hello! I'm Manjunath, currently pursuing my B.Tech in Computer Science and Engineering at KL University, Vijayawada.",
    "I'm passionate about web development and interested in creating attractive and user-friendly websites. I enjoy exploring new technologies, improving my programming skills, and building practical projects.",
    'My goal is to become a skilled web developer and create meaningful digital experiences.',
  ],
  interests: [
    'Web Development',
    'Frontend Development',
    'UI/UX Design',
    'Programming',
    'Learning New Technologies',
  ],
  careerGoal:
    'Become a skilled web developer and build clean, meaningful, and accessible digital experiences.',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    skills: [
      { name: 'C', learning: false },
      { name: 'Java', learning: false },
      { name: 'Python', learning: false },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: 'Globe',
    skills: [
      { name: 'HTML', learning: false },
      { name: 'CSS', learning: false },
      { name: 'JavaScript', learning: false },
      { name: 'React.js', learning: true },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    skills: [
      { name: 'Git', learning: false },
      { name: 'GitHub', learning: false },
      { name: 'VS Code', learning: false },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    icon: 'Palette',
    skills: [
      { name: 'Responsive Web Design', learning: false },
      { name: 'UI/UX Fundamentals', learning: false },
    ],
  },
];

// Projects — add more completed projects to this array anytime.
export const projects = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    isSampleIdea: false,
    description:
      'A clean, responsive personal portfolio website built with React.js and modern CSS to showcase my education, technical skills, and web development work.',
    image: '/images/personal-portfolio-preview.jpg',
    technologies: ['React.js', 'CSS', 'JavaScript', 'Lucide Icons'],
    githubUrl: 'https://github.com/Manjunath-1819',
    liveUrl: '#home',
  },
];

export const educationList = [
  {
    id: 'btech-cse',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'KL University, Vijayawada',
    status: 'Currently pursuing third year',
    duration: '2024 – 2028',
    cgpa: 'CGPA: 9.13',
  },
];

export const contactInfo = {
  heading: 'Get In Touch',
  description:
    "I'm always interested in learning, collaborating, and exploring new opportunities. Feel free to connect with me!",
  email: '2400030565cse4@gmail.com',
  // Optional but recommended for instant (~300ms) responses: get a free key at https://web3forms.com
  web3formsAccessKey: 'f2d49ad1-14e6-4afd-951a-5959ed3ef7a8',
  githubUrl: 'https://github.com/Manjunath-1819',
  githubLabel: 'github.com/Manjunath-1819',
  linkedinUrl: 'https://www.linkedin.com/in/thambu-mohana-manjunath-44b7022b2/',
  linkedinLabel: 'linkedin.com/in/thambu-mohana-manjunath-44b7022b2',
};

export const footerInfo = {
  name: 'Manjunath',
  description: 'Aspiring Web Developer & Computer Science Student.',
};
