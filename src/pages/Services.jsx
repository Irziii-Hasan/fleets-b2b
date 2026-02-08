import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, Globe, LineChart, MapPin, Search, TrendingUp, Users, BadgeCheck } from "lucide-react";
import Button from "../components/Button";

const fleetFeatures = [
  { title: "Smooth Payments", icon: "💳", desc: "Secure, automated, and transparent." },
  { title: "ID Verification", icon: "🆔", desc: "Reduce fraud and approve renters fast." },
  { title: "Insurance Checks", icon: "🛡️", desc: "Protect your fleet and reduce disputes." },
  { title: "Rental Agreements", icon: "📄", desc: "Digital, consistent, and error-free." },
  { title: "Turo Sync", icon: "🔄", desc: "Sync data automatically with Turo." },
  { title: "Free Website", icon: "🌐", desc: "Mobile-friendly & conversion-focused." }
];

const marketingServices = [
  { title: "Paid Advertising", icon: <TrendingUp className="h-6 w-6" />, desc: "Targeted campaigns on Meta and Google that put your cars in front of people actively looking to rent." },
  { title: "Lead Generation Funnels", icon: <Users className="h-6 w-6" />, desc: "Capture interested renters and convert them into long-term loyal customers." },
  { title: "Retargeting & Optimization", icon: <LineChart className="h-6 w-6" />, desc: "Bring back visitors who didn't book the first time and improve your conversion rates." },
  { title: "ROI-Focused Reporting", icon: <Search className="h-6 w-6" />, desc: "Transparent, easy-to-understand dashboards showing exactly how much revenue your marketing is generating." }
];

export default function Services() {
  return (
    <div className="w-full">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-orange-900/30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Our Services</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              A comprehensive suite of tools and marketing services designed to generate real bookings and maximize your fleet's profitability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fleet Management System (Coming Soon) */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="inline-block bg-orange-100 text-orange-700 font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-wider">
                  Core Software
                </div>
                <div className="inline-block bg-slate-900 text-white font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-wider animate-pulse">
                  Coming Soon
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Fleet Management System</h2>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                Our all-in-one system will cover everything a fleet needs to operate smoothly, increase profit, save time, and reduce errors. Get ready for the ultimate fleet management experience.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 opacity-70">
                {fleetFeatures.map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="text-slate-400 mt-0.5">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{feature.title}</h4>
                      <p className="text-sm text-slate-500">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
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
              <div className="relative z-10 rounded-3xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80" 
                  alt="Dashboard Preview" 
                  className="w-full object-cover aspect-square opacity-40 blur-[2px] transition-all duration-500 group-hover:blur-sm"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 p-6 text-center">
                  <BadgeCheck className="h-16 w-16 text-white mb-4 drop-shadow-lg" />
                  <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">In Development</h3>
                  <p className="text-white text-lg font-medium drop-shadow-lg">Join the waitlist to get early access</p>
                  <Link to="/contact" className="mt-6 inline-block bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-xl hover:bg-orange-700 transition-colors">
                    Join Waitlist
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marketing Services */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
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
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80" 
                alt="Marketing analytics" 
                className="rounded-3xl shadow-xl relative z-10 w-full object-cover aspect-square lg:aspect-[4/3]"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-block bg-green-100 text-green-700 font-bold px-4 py-1.5 rounded-full text-sm mb-6 uppercase tracking-wider">
                Growth Solutions
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Fleet Marketing Services</h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Marketing designed to generate real bookings, not vanity metrics. Stop guessing what works and start seeing a return on your investment.
              </p>
              
              <ul className="space-y-5">
                {marketingServices.map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="bg-orange-50 text-orange-600 p-3 rounded-xl self-start">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Website & Google Business */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Website & App Development */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-slate-50 p-10 rounded-3xl border border-slate-200 hover:shadow-xl transition-shadow"
            >
              <div className="bg-slate-900 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Website & App Development</h3>
              <p className="text-slate-600 mb-8">
                Custom digital platforms built specifically for the car rental industry to drive direct bookings.
              </p>
              <ul className="space-y-4">
                {[
                  "Websites focused on bookings",
                  "Mobile-friendly & SEO-optimized",
                  "Apps for fleet operations and customers",
                  "Included free in all packages ($1,000 value)"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-orange-600" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Google Business Setup */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-slate-50 p-10 rounded-3xl border border-slate-200 hover:shadow-xl transition-shadow"
            >
              <div className="bg-slate-900 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Google Business Setup</h3>
              <p className="text-slate-600 mb-8">
                Dominate your local market and capture high-intent search traffic in your area.
              </p>
              <ul className="space-y-4">
                {[
                  "Profile setup & complete optimization",
                  "Local search visibility enhancement",
                  "Automated review management strategy",
                  "Multi-location map support and tracking"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-orange-600" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

{/* The previous coming soon section was removed to prevent duplication */}

      {/* CTA */}
      <section className="py-24 bg-orange-600 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-orange-600 to-orange-700" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">See How Our Services Can Grow Your Fleet</h2>
            <p className="text-xl text-orange-100 mb-10">
              Stop juggling a dozen different tools. Let us handle the systems and marketing while you focus on scaling your inventory.
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="gap-2 bg-white text-orange-600 hover:bg-slate-50 shadow-2xl">
                Book a Strategy Call Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
