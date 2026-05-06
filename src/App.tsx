import { motion } from 'motion/react';
import { BookOpen, Users, School, GraduationCap, CheckCircle, BarChart3, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl bg-white/70 backdrop-blur-md border border-white/20 rounded-full py-3 px-8 flex justify-between items-center z-50 shadow-sm">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
        <BookOpen className="text-white w-5 h-5" />
      </div>
      <span className="font-bold text-xl tracking-tight text-gray-900">EduBrand<span className="text-green-600 underline decoration-green-600/30 underline-offset-4">Hub</span></span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
      <a href="#for" className="hover:text-green-600 transition-colors">Target Audience</a>
      <a href="#features" className="hover:text-green-600 transition-colors">Benefits</a>
      <a href="#join" className="px-5 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-md active:scale-95">Get Started</a>
    </div>
  </nav>
);

const SectionHeader = ({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) => (
  <div className={cn("mb-12", centered && "text-center")}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-600 max-w-2xl mx-auto text-lg"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: { icon: any; title: string; description: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
  >
    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-green-600" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white py-16 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="text-green-500 w-6 h-6" />
          <span className="font-bold text-2xl tracking-tight">EduBrand Hub</span>
        </div>
        <p className="text-gray-400 max-w-sm">
          Empowering educators to build their own brand through high-quality, customized educational materials.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4 text-gray-400">
          <li><a href="#for" className="hover:text-green-500 transition-colors">Who is this for?</a></li>
          <li><a href="#features" className="hover:text-green-500 transition-colors">What You Get</a></li>
          <li><a href="#join" className="hover:text-green-500 transition-colors">Join Now</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6">Contact</h4>
        <p className="text-gray-400">Created by Arunkumar M Jewaragi</p>
        <p className="text-gray-400">© 2026 EduBrand Hub. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Mock submission since Firebase was declined
    setTimeout(() => setFormStatus('success'), 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] font-sans text-gray-900">
      <Navbar />

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-6"
            >
              <CheckCircle className="w-4 h-4" />
              Empowering 500+ Educators
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-6"
            >
              Create & Sell <br />
              <span className="text-green-600">Custom Study Materials</span> <br />
              with Your Brand
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 mb-8 max-w-xl leading-relaxed"
            >
              Scale your teaching business with personalized notes, MCQs, and PPTs. 
              Get premium content branded as your own in minutes.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a href="#join" className="px-8 py-4 bg-green-600 text-white rounded-2xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200 active:scale-95">
                Start Your Brand
              </a>
              <a href="#features" className="px-8 py-4 bg-white border border-gray-200 text-gray-900 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all active:scale-95">
                View Sample Materials
              </a>
            </motion.div>
          </div>
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10"
            >
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2104&auto=format&fit=crop" 
                  alt="Education Hub" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="text-yellow-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Monthly Revenue</p>
                  <p className="text-lg font-bold text-gray-900">+142%</p>
                </div>
              </div>
            </motion.div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-green-200 rounded-full blur-[100px] opacity-40 -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-200 rounded-full blur-[100px] opacity-40 -z-10" />
          </div>
        </div>
      </header>

      {/* Target Audience */}
      <section id="for" className="py-24 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Who is this for?" 
            subtitle="Tailored educational solutions for every scale of teaching venture."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Users}
              title="Teachers"
              description="Get ready-made notes, MCQs, and PPTs with your name. Focus on teaching while we handle the content."
              delay={0.1}
            />
            <FeatureCard 
              icon={School}
              title="Schools"
              description="Provide premium, branded study materials to improve results and elevate your institution's reputation."
              delay={0.2}
            />
            <FeatureCard 
              icon={GraduationCap}
              title="Tutorials"
              description="Boost your coaching business with professional content that scales with your growing student base."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="features" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 opacity-5">
            <BookOpen className="w-96 h-96 text-green-900" />
        </div>
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="What You Get" 
            subtitle="Everything you need to deliver high-quality, branded education."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: BarChart3, title: "Custom Branding", desc: "Your name, logo, and watermark on every page of your materials." },
              { icon: BookOpen, title: "High Quality Content", desc: "Professionally curated notes, worksheets, and exam-ready MCQs." },
              { icon: Send, title: "Ready to Sell", desc: "Download and start selling to your students instantly with Zero overhead." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Now Form */}
      <section id="join" className="py-24 px-6 bg-green-50">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-green-100"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Join EduBrand Hub</h2>
              <p className="text-gray-600">Start your journey towards a professional teaching brand today.</p>
            </div>

            {formStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h3>
                <p className="text-gray-600">We've received your request and will contact you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. John Doe" 
                      className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Institution Name</label>
                    <input 
                      type="text" 
                      placeholder="School / Tutorial" 
                      className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                        required
                      />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Your Requirements</label>
                    <textarea 
                      placeholder="What materials do you need? (e.g. 10th Math MCQs)" 
                      className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all min-h-[120px] font-medium resize-none"
                      required
                    ></textarea>
                </div>
                <button 
                  disabled={formStatus === 'submitting'}
                  className={cn(
                    "w-full py-5 rounded-2xl bg-green-600 text-white font-bold text-xl transition-all shadow-xl hover:shadow-green-200 flex items-center justify-center gap-3 active:scale-95",
                    formStatus === 'submitting' && "opacity-70 cursor-not-allowed shadow-none"
                  )}
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Submit Request
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
