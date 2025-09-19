import { useState } from "react";
import {
  Brain,
  Zap,
  Target,
  TrendingUp,
  Users,
  Shield,
  ArrowRight,
  ArrowDown,
  Sparkles,
  CheckCircle,
} from "lucide-react";

const FlowChart = () => {
  const [activeStep, setActiveStep] = useState(0);

  const mainFlow = [
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Smart data processing and pattern recognition",
      color: "from-blue-500 to-purple-600",
      detail:
        "Advanced machine learning algorithms analyze your workflow patterns",
    },
    {
      icon: Target,
      title: "Goal Setting",
      description: "Define clear objectives with AI assistance",
      color: "from-orange-500 to-red-600",
      detail: "Set SMART goals with AI-powered recommendations and insights",
    },
    {
      icon: Zap,
      title: "Automation",
      description: "Streamline processes with intelligent automation",
      color: "from-green-500 to-emerald-600",
      detail: "Automate repetitive tasks and optimize workflow efficiency",
    },
    {
      icon: TrendingUp,
      title: "Optimization",
      description: "Continuous improvement through data insights",
      color: "from-purple-500 to-pink-600",
      detail: "Real-time analytics and performance optimization suggestions",
    },
  ];

  const subProcesses = [
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Enhanced teamwork tools",
    },
    {
      icon: Shield,
      title: "Security & Privacy",
      description: "Enterprise-grade protection",
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Automated testing & validation",
    },
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-slate-50 via-white to-orange-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium mb-6 border border-orange-200">
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Process Flow
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 mb-6">
            How The Wise Parrot
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              Transforms Your Workflow
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Hover (or tap) on each step to explore more details. Discover how
            businesses like yours are thriving with The Wise Parrot.
          </p>
        </div>

        {/* Main Flow Chart */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mainFlow.map((step, index) => (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setActiveStep(index)}
              >
                {/* Glass card */}
                <div
                  className={`bg-white/60 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 ${
                    activeStep === index
                      ? "scale-105 bg-white/80"
                      : "hover:scale-102"
                  }`}
                >
                  {/* Step number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                    {index + 1}
                  </div>

                  {/* Icon with glow */}
                  <div className="relative mb-4">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg`}
                    >
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                    {activeStep === index && (
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-2xl blur-xl opacity-30 animate-pulse`}
                      ></div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 mb-3 text-center">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600 text-center mb-4">
                    {step.description}
                  </p>

                  {/* Expandable detail */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeStep === index
                        ? "max-h-20 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-sm text-neutral-500 text-center border-t border-neutral-200 pt-3">
                      {step.detail}
                    </p>
                  </div>
                </div>

                {/* Flow arrow */}
                {index < mainFlow.length - 1 && (
                  <>
                    {/* Desktop arrow */}
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                        <ArrowRight className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    {/* Mobile arrow */}
                    <div className="lg:hidden flex justify-center my-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                        <ArrowDown className="h-3 w-3 text-white" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sub-processes */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-neutral-900 mb-8">
            Supporting Processes
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {subProcesses.map((process, index) => (
              <div
                key={index}
                className="bg-white/40 backdrop-blur-lg border border-white/30 rounded-xl p-4 hover:bg-white/60 transition-all duration-300 hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-slate-600 to-slate-700 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <process.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-neutral-900 text-center mb-2">
                  {process.title}
                </h4>
                <p className="text-sm text-neutral-600 text-center">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive flow visualization */}
        <div className="mt-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-3xl p-8 border border-orange-200/50">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-neutral-900 mb-2">
              Interactive Process Map
            </h3>
            <p className="text-neutral-600">
              Hover over each step to see detailed information
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {mainFlow.map((step, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`px-4 py-2 rounded-full border transition-all duration-300 ${
                  activeStep === index
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white border-orange-300 shadow-lg"
                    : "bg-white/60 text-neutral-700 border-neutral-300 hover:bg-white/80"
                }`}
              >
                {step.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowChart;
