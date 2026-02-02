// Machine Learning Sheet Data
export interface SheetTopic {
  name: string;
  problems: SheetProblem[];
}

export interface SheetProblem {
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  link?: string;
  tags?: string[];
}

export const machineLearningSheet: SheetTopic[] = [
  {
    name: "Python for ML",
    problems: [
      { name: "NumPy Arrays and Operations", difficulty: "Easy", tags: ["NumPy"] },
      { name: "Pandas DataFrame Basics", difficulty: "Easy", tags: ["Pandas"] },
      { name: "Data Visualization with Matplotlib", difficulty: "Easy", tags: ["Visualization"] },
      { name: "Data Cleaning Techniques", difficulty: "Medium", tags: ["Preprocessing"] },
      { name: "Feature Engineering", difficulty: "Medium", tags: ["Features"] },
    ],
  },
  {
    name: "Supervised Learning",
    problems: [
      { name: "Linear Regression from Scratch", difficulty: "Medium", tags: ["Regression"] },
      { name: "Logistic Regression Implementation", difficulty: "Medium", tags: ["Classification"] },
      { name: "Decision Trees & Random Forest", difficulty: "Medium", tags: ["Ensemble"] },
      { name: "Support Vector Machines", difficulty: "Hard", tags: ["SVM"] },
      { name: "K-Nearest Neighbors", difficulty: "Easy", tags: ["KNN"] },
      { name: "Gradient Boosting (XGBoost)", difficulty: "Hard", tags: ["Boosting"] },
    ],
  },
  {
    name: "Unsupervised Learning",
    problems: [
      { name: "K-Means Clustering", difficulty: "Medium", tags: ["Clustering"] },
      { name: "Hierarchical Clustering", difficulty: "Medium", tags: ["Clustering"] },
      { name: "PCA for Dimensionality Reduction", difficulty: "Medium", tags: ["Dimensionality"] },
      { name: "t-SNE Visualization", difficulty: "Hard", tags: ["Visualization"] },
      { name: "DBSCAN Clustering", difficulty: "Medium", tags: ["Clustering"] },
    ],
  },
  {
    name: "Neural Networks",
    problems: [
      { name: "Perceptron from Scratch", difficulty: "Medium", tags: ["Basics"] },
      { name: "Multi-Layer Perceptron", difficulty: "Medium", tags: ["MLP"] },
      { name: "Backpropagation Algorithm", difficulty: "Hard", tags: ["Training"] },
      { name: "CNN for Image Classification", difficulty: "Hard", tags: ["CNN"] },
      { name: "RNN for Sequence Data", difficulty: "Hard", tags: ["RNN"] },
      { name: "LSTM for Text Generation", difficulty: "Hard", tags: ["LSTM"] },
    ],
  },
  {
    name: "Deep Learning",
    problems: [
      { name: "TensorFlow/Keras Basics", difficulty: "Medium", tags: ["Framework"] },
      { name: "PyTorch Fundamentals", difficulty: "Medium", tags: ["Framework"] },
      { name: "Transfer Learning", difficulty: "Medium", tags: ["Transfer"] },
      { name: "Image Segmentation", difficulty: "Hard", tags: ["Computer Vision"] },
      { name: "Object Detection (YOLO)", difficulty: "Hard", tags: ["Detection"] },
      { name: "Transformer Architecture", difficulty: "Hard", tags: ["NLP"] },
    ],
  },
  {
    name: "NLP Basics",
    problems: [
      { name: "Text Preprocessing", difficulty: "Easy", tags: ["Preprocessing"] },
      { name: "Bag of Words & TF-IDF", difficulty: "Medium", tags: ["Features"] },
      { name: "Word Embeddings (Word2Vec)", difficulty: "Medium", tags: ["Embeddings"] },
      { name: "Sentiment Analysis", difficulty: "Medium", tags: ["Classification"] },
      { name: "Named Entity Recognition", difficulty: "Hard", tags: ["NER"] },
      { name: "BERT for Text Classification", difficulty: "Hard", tags: ["Transformers"] },
    ],
  },
  {
    name: "Model Evaluation",
    problems: [
      { name: "Cross-Validation Techniques", difficulty: "Medium", tags: ["Validation"] },
      { name: "Confusion Matrix Analysis", difficulty: "Easy", tags: ["Metrics"] },
      { name: "ROC-AUC Curve", difficulty: "Medium", tags: ["Metrics"] },
      { name: "Precision, Recall, F1 Score", difficulty: "Easy", tags: ["Metrics"] },
      { name: "Hyperparameter Tuning", difficulty: "Medium", tags: ["Optimization"] },
    ],
  },
  {
    name: "ML Projects",
    problems: [
      { name: "House Price Prediction", difficulty: "Medium", tags: ["Regression"] },
      { name: "Customer Churn Prediction", difficulty: "Medium", tags: ["Classification"] },
      { name: "Image Classification with CNN", difficulty: "Hard", tags: ["Deep Learning"] },
      { name: "Recommendation System", difficulty: "Hard", tags: ["Recommender"] },
      { name: "Chatbot with NLP", difficulty: "Hard", tags: ["NLP"] },
    ],
  },
];

export const mernStackSheet: SheetTopic[] = [
  {
    name: "MongoDB",
    problems: [
      { name: "MongoDB Installation & Setup", difficulty: "Easy", tags: ["Setup"] },
      { name: "CRUD Operations", difficulty: "Easy", tags: ["Basics"] },
      { name: "Schema Design & Modeling", difficulty: "Medium", tags: ["Design"] },
      { name: "Indexing & Performance", difficulty: "Medium", tags: ["Optimization"] },
      { name: "Aggregation Pipeline", difficulty: "Hard", tags: ["Aggregation"] },
      { name: "Mongoose ODM Basics", difficulty: "Medium", tags: ["Mongoose"] },
    ],
  },
  {
    name: "Express.js",
    problems: [
      { name: "Express Server Setup", difficulty: "Easy", tags: ["Setup"] },
      { name: "Routing & Middleware", difficulty: "Medium", tags: ["Routing"] },
      { name: "RESTful API Design", difficulty: "Medium", tags: ["API"] },
      { name: "Error Handling Middleware", difficulty: "Medium", tags: ["Errors"] },
      { name: "Authentication with JWT", difficulty: "Hard", tags: ["Auth"] },
      { name: "File Upload with Multer", difficulty: "Medium", tags: ["Files"] },
    ],
  },
  {
    name: "React.js",
    problems: [
      { name: "React Components & JSX", difficulty: "Easy", tags: ["Basics"] },
      { name: "State & Props Management", difficulty: "Easy", tags: ["State"] },
      { name: "React Hooks (useState, useEffect)", difficulty: "Medium", tags: ["Hooks"] },
      { name: "Custom Hooks", difficulty: "Medium", tags: ["Hooks"] },
      { name: "Context API & Redux", difficulty: "Hard", tags: ["State Management"] },
      { name: "React Router DOM", difficulty: "Medium", tags: ["Routing"] },
      { name: "React Query/TanStack Query", difficulty: "Medium", tags: ["Data Fetching"] },
    ],
  },
  {
    name: "Node.js",
    problems: [
      { name: "Node.js Fundamentals", difficulty: "Easy", tags: ["Basics"] },
      { name: "File System Operations", difficulty: "Medium", tags: ["FS"] },
      { name: "Event Loop & Async", difficulty: "Medium", tags: ["Async"] },
      { name: "Streams & Buffers", difficulty: "Hard", tags: ["Streams"] },
      { name: "NPM Package Management", difficulty: "Easy", tags: ["NPM"] },
      { name: "Environment Variables", difficulty: "Easy", tags: ["Config"] },
    ],
  },
  {
    name: "Full Stack Integration",
    problems: [
      { name: "Connecting Frontend to Backend", difficulty: "Medium", tags: ["Integration"] },
      { name: "CORS Configuration", difficulty: "Medium", tags: ["Security"] },
      { name: "API Consumption with Axios", difficulty: "Medium", tags: ["HTTP"] },
      { name: "Form Handling & Validation", difficulty: "Medium", tags: ["Forms"] },
      { name: "Image Upload Flow", difficulty: "Hard", tags: ["Files"] },
    ],
  },
  {
    name: "Authentication & Security",
    problems: [
      { name: "User Registration Flow", difficulty: "Medium", tags: ["Auth"] },
      { name: "Login with JWT Tokens", difficulty: "Medium", tags: ["Auth"] },
      { name: "Password Hashing (bcrypt)", difficulty: "Medium", tags: ["Security"] },
      { name: "Protected Routes", difficulty: "Medium", tags: ["Auth"] },
      { name: "OAuth Integration", difficulty: "Hard", tags: ["OAuth"] },
      { name: "Rate Limiting & Security Headers", difficulty: "Hard", tags: ["Security"] },
    ],
  },
  {
    name: "Deployment",
    problems: [
      { name: "Deploy Backend to Render/Railway", difficulty: "Medium", tags: ["Deployment"] },
      { name: "Deploy Frontend to Vercel/Netlify", difficulty: "Easy", tags: ["Deployment"] },
      { name: "MongoDB Atlas Setup", difficulty: "Easy", tags: ["Database"] },
      { name: "CI/CD with GitHub Actions", difficulty: "Hard", tags: ["DevOps"] },
      { name: "Docker Containerization", difficulty: "Hard", tags: ["Docker"] },
    ],
  },
  {
    name: "MERN Projects",
    problems: [
      { name: "Todo App with MERN", difficulty: "Medium", tags: ["Project"] },
      { name: "E-commerce Platform", difficulty: "Hard", tags: ["Project"] },
      { name: "Social Media Clone", difficulty: "Hard", tags: ["Project"] },
      { name: "Blog Platform", difficulty: "Medium", tags: ["Project"] },
      { name: "Real-time Chat App", difficulty: "Hard", tags: ["Socket.io"] },
    ],
  },
];

export const getTotalProblems = (sheet: SheetTopic[]) => {
  return sheet.reduce((total, topic) => total + topic.problems.length, 0);
};

export const getDifficultyCount = (sheet: SheetTopic[], difficulty: 'Easy' | 'Medium' | 'Hard') => {
  return sheet.reduce((total, topic) => 
    total + topic.problems.filter(p => p.difficulty === difficulty).length, 0
  );
};
