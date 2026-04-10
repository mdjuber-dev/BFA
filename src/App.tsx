import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Details from './pages/Details';
import Apply from './pages/Apply';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SplashScreen from './components/SplashScreen';
import ChatAssistant from './components/ChatAssistant';
import { testFirestoreConnection } from './lib/firebase';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    testFirestoreConnection();
  }, []);

  return (
    <AuthProvider>
      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        ) : (
          <Router>
            <div className="min-h-screen flex flex-col font-sans">
              <Toaster position="top-center" reverseOrder={false} />
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/details/:id" element={<Details />} />
                  <Route 
                    path="/apply/:id" 
                    element={
                      <ProtectedRoute>
                        <Apply />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/dashboard" 
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    } 
                  />
                </Routes>
              </main>
              <Footer />
              <ChatAssistant />
            </div>
          </Router>
        )}
      </AnimatePresence>
    </AuthProvider>
  );
}
