import { ProgramTrack } from "@/lib/types/program";

export const programSeed: ProgramTrack[] = [
  {
    id: "robotic",
    title: "Robotics",
    icon: "🤖",
    color: "var(--rose-soft)",
    desc: "Hardware programming, sensor integration, mechatronics, and smart bot assembly for kids.",
    levels: [
      { level: 1, title: "Level 1: Basic Electronics & Motor Control", desc: "Understand basic electronic components, LEDs, servo motors, and starter bot logic.", lessonsCount: 12 },
      { level: 2, title: "Level 2: Sensor Integration & Line Follower", desc: "Ultrasonic sensor integration, IR sensors, and building automatic line-following robots.", lessonsCount: 12 },
      { level: 3, title: "Level 3: Advanced Microcontroller & IoT", desc: "ESP32 programming, Bluetooth & WiFi mobile smartphone bot control.", lessonsCount: 12 }
    ],
    details: {
      1: [
        { week: "Week 1", lesson: "Lesson 1", topic: "Introduction to Circuits & Power", outcome: "Understand basic electric circuits & safe battery installation.", output: "LED Light Circuit" },
        { week: "Week 2", lesson: "Lesson 2", topic: "DC Motors & Switch Controls", outcome: "Mechanically control DC motor rotation direction.", output: "Motorized Mini Fan" },
        { week: "Week 3", lesson: "Lesson 3", topic: "Robotic Chassis Assembly", outcome: "Organize wiring & assemble 2-Wheel Drive chassis body.", output: "2WD Mobile Chassis" },
        { week: "Week 4", lesson: "Lesson 4", topic: "Microcontroller Setup & Blink Code", outcome: "Upload first program code to microcontroller board.", output: "Blinking Beacon Bot" }
      ],
      2: [
        { week: "Week 1", lesson: "Lesson 13", topic: "Ultrasonic Distance Sensor", outcome: "Measure distance to obstacles using sound waves.", output: "Sonar Radar Scanner" },
        { week: "Week 2", lesson: "Lesson 14", topic: "Obstacle Avoidance Logic", outcome: "Program automatic maneuvering logic when encountering walls.", output: "Self-Driving Obstacle Bot" }
      ],
      3: [
        { week: "Week 1", lesson: "Lesson 25", topic: "Bluetooth Wireless Signal Parsing", outcome: "Serial data connection between Android phone and Robot.", output: "RC Rover Bluetooth App" }
      ]
    }
  },
  {
    id: "webcoder",
    title: "Web Coder",
    icon: "🌐",
    color: "var(--teal-soft)",
    desc: "Modern web development covering HTML, CSS, JavaScript, through Web Frameworks.",
    levels: [
      { level: 1, title: "Level 1: HTML5 & CSS Fundamentals", desc: "Web structure and responsive layouts using CSS Flexbox & Grid.", lessonsCount: 12 },
      { level: 2, title: "Level 2: JavaScript DOM & Interactive Apps", desc: "Creating web interactivity, event listeners, and frontend logic.", lessonsCount: 12 },
      { level: 3, title: "Level 3: Modern React.js & API Integration", desc: "Building dynamic Web Applications with React and REST APIs.", lessonsCount: 12 }
    ],
    details: {
      1: [
        { week: "Week 1", lesson: "Lesson 1", topic: "HTML Semantics & Structure", outcome: "Create standard HTML documents using tags & media.", output: "Personal Bio Web Page" },
        { week: "Week 2", lesson: "Lesson 2", topic: "CSS Styling & Colors", outcome: "Apply visual styling, typography, and backgrounds.", output: "Styled Profile Card" },
        { week: "Week 3", lesson: "Lesson 3", topic: "Flexbox Layouting", outcome: "Neatly arrange navigation elements and cards.", output: "Responsive Landing Page" }
      ],
      2: [
        { week: "Week 1", lesson: "Lesson 13", topic: "JavaScript Variables & Functions", outcome: "Understand variables, data types, and JS function syntax.", output: "Interactive Calculator" },
        { week: "Week 2", lesson: "Lesson 14", topic: "DOM Manipulation & Events", outcome: "Manipulate HTML elements dynamically via click & input events.", output: "To-Do List Web App" }
      ],
      3: [
        { week: "Week 1", lesson: "Lesson 25", topic: "React Components & State", outcome: "Learn React JSX, props, and `useState` hook.", output: "E-Commerce Cart App" }
      ]
    }
  },
  {
    id: "appcreator",
    title: "App Creator",
    icon: "📱",
    color: "var(--purple-soft)",
    desc: "UI/UX design and smart mobile app creation for iOS & Android.",
    levels: [
      { level: 1, title: "Level 1: Drag-and-Drop App Builders", desc: "Mobile UI/UX concepts, event-driven app logic, and phone sensors.", lessonsCount: 12 },
      { level: 2, title: "Level 2: Cross-Platform Flutter Fundamentals", desc: "Introduction to Dart programming and Flutter UI Widgets.", lessonsCount: 12 },
      { level: 3, title: "Level 3: Fullstack Mobile Apps & Firebase", desc: "Mobile apps with user authentication and real-time cloud databases.", lessonsCount: 12 }
    ],
    details: {
      1: [
        { week: "Week 1", lesson: "Lesson 1", topic: "App Screen UI Design", outcome: "Design mobile app interfaces using buttons and media.", output: "Soundboard Audio App" },
        { week: "Week 2", lesson: "Lesson 2", topic: "Mobile Sensors & GPS", outcome: "Utilize smartphone gyro sensors and accelerometers.", output: "Tilt Maze Game App" }
      ],
      2: [
        { week: "Week 1", lesson: "Lesson 13", topic: "Dart Syntax & Control Flow", outcome: "Write strongly-typed Dart code for mobile applications.", output: "Converter Utility App" }
      ],
      3: [
        { week: "Week 1", lesson: "Lesson 25", topic: "Firebase Authentication & Database", outcome: "User login system and online data storage.", output: "Social Media Feed App" }
      ]
    }
  },
  {
    id: "python",
    title: "Python",
    icon: "🐍",
    color: "var(--green-soft)",
    desc: "Advanced programming language for Data Science, Automation, & Artificial Intelligence.",
    levels: [
      { level: 1, title: "Level 1: Python Basics & Syntax", desc: "Variables, data types, String/Math logic, and loops.", lessonsCount: 12 },
      { level: 2, title: "Level 2: Data Structures & Game Graphics", desc: "Lists, Dictionaries, Functions, and 2D game building with Pygame.", lessonsCount: 12 },
      { level: 3, title: "Level 3: Data Analysis & Artificial Intelligence", desc: "Pandas data processing, Matplotlib visualization, & Machine Learning basics.", lessonsCount: 12 }
    ],
    details: {
      1: [
        { week: "Week 1", lesson: "Lesson 1", topic: "Python Syntax & Input/Output", outcome: "Execute basic Python code, print outputs, and read user inputs.", output: "Interactive Story Chatbot" },
        { week: "Week 2", lesson: "Lesson 2", topic: "Data Types & Operators", outcome: "Arithmetic operations, string manipulation, and numbers.", output: "Smart Expense Calculator" },
        { week: "Week 3", lesson: "Lesson 3", topic: "Conditional Statements (if-else)", outcome: "Branching decision logic based on specified conditions.", output: "Quiz Master Console" },
        { week: "Week 4", lesson: "Lesson 4", topic: "Looping Structures (For & While)", outcome: "Automate repeated instructions in a structured format.", output: "Number Guessing Game" }
      ],
      2: [
        { week: "Week 1", lesson: "Lesson 13", topic: "Python Functions & Modules", outcome: "Code reusability using parameterized functions and imports.", output: "Password Generator CLI" },
        { week: "Week 2", lesson: "Lesson 14", topic: "Pygame Graphics Engine", outcome: "2D game screen rendering, character movement, and hit detection.", output: "Snake Game Classic" }
      ],
      3: [
        { week: "Week 1", lesson: "Lesson 25", topic: "Pandas Dataframe & CSV Handling", outcome: "Automate Excel/CSV dataset analysis.", output: "Sales Data Analyzer" }
      ]
    }
  }
];