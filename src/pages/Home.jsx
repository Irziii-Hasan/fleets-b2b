import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Car, Cog, Globe, Map, ShieldCheck, TrendingUp, Users } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import FeatureCard from "../components/FeatureCard";
import Button from "../components/Button";

const growFeatures = [
  { title: "Increase vehicle utilization", icon: <TrendingUp className="h-6 w-6" />, desc: "Keep your cars booked more often with smart pricing and better marketing." },
  { title: "Track revenue per vehicle", icon: <BarChart3 className="h-6 w-6" />, desc: "Know exactly which cars are making money and which are costing you." },
  { title: "Reduce reliance on marketplaces", icon: <ShieldCheck className="h-6 w-6" />, desc: "Stop paying 20-30% fees and take control of your customer base." },
  { title: "Build direct booking channels", icon: <Globe className="h-6 w-6" />, desc: "Get your own high-converting website to take direct reservations." },
  { title: "Automate operations", icon: <Cog className="h-6 w-6" />, desc: "Streamline rental agreements, ID verification, and payments." },
  { title: "Scale profitably", icon: <Users className="h-6 w-6" />, desc: "Add more cars without adding more stress or administrative overhead." }
];

const audienceItems = [
  { title: "Turo Hosts", icon: <Car className="h-6 w-6" />, desc: "Scale beyond the platform and build your own brand." },
  { title: "Independent Car Rental Agencies", icon: <Map className="h-6 w-6" />, desc: "Modernize operations and compete with the giants." },
  { title: "Growing Fleet Owners", icon: <TrendingUp className="h-6 w-6" />, desc: "Streamline management across multiple vehicles and locations." }
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80" 
            alt="Fleet of cars" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Run Your Fleet Smarter.<br />
              <span className="text-orange-500">Make More Money.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Fleetsmerica helps U.S. car rental agencies and Turo hosts manage operations, increase revenue per vehicle, and scale profitably using fleet software, automation, and growth services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  Book a Free Strategy Call
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20">
                  See How Fleetsmerica Works
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - Problem/Solution */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Why Fleet Owners Choose Fleetsmerica"
            subtitle="Most fleet owners don't have a demand problem—they have a systems problem."
          />

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-red-50 p-10 rounded-3xl border border-red-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-red-100 p-3 rounded-2xl">
                  <span className="text-2xl font-bold text-red-600">✕</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">The Problem</h3>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed">
                Disconnected tools, manual workflows, high platform fees, and poor visibility quietly reduce profits every month.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-green-50 p-10 rounded-3xl border border-green-100 relative"
            >
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 hidden md:block">
                <div className="bg-white p-2 rounded-full shadow-lg border border-slate-100">
                  <ArrowRight className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-green-100 p-3 rounded-2xl text-green-600">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">The Solution</h3>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed">
                Fleetsmerica solves that by combining fleet management software, marketing, website & app development, and automation services into a single, easy-to-use platform.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionHeader 
                title="Who We Work With"
                subtitle="We work exclusively with professionals who want more control, more profit, and less stress."
                className="!text-left !items-start"
              />
              
              <div className="space-y-6 mb-10">
                {audienceItems.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-white transition-colors"
                  >
                    <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm inline-block"
              >
                <p className="text-slate-800 font-medium mb-3">Is Fleetsmerica right for your fleet?</p>
                <Link to="/contact" className="text-orange-600 font-semibold hover:text-orange-700 flex items-center gap-2 transition-colors">
                  Book a free strategy call <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-orange-600 rounded-3xl transform translate-x-4 translate-y-4 opacity-10" />
              <img 
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80" 
                alt="Business owner" 
                className="rounded-3xl shadow-2xl relative z-10 w-full object-cover aspect-square lg:aspect-[4/5]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="How We Help You Grow"
            subtitle="Everything you need to transform your fleet from a side hustle into a scalable business."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {growFeatures.map((feature, i) => (
              <FeatureCard
                key={i}
                icon={feature.icon}
                title={feature.title}
                description={feature.desc}
                index={i}
              />
            ))}
          </div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 text-center bg-slate-900 rounded-3xl p-12 md:p-16 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 opacity-5">
              <Car className="w-96 h-96" />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Your fleet already has potential. We help you unlock it.</h3>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Stop leaving money on the table. Discover how our system can transform your rental business today.
              </p>
              <Link to="/contact">
                <Button size="lg" className="gap-2">
                  Book Your Free Strategy Call
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
