import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AuthPage } from "./components/AuthPage";
import { LandingPage } from "./components/LandingPage";
import { MainPage } from "./components/MainPage";
import { Dashboard } from "./components/Dashboard";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import {
  ArrowLeft,
  Palette,
  Search,
  Camera,
  Clock,
  RotateCcw,
  Shield,
  Upload,
  Play,
  Download,
  Brain,
} from "lucide-react";

type AppState =
  | "auth"
  | "landing"
  | "main"
  | "dashboard"
  | "feature";
type FeatureType =
  | "sketch-construction"
  | "sketch-recognition"
  | "photo-generation"
  | "age-progression"
  | "age-regression";

export default function App() {
  const [currentState, setCurrentState] =
    useState<AppState>("auth");
  const [currentFeature, setCurrentFeature] =
    useState<FeatureType | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState<string>("");

  const handleLogin = (name: string) => {
    setIsAuthenticated(true);
    setUserName(name);
    setCurrentState("landing");
  };

  const handleEnterApp = () => {
    setCurrentState("main");
  };

  const handleNavigateToFeature = (feature: string) => {
    setCurrentFeature(feature as FeatureType);
    setCurrentState("feature");
  };

  const handleNavigateToDashboard = () => {
    setCurrentState("dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserName("");
    setCurrentState("auth");
  };

  const handleBackToMain = () => {
    setCurrentState("main");
    setCurrentFeature(null);
  };

  const getFeatureConfig = (featureId: FeatureType) => {
    const configs = {
      "sketch-construction": {
        title: "AI Sketch Construction",
        description:
          "Create detailed forensic sketches using advanced AI tools and facial feature libraries.",
        icon: Palette,
        color: "from-blue-500 to-blue-600",
        accentColor: "text-blue-600",
        bgColor: "bg-blue-500",
      },
      "sketch-recognition": {
        title: "Sketch Recognition & Matching",
        description:
          "Match sketches against comprehensive databases using advanced AI algorithms.",
        icon: Search,
        color: "from-green-500 to-green-600",
        accentColor: "text-green-600",
        bgColor: "bg-green-500",
      },
      "photo-generation": {
        title: "Realistic Photo Generation",
        description:
          "Transform forensic sketches into photorealistic images using cutting-edge generative AI.",
        icon: Camera,
        color: "from-purple-500 to-purple-600",
        accentColor: "text-purple-600",
        bgColor: "bg-purple-500",
      },
      "age-progression": {
        title: "AI Age Progression",
        description:
          "Project how subjects might look at different ages using temporal AI modeling.",
        icon: Clock,
        color: "from-orange-500 to-orange-600",
        accentColor: "text-orange-600",
        bgColor: "bg-orange-500",
      },
      "age-regression": {
        title: "AI Age Regression",
        description:
          "Reverse aging effects to see how subjects looked in the past with precision AI.",
        icon: RotateCcw,
        color: "from-red-500 to-red-600",
        accentColor: "text-red-600",
        bgColor: "bg-red-500",
      },
    };
    return configs[featureId];
  };

  const renderFeaturePage = () => {
    if (!currentFeature) return null;

    const config = getFeatureConfig(currentFeature);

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
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBackToMain}
                  className="text-gray-600 hover:text-blue-600"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Main
                </Button>
                <div className="h-6 w-px bg-gray-300" />
                <div className="flex items-center space-x-3">
                  <config.icon className="w-6 h-6 text-blue-600" />
                  <h1 className="text-xl font-bold text-gray-900">
                    {config.title}
                  </h1>
                </div>
              </div>
              <Badge
                variant="outline"
                className={`${config.accentColor} border-current`}
              >
                AI Powered
              </Badge>
            </div>
          </div>
        </motion.header>

        {/* Feature Content */}
        <div className="container mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            {/* Feature Hero */}
            <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm mb-8">
              <div
                className={`bg-gradient-to-r ${config.color} p-8 text-white rounded-t-lg`}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <config.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">
                      {config.title}
                    </h2>
                    <p className="text-lg text-white/90 mt-2">
                      {config.description}
                    </p>
                  </div>
                </div>
              </div>
              <CardContent className="p-8">
                {/* AI Integration Notice */}
                <div className="mb-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Brain className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-blue-900">AI Processing Module Ready</h3>
                      <p className="text-sm text-blue-800">
                        This interface is prepared for AI code integration. Currently non-functional pending AI module deployment.
                      </p>
                    </div>
                  </div>
                  <div className="bg-blue-100 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-blue-900 mb-2">AI Integration Points:</h4>
                    <ul className="text-xs text-blue-800 space-y-1">
                      <li>• Neural network processing algorithms ready for integration</li>
                      <li>• Machine learning model endpoints configured</li>
                      <li>• AI training data pipelines established</li>
                      <li>• Deep learning inference services prepared</li>
                    </ul>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Input Area Placeholder */}
                  <div className="space-y-4 opacity-60">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Input Interface
                    </h3>
                    <Card className="border-2 border-dashed border-gray-300 p-8 text-center bg-gray-50">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">
                        {currentFeature ===
                        "sketch-construction"
                          ? "AI-powered drawing canvas placeholder"
                          : currentFeature ===
                              "sketch-recognition"
                            ? "Image upload and database matching placeholder"
                            : "File processing interface placeholder"}
                      </p>
                      
                      {/* Professional File Requirements */}
                      <div className="mb-4 p-3 bg-gray-100 rounded text-left">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Technical Specifications:</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          <li>• Supported formats: PNG, JPEG, PDF</li>
                          <li>• Maximum file size: 50MB</li>
                          <li>• Minimum resolution: 800x600</li>
                          <li>• Color or grayscale images accepted</li>
                        </ul>
                      </div>
                      
                      <Button 
                        className="bg-gray-400 text-white cursor-not-allowed" 
                        onClick={() => {
                          alert('Feature Loading...\n\nThis interface is ready for AI/ML code integration. Neural network processing and machine learning algorithms will be implemented here.');
                        }}
                      >
                        {currentFeature ===
                        "sketch-construction"
                          ? "Start Drawing (Placeholder)"
                          : "Upload Files (Placeholder)"}
                      </Button>
                    </Card>
                  </div>

                  {/* Controls/Settings Placeholder */}
                  <div className="space-y-4 opacity-60">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Processing Controls
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
                        <span className="text-gray-600">
                          AI Accuracy Level
                        </span>
                        <select 
                          className="px-3 py-1 border border-gray-300 rounded-md bg-gray-200 text-gray-500"
                          onChange={() => {
                            alert('Configuring AI Accuracy...\n\nAccuracy settings are ready for machine learning model configuration. Neural network precision parameters will be adjustable here.');
                          }}
                        >
                          <option>High Precision</option>
                          <option>Balanced Mode</option>
                          <option>Fast Processing</option>
                        </select>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
                        <span className="text-gray-600">
                          Output Format
                        </span>
                        <select 
                          className="px-3 py-1 border border-gray-300 rounded-md bg-gray-200 text-gray-500"
                          onChange={() => {
                            alert('Setting Output Format...\n\nOutput format options are ready for AI-generated results. Machine learning outputs and neural network visualizations will support multiple formats.');
                          }}
                        >
                          <option>PNG</option>
                          <option>JPEG</option>
                          <option>PDF Report</option>
                        </select>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
                        <span className="text-gray-600">
                          Processing Mode
                        </span>
                        <select 
                          className="px-3 py-1 border border-gray-300 rounded-md bg-gray-200 text-gray-500"
                          onChange={() => {
                            alert('Configuring Processing Mode...\n\nProcessing modes are ready for AI algorithm selection. Different neural network architectures and machine learning approaches will be selectable here.');
                          }}
                        >
                          <option>Enhanced (Recommended)</option>
                          <option>Standard Mode</option>
                          <option>Maximum Quality</option>
                          <option>Court Evidence Grade</option>
                        </select>
                      </div>
                      
                      {/* Professional Warning */}
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center gap-2 text-blue-800 mb-2">
                          <Shield className="w-4 h-4" />
                          <span className="text-sm font-medium">Professional Standards</span>
                        </div>
                        <p className="text-xs text-blue-700">
                          When implemented, all processing will include comprehensive logging, 
                          chain of custody documentation, and CJIS-compliant data handling.
                        </p>
                      </div>
                    </div>
                    <Button
                      className="w-full bg-gray-400 text-white cursor-not-allowed"
                      size="lg"
                      onClick={() => {
                        alert('Starting AI Processing...\n\nThis processing engine is ready for machine learning model integration. Advanced AI algorithms and neural networks will be deployed here to provide real-time forensic analysis.');
                      }}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Processing (Placeholder)
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results Area Placeholder */}
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm opacity-60">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Results & Output Placeholder</span>
                  <div className="flex space-x-2">

                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        alert('Exporting Data...\n\nExport functionality is ready for AI-generated reports and analysis results. Comprehensive ML insights and neural network outputs will be exportable here.');
                      }}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-8 text-center">
                  <div className="mb-6">
                    <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-600 mb-2">Output Interface Placeholder</h3>
                    <p className="text-gray-500 mb-4">
                      This area will display AI-generated results, analytics, and professional 
                      documentation when the feature is fully implemented.
                    </p>
                  </div>
                  
                  {/* Professional Output Information */}
                  <div className="grid md:grid-cols-2 gap-4 text-left">
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Planned Output Features:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• High-resolution processed images</li>
                        <li>• AI confidence metrics and analysis</li>
                        <li>• Comprehensive processing metadata</li>
                        <li>• Chain of custody documentation</li>
                        <li>• Performance benchmarking data</li>
                      </ul>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Professional Integration:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• Court-ready evidence reports</li>
                        <li>• Multi-format export capabilities</li>
                        <li>• Cross-agency collaboration tools</li>
                        <li>• Compliance audit trail system</li>
                        <li>• Case management integration</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">
                      <strong>AI Integration Status:</strong> This feature interface is fully prepared for AI code deployment. 
                      Advanced machine learning algorithms, neural networks, and deep learning models will be integrated 
                      to provide real-time forensic processing capabilities while maintaining evidence integrity standards.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {currentState === "auth" && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AuthPage onLogin={handleLogin} />
          </motion.div>
        )}

        {currentState === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LandingPage onEnterApp={handleEnterApp} />
          </motion.div>
        )}

        {currentState === "main" && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MainPage
              onNavigateToFeature={handleNavigateToFeature}
              onNavigateToDashboard={handleNavigateToDashboard}
              onLogout={handleLogout}
              userName={userName}
            />
          </motion.div>
        )}

        {currentState === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Dashboard onBack={handleBackToMain} />
          </motion.div>
        )}

        {currentState === "feature" && (
          <motion.div
            key="feature"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {renderFeaturePage()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}