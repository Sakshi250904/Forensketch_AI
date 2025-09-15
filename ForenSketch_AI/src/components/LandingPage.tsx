import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Shield, 
  Brain, 
  Search, 
  Camera, 
  Clock, 
  Users, 
  Award, 
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Sketching",
      description: "Generate accurate forensic sketches using advanced artificial intelligence algorithms.",
      image: "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTY5MzEyMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      icon: Search,
      title: "Sketch Recognition",
      description: "Identify and match existing sketches with our comprehensive database system.",
      image: "https://images.unsplash.com/photo-1628422537562-0980980f52a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjByZWNvZ25pdGlvbiUyMHNlY3VyaXR5fGVufDF8fHx8MTc1NzAwNTUxNXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      icon: Camera,
      title: "Photo Generation",
      description: "Transform sketches into realistic photographs using cutting-edge AI technology.",
      image: "https://images.unsplash.com/photo-1590978935631-65884b20570c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3JlbnNpYyUyMHNrZXRjaCUyMHBvbGljZSUyMGludmVzdGlnYXRpb258ZW58MXx8fHwxNzU3MDA1NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Cases Solved" },
    { number: "95%", label: "Accuracy Rate" },
    { number: "500+", label: "Law Enforcement Agencies" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                Foren<span className="text-blue-600">Sketch</span> AI
              </h1>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
              <Button onClick={onEnterApp} className="bg-blue-600 hover:bg-blue-700">
                Enter App
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="py-20 px-6"
      >
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Revolutionary <span className="text-blue-600">AI Forensics</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Transform law enforcement investigations with cutting-edge artificial intelligence. 
            Generate, analyze, and enhance forensic sketches with unprecedented accuracy and speed.
          </p>
          
          {/* Professional Certifications */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            <div className="flex items-center space-x-2 bg-white rounded-lg px-4 py-2 shadow-md">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-900">CJIS Compliant</span>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-lg px-4 py-2 shadow-md">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-900">SOC2 Certified</span>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-lg px-4 py-2 shadow-md">
              <Shield className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-gray-900">HIPAA Ready</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={onEnterApp}
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
            >
              Get Started
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-3 border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              Watch Demo
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="py-16 bg-blue-900 text-white"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="text-center"
              >
                <h3 className="text-3xl font-bold text-blue-300 mb-2">{stat.number}</h3>
                <p className="text-blue-100">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        id="features"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6"
      >
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive suite of AI-powered tools designed for modern forensic investigations
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-4">
                    <ImageWithFallback
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-48 object-cover rounded-t-lg mb-4"
                    />
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <feature.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        id="about"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6 bg-gray-50"
      >
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                About ForenSketch AI
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                ForenSketch AI represents the cutting edge of forensic technology, combining 
                artificial intelligence with decades of law enforcement expertise. Our platform 
                empowers investigators with tools that were once thought impossible, while maintaining 
                the highest standards of evidence integrity and chain of custody protocols.
              </p>
              
              {/* Professional Standards */}
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-medium text-blue-900 mb-3">Professional Standards</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-blue-800 mb-2">Security & Compliance</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• End-to-end encryption</li>
                      <li>• CJIS-compliant data handling</li>
                      <li>• Audit logs and chain of custody</li>
                      <li>• Role-based access controls</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-blue-800 mb-2">Professional Features</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Court-ready evidence reports</li>
                      <li>• Multi-agency collaboration</li>
                      <li>• 24/7 technical support</li>
                      <li>• Training and certification</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Award-winning AI technology</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Trusted by law enforcement worldwide</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Real-time processing and analysis</span>
                </div>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1718592168437-8382e5b97736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmltZSUyMHNjZW5lJTIwaW52ZXN0aWdhdGlvbnxlbnwxfHx8fDE3NTcwMDU1MTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Crime Scene Investigation"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        id="contact"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900 text-white py-16"
      >
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-8 h-8 text-blue-400" />
                <h3 className="text-2xl font-bold">
                  Foren<span className="text-blue-400">Sketch</span> AI
                </h3>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Revolutionizing forensic investigations through advanced artificial intelligence 
                and cutting-edge sketch generation technology.
              </p>
              <div className="flex space-x-4">
                <button className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </button>
                <button className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                  <Twitter className="w-5 h-5" />
                </button>
                <button className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-4 h-4" />
                  <span>support@forensketch.ai</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-4 h-4" />
                  <span>+1 (800) 555-FOREN</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-4 h-4" />
                  <span>Emergency: +1 (800) 555-9911</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA • Secure Facility</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-3">
                <a href="#features" className="block text-gray-400 hover:text-white transition-colors">
                  Features
                </a>
                <a href="#about" className="block text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <div className="text-center">
              <p className="text-gray-400 mb-2">
                © 2025 ForenSketch AI. All rights reserved. | Empowering justice through technology.
              </p>
              <p className="text-xs text-gray-500">
                This system is authorized for law enforcement use only. Unauthorized access is prohibited and monitored.
                <br />
                CJIS Compliant | SOC2 Certified | Court-Ready Evidence Processing
              </p>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};