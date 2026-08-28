export const courses = [
  {
    id: 1,
    title: "Web Development",
    category: "Web Development",
    description: "Learn HTML, CSS, JavaScript and React from beginner to intermediate level.",
    instructor: "Rahul Sharma",
    level: "Beginner",
    duration: "8 Weeks",
    rating: 4.8,
    students: 1200,
    lessons: 25,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80",
    gradient: "from-blue-600 to-indigo-600",
    badge: "Bestseller",
    lessonsList: [
      "1. Introduction to Web Development & HTML5",
      "2. Styling Webpages with CSS3 & Flexbox",
      "3. Responsive Layouts & CSS Grid",
      "4. JavaScript Fundamentals & DOM Manipulation",
      "5. Modern ES6+ JavaScript Concepts",
      "6. React Components, Props, and State Management",
      "7. Building Interactive Single Page Applications",
      "8. Deploying Web Apps & Portfolio Projects"
    ]
  },
  {
    id: 2,
    title: "Python Programming",
    category: "Programming",
    description: "Learn Python programming with practical examples and exercises.",
    instructor: "Priya Das",
    level: "Beginner",
    duration: "6 Weeks",
    rating: 4.7,
    students: 1500,
    lessons: 30,
    skills: ["Python", "Functions", "OOP", "File Handling"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    gradient: "from-emerald-600 to-teal-600",
    badge: "Popular",
    lessonsList: [
      "1. Python Basics, Variables, & Data Types",
      "2. Control Flow: If statements, Loops, & Conditionals",
      "3. Working with Functions and Modules",
      "4. Data Structures: Lists, Tuples, Dictionaries",
      "5. Object-Oriented Programming (OOP) in Python",
      "6. File I/O & Error Handling",
      "7. Building Command Line Utility Tools"
    ]
  },
  {
    id: 3,
    title: "Data Science",
    category: "Data Science",
    description: "Learn Python, statistics, Pandas and data visualization.",
    instructor: "Amit Kumar",
    level: "Intermediate",
    duration: "10 Weeks",
    rating: 4.9,
    students: 900,
    lessons: 35,
    skills: ["Python", "Pandas", "Statistics", "Visualization"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    gradient: "from-amber-500 to-orange-600",
    badge: "Top Rated",
    lessonsList: [
      "1. Data Science Fundamentals & Environment Setup",
      "2. Exploratory Data Analysis with NumPy & Pandas",
      "3. Data Cleaning & Preprocessing Techniques",
      "4. Statistical Methods for Data Analysis",
      "5. Data Visualization with Matplotlib & Seaborn",
      "6. Case Study: Real-world Dataset Analysis"
    ]
  },
  {
    id: 4,
    title: "Machine Learning",
    category: "AI & ML",
    description: "Understand machine learning concepts and build basic ML models.",
    instructor: "Ankit Singh",
    level: "Intermediate",
    duration: "10 Weeks",
    rating: 4.8,
    students: 850,
    lessons: 32,
    skills: ["ML", "Regression", "Classification", "Model Evaluation"],
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=800&q=80",
    gradient: "from-purple-600 to-indigo-700",
    badge: "Hot",
    lessonsList: [
      "1. Introduction to Machine Learning Pipelines",
      "2. Supervised Learning: Linear & Logistic Regression",
      "3. Classification Algorithms & Decision Trees",
      "4. Model Tuning & Hyperparameter Optimization",
      "5. Model Evaluation Metrics & Validation",
      "6. End-to-End Predictive Model Project"
    ]
  },
  {
    id: 5,
    title: "Artificial Intelligence",
    category: "AI & ML",
    description: "Learn the fundamentals of artificial intelligence and modern AI applications.",
    instructor: "Neha Patel",
    level: "Intermediate",
    duration: "8 Weeks",
    rating: 4.7,
    students: 700,
    lessons: 28,
    skills: ["AI", "Neural Networks", "NLP", "Generative AI"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    gradient: "from-cyan-600 to-blue-700",
    badge: "Trending",
    lessonsList: [
      "1. AI Foundations & Search Algorithms",
      "2. Neural Networks & Deep Learning Basics",
      "3. Natural Language Processing (NLP) Concepts",
      "4. Introduction to Large Language Models & GenAI",
      "5. Ethical AI Practices & Application Design"
    ]
  },
  {
    id: 6,
    title: "Digital Marketing",
    category: "Business",
    description: "Learn SEO, social media marketing and online business fundamentals.",
    instructor: "Sneha Roy",
    level: "Beginner",
    duration: "5 Weeks",
    rating: 4.6,
    students: 600,
    lessons: 20,
    skills: ["SEO", "Social Media", "Content Marketing", "Analytics"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    gradient: "from-rose-500 to-pink-600",
    badge: "Career Ready",
    lessonsList: [
      "1. Essentials of Modern Digital Marketing",
      "2. Search Engine Optimization (SEO) Masterclass",
      "3. Content Strategy & Social Media Campaigns",
      "4. Web Analytics, Metrics & ROI Tracking",
      "5. Email Marketing & Conversion Funnels"
    ]
  }
];

export const categories = [
  "All",
  "Programming",
  "Web Development",
  "Data Science",
  "AI & ML",
  "Business",
  "Career Skills"
];

export const featuresList = [
  {
    title: "Expert Instructors",
    description: "Learn from experienced teachers and industry professionals passionate about teaching.",
    iconName: "UserCheck"
  },
  {
    title: "Practical Learning",
    description: "Learn through hands-on examples, interactive exercises, and real projects.",
    iconName: "Laptop"
  },
  {
    title: "Flexible Learning",
    description: "Study anytime, anywhere and pace your learning according to your schedule.",
    iconName: "Clock"
  },
  {
    title: "Certificates",
    description: "Complete courses and earn shareable certificates to showcase your achievements.",
    iconName: "Award"
  }
];

export const statisticsList = [
  { number: "10K+", label: "Students" },
  { number: "100+", label: "Courses" },
  { number: "50+", label: "Instructors" },
  { number: "95%", label: "Student Satisfaction" }
];

export const testimonialsList = [
  {
    name: "Rahul",
    role: "Computer Science Student",
    message: "EduLearn helped me understand programming in a simple and intuitive way. The Web Development course is top notch!",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Anjali",
    role: "Data Science Student",
    message: "The courses are structured so cleanly. The hands-on practice in Data Science helped me get internship ready.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Vikash",
    role: "Engineering Student",
    message: "I really liked the clean design, progress tracking, and straightforward learning experience. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80"
  }
];
