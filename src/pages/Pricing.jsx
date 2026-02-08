import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import PricingCard from "../components/PricingCard";
import Button from "../components/Button";

const packages = [
  {
    name: "Starter Package",
    price: "$299",
    period: "/month",
    bestFor: "Best for New Turo Hosts & Small Fleets (1–10 vehicles)",
    whyItWorks: "Perfect for new or small fleets to get systems in place, start tracking profits, and build credibility online.",
    features: [
      "Full fleet management system (Coming Soon)",
      "Smooth payments & automated agreements (Coming Soon)",
      "ID & insurance verification (Coming Soon)",
      "Turo sync integration (Coming Soon)",
      "Free website (mobile-friendly & SEO-ready)",
      "Google Business Profile setup",
      "Email support & onboarding guidance"
    ],
    recommended: false,
  },
  {
    name: "Growth Package",
    price: "$599",
    period: "/month",
    bestFor: "Best for Growing Rental Agencies & Mid-Sized Fleets (10–50 vehicles)",
    whyItWorks: "Ideal for fleets ready to increase bookings, capture direct revenue, and automate workflows for consistent growth.",
    features: [
      "Everything in Starter, plus:",
      "Conversion-focused website enhancements",
      "Paid ads setup & management (Meta + Google)",
      "Lead capture and retargeting funnels",
      "Monthly performance reports & insights",
      "Priority email + chat support"
    ],
    recommended: true,
  },
  {
    name: "Scale Package",
    price: "$999",
    period: "/month",
    bestFor: "Best for Established or Multi-Location Fleets (50+ vehicles)",
    whyItWorks: "Designed for fleets ready to scale profitably, reduce operational headaches, and maximize ROI across multiple channels.",
    features: [
      "Everything in Growth, plus:",
      "Advanced dashboards & fleet performance analytics",
      "Website development and technical SEO for operations",
      "Multi-location marketing campaigns",
      "Dedicated account manager & hands-on strategy support",
      "Ongoing optimization of bookings, pricing, and utilization"
    ],
    recommended: false,
  }
];

const addons = [
  { name: "Additional custom apps", price: "Starting $499", type: "one-time" },
  { name: "Extra marketing budget management", price: "Starting $199", type: "/month" },
  { name: "Priority support & onboarding coaching", price: "$149", type: "/month" }
];

export default function Pricing() {
  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white pt-24 pb-40 lg:pt-32 lg:pb-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-orange-900/30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Transparent, Competitive Packages</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Designed to scale your fleet profitably. All packages include a free custom website ($1,000 value) to help your fleet start earning more from day one.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="-mt-28 lg:-mt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <PricingCard
                key={i}
                {...pkg}
                index={i}
              />
            ))}
          </div>

          {/* Add-ons Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-24 max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Optional Add-Ons</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {addons.map((addon, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
                  <div className="bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Plus className="h-6 w-6 text-orange-600" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{addon.name}</h4>
                  <div className="mt-auto">
                    <span className="font-bold text-orange-600 text-lg">{addon.price}</span>
                    <span className="text-sm text-slate-500"> {addon.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Bottom CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-24 text-center max-w-3xl mx-auto pb-10"
          >
             <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to Scale Your Fleet?</h2>
             <p className="text-xl text-slate-600 mb-8">
               Not sure which package is right for you? Book a free strategy call and we'll help you decide based on your specific goals and fleet size.
             </p>
             <Link to="/contact">
               <Button size="lg" className="gap-2">
                 Book Your Free Strategy Call
                 <ArrowRight className="h-5 w-5" />
               </Button>
             </Link>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
