import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BarChart2, CheckCircle2, DollarSign, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import BenefitItem from "../components/BenefitItem";
import Button from "../components/Button";

const challenges = [
  "Low vehicle utilization leaving cars sitting idle",
  "High marketplace fees eating 20-30% of your revenue",
  "Manual workflows causing costly administrative errors",
  "Poor visibility into actual per-vehicle revenue",
  "Weak online presence leading to zero direct bookings"
];

const solutions = [
  "Maximize fleet utilization through smart marketing",
  "Build direct booking channels to keep 100% of revenue",
  "Reduce dependency on expensive third-party platforms",
  "Automate operations and agreements to save hours",
  "Marketing campaigns that convert visitors into paying customers"
];

const profitLevers = [
  { title: "Revenue Growth", icon: <TrendingUp className="h-8 w-8" />, desc: "More bookings, better pricing, and higher customer retention rates.", color: "text-blue-600", bg: "bg-blue-50" },
  { title: "Cost Control", icon: <ShieldCheck className="h-8 w-8" />, desc: "Lower platform fees, reduced manual errors, and streamlined overhead.", color: "text-red-600", bg: "bg-red-50" },
  { title: "Operational Efficiency", icon: <Zap className="h-8 w-8" />, desc: "Automated agreements, ID & insurance verification, and fast processing.", color: "text-yellow-600", bg: "bg-yellow-50" },
  { title: "Marketing ROI", icon: <BarChart2 className="h-8 w-8" />, desc: "Targeted campaigns driving real bookings, tracked down to the dollar.", color: "text-green-600", bg: "bg-green-50" }
];

const targetAudience = [
  "Want complete control over their daily operations",
  "Focus relentlessly on profitability and steady growth",
  "Plan to scale their fleet aggressively long-term"
];

export default function Profit() {
  return (
    <div className="w-full">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-green-900/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center p-4 bg-green-500/20 rounded-2xl mb-6">
              <DollarSign className="h-10 w-10 text-green-400" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Make More Money From the Fleet You Already Own</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              You don't need more cars—you need better systems, visibility, and marketing. Fleetsmerica helps fleet owners increase profit per vehicle and reduce losses from inefficiency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Challenge vs Solution */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Profit Challenges */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-3xl border border-red-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-red-500" />
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <span className="bg-red-100 text-red-600 p-2 rounded-xl">❌</span>
                Profit Challenges We Solve
              </h3>
              <ul className="space-y-5">
                {challenges.map((item, i) => (
                  <BenefitItem key={i} text={item} positive={false} index={i} />
                ))}
              </ul>
            </motion.div>

            {/* How Fleetsmerica Increases Profit */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-10 rounded-3xl border border-green-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-green-500" />
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <span className="bg-green-100 text-green-600 p-2 rounded-xl"><TrendingUp className="h-6 w-6" /></span>
                How Fleetsmerica Increases Profit
              </h3>
              <ul className="space-y-5">
                {solutions.map((item, i) => (
                  <BenefitItem key={i} text={item} positive={true} index={i} />
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Key Profit Levers */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Key Profit Levers"
            subtitle="We focus on the four pillars that actually move the needle for your business's bottom line."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {profitLevers.map((lever, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center flex flex-col items-center hover:shadow-xl transition-shadow group"
              >
                <div className={`${lever.bg} ${lever.color} p-4 rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                  {lever.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{lever.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{lever.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target & CTA */}
      <section className="py-24 bg-orange-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
          </svg>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-10">Who This Is For</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-16 text-left">
              {targetAudience.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="bg-orange-700/50 p-6 rounded-xl border border-orange-500 flex items-start gap-4 hover:bg-orange-700/70 transition-colors"
                >
                  <CheckCircle2 className="w-6 h-6 text-orange-300 flex-shrink-0" />
                  <span className="font-medium text-orange-50">{item}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white text-slate-900 p-10 rounded-3xl shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-4">Your fleet already has potential. We help you unlock it.</h3>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                Ready to stop leaving money on the table? Schedule a call with our fleet growth experts today.
              </p>
              <Link to="/contact">
                <Button size="lg" className="gap-2">
                  Book a Free Strategy Call
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
