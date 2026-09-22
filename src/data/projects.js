export const projectCategories = [
  'All',
  'AI/ML',
  'Data Science',
  'Desktop/Systems',
  'Web Development',
]

export const projects = [
  {
    id: 'student-performance-prediction',
    title: 'Student Performance Prediction',
    category: 'AI/ML',
    description:
      'A machine learning regression model built to predict student academic performance using feature engineering, data preprocessing, and exploratory analysis.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'],
    features: [
      'Predicted student academic grades and exam outcomes',
      'Engineered features and handled categorical demographic data',
      'Evaluated multiple regression models for minimum prediction error',
      'Comprehensive visual data analytics with Seaborn and Matplotlib',
    ],
    github: 'https://github.com/abdulrehmanofficial0/Student-Performance-And-Prediction',
    demo: '',
    image: '/projects/student-performance.jpg',
  },
  {
    id: 'data-preprocessing-prediction',
    title: 'Data Preprocessing & Prediction Model',
    category: 'Data Science',
    description:
      'End-to-end data preprocessing and predictive pipeline with automated missing value handling, feature scaling, and Streamlit file-handling interface.',
    stack: ['Python', 'Scikit-learn', 'Streamlit', 'Pandas', 'NumPy'],
    features: [
      'Automated missing value imputation and outlier treatment',
      'Feature normalization, scaling, and categorical encoding',
      'Integrated predictive Scikit-learn machine learning models',
      'Interactive Streamlit web app for direct CSV file uploading and testing',
    ],
    github: 'https://github.com/abdulrehmanofficial0/Data-preprocessing-and-prediction-model',
    demo: '',
    image: '/projects/data-preprocessing.jpg',
  },
  {
    id: 'online-coffee-shop',
    title: 'Online Coffee Shop Management System',
    category: 'Desktop/Systems',
    description:
      'A Python-based business automation system managing customer orders, transaction processing, and automated Excel/CSV sales reporting.',
    stack: ['Python', 'CSV/Excel', 'Data Automation', 'File Handling'],
    features: [
      'Interactive order placement and real-time bill calculations',
      'Persistent storage using structured CSV and Excel spreadsheets',
      'Automated sales analytics, revenue summaries, and reporting',
      'Menu configuration and beverage item tracking',
    ],
    github: 'https://github.com/abdulrehmanofficial0/Online-Coffee-Shop',
    demo: '',
    image: '/projects/online-coffee-shop.jpg',
  },
  {
    id: 'ai-object-detection',
    title: 'Advanced AI Object Detection System',
    category: 'AI/ML',
    description:
      'Real-time computer vision system built with YOLOv8 and OpenCV for multi-class object detection and tracking in streaming video.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Deep Learning', 'PyTorch'],
    features: [
      'High-speed real-time object detection and classification',
      'Deep neural network inference powered by YOLOv8',
      'Video stream analysis and frame-by-frame bounding box tracking',
      'Class-wise confidence metrics and precision tracking',
    ],
    github: 'https://github.com/abdulrehmanofficial0/Advanced-AI-Object-Detection-System',
    demo: '',
    image: '/projects/ai-object-detection.jpg',
  },
  {
    id: 'bank-loan-project',
    title: 'Bank Loan Prediction & Credit Risk Model',
    category: 'AI/ML',
    description:
      'Supervised classification model predicting loan approval status and evaluating applicant credit risk from financial profiles.',
    stack: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'Jupyter'],
    features: [
      'Applicant financial data preprocessing and outlier removal',
      'Trained machine learning classifiers (SVC, SVR, Logistic Regression)',
      'Model validation using ROC-AUC, Precision-Recall, and confusion matrix',
      'Actionable risk scoring for financial institutions',
    ],
    github: 'https://github.com/abdulrehmanofficial0/Bank_Loan_Project',
    demo: '',
    image: '/projects/bank-loan.jpg',
  },
  {
    id: 'smart-inventory-billing',
    title: 'Smart Inventory & POS Billing System',
    category: 'Desktop/Systems',
    description:
      'Intelligent inventory management and point-of-sale system featuring automated billing, relational database storage, and low-stock alerts.',
    stack: ['Python', 'MySQL', 'Database Design', 'System Architecture'],
    features: [
      'Point of sale (POS) receipt generation and invoice tracking',
      'Relational MySQL database backend for products and transactions',
      'Automated threshold alerts when product inventory runs low',
      'Daily and monthly profit/loss accounting summaries',
    ],
    github: 'https://github.com/abdulrehmanofficial0/Smart-inventory-system-billing-system',
    demo: '',
    image: '/projects/smart-inventory.jpg',
  },
  {
    id: 'ai-lab-tasks',
    title: 'Artificial Intelligence Algorithms & Heuristics',
    category: 'AI/ML',
    description:
      'Implementations of classical artificial intelligence algorithms including state space search (A*, BFS, DFS), constraint satisfaction, and game trees.',
    stack: ['Python', 'AI Algorithms', 'Heuristics', 'Jupyter'],
    features: [
      'Classical pathfinding and state-space exploration algorithms',
      'Admissible heuristic designs and optimality benchmarks',
      'Constraint satisfaction problems (CSP) and backtracking',
      'Clean Jupyter notebook documentation with step-by-step visualizations',
    ],
    github: 'https://github.com/abdulrehmanofficial0/AI-LAB-TASKS-',
    demo: '',
    image: '/projects/ai-algorithms.jpg',
  },
  {
    id: 'ai-developer-portfolio',
    title: 'Interactive AI Developer Portfolio',
    category: 'Web Development',
    description:
      'A modern, high-performance developer portfolio featuring a neural network simulation canvas, glassmorphic UI, and responsive interactions.',
    stack: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    features: [
      'Dynamic neural network particle simulation hero canvas',
      'Dark and light mode with persistent theme context',
      'Instant project filtering by category and live search',
      'Zero-dependency animated statistic counters and error boundaries',
    ],
    github: 'https://github.com/abdulrehmanofficial0',
    demo: '',
    image: '/projects/ai-portfolio.png',
  },
]
