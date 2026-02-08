import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../utils/cn";



export default function PricingCard({
  name,
  price,
  period,
  bestFor,
  whyItWorks,
  features,
  recommended = false,
  index = 0
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "bg-white rounded-3xl p-8 lg:p-10 border shadow-lg relative flex flex-col h-full transition-all duration-300 hover:shadow-xl",
        recommended 
          ? "border-orange-500 shadow-orange-900/10 ring-2 ring-orange-500/20 transform lg:-translate-y-4 scale-100 lg:scale-105" 
          : "border-slate-200 hover:border-orange-200"
      )}
    >
      {recommended && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <span className="bg-orange-600 text-white text-sm font-bold uppercase tracking-wider py-2 px-5 rounded-full flex items-center gap-2 shadow-lg animate-pulse">
            <Star className="w-4 h-4 fill-current" /> Most Popular
          </span>
        </div>
      )}
      
      <h3 className="text-2xl font-bold text-slate-900 mb-2">{name}</h3>
      <p className="text-sm font-medium text-slate-500 mb-6 h-12">{bestFor}</p>
      
      <div className="mb-8 flex items-baseline gap-1">
        <span className="text-5xl font-extrabold text-slate-900">{price}</span>
        <span className="text-lg text-slate-500 font-medium">{period}</span>
      </div>

      <Link 
        to="/contact" 
        className={cn(
          "w-full text-center py-4 px-6 rounded-xl font-bold text-lg transition-all mb-8 shadow-lg hover:shadow-xl",
          recommended
            ? "bg-orange-600 hover:bg-orange-700 text-white hover:scale-[1.02]"
            : "bg-slate-100 hover:bg-slate-200 text-slate-900"
        )}
      >
        Get Started
      </Link>

      <div className="flex-grow">
        <p className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">What's Included</p>
        <ul className="space-y-4">
          {features.map((feature, j) => (
            <li key={j} className="flex items-start gap-3">
              <Check className={cn(
                "h-5 w-5 mt-0.5 flex-shrink-0",
                j === 0 && name !== "Starter Package" ? "text-slate-300" : "text-green-500"
              )} />
              <span className={cn(
                "text-slate-700",
                j === 0 && name !== "Starter Package" ? "font-semibold italic" : ""
              )}>
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="mt-8 pt-8 border-t border-slate-100">
        <p className="text-sm text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700 not-italic">Why it works:</span> {whyItWorks}
        </p>
      </div>
    </motion.div>
  );
}
