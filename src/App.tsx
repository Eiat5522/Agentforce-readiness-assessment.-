import { motion } from 'motion/react';
import { ArrowRight, BarChart3, Building2, CheckCircle2, Database, Network, Shield, Zap, Twitter, Linkedin, Github } from 'lucide-react';

export default function App() {
  const categories = [
    { name: 'Data Infrastructure', score: 82, icon: Database },
    { name: 'AI Governance', score: 65, icon: Shield },
    { name: 'Team Skillset', score: 70, icon: Building2 },
    { name: 'Process Automation', score: 90, icon: Zap },
    { name: 'System Integration', score: 73, icon: Network },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-orange-100 selection:text-orange-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-slate-900 p-2 rounded-lg">
                <BarChart3 className="w-6 h-6 text-orange-500" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">
                Nexus<span className="text-orange-500">AI</span>
              </span>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
                <a href="#product" className="hover:text-slate-900 transition-colors">Product</a>
                <a href="#solutions" className="hover:text-slate-900 transition-colors">Solutions</a>
                <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 transition-colors text-white px-6 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 shadow-sm shadow-orange-500/20">
                Start Free Assessment
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Background decorative elements */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center relative">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-6">
                <span className="flex h-2 w-2 rounded-full bg-orange-500"></span>
                Agentforce 2.0 Ready
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                How Ready Is Your Business for <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700">Agentforce?</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Take just a few minutes to discover your Agentforce Readiness Score. Identify crucial gaps in your AI governance, data maturity, and team skillset before deploying enterprise agents.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5">
                  Start Free Assessment
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-sm text-slate-500 sm:ml-4 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  Takes only 3 minutes
                </p>
              </div>
            </motion.div>

            {/* Right Content - Dashboard Mockup */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
                {/* Header built into the shadow box */}
                <div className="bg-slate-900 px-8 py-6 text-white flex justify-between items-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800 rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-slate-300 text-sm font-semibold tracking-wider uppercase mb-1">Overall Readiness</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-extrabold tracking-tighter">76</span>
                      <span className="text-slate-400 text-xl font-medium">/ 100</span>
                    </div>
                  </div>
                  
                  <div className="relative z-10 hidden sm:block">
                    <div className="bg-slate-800/80 backdrop-blur border border-slate-700/50 rounded-lg px-4 py-3 text-center">
                      <span className="block text-xs text-slate-400 font-medium mb-1">Status</span>
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-orange-400">
                        <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></div>
                        Action Recommended
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress Bars Section */}
                <div className="p-8 space-y-6">
                  {categories.map((category, index) => (
                    <motion.div 
                      key={category.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="group"
                    >
                      <div className="flex justify-between items-end mb-2">
                        <div className="flex items-center gap-2 text-slate-700 font-medium">
                          <category.icon className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
                          {category.name}
                        </div>
                        <span className="text-sm font-bold text-slate-900">{category.score}%</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${category.score}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.6 + index * 0.1, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            category.score >= 80 ? 'bg-slate-800' :
                            category.score >= 70 ? 'bg-slate-600' : 'bg-orange-500'
                          }`}
                        />
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Mock Action Button */}
                  <div className="pt-4 mt-8 border-t border-slate-100">
                    <div className="w-full bg-slate-50 hover:bg-slate-100 transition-colors text-slate-600 font-medium py-3 rounded-xl text-center text-sm cursor-pointer border border-slate-200">
                      View Detailed Insights
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Floating Elements */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -right-6 top-1/4 hidden sm:block z-20"
              >
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
                >
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Data Sync</p>
                    <p className="text-sm font-bold text-slate-900">Optimized</p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </main>
      
      {/* Logos Section */}
      <section className="border-t border-slate-200 bg-white py-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <p className="text-center text-sm font-medium text-slate-500 mb-8 uppercase tracking-widest">
            Trusted by forward-thinking enterprise teams
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Abstract mock logos using simple CSS shapes and text for illustration */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-2 text-xl font-bold text-slate-800">
                <div className="w-6 h-6 rounded bg-slate-800"></div>
                Company {i}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-slate-800 p-1.5 rounded-lg border border-slate-700">
                <BarChart3 className="w-5 h-5 text-orange-500" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                Nexus<span className="text-orange-500">AI</span>
              </span>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 text-sm font-medium text-slate-400">
              <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#security" className="hover:text-white transition-colors">Security</a>
            </div>

            <div className="flex items-center gap-5">
              <a href="#twitter" aria-label="Twitter" className="text-slate-400 hover:text-[#1DA1F2] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#linkedin" aria-label="LinkedIn" className="text-slate-400 hover:text-[#0A66C2] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#github" aria-label="GitHub" className="text-slate-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} NexusAI Inc. All rights reserved.</p>
            <p>Ready for enterprise scale.</p>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
