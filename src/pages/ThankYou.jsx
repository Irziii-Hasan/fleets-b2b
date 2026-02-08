import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Download, Map, TrendingUp, Users } from "lucide-react";
import Button from "../components/Button";

const reflectionItems = [
  { icon: <Users className="w-8 h-8" />, title: "Current Fleet Size", desc: "How many active vs. idle vehicles?" },
  { icon: <Map className="w-8 h-8" />, title: "Biggest Challenge", desc: "What's costing you the most time or money?" },
  { icon: <TrendingUp className="w-8 h-8" />, title: "Growth Goals", desc: "Where do you want to be in 6–12 months?" }
];

export default function ThankYou() {
  return (
    <div className="w-full bg-slate-50 min-h-screen py-20 flex items-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center p-5 bg-green-100 rounded-full mb-8 shadow-lg border border-green-200"
        >
          <CheckCircle2 className="h-16 w-16 text-green-600" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
        >
          Request Received!
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Thank you for reaching out to Fleetsmerica. A fleet specialist is reviewing your information and will contact you shortly to confirm your strategy call time.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl mb-12 relative overflow-hidden text-left max-w-3xl mx-auto"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z"/></svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-6 relative z-10">While you wait...</h3>
          <p className="text-lg text-slate-600 mb-8 relative z-10">
            Consider reflecting on these key areas so we can hit the ground running on our call:
          </p>
          
          <div className="grid sm:grid-cols-3 gap-6 relative z-10">
            {reflectionItems.map((item, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <div className="text-orange-600 mb-4">{item.icon}</div>
                <p className="font-semibold text-slate-900 mb-2">{item.title}</p>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-6"
        >
          <Link 
            to="/" 
            className="text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-2 transition-colors px-6 py-3 rounded-lg hover:bg-slate-100"
          >
            <ArrowLeft className="w-5 h-5" /> Return to Homepage
          </Link>
          
          <Button size="lg" className="gap-2">
            <Download className="w-5 h-5" />
            Download Free Growth Guide
          </Button>
        </motion.div>

      </div>
    </div>
  );
}
