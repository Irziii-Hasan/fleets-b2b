import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { cn } from "../utils/cn";



export default function BenefitItem({ text, positive = true, index = 0 }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: positive ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="flex items-start gap-4"
    >
      <div className={cn(
        "mt-1 p-1.5 rounded-full flex-shrink-0",
        positive ? "bg-green-50 text-green-500" : "bg-red-50 text-red-500"
      )}>
        {positive ? (
          <Check className="w-4 h-4" />
        ) : (
          <X className="w-4 h-4" />
        )}
      </div>
      <span className={cn(
        "text-lg",
        positive ? "text-slate-700 font-medium" : "text-slate-600"
      )}>
        {text}
      </span>
    </motion.li>
  );
}
