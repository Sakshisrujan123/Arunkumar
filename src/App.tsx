import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Users, School, GraduationCap, CheckCircle, 
  BarChart3, Mail, Send, Upload, FileText, Layout, 
  Eye, Settings, Check, Plus, Trash2, ArrowLeft, 
  Image as ImageIcon, Type, Sparkles
} from 'lucide-react';
import { useState, type FormEvent, useRef } from 'react';
import { cn } from './lib/utils';

// --- Types ---

interface StudyMaterial {
  id: string;
  name: string;
  type: 'notes' | 'mcq' | 'ppt';
  uploadDate: string;
  status: 'pending' | 'ready';
  branded: boolean;
}

// --- Components ---

const Navbar = ({ onDashboardClick }: { onDashboardClick: () => void }) => (
  <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl bg-white/70 backdrop-blur-md border border-white/20 rounded-full py-3 px-8 flex justify-between items-center z-50 shadow-sm">
    <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
        <BookOpen className="text-white w-5 h-5" />
      </div>
      <span className="font-bold text-xl tracking-tight text-gray-900">EduBrand<span className="text-green-600 underline decoration-green-600/30 underline-offset-4">Hub</span></span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
      <a href="#for" className="hover:text-green-600 transition-colors">Target Audience</a>
      <a href="#features" className="hover:text-green-600 transition-colors">Benefits</a>
      <button 
        onClick={onDashboardClick}
        className="px-5 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-md active:scale-95 cursor-pointer"
      >
        Go to Dashboard
      </button>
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

const BrandingDashboard = ({ onBack }: { onBack: () => void }) => {
  const [materials, setMaterials] = useState<StudyMaterial[]>([
    { id: '1', name: 'Albegra Basics.pdf', type: 'notes', uploadDate: '2024-05-01', status: 'ready', branded: true },
    { id: '2', name: 'World History MCQs.docx', type: 'mcq', uploadDate: '2024-05-03', status: 'ready', branded: false },
  ]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateUpload = (file: File) => {
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const newMaterial: StudyMaterial = {
            id: Math.random().toString(36).substr(2, 9),
            name: file.name,
            type: file.name.endsWith('.ppt') || file.name.endsWith('.pptx') ? 'ppt' : (file.name.includes('MCQ') ? 'mcq' : 'notes'),
            uploadDate: new Date().toISOString().split('T')[0],
            status: 'ready',
            branded: false
          };
          setMaterials(prev => [newMaterial, ...prev]);
          setIsUploading(false);
          setUploadProgress(0);
        }, 500);
      }
    }, 200);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0]);
    }
  };

  const toggleBranding = (id: string) => {
    setMaterials(prev => prev.map(m => m.id === id ? { ...m, branded: !m.branded } : m));
  };

  const deleteMaterial = (id: string) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 px-6 max-w-6xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors font-medium">
          <ArrowLeft className="w-5 h-5" />
          Back to Landing Page
        </button>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-bold text-gray-900">Arunkumar M Jewaragi</p>
            <p className="text-xs text-gray-500">Premium Plan</p>
          </div>
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold">
            AJ
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Uploader Card */}
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <Upload className="w-5 h-5 text-green-600" />
              Upload New Materials
            </h3>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-200 rounded-3xl p-12 flex flex-col items-center justify-center hover:border-green-400 hover:bg-green-50 transition-all cursor-pointer group"
            >
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.ppt,.pptx"
              />
              {isUploading ? (
                <div className="w-full max-w-xs space-y-4 text-center">
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="bg-green-500 h-full"
                    />
                  </div>
                  <p className="text-sm font-bold text-green-600">Uploading... {uploadProgress}%</p>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Plus className="w-8 h-8 text-gray-400 group-hover:text-green-600" />
                  </div>
                  <p className="text-gray-900 font-bold mb-1">Click to upload or drag and drop</p>
                  <p className="text-gray-500 text-sm">PDF, DOCX, PPTX (Max 20MB)</p>
                </>
              )}
            </div>
          </div>

          {/* Materials List */}
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-3">
                <FileText className="w-5 h-5 text-green-600" />
                Recent Materials
              </h3>
              <span className="text-sm font-medium text-gray-400">{materials.length} Items</span>
            </div>
            
            <div className="space-y-4">
              {materials.map((m) => (
                <div key={m.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-50 hover:border-green-100 hover:bg-green-50/30 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white border border-gray-100 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{m.name}</p>
                      <p className="text-xs text-gray-400">{m.uploadDate} • {m.type.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => toggleBranding(m.id)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                        m.branded 
                          ? "bg-green-100 text-green-700" 
                          : "bg-gray-100 text-gray-600 hover:bg-green-600 hover:text-white"
                      )}
                    >
                      <Sparkles className="w-4 h-4" />
                      {m.branded ? "Branded" : "Add Brand"}
                    </button>
                    <button 
                      onClick={() => deleteMaterial(m.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Settings / Branding Preview */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <Settings className="w-5 h-5 text-green-600" />
              Branding Settings
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 ml-1">Brand Name / Watermark</label>
                <input 
                  type="text" 
                  defaultValue="Arunkumar Tutorials"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 ml-1">Brand Logo</label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
                    <ImageIcon className="text-gray-300 w-8 h-8" />
                  </div>
                  <button className="text-sm font-bold text-green-600 hover:underline">Change Logo</button>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-50">
                <p className="text-sm font-bold text-gray-700">Preview Styles</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 border-2 border-green-600 rounded-xl bg-green-50/50 text-center text-xs font-bold text-green-700">Classic</div>
                  <div className="p-3 border-2 border-transparent bg-gray-50 rounded-xl text-center text-xs font-bold text-gray-400 hover:border-gray-200 cursor-pointer">Modern</div>
                  <div className="p-3 border-2 border-transparent bg-gray-50 rounded-xl text-center text-xs font-bold text-gray-400 hover:border-gray-200 cursor-pointer">Minimal</div>
                  <div className="p-3 border-2 border-transparent bg-gray-50 rounded-xl text-center text-xs font-bold text-gray-400 hover:border-gray-200 cursor-pointer">Bold</div>
                </div>
              </div>

              <button className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all">
                Save Global Settings
                <Check className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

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
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Mock submission since Firebase was declined
    setTimeout(() => setFormStatus('success'), 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] font-sans text-gray-900">
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <motion.div 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Navbar onDashboardClick={() => setView('dashboard')} />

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
                    <button onClick={() => setView('dashboard')} className="px-8 py-4 bg-green-600 text-white rounded-2xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200 active:scale-95">
                      Start Your Brand
                    </button>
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

            {/* Upload Materials Preview / CTA */}
            <section className="py-24 px-6 bg-gray-900 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-20 opacity-10">
                  <Upload className="w-96 h-96" />
              </div>
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
                <div className="flex-1">
                  <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Already have materials? <br /><span className="text-green-500 underline underline-offset-8">Upload & Brand</span> them instantly.</h2>
                  <div className="space-y-6 mb-10">
                    {[
                      "Drag & drop any PDF, DOCX or PPTX",
                      "Auto-apply your Logo & Watermark",
                      "Convert notes to professional MCQs",
                      "Export as distribution-ready PDFs"
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                          <Check className="w-4 h-4 text-green-400" />
                        </div>
                        <span className="text-lg text-gray-300 font-medium">{text}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setView('dashboard')} className="px-8 py-4 bg-green-600 text-white rounded-2xl font-bold text-lg hover:bg-green-700 transition-all shadow-xl hover:shadow-green-900 active:scale-95">
                    Explore Branding Console
                  </button>
                </div>
                <div className="flex-1 w-full max-w-md">
                   <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] space-y-6">
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                         <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
                            <FileText className="text-green-500 w-5 h-5" />
                         </div>
                         <div className="flex-1">
                            <div className="h-2 w-32 bg-white/20 rounded-full mb-2" />
                            <div className="h-1.5 w-20 bg-white/10 rounded-full" />
                         </div>
                         <Sparkles className="text-green-500 w-4 h-4" />
                      </div>
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                         <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                            <Layout className="text-blue-500 w-5 h-5" />
                         </div>
                         <div className="flex-1">
                            <div className="h-2 w-48 bg-white/20 rounded-full mb-2" />
                            <div className="h-1.5 w-16 bg-white/10 rounded-full" />
                         </div>
                         <div className="w-4 h-4 bg-white/20 rounded-full" />
                      </div>
                      <div className="pt-4 flex justify-between items-center text-sm font-bold">
                         <span className="text-gray-400">Processing...</span>
                         <span className="text-green-500">85%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                         <div className="h-full w-[85%] bg-green-500" />
                      </div>
                   </div>
                </div>
              </div>
            </section>

            {/* Benefits */}
            <section id="features" className="py-24 px-6 relative overflow-hidden bg-white">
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
          </motion.div>
        ) : (
          <BrandingDashboard onBack={() => setView('landing')} />
        )}
      </AnimatePresence>
    </div>
  );
}
