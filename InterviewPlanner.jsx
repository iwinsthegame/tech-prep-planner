import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Code2, 
  Database, 
  Cloud, 
  Server, 
  Layout, 
  Cpu, 
  TrendingUp, 
  BookOpen, 
  Menu, 
  X,
  Award,
  Zap,
  LogOut,
  User,
  Shield,
  Search,
  Loader2,
  Lock,
  MessageSquare
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  onSnapshot, 
  collection, 
  query,
  updateDoc
} from 'firebase/firestore';

// =================================================================
// --- 🚨 PHASE 2: Production Firebase Configuration (IMPORTANT) ---
// REPLACE THESE MOCK VALUES WITH YOUR ACTUAL FIREBASE CONFIG
// NOTE: For security, never expose real API keys in client-side code 
// without restricting access (e.g., using environment variables in a build process).
// For this single-file example, we are using the standard public setup pattern.

const firebaseConfig = {
  apiKey: "AIzaSyDEppuczx6u0XJDb1KEZQfSwnJZ-tDXArE",
  authDomain: "techprep-planner.firebaseapp.com",
  projectId: "techprep-planner",
  storageBucket: "techprep-planner.firebasestorage.app",
  messagingSenderId: "303376677278",
  appId: "1:303376677278:web:953db32c20ae57dfccfe8f",
  measurementId: "G-WF3B3P9DDT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// =================================================================


// --- Initial Data Structure (The Roadmap) ---
const INITIAL_DATA = {
  java: {
    id: 'java',
    title: 'Core Java',
    icon: 'Code2',
    color: 'text-orange-600',
    bg: 'bg-orange-100',
    topics: [
      { id: 'j1', title: 'OOPs Concepts (Polymorphism, Encapsulation)', completed: false },
      { id: 'j2', title: 'String Pool, Immutability & StringBuilder', completed: false },
      { id: 'j3', title: 'Collections Framework (List, Set, Map)', completed: false },
      { id: 'j4', title: 'Multithreading & Concurrency', completed: false },
      { id: 'j5', title: 'Java 8+ Features (Lambdas, Streams)', completed: false },
      { id: 'j6', title: 'Exception Handling Best Practices', completed: false },
      { id: 'j7', title: 'JVM Internals (Memory Model, GC)', completed: false },
      { id: 'j8', title: 'Serialization & Externalization', completed: false },
    ]
  },
  springboot: {
    id: 'springboot',
    title: 'Spring Boot',
    icon: 'Zap',
    color: 'text-green-600',
    bg: 'bg-green-100',
    topics: [
      { id: 'sb1', title: 'Dependency Injection & IoC', completed: false },
      { id: 'sb2', title: 'Spring Bean Scopes & Lifecycle', completed: false },
      { id: 'sb3', title: 'Auto-configuration & Starters', completed: false },
      { id: 'sb4', title: 'REST API Design & Annotations', completed: false },
      { id: 'sb5', title: 'Exception Handling (@ControllerAdvice)', completed: false },
      { id: 'sb6', title: 'Spring Security (JWT, OAuth2)', completed: false },
      { id: 'sb7', title: 'Spring AOP', completed: false },
      { id: 'sb8', title: 'Actuator & Monitoring', completed: false },
      { id: 'sb9', title: 'Profiles & Config', completed: false },
    ]
  },
  hibernate: {
    id: 'hibernate',
    title: 'Hibernate/JPA',
    icon: 'Database',
    color: 'text-yellow-600',
    bg: 'bg-yellow-100',
    topics: [
      { id: 'h1', title: 'JPA Entity Lifecycle', completed: false },
      { id: 'h2', title: 'Mapping Relationships', completed: false },
      { id: 'h3', title: 'Fetch Types & N+1 Problem', completed: false },
      { id: 'h4', title: 'Hibernate Caching (L1 & L2)', completed: false },
      { id: 'h5', title: 'Criteria API vs JPQL', completed: false },
      { id: 'h6', title: 'Transaction Management', completed: false },
    ]
  },
  kafka: {
    id: 'kafka',
    title: 'Apache Kafka',
    icon: 'Server',
    color: 'text-gray-800',
    bg: 'bg-gray-200',
    topics: [
      { id: 'k1', title: 'Kafka Architecture', completed: false },
      { id: 'k2', title: 'Topics, Partitions, Offsets', completed: false },
      { id: 'k3', title: 'Consumer Groups', completed: false },
      { id: 'k4', title: 'Delivery Semantics', completed: false },
      { id: 'k5', title: 'Zookeeper vs KRaft', completed: false },
    ]
  },
  aws: {
    id: 'aws',
    title: 'Cloud (AWS)',
    icon: 'Cloud',
    color: 'text-blue-600',
    bg: 'bg-blue-100',
    topics: [
      { id: 'a1', title: 'EC2 Basics', completed: false },
      { id: 'a2', title: 'S3 Storage Classes', completed: false },
      { id: 'a3', title: 'IAM Roles & Policies', completed: false },
      { id: 'a4', title: 'RDS vs DynamoDB', completed: false },
      { id: 'a5', title: 'VPC, Subnets, Gateway', completed: false },
      { id: 'a6', title: 'Lambda & Serverless', completed: false },
      { id: 'a7', title: 'ELB & Auto Scaling', completed: false },
    ]
  },
  system_design: {
    id: 'system_design',
    title: 'System Design',
    icon: 'Layout',
    color: 'text-purple-600',
    bg: 'bg-purple-100',
    topics: [
      { id: 'sd1', title: 'Scalability (Vertical/Horizontal)', completed: false },
      { id: 'sd2', title: 'Load Balancing', completed: false },
      { id: 'sd3', title: 'Caching Strategies', completed: false },
      { id: 'sd4', title: 'Sharding & Replication', completed: false },
      { id: 'sd5', title: 'CAP Theorem', completed: false },
      { id: 'sd6', title: 'Message Queues', completed: false },
      { id: 'sd7', title: 'API Gateway', completed: false },
      { id: 'sd8', title: 'Consistent Hashing', completed: false },
    ]
  },
  lld: {
    id: 'lld',
    title: 'LLD & Patterns',
    icon: 'Cpu',
    color: 'text-indigo-600',
    bg: 'bg-indigo-100',
    topics: [
      { id: 'l1', title: 'SOLID Principles', completed: false },
      { id: 'l2', title: 'Creational Patterns', completed: false },
      { id: 'l3', title: 'Structural Patterns', completed: false },
      { id: 'l4', title: 'Behavioral Patterns', completed: false },
      { id: 'l5', title: 'UML Class Diagrams', completed: false },
      { id: 'l6', title: 'Schema Design (ER)', completed: false },
    ]
  }
};

const INITIAL_DSA_STATS = {
  easy: 0,
  medium: 0,
  hard: 0,
  target: 150
};

// --- CONSTANTS ---
// This fixed order prevents shuffling when data is loaded from Firestore
const MODULE_ORDER = [
  'java', 
  'springboot', 
  'hibernate', 
  'kafka', 
  'aws', 
  'system_design', 
  'lld'
];

// --- Helper Functions ---

const calculateProgress = (dataModule) => {
  if (!dataModule) return 0;
  const completed = dataModule.topics.filter(t => t.completed).length;
  const total = dataModule.topics.length;
  return Math.round((completed / total) * 100) || 0;
};

const calculateTotalProgress = (fullData) => {
  let totalTopics = 0;
  let totalCompleted = 0;
  Object.values(fullData).forEach(module => {
    totalTopics += module.topics.length;
    totalCompleted += module.topics.filter(t => t.completed).length;
  });
  return Math.round((totalCompleted / totalTopics) * 100) || 0;
};

// --- Components ---

const IconRenderer = ({ name, className }) => {
  const icons = {
    Code2, Database, Cloud, Server, Layout, Cpu, TrendingUp, BookOpen, Zap, Award
  };
  const Icon = icons[name] || Circle;
  return <Icon className={className} />;
};

const ProgressBar = ({ current, total, colorClass }) => {
  const percentage = Math.round((current / total) * 100) || 0;
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
      <div 
        className={`h-2.5 rounded-full transition-all duration-500 ${colorClass}`} 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

// --- Sub-Views ---

const LoginView = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      // Use the user's UID for the profile ID
      onLogin(user.uid, user.displayName || user.email, user.email);
    } catch (e) {
      console.error("Google Sign-In Error:", e);
      setError("Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Simplified Admin login for testing purposes in a public context
  const handleAdminSignIn = () => {
    // In a real app, this would use a separate login or check user roles/claims
    onLogin("admin_uid_for_testing", "Admin", "admin@example.com"); 
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="flex justify-center mb-6">
          <div className="bg-indigo-100 p-4 rounded-full">
            <BookOpen className="w-10 h-10 text-indigo-600" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">TechPrep Planner</h2>
        <p className="text-center text-gray-500 mb-8">Secure your interview success with personalized tracking.</p>
        
        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.631-6.273 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 8.04 3.056l5.656-5.656C34.046 6.094 29.049 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691L1.649 9.035C3.383 5.502 8.956 4 12 4s8.61 1.17 11.04 3.056l-5.656 5.656C15.842 11.154 13.059 10 12 10c-3.791 0-7.142 2.115-8.859 5.234z"/><path fill="#4CAF50" d="M14.004 30.1c-1.717 3.12-3.87 5.795-5.962 8.016l5.856 5.111C16.92 44.256 20.45 44 24 44c5.176 0 9.941-1.71 13.33-4.634l-5.836-4.504c-1.373 2.566-3.896 4.39-6.994 4.39-3.913 0-7.447-2.684-8.629-6.602z"/><path fill="#1976D2" d="M43.611 20.083L43.611 20.083 42 20h-17.611c.148 2 .286 4 .286 6s-.138 4-.286 6h17.611l1.611-1.917C43.862 26.65 44 25.341 44 24c0-1.222-.11-2.434-.389-3.917z"/></svg>
              Sign In with Google
            </>
          )}
        </button>
        
        {/* Simple admin sign-in for demonstration */}
        <p className="mt-4 text-center text-sm text-gray-500">
           or <button onClick={handleAdminSignIn} className="text-indigo-600 hover:text-indigo-800 font-medium">Continue as Admin (Test)</button>
        </p>
      </div>
    </div>
  );
};

const AdminView = ({ onLogout }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Admin reads all user profiles
    const q = query(collection(db, 'users'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(userList);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-900 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-red-400" />
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Student Progress Tracking</h2>
              <p className="text-gray-500">Real-time overview of all registered users.</p>
            </div>
            <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-medium text-sm">
              Total Students: {users.length - 1}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                  <th className="p-6 font-semibold">User</th>
                  <th className="p-6 font-semibold">Overall Progress</th>
                  <th className="p-6 font-semibold text-center">DSA Solved</th>
                  <th className="p-6 font-semibold">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr><td colSpan="4" className="p-8 text-center text-gray-400">Loading student data...</td></tr>
                ) : users.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-gray-400">No students found yet.</td></tr>
                ) : (
                  users.filter(u => u.username !== 'Admin').map((user) => {
                    const progress = calculateTotalProgress(user.data || {});
                    const dsaTotal = (user.dsaStats?.easy || 0) + (user.dsaStats?.medium || 0) + (user.dsaStats?.hard || 0);
                    
                    return (
                      <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold uppercase">
                              {user.username ? user.username.charAt(0) : 'U'}
                            </div>
                            <span className="font-medium text-gray-900 capitalize">{user.username || 'Unregistered User'}</span>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="w-full max-w-xs">
                            <div className="flex justify-between mb-1">
                              <span className="text-sm font-medium text-gray-700">{progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${progress > 70 ? 'bg-green-500' : progress > 30 ? 'bg-blue-500' : 'bg-orange-400'}`}
                                style={{ width: `${progress}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="p-6 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            {dsaTotal} Problems
                          </span>
                        </td>
                        <td className="p-6 text-sm text-gray-500">
                           {user.lastActive ? new Date(user.lastActive).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [userProfile, setUserProfile] = useState(null); // { uid, name, email }
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [data, setData] = useState(INITIAL_DATA);
  const [dsaStats, setDsaStats] = useState(INITIAL_DSA_STATS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // 1. Initial Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User logged in via Google
        const name = user.displayName || 'User';
        const email = user.email || 'N/A';
        
        if (user.uid === "admin_uid_for_testing") {
             // Special case for admin login test
             setUserProfile({ uid: user.uid, name: "Admin", email: "admin@test.com" });
             setIsAdmin(true);
        } else {
             setUserProfile({ uid: user.uid, name, email });
             setIsAdmin(false);
        }
      } else {
        // User logged out
        setUserProfile(null);
        setIsAdmin(false);
      }
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  // 2. Load User Profile from Firestore when profile is set (User or Admin)
  useEffect(() => {
    if (!userProfile || !isAuthReady || isAdmin) return;

    // Use /users/{userId} path for production
    const userDocRef = doc(db, 'users', userProfile.uid);
    
    const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const userData = docSnap.data();
        if (userData.data) setData(userData.data);
        if (userData.dsaStats) setDsaStats(userData.dsaStats);
      } else {
        // Create new profile if it doesn't exist
        const newProfile = {
          uid: userProfile.uid,
          username: userProfile.name,
          email: userProfile.email,
          data: INITIAL_DATA,
          dsaStats: INITIAL_DSA_STATS,
          createdAt: new Date().toISOString(),
          lastActive: new Date().toISOString()
        };
        setDoc(userDocRef, newProfile);
        setData(INITIAL_DATA);
        setDsaStats(INITIAL_DSA_STATS);
      }
    });

    return () => unsubscribe();
  }, [userProfile, isAuthReady, isAdmin]);

  // 3. Save updates to Firestore
  const saveData = async (newData, newDsaStats) => {
    if (!userProfile || isAdmin) return;
    
    const userDocRef = doc(db, 'users', userProfile.uid);
    try {
        await updateDoc(userDocRef, {
            data: newData,
            dsaStats: newDsaStats,
            lastActive: new Date().toISOString()
        });
    } catch (error) {
        // This usually happens if the document doesn't exist yet, so we set it.
        if (error.code === 'not-found') {
             await setDoc(userDocRef, {
                uid: userProfile.uid,
                username: userProfile.name,
                email: userProfile.email,
                data: newData,
                dsaStats: newDsaStats,
                lastActive: new Date().toISOString()
            }, { merge: true });
        } else {
            console.error("Failed to save data:", error);
        }
    }
  };

  const handleLogin = (uid, name, email) => {
    if (uid === "admin_uid_for_testing") {
      setIsAdmin(true);
      setUserProfile({ uid, name, email });
    } else {
      setIsAdmin(false);
      setUserProfile({ uid, name, email });
    }
  };

  const handleLogout = async () => {
    try {
        await signOut(auth);
    } catch (e) {
        console.error("Logout failed:", e);
    }
    // Reset local state regardless of sign out success for cleaner UI
    setUserProfile(null);
    setIsAdmin(false);
    setData(INITIAL_DATA);
    setDsaStats(INITIAL_DSA_STATS);
    setActiveTab('dashboard');
  };

  // --- Logic for Views ---

  if (!isAuthReady) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        </div>
    );
  }

  if (!userProfile) {
    return <LoginView onLogin={handleLogin} />;
  }

  if (isAdmin) {
    return <AdminView onLogout={handleLogout} />;
  }

  // --- Student View (Original Dashboard) ---

  const DashboardView = () => {
    const overallProgress = calculateTotalProgress(data);
    const dsaTotal = dsaStats.easy + dsaStats.medium + dsaStats.hard;

    return (
      <div className="p-4 md:p-8 max-w-6xl mx-auto animate-fade-in">
        <header className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome, <span className="capitalize text-indigo-600">{userProfile.name}</span></h1>
            <p className="text-gray-600 mt-2">Track your progress across full-stack domains and DSA.</p>
          </div>
        </header>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Overall Roadmap</h3>
              <Award className="text-blue-500 w-6 h-6" />
            </div>
            <div className="text-4xl font-bold text-gray-800 mb-2">{overallProgress}%</div>
            <ProgressBar current={overallProgress} total={100} colorClass="bg-blue-500" />
            <p className="text-xs text-gray-500 mt-2">Keep pushing!</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">DSA Problems Solved</h3>
              <TrendingUp className="text-green-500 w-6 h-6" />
            </div>
            <div className="text-4xl font-bold text-gray-800 mb-2">{dsaTotal}</div>
            <div className="flex gap-2 text-sm mt-2">
              <span className="text-green-600 font-medium">{dsaStats.easy} Easy</span>
              <span className="text-gray-300">|</span>
              <span className="text-yellow-600 font-medium">{dsaStats.medium} Med</span>
              <span className="text-gray-300">|</span>
              <span className="text-red-600 font-medium">{dsaStats.hard} Hard</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center items-center bg-gradient-to-br from-indigo-50 to-white">
            <h3 className="text-lg font-semibold text-indigo-900 mb-2">Focus of the Day</h3>
            <p className="text-center text-indigo-700 font-medium">
              {dsaTotal % 2 === 0 ? "Review System Design: Caching" : "Solve 2 Medium Leetcode Graph problems"}
            </p>
            <button 
              onClick={() => setActiveTab('dsa')}
              className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm"
            >
              Go to DSA Tracker
            </button>
          </div>
        </div>

        {/* Module Grid */}
        <h2 className="text-xl font-bold text-gray-800 mb-4">Technical Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULE_ORDER.map((moduleId) => {
            const module = data[moduleId];
            if (!module) return null;
            
            const completed = module.topics.filter(t => t.completed).length;
            const total = module.topics.length;
            return (
              <div 
                key={module.id} 
                onClick={() => setActiveTab(module.id)}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-lg ${module.bg}`}>
                    <IconRenderer name={module.icon} className={`w-6 h-6 ${module.color}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{module.title}</h3>
                    <p className="text-xs text-gray-500">{completed} / {total} topics</p>
                  </div>
                </div>
                <ProgressBar current={completed} total={total} colorClass="bg-indigo-500" />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const TopicView = ({ moduleId }) => {
    const module = data[moduleId];
    const completed = module.topics.filter(t => t.completed).length;
    const total = module.topics.length;
    const percentage = Math.round((completed / total) * 100);

    return (
      <div className="p-4 md:p-8 max-w-4xl mx-auto animate-fade-in">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className="mb-6 text-gray-500 hover:text-indigo-600 flex items-center gap-2 transition"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 md:p-8 border-b border-gray-100">
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-3 rounded-lg ${module.bg}`}>
                <IconRenderer name={module.icon} className={`w-8 h-8 ${module.color}`} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{module.title}</h1>
                <p className="text-gray-500 text-sm">Review Checklist</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <ProgressBar current={completed} total={total} colorClass="bg-green-500" />
              </div>
              <span className="font-bold text-green-600">{percentage}%</span>
            </div>
          </div>

          <div className="divide-y divide-gray-50">
            {module.topics.map((topic) => (
              <div 
                key={topic.id} 
                className={`p-4 md:p-6 flex items-start gap-4 transition hover:bg-gray-50 ${topic.completed ? 'bg-gray-50' : ''}`}
                onClick={() => toggleTopic(moduleId, topic.id)}
              >
                <button className={`mt-1 flex-shrink-0 transition-all ${topic.completed ? 'text-green-500' : 'text-gray-300 hover:text-gray-400'}`}>
                  {topic.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                </button>
                <div className="flex-1 cursor-pointer select-none">
                  <h3 className={`font-medium text-lg ${topic.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                    {topic.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const DSATrackerView = () => (
    <div className="p-4 md:p-8 max-w-4xl mx-auto animate-fade-in">
       <button 
          onClick={() => setActiveTab('dashboard')}
          className="mb-6 text-gray-500 hover:text-indigo-600 flex items-center gap-2 transition"
        >
          ← Back to Dashboard
        </button>

      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gray-900 text-white p-8">
          <h1 className="text-3xl font-bold mb-2">DSA Grinder</h1>
          <p className="text-gray-400">Consistency is the key. Log your daily problems.</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Easy Card */}
            <div className="bg-green-50 p-6 rounded-xl border border-green-100 flex flex-col items-center">
              <h3 className="text-green-800 font-bold mb-4">EASY</h3>
              <div className="text-5xl font-black text-green-600 mb-6">{dsaStats.easy}</div>
              <div className="flex gap-2">
                <button 
                  onClick={() => updateDsaStats('easy', -1)}
                  className="w-10 h-10 rounded-full bg-white text-green-600 font-bold shadow hover:shadow-md"
                >-</button>
                <button 
                  onClick={() => updateDsaStats('easy', 1)}
                  className="w-10 h-10 rounded-full bg-green-500 text-white font-bold shadow hover:bg-green-600"
                >+</button>
              </div>
            </div>

            {/* Medium Card */}
            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100 flex flex-col items-center">
              <h3 className="text-yellow-800 font-bold mb-4">MEDIUM</h3>
              <div className="text-5xl font-black text-yellow-600 mb-6">{dsaStats.medium}</div>
              <div className="flex gap-2">
                <button 
                  onClick={() => updateDsaStats('medium', -1)}
                  className="w-10 h-10 rounded-full bg-white text-yellow-600 font-bold shadow hover:shadow-md"
                >-</button>
                <button 
                  onClick={() => updateDsaStats('medium', 1)}
                  className="w-10 h-10 rounded-full bg-yellow-500 text-white font-bold shadow hover:bg-yellow-600"
                >+</button>
              </div>
            </div>

            {/* Hard Card */}
            <div className="bg-red-50 p-6 rounded-xl border border-red-100 flex flex-col items-center">
              <h3 className="text-red-800 font-bold mb-4">HARD</h3>
              <div className="text-5xl font-black text-red-600 mb-6">{dsaStats.hard}</div>
              <div className="flex gap-2">
                <button 
                  onClick={() => updateDsaStats('hard', -1)}
                  className="w-10 h-10 rounded-full bg-white text-red-600 font-bold shadow hover:shadow-md"
                >-</button>
                <button 
                  onClick={() => updateDsaStats('hard', 1)}
                  className="w-10 h-10 rounded-full bg-red-500 text-white font-bold shadow hover:bg-red-600"
                >+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-800 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:relative z-30 w-64 h-full bg-white border-r border-gray-200 
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 flex flex-col justify-between h-full">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 font-bold text-xl text-indigo-700">
                <BookOpen className="w-6 h-6" />
                <span>PrepPlan</span>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <nav className="space-y-1">
              <button 
                onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Layout className="w-5 h-5" />
                Dashboard
              </button>

              <button 
                onClick={() => { setActiveTab('dsa'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'dsa' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <TrendingUp className="w-5 h-5" />
                DSA Tracker
              </button>

              <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Study Modules
              </div>

              {MODULE_ORDER.map(moduleId => {
                const module = data[moduleId];
                if (!module) return null;
                
                return (
                  <button 
                    key={module.id}
                    onClick={() => { setActiveTab(module.id); setIsSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === module.id ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <IconRenderer name={module.icon} className={`w-4 h-4 ${activeTab === module.id ? module.color : 'text-gray-400'}`} />
                    {module.title}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
             <div className="flex items-center gap-2 mb-4">
                <img src={`https://www.gravatar.com/avatar/${userProfile.email ? btoa(userProfile.email.toLowerCase()) : '00000000000000000000000000000000'}?d=retro`} alt="User Avatar" className="w-8 h-8 rounded-full" />
                <span className="text-sm font-medium text-gray-800 truncate">{userProfile.name}</span>
             </div>
             <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
            >
                <LogOut className="w-5 h-5" />
                Logout
            </button>
          </div>

        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-full relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 flex items-center border-b border-gray-200 sticky top-0 z-10">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-bold text-lg ml-2">PrepPlan</span>
        </div>

        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'dsa' && <DSATrackerView />}
        {data[activeTab] && <TopicView moduleId={activeTab} />}
      </main>
    </div>
  );
}