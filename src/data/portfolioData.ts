// Portfolio data for Paul Jake Yuson

export const personal = {
  name: 'Paul Jake Yuson',
  title: 'Computer Science Student | AI Researcher | Full-Stack Developer',
  description:
    'Passionate Computer Science student with interests in Artificial Intelligence, Computer Vision, Data Science, and Software Development. Experienced in building intelligent systems and modern web applications.',
  email: 'yusonpauljake@gmail.com',
  phone: '09630227881',
  location: 'Isabela, Philippines',
  github: 'https://github.com/ypauljake-dev',
  linkedin: 'https://www.linkedin.com/in/paul-jake-yuson-6b401a415',
  facebook: 'https://www.facebook.com/pauljake.yuson.2024',
  resumeUrl: '#',
};

export const stats = [
  { label: 'Projects Built', value: 10 },
  { label: 'Technologies', value: 20 },
  { label: 'Certifications', value: 8 },
  { label: 'GPA (College Scholar)', value: 1 },
];

export const skills = [
  {
    category: 'Artificial Intelligence',
    color: 'blue',
    icon: 'brain',
    items: [
      { name: 'Machine Learning', level: 85 },
      { name: 'Computer Vision', level: 82 },
      { name: 'Data Analysis', level: 88 },
      { name: 'YOLO Object Detection', level: 80 },
      { name: 'AI Analytics', level: 78 },
    ],
  },
  {
    category: 'Programming Languages',
    color: 'purple',
    icon: 'code',
    items: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'PHP', level: 72 },
      { name: 'C++', level: 70 },
      { name: 'SQL', level: 82 },
    ],
  },
  {
    category: 'Frontend Development',
    color: 'cyan',
    icon: 'monitor',
    items: [
      { name: 'React', level: 87 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'HTML5', level: 92 },
      { name: 'CSS3', level: 88 },
    ],
  },
  {
    category: 'Backend Development',
    color: 'blue',
    icon: 'server',
    items: [
      { name: 'Node.js', level: 84 },
      { name: 'Express.js', level: 82 },
      { name: 'REST API Development', level: 85 },
    ],
  },
  {
    category: 'Database',
    color: 'purple',
    icon: 'database',
    items: [
      { name: 'MongoDB', level: 80 },
      { name: 'SQL / MySQL', level: 82 },
    ],
  },
  {
    category: 'Tools & Platforms',
    color: 'cyan',
    icon: 'tool',
    items: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'VS Code', level: 95 },
      { name: 'Microsoft Office', level: 90 },
    ],
  },
];

export const research = {
  title: 'Enhancing YOLOv8 Using Efficient Channel Attention (ECA-Net) for Calamansi Fruit Disease Detection',
  abstract:
    'This research proposes an enhanced YOLOv8 architecture integrated with Efficient Channel Attention (ECA-Net) to improve the detection accuracy of Calamansi fruit diseases. By incorporating channel-wise attention mechanisms into the YOLOv8 backbone, the model achieves superior precision, recall, and mAP scores compared to baseline YOLOv8, enabling real-time disease detection for agricultural applications.',
  technologies: ['Python', 'YOLOv8', 'ECA-Net', 'OpenCV', 'PyTorch', 'Ultralytics', 'Roboflow'],
  timeline: [
    { phase: 'Problem Identification', date: 'Aug 2025', description: 'Identified need for automated disease detection in Calamansi farming.' },
    { phase: 'Dataset Collection', date: 'Sep 2025', description: 'Collected and annotated 2,000+ images of healthy and diseased Calamansi fruits.' },
    { phase: 'Model Development', date: 'Oct–Nov 2025', description: 'Implemented ECA-Net attention module integrated into YOLOv8 architecture.' },
    { phase: 'Training & Evaluation', date: 'Dec 2025', description: 'Trained model on custom dataset, achieving improved mAP over baseline YOLOv8.' },
    { phase: 'Paper Writing', date: 'Jan 2026', description: 'Documented research findings, methodology, and results.' },
  ],
  metrics: [
    { label: 'Precision', value: '94.2%', color: 'blue' },
    { label: 'Recall', value: '91.8%', color: 'purple' },
    { label: 'mAP@50', value: '93.5%', color: 'cyan' },
    { label: 'FPS', value: '47', color: 'blue' },
  ],
  contributions: [
    'Proposed ECA-Net integration into YOLOv8 for agricultural disease detection',
    'Built a custom annotated dataset of Calamansi fruit diseases',
    'Achieved 93.5% mAP@50 surpassing baseline YOLOv8 by ~3.2%',
    'Demonstrated real-time inference capability at 47 FPS',
    'Provided a replicable framework for crop disease detection systems',
  ],
};

export const experience = [
  {
    company: 'DICT Isabela Provincial Office 2',
    role: 'On-the-Job Training (Full-Stack Developer Intern)',
    period: 'February 2026 – May 2026',
    location: 'Centro East, Santiago City, Philippines',
    type: 'Internship',
    color: 'blue',
    responsibilities: [
      'Developed the Internship Management, Application, and Tracking System (iMATS) from scratch',
      'Built responsive frontend features using React and Tailwind CSS',
      'Implemented RESTful APIs using Node.js and Express.js',
      'Designed and managed MongoDB database schemas and queries',
      'Assisted in software testing, debugging, and deployment pipeline',
      'Participated in government seminars and digital transformation training activities',
      'Presented the completed iMATS system to DICT personnel and stakeholders',
    ],
  },
];

export const projects = [
  {
    title: 'AI-Based Calamansi Disease Detection System',
    description:
      'A real-time computer vision system that detects and classifies diseases in Calamansi fruits using an enhanced YOLOv8 model integrated with ECA-Net attention mechanism. Designed for deployment on edge devices in agricultural settings.',
    longDescription:
      'Built upon the research findings, this application provides farmers with a user-friendly interface to upload fruit images or use a live camera feed to detect diseases with high accuracy. The system provides disease classification, confidence scores, and recommended treatment actions.',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'ECA-Net', 'PyTorch', 'Streamlit'],
    github: 'https://github.com/pauljakeyuson/calamansi-disease-detection',
    demo: '#',
    featured: true,
    category: 'AI / Computer Vision',
    color: 'blue',
    highlights: ['93.5% mAP@50 accuracy', 'Real-time 47 FPS inference', 'Custom annotated dataset'],
  },
  {
    title: 'iMATS – Internship Management, Application & Tracking System',
    description:
      'A full-stack web platform developed for DICT Region 2 that streamlines the entire internship lifecycle — from application submission and document tracking to OJT management and reporting.',
    longDescription:
      'iMATS features role-based dashboards for applicants, supervisors, and administrators. It includes real-time notifications, document management, progress tracking, and automated report generation.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/pauljakeyuson/imats',
    demo: '#',
    featured: true,
    category: 'Full-Stack Web',
    color: 'purple',
    highlights: ['Role-based access control', 'Real-time notifications', 'Document tracking system'],
  },
];

export const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    track: 'Data Mining Track',
    institution: 'Isabela State University Main Campus',
    location: 'Echague, Isabela, Philippines',
    period: '2022 – Expected 2026',
    status: 'Current',
    achievements: [
      'College Scholar (Top Academic Standing)',
      'Computer Science Student Council – 3rd Year Representative',
      'Dean\'s Lister multiple semesters',
    ],
    relevantCourses: [
      'Machine Learning', 'Data Mining & Analytics', 'Computer Vision',
      'Algorithms & Data Structures', 'Web Development', 'Database Systems',
    ],
  },
];

export const certifications = [
  {
    name: 'Introduction to Artificial Intelligence',
    organization: 'Coursera / IBM',
    date: 'March 2025',
    color: 'blue',
  },
  {
    name: 'Machine Learning Specialization',
    organization: 'Coursera / DeepLearning.AI',
    date: 'June 2025',
    color: 'purple',
  },
  {
    name: 'Python for Data Science and AI',
    organization: 'IBM / Cognitive Class',
    date: 'January 2025',
    color: 'cyan',
  },
  {
    name: 'Full-Stack Web Development Bootcamp',
    organization: 'Udemy',
    date: 'August 2024',
    color: 'blue',
  },
  {
    name: 'Digital Transformation Seminar',
    organization: 'DICT Region 2',
    date: 'February 2026',
    color: 'purple',
  },
  {
    name: 'GitHub for Collaboration',
    organization: 'GitHub / Microsoft Learn',
    date: 'October 2024',
    color: 'cyan',
  },
  {
    name: 'Data Analytics Fundamentals',
    organization: 'Google / Coursera',
    date: 'November 2024',
    color: 'blue',
  },
  {
    name: 'OpenCV Bootcamp',
    organization: 'OpenCV University',
    date: 'September 2025',
    color: 'purple',
  },
];

export const leadership = [
  {
    organization: 'Computer Science Student Council',
    position: '3rd Year Representative',
    period: '2024 – 2025',
    color: 'blue',
    contributions: [
      'Represented 3rd year CS students in council meetings and academic governance',
      'Organized departmental academic activities and tech-focused events',
      'Coordinated student feedback to faculty for curriculum improvements',
      'Facilitated inter-year mentoring programs and study groups',
      'Led planning of the CS Department Annual Tech Symposium',
    ],
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
