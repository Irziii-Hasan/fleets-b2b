import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Phone, CalendarDays, Clock, Loader2 } from "lucide-react";
import Button from "../components/Button";

export default function Contact() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.target;
    const formData = new FormData(form);

    try {
      // Using FormSubmit's AJAX endpoint to send the email without leaving the page
      await fetch("https://formsubmit.co/ajax/irzihasanlaptop@gmail.com", {
        method: "POST",
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });
      navigate("/thank-you");
    } catch (error) {
      console.error("Error submitting form:", error);
      // Fallback navigation in case of an issue
      navigate("/thank-you");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Book Your Free Strategy Call</h1>
          <p className="text-xl text-slate-600">
            Let's discuss your fleet, your challenges, and how Fleetsmerica can help you scale profitably.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="order-2 lg:order-1 space-y-10"
          >
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Expect</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our strategy calls are 100% free and no-obligation. We'll spend 30 minutes learning about your current operations and identifying immediate opportunities for profit growth.
              </p>
              <ul className="space-y-4">
                {[
                  "A complete audit of your current systems",
                  "Identify hidden profit leaks in your fleet",
                  "Actionable steps to increase direct bookings",
                  "A custom roadmap for scaling your operations"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="bg-orange-100 p-1 rounded-full text-orange-600 mt-0.5">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Get In Touch Directly</h3>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-100 p-3 rounded-full text-slate-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Email Us</p>
                    <p className="text-slate-900 font-semibold">hello@fleetsmerica.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-slate-100 p-3 rounded-full text-slate-600">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Call Us</p>
                    <p className="text-slate-900 font-semibold">(555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="order-1 lg:order-2"
          >
            <div className="bg-white p-8 lg:p-10 rounded-3xl border border-slate-200 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-orange-600" />
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <input type="hidden" name="_subject" value="New Strategy Call Request from Fleetsmerica!" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      name="First_Name"
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-slate-50 focus:bg-white"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      name="Last_Name"
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-slate-50 focus:bg-white"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Work Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="Phone_Number"
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="(555) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="fleetSize" className="block text-sm font-medium text-slate-700 mb-2">Current Fleet Size</label>
                  <select 
                    id="fleetSize" 
                    name="Fleet_Size"
                    required 
                    defaultValue=""
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-slate-50 focus:bg-white"
                  >
                    <option value="" disabled>Select an option</option>
                    <option value="1-5">1-5 Vehicles</option>
                    <option value="6-15">6-15 Vehicles</option>
                    <option value="16-50">16-50 Vehicles</option>
                    <option value="51+">51+ Vehicles</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="goals" className="block text-sm font-medium text-slate-700 mb-2">What is your biggest operational challenge?</label>
                  <textarea 
                    id="goals" 
                    name="Biggest_Challenge"
                    rows={4} 
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                    placeholder="Tell us briefly about your current operations..."
                  ></textarea>
                </div>

                <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <CalendarDays className="w-5 h-5" />
                  )}
                  {isSubmitting ? "Sending Request..." : "Request Call Time"}
                </Button>
                
                <p className="text-center text-sm text-slate-500 mt-4 flex items-center justify-center gap-1">
                  <Clock className="w-4 h-4" /> Usually respond within 24 hours
                </p>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
