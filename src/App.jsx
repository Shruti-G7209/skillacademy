import { FaLaptop, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import HomePage from './HomePage';
import BlogPage from './BlogPage';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';
import AdminDashboard from './AdminDashboard';
import UserDashboard from './UserDashboard';
import PaymentPage from './PaymentPage';
import CourseDetailsPage from './CourseDetailsPage';

function App() {
  
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('lmsUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('lmsUsers');
    return savedUsers ? JSON.parse(savedUsers) : [
      { 
        name: 'Admin', 
        email: 'admin@lms.com', 
        password: 'admin123', 
        role: 'admin',
        enrolledCourses: []
      }
    ];
  });
  
  // Save users to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('lmsUsers', JSON.stringify(users));
  }, [users]);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('lmsUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('lmsUser');
    }
  }, [user]); 
  
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&auto=format&fit=crop',
      title: 'Transform Your Future',
      subtitle: 'Learn from Industry Experts'
    },
    {
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&auto=format&fit=crop',
      title: 'Master New Skills',
      subtitle: 'Advance Your Career Today'
    },
    {
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920&auto=format&fit=crop',
      title: 'Join Thousands of Students',
      subtitle: 'Start Learning Now'
    }
  ];
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []); 
  
  const [courses, setCourses] = useState([
    { 
      id: 1, 
      name: 'Web Development', 
      description: 'Learn HTML, CSS, JavaScript', 
      duration: '12 weeks', 
      price: 5000,
      video: 'https://www.youtube.com/embed/qz0aGYrrlhU',
      modules: [
        {
          name: 'Module 1: HTML Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language'], correct: 0 },
                { q: 'Which tag is used for heading?', options: ['<head>', '<h1>', '<heading>'], correct: 1 },
                { q: 'HTML is a programming language?', options: ['True', 'False'], correct: 1 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Which tag creates a paragraph?', options: ['<p>', '<para>', '<pg>'], correct: 0 },
                { q: 'What is the correct HTML for a link?', options: ['<a url="">', '<a href="">', '<link>'], correct: 1 },
                { q: 'HTML tags are case sensitive?', options: ['True', 'False'], correct: 1 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: CSS Styling',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style System'], correct: 0 },
                { q: 'Which property changes text color?', options: ['font-color', 'text-color', 'color'], correct: 2 },
                { q: 'How to select an element with id "demo"?', options: ['#demo', '.demo', 'demo'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Which property adds space inside an element?', options: ['margin', 'padding', 'spacing'], correct: 1 },
                { q: 'CSS can be written inline?', options: ['True', 'False'], correct: 0 },
                { q: 'Which unit is relative?', options: ['px', '%', 'cm'], correct: 1 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: JavaScript Fundamentals',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'JavaScript is a?', options: ['Compiled language', 'Interpreted language', 'Both'], correct: 1 },
                { q: 'Which keyword declares a variable?', options: ['var', 'let', 'Both'], correct: 2 },
                { q: 'JavaScript is case-sensitive?', options: ['True', 'False'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Which is not a data type?', options: ['String', 'Number', 'Float'], correct: 2 },
                { q: 'Array index starts from?', options: ['0', '1', '-1'], correct: 0 },
                { q: 'typeof null returns?', options: ['null', 'object', 'undefined'], correct: 1 },
              ]
            }
          ]
        }
      ]
    },
    { 
      id: 2, 
      name: 'React Mastery', 
      description: 'Master React.js framework', 
      duration: '10 weeks', 
      price: 4500,
      video: 'https://www.youtube.com/embed/SqcY0GlETPk',
      modules: [
        {
          name: 'Module 1: React Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'React is a?', options: ['Framework', 'Library', 'Language'], correct: 1 },
                { q: 'What is JSX?', options: ['JavaScript XML', 'Java Syntax', 'JSON Extension'], correct: 0 },
                { q: 'Components can be?', options: ['Functional', 'Class-based', 'Both'], correct: 2 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'useState is a?', options: ['Hook', 'Component', 'Method'], correct: 0 },
                { q: 'React uses Virtual DOM?', options: ['True', 'False'], correct: 0 },
                { q: 'Props are?', options: ['Mutable', 'Immutable'], correct: 1 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: React Hooks',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'useEffect runs?', options: ['On mount', 'On update', 'Both'], correct: 2 },
                { q: 'useState returns?', options: ['Array', 'Object', 'Function'], correct: 0 },
                { q: 'Custom hooks must start with?', options: ['use', 'hook', 'custom'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'useContext is for?', options: ['State management', 'Side effects', 'Refs'], correct: 0 },
                { q: 'Hooks can be used in class components?', options: ['True', 'False'], correct: 1 },
                { q: 'useRef is used for?', options: ['DOM access', 'State', 'Props'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: React Router & State',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'React Router is used for?', options: ['Navigation', 'State management', 'Styling'], correct: 0 },
                { q: 'Which component wraps routes?', options: ['Router', 'BrowserRouter', 'Both'], correct: 2 },
                { q: 'useNavigate is a hook?', options: ['True', 'False'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Redux is for?', options: ['Routing', 'State management', 'API calls'], correct: 1 },
                { q: 'Context API is built-in?', options: ['True', 'False'], correct: 0 },
                { q: 'useReducer is similar to?', options: ['useState', 'Redux', 'Both'], correct: 2 },
              ]
            }
          ]
        }
      ]
    },
    { 
      id: 3, 
      name: 'Python Programming', 
      description: 'Learn Python from scratch', 
      duration: '13 weeks', 
      price: 5500,
      video: 'https://www.youtube.com/embed/kqtD5dpn9C8',
      modules: [
        {
          name: 'Module 1: Python Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Python is?', options: ['Compiled', 'Interpreted', 'Both'], correct: 1 },
                { q: 'Which is correct syntax?', options: ['print("Hello")', 'console.log("Hello")', 'echo "Hello"'], correct: 0 },
                { q: 'Python uses indentation for?', options: ['Style', 'Code blocks', 'Comments'], correct: 1 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'List is?', options: ['Mutable', 'Immutable'], correct: 0 },
                { q: 'Python is case-sensitive?', options: ['True', 'False'], correct: 0 },
                { q: 'Which keyword defines function?', options: ['func', 'def', 'function'], correct: 1 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Data Structures',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Which is ordered?', options: ['Set', 'Dict', 'List'], correct: 2 },
                { q: 'Tuple is?', options: ['Mutable', 'Immutable'], correct: 1 },
                { q: 'Dictionary stores?', options: ['Key-value pairs', 'Only values', 'Only keys'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Set contains?', options: ['Duplicates', 'Unique values'], correct: 1 },
                { q: 'List uses?', options: ['[]', '{}', '()'], correct: 0 },
                { q: 'Dictionary uses?', options: ['[]', '{}', '()'], correct: 1 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: Functions & OOP',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Functions are defined with?', options: ['func', 'def', 'function'], correct: 1 },
                { q: 'Lambda is?', options: ['Anonymous function', 'Class', 'Module'], correct: 0 },
                { q: 'Arguments can have default values?', options: ['True', 'False'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Class is defined with?', options: ['class', 'Class', 'def'], correct: 0 },
                { q: '__init__ is a?', options: ['Constructor', 'Destructor', 'Method'], correct: 0 },
                { q: 'Python supports inheritance?', options: ['True', 'False'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    { 
      id: 4, 
      name: 'Node.js Backend', 
      description: 'Build server-side applications', 
      duration: '8 weeks', 
      price: 4000,
      video: 'https://www.youtube.com/embed/f2EqECiTBL8',
      modules: [
        {
          name: 'Module 1: Node.js Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Node.js is built on?', options: ['V8 Engine', 'SpiderMonkey', 'Chakra'], correct: 0 },
                { q: 'Node.js is?', options: ['Single-threaded', 'Multi-threaded', 'Both'], correct: 0 },
                { q: 'npm stands for?', options: ['Node Package Manager', 'New Package Manager', 'Node Program Manager'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'require() is used for?', options: ['Importing modules', 'Exporting modules', 'Both'], correct: 0 },
                { q: 'Node.js uses event-driven architecture?', options: ['True', 'False'], correct: 0 },
                { q: 'Which is a core module?', options: ['fs', 'express', 'mongoose'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Express Framework',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Express is a?', options: ['Framework', 'Library', 'Language'], correct: 0 },
                { q: 'app.get() is used for?', options: ['GET requests', 'POST requests', 'Both'], correct: 0 },
                { q: 'Middleware functions have access to?', options: ['req, res, next', 'Only req', 'Only res'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Express uses which HTTP methods?', options: ['GET, POST, PUT, DELETE', 'Only GET, POST', 'Only GET'], correct: 0 },
                { q: 'app.use() is for?', options: ['Middleware', 'Routes', 'Templates'], correct: 0 },
                { q: 'Express can serve static files?', options: ['True', 'False'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: REST APIs',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'REST stands for?', options: ['Representational State Transfer', 'Remote State Transfer', 'Real State Transfer'], correct: 0 },
                { q: 'RESTful APIs use?', options: ['HTTP methods', 'FTP', 'SMTP'], correct: 0 },
                { q: 'JSON is commonly used in?', options: ['REST APIs', 'HTML', 'CSS'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Status code 200 means?', options: ['Success', 'Error', 'Redirect'], correct: 0 },
                { q: 'POST is used for?', options: ['Creating data', 'Reading data', 'Deleting data'], correct: 0 },
                { q: 'PUT is used for?', options: ['Updating data', 'Creating data', 'Deleting data'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    { 
      id: 5, 
      name: 'MongoDB Database', 
      description: 'Master NoSQL database', 
      duration: '6 weeks', 
      price: 3500,
      video: 'https://www.youtube.com/embed/c2M-rlkkT5o',
      modules: [
        {
          name: 'Module 1: MongoDB Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'MongoDB is a?', options: ['NoSQL database', 'SQL database', 'Graph database'], correct: 0 },
                { q: 'MongoDB stores data in?', options: ['Documents', 'Tables', 'Rows'], correct: 0 },
                { q: 'MongoDB uses which format?', options: ['BSON', 'XML', 'CSV'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Collection is similar to?', options: ['Table', 'Row', 'Column'], correct: 0 },
                { q: 'MongoDB is schema-less?', options: ['True', 'False'], correct: 0 },
                { q: '_id field is?', options: ['Unique identifier', 'Optional field', 'User-defined'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: CRUD Operations',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'insertOne() is used for?', options: ['Inserting one document', 'Inserting many', 'Updating'], correct: 0 },
                { q: 'find() returns?', options: ['Cursor', 'Array', 'Object'], correct: 0 },
                { q: 'updateOne() updates?', options: ['First matching document', 'All documents', 'Last document'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'deleteMany() deletes?', options: ['All matching documents', 'One document', 'No documents'], correct: 0 },
                { q: 'findOne() returns?', options: ['Single document', 'Array', 'Cursor'], correct: 0 },
                { q: 'CRUD stands for?', options: ['Create, Read, Update, Delete', 'Copy, Read, Update, Delete', 'Create, Remove, Update, Delete'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: Aggregation',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Aggregation is used for?', options: ['Data processing', 'Data insertion', 'Data deletion'], correct: 0 },
                { q: '$match is used for?', options: ['Filtering', 'Grouping', 'Sorting'], correct: 0 },
                { q: '$group is used for?', options: ['Grouping documents', 'Filtering', 'Sorting'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: '$sort is used for?', options: ['Sorting documents', 'Filtering', 'Grouping'], correct: 0 },
                { q: 'Aggregation pipeline consists of?', options: ['Stages', 'Tables', 'Rows'], correct: 0 },
                { q: '$project is used for?', options: ['Selecting fields', 'Filtering', 'Grouping'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    { 
      id: 6, 
      name: 'Git & GitHub', 
      description: 'Version control mastery', 
      duration: '4 weeks', 
      price: 2500,
      video: 'https://www.youtube.com/embed/RGOj5yH7evk',
      modules: [
        {
          name: 'Module 1: Git Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Git is a?', options: ['Version control system', 'Programming language', 'Database'], correct: 0 },
                { q: 'git init is used for?', options: ['Initialize repository', 'Commit changes', 'Push code'], correct: 0 },
                { q: 'git add is used for?', options: ['Staging files', 'Committing', 'Pushing'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'git commit is used for?', options: ['Saving changes', 'Staging files', 'Pushing code'], correct: 0 },
                { q: 'git status shows?', options: ['Current state', 'History', 'Remote branches'], correct: 0 },
                { q: 'Working directory contains?', options: ['Your files', 'Staged files', 'Committed files'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Branching',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'git branch creates?', options: ['New branch', 'New commit', 'New repository'], correct: 0 },
                { q: 'git checkout is used for?', options: ['Switching branches', 'Creating branches', 'Deleting branches'], correct: 0 },
                { q: 'Master/Main is?', options: ['Default branch', 'Feature branch', 'Temporary branch'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'git merge is used for?', options: ['Combining branches', 'Creating branches', 'Deleting branches'], correct: 0 },
                { q: 'Merge conflict occurs when?', options: ['Same line edited', 'New file added', 'Branch created'], correct: 0 },
                { q: 'Feature branches are used for?', options: ['New features', 'Bug fixes only', 'Testing only'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: GitHub',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'GitHub is a?', options: ['Hosting platform', 'Programming language', 'Database'], correct: 0 },
                { q: 'git push is used for?', options: ['Upload to remote', 'Download from remote', 'Create branch'], correct: 0 },
                { q: 'git pull is used for?', options: ['Download from remote', 'Upload to remote', 'Create branch'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Pull request is used for?', options: ['Code review', 'Pushing code', 'Creating branch'], correct: 0 },
                { q: 'Fork creates?', options: ['Copy of repository', 'New branch', 'New commit'], correct: 0 },
                { q: 'Clone is used for?', options: ['Copy repository locally', 'Create branch', 'Merge branches'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 7,
      name: 'TypeScript Fundamentals',
      description: 'Learn TypeScript for scalable apps',
      duration: '6 weeks',
      price: 3800,
      video: 'https://www.youtube.com/embed/BwuLxPH8IDs',
      modules: [
        {
          name: 'Module 1: TypeScript Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'TypeScript is a?', options: ['Superset of JavaScript', 'Subset of JavaScript', 'New language'], correct: 0 },
                { q: 'TypeScript adds?', options: ['Static typing', 'Dynamic typing', 'No typing'], correct: 0 },
                { q: 'TypeScript compiles to?', options: ['JavaScript', 'Python', 'Java'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Which keyword defines a type?', options: ['type', 'interface', 'Both'], correct: 2 },
                { q: 'TypeScript file extension is?', options: ['.ts', '.js', '.tsx'], correct: 0 },
                { q: 'any type disables?', options: ['Type checking', 'Compilation', 'Runtime'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Advanced Types',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Union type uses?', options: ['|', '&', '+'], correct: 0 },
                { q: 'Intersection type uses?', options: ['&', '|', '+'], correct: 0 },
                { q: 'Generics use?', options: ['<T>', '[T]', '{T}'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'readonly makes property?', options: ['Immutable', 'Mutable', 'Optional'], correct: 0 },
                { q: 'Optional property uses?', options: ['?', '!', '*'], correct: 0 },
                { q: 'Enum is used for?', options: ['Named constants', 'Functions', 'Classes'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: TypeScript with React',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'React component props type uses?', options: ['interface', 'class', 'function'], correct: 0 },
                { q: 'useState with type is?', options: ['useState<Type>()', 'useState(Type)', 'useState[Type]()'], correct: 0 },
                { q: 'TSX file extension is?', options: ['.tsx', '.ts', '.jsx'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'FC stands for?', options: ['Functional Component', 'Function Call', 'File Component'], correct: 0 },
                { q: 'React.FC is used for?', options: ['Typing components', 'Creating components', 'Exporting components'], correct: 0 },
                { q: 'useRef type is?', options: ['RefObject<T>', 'Ref<T>', 'Reference<T>'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 8,
      name: 'Data Structures & Algorithms',
      description: 'Master DSA for coding interviews',
      duration: '14 weeks',
      price: 6000,
      video: 'https://www.youtube.com/embed/BBpAmxU_NQo',
      modules: [
        {
          name: 'Module 1: Arrays & Strings',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Array access time complexity is?', options: ['O(1)', 'O(n)', 'O(log n)'], correct: 0 },
                { q: 'Array insertion at end is?', options: ['O(1)', 'O(n)', 'O(log n)'], correct: 0 },
                { q: 'String is immutable in?', options: ['Java', 'C', 'C++'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Binary search requires?', options: ['Sorted array', 'Unsorted array', 'Linked list'], correct: 0 },
                { q: 'Linear search complexity is?', options: ['O(n)', 'O(1)', 'O(log n)'], correct: 0 },
                { q: 'Two pointer technique is used for?', options: ['Array problems', 'Tree problems', 'Graph problems'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Linked Lists & Stacks',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Linked list node contains?', options: ['Data and pointer', 'Only data', 'Only pointer'], correct: 0 },
                { q: 'Stack follows?', options: ['LIFO', 'FIFO', 'Random'], correct: 0 },
                { q: 'Queue follows?', options: ['FIFO', 'LIFO', 'Random'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Stack push is?', options: ['O(1)', 'O(n)', 'O(log n)'], correct: 0 },
                { q: 'Doubly linked list has?', options: ['Two pointers', 'One pointer', 'No pointer'], correct: 0 },
                { q: 'Stack overflow occurs when?', options: ['Stack is full', 'Stack is empty', 'Stack is half'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: Trees & Graphs',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Binary tree has max?', options: ['2 children', '3 children', '4 children'], correct: 0 },
                { q: 'BFS uses?', options: ['Queue', 'Stack', 'Array'], correct: 0 },
                { q: 'DFS uses?', options: ['Stack', 'Queue', 'Heap'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'BST left node is?', options: ['Smaller', 'Larger', 'Equal'], correct: 0 },
                { q: 'Graph edge connects?', options: ['Two nodes', 'Three nodes', 'One node'], correct: 0 },
                { q: 'Dijkstra finds?', options: ['Shortest path', 'Longest path', 'All paths'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 9,
      name: 'UI/UX Design',
      description: 'Design beautiful user interfaces',
      duration: '8 weeks',
      price: 4200,
      video: 'https://www.youtube.com/embed/c9Wg6Cb_YlU',
      modules: [
        {
          name: 'Module 1: Design Principles',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'UX stands for?', options: ['User Experience', 'User Extension', 'User Execution'], correct: 0 },
                { q: 'UI stands for?', options: ['User Interface', 'User Integration', 'User Input'], correct: 0 },
                { q: 'Wireframe is?', options: ['Low-fidelity design', 'High-fidelity design', 'Final design'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Color theory includes?', options: ['Primary colors', 'Only black and white', 'Only RGB'], correct: 0 },
                { q: 'Typography is about?', options: ['Fonts and text', 'Colors', 'Images'], correct: 0 },
                { q: 'White space is?', options: ['Empty space in design', 'White color', 'Background color'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Figma & Prototyping',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Figma is a?', options: ['Design tool', 'Code editor', 'Database'], correct: 0 },
                { q: 'Prototype simulates?', options: ['User interaction', 'Backend logic', 'Database queries'], correct: 0 },
                { q: 'Component in Figma is?', options: ['Reusable element', 'Single use element', 'Image'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Auto layout in Figma is for?', options: ['Responsive design', 'Animation', 'Export'], correct: 0 },
                { q: 'Frame in Figma is like?', options: ['Container', 'Image', 'Text'], correct: 0 },
                { q: 'Variant in Figma is?', options: ['Component state', 'Color style', 'Text style'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: Responsive Design',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Responsive design adapts to?', options: ['Screen size', 'Browser', 'OS'], correct: 0 },
                { q: 'Mobile first means?', options: ['Design for mobile first', 'Only mobile design', 'Desktop first'], correct: 0 },
                { q: 'Breakpoint is?', options: ['Screen width threshold', 'Page break', 'Code break'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Grid system divides page into?', options: ['Columns', 'Rows only', 'Pixels'], correct: 0 },
                { q: 'Accessibility means?', options: ['Usable by everyone', 'Fast loading', 'Good colors'], correct: 0 },
                { q: 'Contrast ratio is for?', options: ['Readability', 'Animation', 'Layout'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 10,
      name: 'AWS Cloud Computing',
      description: 'Learn cloud services with AWS',
      duration: '10 weeks',
      price: 7000,
      video: 'https://www.youtube.com/embed/a9__D53WsUs',
      modules: [
        {
          name: 'Module 1: AWS Basics',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'AWS stands for?', options: ['Amazon Web Services', 'Azure Web Services', 'Advanced Web Services'], correct: 0 },
                { q: 'EC2 is for?', options: ['Virtual servers', 'Storage', 'Database'], correct: 0 },
                { q: 'S3 is for?', options: ['Object storage', 'Compute', 'Networking'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'IAM is for?', options: ['Access management', 'Storage', 'Compute'], correct: 0 },
                { q: 'Region in AWS is?', options: ['Geographic location', 'Server type', 'Service name'], correct: 0 },
                { q: 'Availability Zone is?', options: ['Data center', 'Region', 'Service'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Storage & Database',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'RDS is for?', options: ['Relational database', 'Object storage', 'Compute'], correct: 0 },
                { q: 'DynamoDB is?', options: ['NoSQL database', 'SQL database', 'File storage'], correct: 0 },
                { q: 'EBS is?', options: ['Block storage', 'Object storage', 'Database'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'CloudFront is?', options: ['CDN service', 'Database', 'Compute'], correct: 0 },
                { q: 'Lambda is?', options: ['Serverless compute', 'Database', 'Storage'], correct: 0 },
                { q: 'VPC is?', options: ['Virtual Private Cloud', 'Virtual Public Cloud', 'Virtual Protected Cloud'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: Deployment & DevOps',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'CI/CD stands for?', options: ['Continuous Integration/Delivery', 'Code Integration/Deployment', 'Cloud Integration/Delivery'], correct: 0 },
                { q: 'Docker is for?', options: ['Containerization', 'Virtualization', 'Storage'], correct: 0 },
                { q: 'Kubernetes is for?', options: ['Container orchestration', 'Storage', 'Networking'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'CodePipeline is for?', options: ['CI/CD automation', 'Storage', 'Database'], correct: 0 },
                { q: 'Elastic Beanstalk is for?', options: ['App deployment', 'Storage', 'Networking'], correct: 0 },
                { q: 'CloudWatch is for?', options: ['Monitoring', 'Storage', 'Compute'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 11,
      name: 'Machine Learning',
      description: 'Build intelligent ML models with Python',
      duration: '16 weeks',
      price: 8000,
      video: 'https://www.youtube.com/embed/NWONeJKn6kc',
      modules: [
        {
          name: 'Module 1: ML Fundamentals',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'ML stands for?', options: ['Machine Learning', 'Model Learning', 'Manual Learning'], correct: 0 },
                { q: 'Supervised learning uses?', options: ['Labeled data', 'Unlabeled data', 'No data'], correct: 0 },
                { q: 'Unsupervised learning uses?', options: ['Unlabeled data', 'Labeled data', 'Test data'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Overfitting means?', options: ['Model too complex', 'Model too simple', 'Model is perfect'], correct: 0 },
                { q: 'Training data is used for?', options: ['Training model', 'Testing model', 'Validating model'], correct: 0 },
                { q: 'Feature is?', options: ['Input variable', 'Output variable', 'Target variable'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Algorithms',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Linear regression predicts?', options: ['Continuous values', 'Categories', 'Clusters'], correct: 0 },
                { q: 'Classification predicts?', options: ['Categories', 'Continuous values', 'Clusters'], correct: 0 },
                { q: 'K-Means is?', options: ['Clustering algorithm', 'Classification', 'Regression'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Decision tree splits on?', options: ['Features', 'Labels', 'Weights'], correct: 0 },
                { q: 'Random forest is?', options: ['Ensemble of trees', 'Single tree', 'Neural network'], correct: 0 },
                { q: 'SVM stands for?', options: ['Support Vector Machine', 'Simple Vector Model', 'Supervised Vector Method'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: Deep Learning',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Neural network is inspired by?', options: ['Human brain', 'Computer chips', 'Mathematics'], correct: 0 },
                { q: 'CNN is used for?', options: ['Image recognition', 'Text processing', 'Audio processing'], correct: 0 },
                { q: 'RNN is used for?', options: ['Sequential data', 'Image data', 'Tabular data'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Activation function adds?', options: ['Non-linearity', 'Linearity', 'Randomness'], correct: 0 },
                { q: 'Backpropagation is for?', options: ['Training neural networks', 'Testing', 'Prediction'], correct: 0 },
                { q: 'Dropout is used to prevent?', options: ['Overfitting', 'Underfitting', 'Data loss'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 12,
      name: 'Full Stack Development',
      description: 'Build complete web apps with MERN stack',
      duration: '20 weeks',
      price: 9500,
      video: 'https://www.youtube.com/embed/7CqJlxBYj-M',
      modules: [
        {
          name: 'Module 1: Frontend with React',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'MERN stands for?', options: ['MongoDB, Express, React, Node', 'MySQL, Express, React, Node', 'MongoDB, Express, Redux, Node'], correct: 0 },
                { q: 'React is used for?', options: ['Frontend', 'Backend', 'Database'], correct: 0 },
                { q: 'Component lifecycle includes?', options: ['Mount, Update, Unmount', 'Start, Run, Stop', 'Init, Run, End'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Redux is for?', options: ['State management', 'Routing', 'Styling'], correct: 0 },
                { q: 'Axios is used for?', options: ['HTTP requests', 'State management', 'Routing'], correct: 0 },
                { q: 'React Router handles?', options: ['Navigation', 'State', 'API calls'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 2: Backend with Node & Express',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Express is built on?', options: ['Node.js', 'Python', 'Java'], correct: 0 },
                { q: 'REST API uses?', options: ['HTTP methods', 'FTP', 'SMTP'], correct: 0 },
                { q: 'Middleware runs?', options: ['Between request and response', 'Before request', 'After response'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'JWT is used for?', options: ['Authentication', 'Styling', 'Routing'], correct: 0 },
                { q: 'bcrypt is used for?', options: ['Password hashing', 'Encryption', 'Compression'], correct: 0 },
                { q: 'CORS allows?', options: ['Cross-origin requests', 'Same-origin requests', 'No requests'], correct: 0 },
              ]
            }
          ]
        },
        {
          name: 'Module 3: Database & Deployment',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'MongoDB stores data as?', options: ['Documents', 'Tables', 'Files'], correct: 0 },
                { q: 'Mongoose is?', options: ['ODM for MongoDB', 'ORM for SQL', 'Database itself'], correct: 0 },
                { q: 'Schema defines?', options: ['Data structure', 'UI layout', 'API routes'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Deployment means?', options: ['Publishing app online', 'Testing app', 'Building app'], correct: 0 },
                { q: 'Vercel is used for?', options: ['Frontend deployment', 'Backend deployment', 'Database hosting'], correct: 0 },
                { q: 'Environment variables store?', options: ['Sensitive config data', 'UI data', 'User data'], correct: 0 },
              ]
            }
          ]
        }
      ]
    },
  ]);

  const enrollCourse = (courseId) => {
    if (!user) {
      alert('Please login first!');
      setPage('login');
      return;
    }

    const course = courses.find(c => c.id === courseId);
    const alreadyEnrolled = user.enrolledCourses.find(ec => ec.courseId === courseId);
    
    if (alreadyEnrolled) {
      alert('Already enrolled in this course!');
      setSelectedCourseId(courseId);
      setPage('courseDetails');
      return;
    }
    
    // Go to payment page
    setSelectedCourseId(courseId);
    setPage('payment');
  };

  const completeEnrollment = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    const updatedUsers = users.map(u => {
      if (u.email === user.email) {
        const enrolledCourse = {
          courseId: course.id,
          courseName: course.name,
          video: course.video,
          videoWatched: false,
          modules: course.modules.map(m => ({
            name: m.name,
            assignments: m.assignments.map(a => ({
              name: a.name,
              questions: a.questions,
              completed: false,
              score: 0
            }))
          }))
        };
        
        return { ...u, enrolledCourses: [...u.enrolledCourses, enrolledCourse] };
      }
      return u;
    });
    
    setUsers(updatedUsers);
    const updatedUser = updatedUsers.find(u => u.email === user.email);
    setUser(updatedUser);
    
    alert('? Enrollment Successful!');
    setSelectedCourseId(courseId);
    setPage('courseDetails');
  };

  const logout = () => {
    setUser(null);
    setPage('home');
  };

  return (
    <div className="app">
      {/* Navbar - Hidden for Admin */}
      {user?.role !== 'admin' && (
        <nav className="navbar">
          <h2><FaLaptop /> SKILL ACADEMY</h2>
          <div>
            <a onClick={() => setPage('home')}>Home</a>
            <a onClick={() => setPage('courses')}>Courses</a>
            <a onClick={() => setPage('blog')}>Blog</a>
            {user?.role === 'user' && <a onClick={() => setPage('dashboard')}>Dashboard</a>}
            {!user && (
              <a onClick={() => setPage('login')} className="login-icon-link" title="Login">
                <FaUser />
              </a>
            )}
            {user && (
              <>
                <span style={{ color: '#61dafb', fontWeight: 'bold' }}>
                  <FaUser /> {user.name}
                </span>
                <button className="btn small" onClick={logout}>
                  <FaSignOutAlt /> Logout
                </button>
              </>
            )}
          </div>
        </nav>
      )}

      {/* Home Page */}
      {page === 'home' && (
        <HomePage 
          slides={slides} 
          currentSlide={currentSlide} 
          setCurrentSlide={setCurrentSlide}
          courses={courses}
          setPage={setPage}
        />
      )}

      {/* Courses Page */}
      {page === 'courses' && (
        <div className="courses-page">
          <div className="container">
            <h2>Available Courses</h2>
            <div className="grid">
              {courses.map(course => (
                <div key={course.id} className="course-card">
                  <h3>{course.name}</h3>
                  <p>{course.description}</p>
                  <p><strong>Duration:</strong> {course.duration}</p>
                  <p><strong>Price:</strong> ?{course.price}</p>
                  <button className="btn" onClick={() => enrollCourse(course.id)}>
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Blog Page */}
      {page === 'blog' && (
        <BlogPage setPage={setPage} />
      )}

      {/* Payment Page */}
      {page === 'payment' && selectedCourseId && (
        <PaymentPage 
          course={courses.find(c => c.id === selectedCourseId)}
          setPage={setPage}
          completeEnrollment={completeEnrollment}
        />
      )}

      {/* Course Details Page */}
      {page === 'courseDetails' && selectedCourseId && (
        <CourseDetailsPage 
          course={courses.find(c => c.id === selectedCourseId)}
          setPage={setPage}
        />
      )}

      {/* User Dashboard */}
      {page === 'dashboard' && user?.role === 'user' && (
        <UserDashboard user={user} users={users} setUsers={setUsers} setUser={setUser} />
      )}

      {/* Login Page */}
      {page === 'login' && (
        <LoginPage users={users} setUser={setUser} setPage={setPage} />
      )}

      {/* Signup Page */}
      {page === 'signup' && (
        <SignupPage users={users} setUsers={setUsers} setPage={setPage} />
      )}

      {/* Admin Page */}
      {page === 'admin' && user?.role === 'admin' && (
        <AdminDashboard 
          courses={courses} 
          setCourses={setCourses}
          users={users}
          setUsers={setUsers}
          logout={logout}
        />
      )}
    </div>
  );
}

export default App;
