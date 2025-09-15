import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  Palette, 
  Search, 
  Camera, 
  Clock, 
  RotateCcw,
  Shield,
  User,
  Bell,
  LogOut,
  ArrowRight,
  Sparkles,
  Zap,
  Target,
  Brain,
  Eye,
  ChevronRight
} from 'lucide-react';

interface MainPageProps {
  onNavigateToFeature: (feature: string) => void;
  onNavigateToDashboard: () => void;
  onLogout: () => void;
  userName: string;
}

export const MainPage: React.FC<MainPageProps> = ({ 
  onNavigateToFeature, 
  onNavigateToDashboard,
  onLogout,
  userName 
}) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const features = [
    {
      id: 'sketch-construction',
      title: 'Sketch Construction',
      description: 'Create detailed forensic sketches using AI-powered drawing tools and facial feature libraries.',
      icon: Palette,
      color: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
      accentColor: 'text-blue-600',
      bgAccent: 'bg-blue-50',
      stats: '2,341 sketches created',
      difficulty: 'Beginner'
    },
    {
      id: 'sketch-recognition',
      title: 'Sketch Recognition',
      description: 'Match sketches against databases and identify potential matches with advanced AI algorithms.',
      icon: Search,
      color: 'bg-green-500',
      gradient: 'from-green-500 to-green-600',
      accentColor: 'text-green-600',
      bgAccent: 'bg-green-50',
      stats: '15,892 matches found',
      difficulty: 'Intermediate'
    },
    {
      id: 'photo-generation',
      title: 'Real Photo Generation',
      description: 'Transform forensic sketches into photorealistic images using cutting-edge generative AI.',
      icon: Camera,
      color: 'bg-purple-500',
      gradient: 'from-purple-500 to-purple-600',
      accentColor: 'text-purple-600',
      bgAccent: 'bg-purple-50',
      stats: '5,672 photos generated',
      difficulty: 'Advanced'
    },
    {
      id: 'age-progression',
      title: 'Age Progression',
      description: 'Project how subjects might look at different ages using temporal AI modeling.',
      icon: Clock,
      color: 'bg-orange-500',
      gradient: 'from-orange-500 to-orange-600',
      accentColor: 'text-orange-600',
      bgAccent: 'bg-orange-50',
      stats: '1,234 progressions',
      difficulty: 'Advanced'
    },
    {
      id: 'age-regression',
      title: 'Age Regression',
      description: 'Reverse aging effects to see how subjects looked in the past with precision AI.',
      icon: RotateCcw,
      color: 'bg-red-500',
      gradient: 'from-red-500 to-red-600',
      accentColor: 'text-red-600',
      bgAccent: 'bg-red-50',
      stats: '892 regressions',
      difficulty: 'Expert'
    }
  ];

  const quickStats = [
    { label: 'Active Cases', value: '24', icon: Target },
    { label: 'Success Rate', value: '94%', icon: Zap },
    { label: 'AI Accuracy', value: '98.2%', icon: Brain },
    { label: 'Processing Speed', value: '2.1s', icon: Sparkles }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Shield className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Foren<span className="text-blue-600">Sketch</span> AI
                </h1>
                <p className="text-sm text-gray-500">Professional Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  // Non-functional placeholder - shows redirecting message  
                  alert('Opening Analytics Dashboard...\n\nThis dashboard framework is prepared for AI code deployment. Advanced analytics and machine learning insights will be integrated here.');
                }}
                className="text-gray-600 hover:text-blue-600"
              >
                <Eye className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-600">
                <Bell className="w-4 h-4" />
              </Button>

              <div className="flex items-center space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-blue-600 text-white">
                    {userName ? userName.charAt(0).toUpperCase() : 'D'}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">{userName}</p>
                  <p className="text-xs text-gray-500">Detective</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onLogout}
                className="text-red-600 hover:text-red-700"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Detective {userName}</h2>
              <p className="text-gray-600">Choose a forensic analysis tool to get started with your investigation.</p>
            </div>
            
            {/* Professional Status Indicator */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-2 rounded-lg">
                <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">System Online</span>
              </div>
              <div className="flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-2 rounded-lg">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-medium">Secure Connection</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {quickStats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-md bg-white/60 backdrop-blur-sm">
              <CardContent className="p-4 flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <stat.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Main Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.02, y: -5 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="cursor-pointer"
              onClick={() => {
                // Non-functional placeholder - shows redirecting message
                alert(`Redirecting to ${feature.title}...\n\nThis feature interface is currently a placeholder awaiting AI/ML code integration. The framework is ready for advanced neural network and machine learning algorithm deployment.`);
              }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                {/* Card Header with Gradient */}
                <div className={`bg-gradient-to-r ${feature.gradient} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{feature.title}</h3>
                        <Badge variant="secondary" className="mt-1 bg-white/20 text-white border-white/30">
                          {feature.difficulty}
                        </Badge>
                      </div>
                    </div>
                    <motion.div
                      animate={{ x: hoveredCard === index ? 5 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-6 h-6 opacity-70" />
                    </motion.div>
                  </div>
                </div>

                {/* Card Content */}
                <CardContent className="p-6 flex-1 flex flex-col">
                  <p className="text-gray-600 mb-4 flex-1">
                    {feature.description}
                  </p>
                  
                  {/* Professional Feature Status */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Processing Time:</span>
                      <span className="font-medium text-gray-900">~2-5 minutes</span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-1">
                      <span className="text-gray-600">Accuracy Rate:</span>
                      <span className="font-medium text-green-600">95-98%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className={`flex items-center space-x-2 ${feature.accentColor}`}>
                      <div className={`w-2 h-2 rounded-full ${feature.color.replace('bg-', 'bg-')}`} />
                      <span>{feature.stats}</span>
                    </div>
                    <Button 
                      size="sm" 
                      className={`${feature.color} hover:opacity-90 text-white`}
                      onClick={(e) => {
                        e.stopPropagation();
                        // Non-functional placeholder - shows redirecting message
                        alert(`Launching ${feature.title}...\n\nThis feature is currently a placeholder awaiting ML/AI code integration. Advanced machine learning algorithms and neural networks will be deployed here.`);
                      }}
                    >
                      Launch
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Recent Activity</CardTitle>
                  <CardDescription>Your latest forensic analysis sessions</CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    // Non-functional placeholder - shows redirecting message
                    alert('Redirecting to Analytics Dashboard...\n\nThis dashboard is currently empty and awaiting AI code integration. Machine learning analytics, neural network insights, and AI-powered data visualization modules will be deployed here.');
                  }}
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Palette className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Case #2024-001 Sketch</h4>
                      <p className="text-sm text-gray-500">Created 2 hours ago</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    Completed
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Camera className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Photo Generation - Suspect ID</h4>
                      <p className="text-sm text-gray-500">Generated 5 hours ago</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-blue-600 border-blue-600">
                    In Progress
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Search className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Database Match Found</h4>
                      <p className="text-sm text-gray-500">Match found yesterday</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-orange-600 border-orange-600">
                    Review Required
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};