import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, HeartHandshake, Lightbulb, Target, CheckCircle2 } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import FeatureCard from "../components/FeatureCard";
import Button from "../components/Button";

const philosophies = [
  { 
    title: "Own Your Data", 
    icon: <Lightbulb className="h-8 w-8" />, 
    desc: "Stop letting third-party platforms hold your customer information hostage. Keep every email, phone number, and preference." 
  },
  { 
    title: "Own Your Customers", 
    icon: <HeartHandshake className="h-8 w-8" />, 
    desc: "Build direct relationships that lead to repeat bookings, 5-star reviews, and brand loyalty that competitors can't touch." 
  },
  { 
    title: "Own Your Growth", 
    icon: <Target className="h-8 w-8" />, 
    desc: "Control your pricing, availability, and marketing channels so your profit margins scale as your fleet expands." 
  }
];

const differences = [
  "Focused on profit, not just features",
  "Software + services integrated into one platform",
  "Built specifically for U.S. Turo hosts and car rental agencies",
  "Clear reporting and actionable insights that drive revenue",
  "Hands-on support from fleet industry experts"
];

export default function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-orange-900/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">About Fleetsmerica</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We are on a mission to empower fleet owners to operate smarter, earn more, and scale sustainably.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Our Story</h2>
              <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                <p>
                  Fleetsmerica was founded with a single goal: to help fleet owners take control of their business and grow profitably.
                </p>
                <p>
                  We looked at the car rental and Turo hosting industry and saw too many hard-working operators losing money. Why? Because of disconnected systems, manual workflows, and outrageous platform fees eating into their margins.
                </p>
                <p>
                  We knew there had to be a better way. We built Fleetsmerica to be the all-in-one partner for fleet operators—combining powerful software with expert growth services to eliminate the headaches and maximize the profits.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-slate-100 rounded-3xl transform -translate-x-4 -translate-y-4" />
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80" 
                alt="Team working" 
                className="rounded-3xl shadow-xl relative z-10 w-full object-cover aspect-video lg:aspect-square"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Our Philosophy"
            subtitle="We believe fleet businesses only truly succeed when they have complete ownership over their assets and audience."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {philosophies.map((principle, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <FeatureCard
                  icon={principle.icon}
                  title={principle.title}
                  description={principle.desc}
                  className="h-full text-center"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We're Different */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1 relative"
            >
              <div className="absolute inset-0 bg-orange-600 rounded-3xl transform translate-x-4 translate-y-4 opacity-10" />
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80" 
                alt="Business metrics" 
                className="rounded-3xl shadow-xl relative z-10 w-full object-cover aspect-square"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">How We're Different</h2>
              <p className="text-xl text-slate-600 mb-10">
                We aren't just another software company. We are a growth partner for your fleet business.
              </p>
              <ul className="space-y-5 mb-10">
                {differences.map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-slate-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
              
              <Link to="/contact">
                <Button size="lg" className="gap-2">
                  Work With Us Today
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
