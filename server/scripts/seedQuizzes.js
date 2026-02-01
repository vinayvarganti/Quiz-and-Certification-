const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

dotenv.config();

const quizzes = [
  {
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics including variables, functions, and control flow.",
    category: "Programming",
    difficulty: "beginner",
    duration: 30,
    passingScore: 70,
  },
  {
    title: "React Advanced Concepts",
    description: "Deep dive into React hooks, context, and performance optimization techniques.",
    category: "Web Development",
    difficulty: "advanced",
    duration: 45,
    passingScore: 70,
  },
  {
    title: "Node.js Backend Development",
    description: "Learn about Express, middleware, REST APIs, and database integration.",
    category: "Backend",
    difficulty: "intermediate",
    duration: 40,
    passingScore: 70,
  },
  {
    title: "Python Programming Basics",
    description: "Master Python fundamentals including data types, loops, functions, and object-oriented programming.",
    category: "Programming",
    difficulty: "beginner",
    duration: 35,
    passingScore: 70,
  },
  {
    title: "MongoDB Database Design",
    description: "Learn NoSQL database concepts, schema design, indexing, and aggregation in MongoDB.",
    category: "Database",
    difficulty: "intermediate",
    duration: 40,
    passingScore: 70,
  },
  {
    title: "CSS Grid and Flexbox",
    description: "Master modern CSS layout techniques with Grid and Flexbox for responsive web design.",
    category: "Web Development",
    difficulty: "intermediate",
    duration: 30,
    passingScore: 70,
  },
  {
    title: "Git Version Control",
    description: "Learn Git fundamentals, branching strategies, merge conflicts, and collaboration workflows.",
    category: "DevOps",
    difficulty: "beginner",
    duration: 25,
    passingScore: 70,
  },
  {
    title: "REST API Design Principles",
    description: "Understand RESTful architecture, HTTP methods, status codes, and API best practices.",
    category: "Backend",
    difficulty: "intermediate",
    duration: 35,
    passingScore: 70,
  },
];

const questions = {
  "JavaScript Fundamentals": [
    {
      question: "What is the correct way to declare a variable in JavaScript?",
      options: ["var x = 5;", "variable x = 5;", "int x = 5;", "x := 5;"],
      correctAnswer: 0,
      explanation: "In JavaScript, variables can be declared using var, let, or const.",
    },
    {
      question: "Which method is used to add an element to the end of an array?",
      options: ["push()", "pop()", "shift()", "unshift()"],
      correctAnswer: 0,
      explanation: "The push() method adds one or more elements to the end of an array.",
    },
    {
      question: "What does '===' operator do in JavaScript?",
      options: [
        "Compares values only",
        "Compares both value and type",
        "Assigns a value",
        "Checks if value is null",
      ],
      correctAnswer: 1,
      explanation: "The === operator checks for both value and type equality (strict equality).",
    },
    {
      question: "Which keyword is used to define a constant in JavaScript?",
      options: ["const", "constant", "final", "static"],
      correctAnswer: 0,
      explanation: "The const keyword is used to declare constants in JavaScript.",
    },
    {
      question: "What is the output of: typeof null?",
      options: ["'null'", "'undefined'", "'object'", "'number'"],
      correctAnswer: 2,
      explanation: "typeof null returns 'object', which is a known quirk in JavaScript.",
    },
  ],
  "React Advanced Concepts": [
    {
      question: "What is the purpose of useEffect hook?",
      options: [
        "To manage state",
        "To perform side effects",
        "To create context",
        "To optimize rendering",
      ],
      correctAnswer: 1,
      explanation: "useEffect is used to perform side effects in functional components.",
    },
    {
      question: "How do you prevent unnecessary re-renders in React?",
      options: ["Use useState", "Use React.memo", "Use useEffect", "Use props"],
      correctAnswer: 1,
      explanation: "React.memo is a higher-order component that prevents unnecessary re-renders.",
    },
    {
      question: "What does useMemo hook do?",
      options: [
        "Memoizes a value",
        "Memoizes a function",
        "Creates a ref",
        "Manages state",
      ],
      correctAnswer: 0,
      explanation: "useMemo memoizes a computed value to avoid expensive recalculations.",
    },
    {
      question: "Which hook is used to access context in functional components?",
      options: ["useContext", "useReducer", "useState", "useRef"],
      correctAnswer: 0,
      explanation: "useContext hook is used to consume context values in functional components.",
    },
    {
      question: "What is the purpose of useCallback?",
      options: [
        "To memoize values",
        "To memoize functions",
        "To create side effects",
        "To manage state",
      ],
      correctAnswer: 1,
      explanation: "useCallback memoizes a function to prevent unnecessary re-creations.",
    },
  ],
  "Node.js Backend Development": [
    {
      question: "What is Express.js?",
      options: [
        "A database",
        "A web framework for Node.js",
        "A frontend library",
        "A testing tool",
      ],
      correctAnswer: 1,
      explanation: "Express.js is a minimal and flexible Node.js web application framework.",
    },
    {
      question: "Which HTTP method is used to update a resource?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correctAnswer: 2,
      explanation: "PUT method is typically used to update an existing resource.",
    },
    {
      question: "What is middleware in Express?",
      options: [
        "A database layer",
        "Functions that execute during request-response cycle",
        "A routing mechanism",
        "A template engine",
      ],
      correctAnswer: 1,
      explanation: "Middleware functions have access to request and response objects.",
    },
    {
      question: "Which module is commonly used for environment variables in Node.js?",
      options: ["env", "dotenv", "config", "environment"],
      correctAnswer: 1,
      explanation: "dotenv is a popular module for loading environment variables from .env files.",
    },
    {
      question: "What status code indicates a successful POST request?",
      options: ["200", "201", "204", "301"],
      correctAnswer: 1,
      explanation: "201 Created indicates that a new resource was successfully created.",
    },
  ],
  "Python Programming Basics": [
    {
      question: "Which keyword is used to define a function in Python?",
      options: ["function", "def", "func", "define"],
      correctAnswer: 1,
      explanation: "The 'def' keyword is used to define functions in Python.",
    },
    {
      question: "What is the correct way to create a list in Python?",
      options: ["list = (1, 2, 3)", "list = {1, 2, 3}", "list = [1, 2, 3]", "list = <1, 2, 3>"],
      correctAnswer: 2,
      explanation: "Square brackets [] are used to create lists in Python.",
    },
    {
      question: "Which method is used to add an item to the end of a list?",
      options: ["add()", "append()", "insert()", "push()"],
      correctAnswer: 1,
      explanation: "The append() method adds an item to the end of a list.",
    },
    {
      question: "What does the 'self' parameter represent in a class method?",
      options: [
        "The class itself",
        "The instance of the class",
        "A static variable",
        "The parent class",
      ],
      correctAnswer: 1,
      explanation: "'self' refers to the instance of the class.",
    },
    {
      question: "Which operator is used for floor division in Python?",
      options: ["/", "//", "%", "div"],
      correctAnswer: 1,
      explanation: "The // operator performs floor division in Python.",
    },
  ],
  "MongoDB Database Design": [
    {
      question: "What type of database is MongoDB?",
      options: ["Relational", "NoSQL Document", "Graph", "Key-Value"],
      correctAnswer: 1,
      explanation: "MongoDB is a NoSQL document-oriented database.",
    },
    {
      question: "What format does MongoDB use to store data?",
      options: ["XML", "JSON", "BSON", "CSV"],
      correctAnswer: 2,
      explanation: "MongoDB stores data in BSON (Binary JSON) format.",
    },
    {
      question: "Which method is used to insert a single document in MongoDB?",
      options: ["insert()", "insertOne()", "add()", "create()"],
      correctAnswer: 1,
      explanation: "insertOne() is used to insert a single document.",
    },
    {
      question: "What is the purpose of indexing in MongoDB?",
      options: [
        "To encrypt data",
        "To improve query performance",
        "To backup data",
        "To compress data",
      ],
      correctAnswer: 1,
      explanation: "Indexes improve query performance by allowing faster data retrieval.",
    },
    {
      question: "Which operator is used to match documents where a field equals a value?",
      options: ["$match", "$eq", "$equal", "$is"],
      correctAnswer: 1,
      explanation: "The $eq operator matches documents where a field equals a specified value.",
    },
  ],
  "CSS Grid and Flexbox": [
    {
      question: "Which CSS property is used to create a flex container?",
      options: ["display: flex", "flex: container", "flexbox: true", "container: flex"],
      correctAnswer: 0,
      explanation: "display: flex creates a flex container.",
    },
    {
      question: "What does 'justify-content: space-between' do in flexbox?",
      options: [
        "Centers items",
        "Distributes items with space between them",
        "Aligns items to the start",
        "Stretches items",
      ],
      correctAnswer: 1,
      explanation: "space-between distributes items evenly with space between them.",
    },
    {
      question: "Which property defines the number of columns in CSS Grid?",
      options: ["grid-columns", "grid-template-columns", "columns", "column-count"],
      correctAnswer: 1,
      explanation: "grid-template-columns defines the column structure of a grid.",
    },
    {
      question: "What does 'align-items: center' do in flexbox?",
      options: [
        "Centers items horizontally",
        "Centers items vertically",
        "Centers items both ways",
        "Aligns items to the end",
      ],
      correctAnswer: 1,
      explanation: "align-items: center centers items along the cross axis (vertically by default).",
    },
    {
      question: "Which CSS Grid property is used to span an item across multiple columns?",
      options: ["grid-span", "grid-column", "column-span", "span-columns"],
      correctAnswer: 1,
      explanation: "grid-column is used to span items across columns.",
    },
  ],
  "Git Version Control": [
    {
      question: "Which command is used to initialize a new Git repository?",
      options: ["git start", "git init", "git create", "git new"],
      correctAnswer: 1,
      explanation: "git init initializes a new Git repository.",
    },
    {
      question: "What does 'git clone' do?",
      options: [
        "Creates a new branch",
        "Copies a repository from a remote source",
        "Deletes a repository",
        "Merges branches",
      ],
      correctAnswer: 1,
      explanation: "git clone creates a local copy of a remote repository.",
    },
    {
      question: "Which command stages changes for commit?",
      options: ["git stage", "git add", "git commit", "git push"],
      correctAnswer: 1,
      explanation: "git add stages changes for the next commit.",
    },
    {
      question: "What does 'git pull' do?",
      options: [
        "Pushes changes to remote",
        "Fetches and merges changes from remote",
        "Creates a new branch",
        "Deletes a branch",
      ],
      correctAnswer: 1,
      explanation: "git pull fetches changes from remote and merges them into the current branch.",
    },
    {
      question: "Which command is used to create a new branch?",
      options: ["git new-branch", "git branch", "git create-branch", "git checkout"],
      correctAnswer: 1,
      explanation: "git branch creates a new branch.",
    },
  ],
  "REST API Design Principles": [
    {
      question: "What does REST stand for?",
      options: [
        "Remote Execution State Transfer",
        "Representational State Transfer",
        "Resource Execution State Transfer",
        "Remote State Transfer",
      ],
      correctAnswer: 1,
      explanation: "REST stands for Representational State Transfer.",
    },
    {
      question: "Which HTTP method is idempotent?",
      options: ["POST", "GET", "PATCH", "All of the above"],
      correctAnswer: 1,
      explanation: "GET is idempotent - multiple identical requests have the same effect as a single request.",
    },
    {
      question: "What HTTP status code indicates 'Resource Not Found'?",
      options: ["400", "401", "404", "500"],
      correctAnswer: 2,
      explanation: "404 indicates that the requested resource was not found.",
    },
    {
      question: "Which HTTP method should be used to delete a resource?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correctAnswer: 3,
      explanation: "DELETE method is used to remove a resource.",
    },
    {
      question: "What does a 201 status code indicate?",
      options: [
        "OK",
        "Created",
        "No Content",
        "Bad Request",
      ],
      correctAnswer: 1,
      explanation: "201 Created indicates that a new resource was successfully created.",
    },
  ],
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");

    // Clear existing data
    await Quiz.deleteMany({});
    await Question.deleteMany({});
    console.log("Cleared existing data");

    // Insert quizzes and questions
    for (const quizData of quizzes) {
      const quiz = await Quiz.create(quizData);
      console.log(`Created quiz: ${quiz.title}`);

      const quizQuestions = questions[quiz.title].map((q) => ({
        ...q,
        quizId: quiz._id,
      }));

      await Question.insertMany(quizQuestions);
      console.log(`Added ${quizQuestions.length} questions to ${quiz.title}`);
    }

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
