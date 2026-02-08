import { motion } from "framer-motion";
import { cn } from "../utils/cn";



export default function SectionHeader({ 
  title, 
  subtitle, 
  centered = true, 
  className,
  light = false 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        centered && "text-center",
        "mb-12 md:mb-16",
        className
      )}
    >
      <h2 className={cn(
        "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6",
        light ? "text-white" : "text-slate-900"
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "text-lg md:text-xl leading-relaxed max-w-3xl",
          centered && "mx-auto",
          light ? "text-slate-300" : "text-slate-600"
        )}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
