import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Users,
  TreePine,
  Award,
  ChevronRight,
  Play,
  Globe,
  Shield,
  Zap,
  BarChart3,
  Smartphone,
  ArrowRight,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin as LocationIcon,
  Star,
  Quote,
  Eye,
  Target,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle,
  Leaf,
  Mountain,
  Cloud,
  Sun,
  Moon
} from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Text, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { TypeAnimation } from 'react-type-animation';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';

// 3D Floating Leaves Component
const FloatingLeaves = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Float speed={1.4} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[0.3, 32, 32]} position={[-2, 1, 0]}>
          <MeshDistortMaterial color="#22c55e" attach="material" distort={0.3} speed={1.5} />
        </Sphere>
      </Float>
      <Float speed={1.2} rotationIntensity={1.5} floatIntensity={1.5}>
        <Sphere args={[0.2, 32, 32]} position={[2, -1, 0]}>
          <MeshDistortMaterial color="#16a34a" attach="material" distort={0.4} speed={2} />
        </Sphere>
      </Float>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={2.5}>
        <Sphere args={[0.25, 32, 32]} position={[0, 2, -1]}>
          <MeshDistortMaterial color="#15803d" attach="material" distort={0.2} speed={1.8} />
        </Sphere>
      </Float>
    </Canvas>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime;
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);

        setCount(Math.floor(progress * end));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-green-600">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

// Statistics Data
const statsData = [
  { value: 1234567, label: 'Claims Processed', suffix: '+', icon: Users },
  { value: 50000, label: 'Villages Covered', suffix: '+', icon: MapPin },
  { value: 2800000, label: 'Hectares Mapped', suffix: '', icon: TreePine },
  { value: 1200, label: 'Officers Registered', suffix: '+', icon: Award }
];

// Services Data
const servicesData = [
  {
    icon: Globe,
    title: 'Digital FRA Atlas',
    description: 'Interactive GIS-based mapping of forest rights across India',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    title: 'AI-based Asset Mapping',
    description: 'Machine learning powered forest resource identification',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Shield,
    title: 'Claim Digitization',
    description: 'Secure digital processing of forest rights applications',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: BarChart3,
    title: 'Decision Support System',
    description: 'Data-driven insights for forest governance decisions',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: TrendingUp,
    title: 'Progress Dashboard',
    description: 'Real-time monitoring of FRA implementation progress',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile Access',
    description: 'Offline-capable mobile application for field officers',
    color: 'from-teal-500 to-green-500'
  }
];

// How It Works Data
const howItWorksData = [
  {
    step: 1,
    title: 'Digitize Records',
    description: 'Convert paper-based FRA records into digital format',
    icon: Calendar
  },
  {
    step: 2,
    title: 'AI/ML Processing',
    description: 'Automated analysis and validation of claims data',
    icon: Zap
  },
  {
    step: 3,
    title: 'WebGIS Visualization',
    description: 'Interactive mapping and spatial analysis',
    icon: Globe
  },
  {
    step: 4,
    title: 'Decision Support',
    description: 'Data-driven recommendations for authorities',
    icon: Target
  },
  {
    step: 5,
    title: 'Empower Communities',
    description: 'Transparent access to rights and resources',
    icon: Users
  }
];

// Testimonials Data
const testimonialsData = [
  {
    name: 'Rajesh Kumar',
    role: 'Gram Panchayat President',
    location: 'Madhya Pradesh',
    content: 'This platform has revolutionized how we manage forest rights in our village. Transparency has never been better.',
    rating: 5,
    avatar: '👨‍🌾'
  },
  {
    name: 'Priya Sharma',
    role: 'Block Officer',
    location: 'Odisha',
    content: 'The digital workflow has reduced processing time by 60%. GIS mapping features are incredibly helpful.',
    rating: 5,
    avatar: '👩‍💼'
  },
  {
    name: 'Amit Singh',
    role: 'District Forest Officer',
    location: 'Chhattisgarh',
    content: 'Comprehensive dashboard provides excellent oversight. Decision support tools are game-changing.',
    rating: 5,
    avatar: '👨‍⚖️'
  }
];

// Partner Logos (placeholder)
const partnersData = [
  { name: 'Ministry of Tribal Affairs', logo: '🏛️' },
  { name: 'State Forest Department', logo: '🌳' },
  { name: 'UNDP', logo: '🌍' },
  { name: 'World Bank', logo: '🏦' },
  { name: 'Planning Commission', logo: '📊' },
  { name: 'NGO Network', logo: '🤝' }
];

const HomePage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);

  const taglines = [
    "Empowering Tribal Communities",
    "Digitizing Forest Rights",
    "Building Transparency",
    "Sustainable Forest Governance"
  ];

  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 overflow-x-hidden relative">
      {/* Glowing Background Spots */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        {/* Right Bottom Corner - Green Glow */}
        <div className="absolute bottom-0 right-0 w-96 h-96 md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-green-400 rounded-full opacity-20 blur-3xl animate-pulse"></div>

        {/* Left Bottom Corner - Orange Glow */}
        <div className="absolute bottom-0 left-0 w-80 h-80 md:w-[450px] md:h-[450px] lg:w-[550px] lg:h-[550px] bg-orange-400 rounded-full opacity-15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Floating Leaves Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-32 h-32 opacity-20">
          <Leaf className="w-full h-full text-green-300 animate-pulse" />
        </div>
        <div className="absolute top-40 right-20 w-24 h-24 opacity-15">
          <TreePine className="w-full h-full text-green-400 animate-bounce" />
        </div>
        <div className="absolute bottom-40 left-20 w-28 h-28 opacity-10">
          <Mountain className="w-full h-full text-green-500 animate-pulse" />
        </div>
      </div>

      {/* Header / Navigation */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-green-100'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <motion.div
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <TreePine className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  FRA Atlas DSS
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Forest Rights Act Digital Atlas
                </p>
              </div>
            </motion.div>

            {/* Animated Tagline */}
            <div className="hidden md:block flex-1 text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTaglineIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-lg font-semibold text-green-600 dark:text-green-400"
                >
                  {taglines[currentTaglineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Navigation Menu */}
            <nav className="hidden lg:flex items-center space-x-8">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About FRA 2006', href: '#about' },
                { name: 'FRA Atlas', href: '#atlas' },
                { name: 'Claims & Rights', href: '#claims' },
                { name: 'Community Stories', href: '#stories' }
              ].map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-300 relative group"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              ))}
            </nav>

            {/* Auth Buttons & Language Switcher */}
            <div className="flex items-center space-x-4">
              <motion.button
                className="hidden md:flex items-center space-x-1 text-gray-700 hover:text-green-600 font-medium"
                whileHover={{ scale: 1.05 }}
              >
                <Globe className="w-4 h-4" />
                <span>EN</span>
              </motion.button>

              <div className="hidden md:flex items-center space-x-3">
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Link
                    to="/auth"
                    className="px-4 py-2 text-gray-700 hover:text-green-600 font-medium transition-colors"
                  >
                    Login
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Link
                    to="/auth"
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Register
                  </Link>
                </motion.div>
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-4 pb-4 border-t border-gray-200 bg-white/95 backdrop-blur-sm rounded-lg"
              >
                <div className="flex flex-col space-y-3 pt-4">
                  {[
                    { name: 'Home', href: '#home' },
                    { name: 'About FRA 2006', href: '#about' },
                    { name: 'FRA Atlas', href: '#atlas' },
                    { name: 'Claims & Rights', href: '#claims' },
                    { name: 'Community Stories', href: '#stories' }
                  ].map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-gray-700 hover:text-green-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-green-50"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}

                  <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                    <Link
                      to="/auth"
                      className="text-gray-700 hover:text-green-600 font-medium transition-colors px-4 py-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/auth"
                      className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg font-semibold text-center"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-emerald-300/20 to-teal-400/20"></div>

        {/* 3D Floating Elements */}
        <motion.div
          className="absolute top-20 right-20 w-64 h-64"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <FloatingLeaves />
        </motion.div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-block mb-6"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl">
                  <TreePine className="w-10 h-10 text-white" />
                </div>
              </motion.div>

              <motion.h1
                className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Digital FRA Atlas &
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                  Decision Support System
                </span>
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                A centralized platform for forest rights recognition, monitoring & development.
                Empowering communities with transparent, technology-driven forest governance.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/auth"
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center group"
                  >
                    Explore FRA Atlas
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/auth"
                    className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center group"
                  >
                    Login to Dashboard
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Content - Interactive Map Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-green-100">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">FRA Atlas Preview</h3>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse delay-75"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse delay-150"></div>
                    </div>
                  </div>

                  {/* Mini Map Placeholder */}
                  <div className="bg-gradient-to-br from-green-200 to-emerald-300 rounded-xl h-64 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                      <svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                        <g fill="none" fillRule="evenodd">
                          <g fill="#059669" fillOpacity="0.1">
                            <circle cx="30" cy="30" r="4"/>
                          </g>
                        </g>
                      </svg>
                    </div>

                    {/* State Markers */}
                    {[
                      { state: 'MP', x: '30%', y: '40%', claims: '45,231' },
                      { state: 'Odisha', x: '60%', y: '50%', claims: '32,156' },
                      { state: 'Tripura', x: '75%', y: '35%', claims: '18,943' },
                      { state: 'Telangana', x: '45%', y: '65%', claims: '28,567' }
                    ].map((marker, index) => (
                      <motion.div
                        key={marker.state}
                        className="absolute cursor-pointer"
                        style={{ left: marker.x, top: marker.y }}
                        whileHover={{ scale: 1.2 }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.2 }}
                      >
                        <div className="relative">
                          <MapPin className="w-6 h-6 text-red-500 drop-shadow-lg" />
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                            {marker.state}: {marker.claims} claims
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    <motion.div
                      className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg"
                      whileHover={{ scale: 1.05 }}
                    >
                      <p className="text-sm font-semibold text-gray-900">Interactive Map</p>
                      <p className="text-xs text-gray-600">Hover for details</p>
                    </motion.div>
                  </div>
                </div>

                <motion.button
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Full Atlas
                  <Eye className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-green-600 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-green-600 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* About FRA 2006 Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-green-600">FRA 2006</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The Forest Rights Act, 2006 empowers forest-dwelling communities with legal rights over forest resources
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Video/Animation */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 shadow-2xl">
                <div className="aspect-video bg-gradient-to-br from-green-200 to-emerald-300 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-500/20"
                    animate={{
                      background: [
                        'linear-gradient(45deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.2))',
                        'linear-gradient(45deg, rgba(16, 185, 129, 0.2), rgba(34, 197, 94, 0.2))'
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.button
                    className="bg-white/90 backdrop-blur-sm rounded-full p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Play className="w-12 h-12 text-green-600 ml-1" />
                  </motion.button>
                  <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm">
                    FRA 2006 Overview
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Features */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              {[
                {
                  icon: Users,
                  title: 'Recognition of Rights',
                  description: 'Legal recognition of forest rights for tribal and traditional communities'
                },
                {
                  icon: Globe,
                  title: 'Integration of Records',
                  description: 'Consolidation of scattered forest rights records into digital format'
                },
                {
                  icon: MapPin,
                  title: 'GIS & Satellite Monitoring',
                  description: 'Advanced geospatial technology for forest resource monitoring'
                },
                {
                  icon: Shield,
                  title: 'Community Empowerment',
                  description: 'Empowering communities with transparent governance tools'
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start space-x-4 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 10 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FRA Atlas Preview Section */}
      <section id="atlas" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              FRA Atlas <span className="text-green-600">Interactive Map</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore forest rights data across India with our comprehensive interactive atlas
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Interactive FRA Atlas</h3>
                  <p className="text-gray-600 mb-6">
                    Our comprehensive atlas provides detailed insights into forest rights implementation across all states and union territories.
                  </p>
                  <div className="space-y-3">
                    {[
                      'Real-time claim status tracking',
                      'State-wise implementation metrics',
                      'Community-level insights',
                      'Historical data analysis'
                    ].map((feature, index) => (
                      <motion.div
                        key={feature}
                        className="flex items-center space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-gray-700">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-200 to-emerald-300 rounded-xl h-64 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                      <g fill="none" fillRule="evenodd">
                        <g fill="#059669" fillOpacity="0.1">
                          <circle cx="30" cy="30" r="4"/>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <MapPin className="w-16 h-16 text-green-600 animate-bounce" />
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-sm font-semibold text-gray-900">Interactive Map</p>
                    <p className="text-xs text-gray-600">Zoom & explore</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.button
              className="w-full mt-8 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View Full Atlas
              <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              How It <span className="text-green-600">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our streamlined process transforms traditional forest rights management into a digital, transparent system
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-green-200 via-green-400 to-green-600"></div>

            <div className="grid md:grid-cols-5 gap-8">
              {howItWorksData.map((step, index) => (
                <motion.div
                  key={step.step}
                  className="text-center relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-green-600 font-bold">{step.step}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  </div>

                  {/* Animated Arrow */}
                  {index < howItWorksData.length - 1 && (
                    <motion.div
                      className="hidden lg:block absolute top-20 -right-4"
                      animate={{ x: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ChevronRight className="w-6 h-6 text-green-400" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services / Features Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-green-600">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions for forest rights management and community empowerment
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <motion.div
                key={service.title}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
                whileHover={{ y: -10, scale: 1.02 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <motion.button
                  className="text-green-600 font-semibold flex items-center group-hover:text-green-700 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Counter Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Impact in Numbers
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Real-time statistics showcasing our commitment to transparent forest governance
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <motion.div
                  className="text-6xl md:text-7xl font-bold mb-4"
                  whileHover={{ scale: 1.1 }}
                >
                  <AnimatedCounter
                    end={stat.value}
                    duration={2000}
                    suffix={stat.suffix}
                  />
                </motion.div>
                <p className="text-xl font-semibold mb-2">{stat.label}</p>
                <div className="w-16 h-1 bg-white/30 rounded-full mx-auto"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Stories Section */}
      <section id="stories" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Community <span className="text-green-600">Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from communities and officials who are transforming forest governance
            </p>
          </motion.div>

          <div className="relative overflow-hidden">
            <div className="flex space-x-8 overflow-x-auto pb-8 scrollbar-hide">
              {testimonialsData.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 min-w-[400px] max-w-[400px]"
                  whileHover={{ y: -10, rotateY: 5 }}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-2xl mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-green-600 font-medium">{testimonial.role}</p>
                      <p className="text-gray-500 text-sm">{testimonial.location}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <Quote className="w-8 h-8 text-green-400 mb-4" />
                    <p className="text-gray-700 leading-relaxed italic">
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-10">
          <svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <g fill="none" fillRule="evenodd">
              <g fill="#ffffff" fillOpacity="0.05">
                <circle cx="30" cy="30" r="4"/>
              </g>
            </g>
          </svg>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              className="mb-8"
              whileHover={{ scale: 1.1 }}
            >
              <TreePine className="w-20 h-20 text-white mx-auto mb-6" />
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Join us in building a transparent, digital future for FRA rights
            </h2>

            <p className="text-xl mb-12 opacity-90 leading-relaxed">
              Be part of the revolution in forest governance. Connect with communities, streamline processes, and ensure sustainable development for generations to come.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/auth"
                  className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center group"
                >
                  Explore Atlas
                  <Globe className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/auth"
                  className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center group"
                >
                  Register/Login
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Partner Logos Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted Partners</h3>
            <p className="text-gray-600">Collaborating for transparent forest governance</p>
          </motion.div>

          <div className="flex items-center justify-center space-x-12 overflow-x-auto pb-4">
            {partnersData.map((partner, index) => (
              <motion.div
                key={partner.name}
                className="flex-shrink-0 text-center"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-2xl mb-2 hover:shadow-lg transition-shadow">
                  {partner.logo}
                </div>
                <p className="text-sm text-gray-600 font-medium">{partner.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Logo & About */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">FRA Atlas DSS</h3>
                  <p className="text-green-400 text-sm">Forest Rights Act Digital Platform</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                Empowering communities with transparent, technology-driven forest governance solutions for sustainable development.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <div className="space-y-3">
                {[
                  { name: 'About FRA 2006', href: '#about' },
                  { name: 'FRA Atlas', href: '#atlas' },
                  { name: 'Claims & Rights', href: '#claims' },
                  { name: 'Community Stories', href: '#stories' },
                  { name: 'Contact Us', href: '#contact' }
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-gray-300 hover:text-green-400 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">info@fra-atlas.gov.in</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">+91-1800-FRA-HELP</span>
                </div>
                <div className="flex items-center space-x-3">
                  <LocationIcon className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">New Delhi, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2025 Ministry of Tribal Affairs | Designed for Transparency & Sustainability
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Accessibility</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;