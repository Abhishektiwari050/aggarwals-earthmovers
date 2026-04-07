import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      company: formData.get("company"),
      projectType: formData.get("projectType"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Info */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-primary text-ink font-bold px-4 py-1 rounded-full -rotate-2 border-2 border-ink text-sm uppercase mb-6">
                Get In Touch
              </div>
              <h1 className="font-headline text-5xl md:text-8xl uppercase tracking-tighter leading-[0.85] mb-8">
                Initialize<br/>Consultation
              </h1>
              <p className="font-sans text-xl md:text-2xl font-medium border-l-4 border-ink pl-6 mb-12 max-w-md">
                Our fleet is ready for deployment. Connect with us to discuss your infrastructure requirements.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-paper border-2 border-ink rounded-[12px] flex items-center justify-center hard-shadow-nav group-hover:bg-primary transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase text-ink/60 mb-1">Direct Line</div>
                    <div className="font-headline text-2xl uppercase">+91 99999 00000</div>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-paper border-2 border-ink rounded-[12px] flex items-center justify-center hard-shadow-nav group-hover:bg-primary transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase text-ink/60 mb-1">Email Archive</div>
                    <div className="font-headline text-2xl uppercase">ops@agarwalearth.com</div>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-paper border-2 border-ink rounded-[12px] flex items-center justify-center hard-shadow-nav group-hover:bg-primary transition-all">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase text-ink/60 mb-1">HQ Coordinates</div>
                    <div className="font-headline text-2xl uppercase">Industrial Zone A-12,<br/>New Delhi, India</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-paper border-4 border-ink p-8 md:p-12 rounded-[32px] hard-shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 -mr-16 -mt-16 rounded-full blur-3xl"></div>
              
              {status === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-24 h-24 bg-primary rounded-full border-4 border-ink flex items-center justify-center mb-8">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h2 className="font-headline text-4xl uppercase mb-4 text-ink">Transmission Received</h2>
                  <p className="font-sans text-xl font-medium max-w-xs mx-auto">Our logistics team will initialize contact within 24 operational hours.</p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="mt-8 bg-ink text-primary px-8 py-3 rounded-[12px] font-headline uppercase border-2 border-ink hover:bg-primary hover:text-ink transition-all"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="font-mono text-xs uppercase font-bold text-ink/70">Full Name</label>
                      <input 
                        required
                        id="name"
                        name="name"
                        type="text" 
                        placeholder="CODENAME / IDENTITY"
                        className="w-full bg-paper border-2 border-ink rounded-[12px] px-6 py-4 font-sans font-bold placeholder:text-ink/30 focus:outline-none focus:border-primary focus:bg-dots transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="font-mono text-xs uppercase font-bold text-ink/70">Organization</label>
                      <input 
                        required
                        id="company"
                        name="company"
                        type="text" 
                        placeholder="INDUSTRIAL UNIT"
                        className="w-full bg-paper border-2 border-ink rounded-[12px] px-6 py-4 font-sans font-bold placeholder:text-ink/30 focus:outline-none focus:border-primary focus:bg-dots transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="projectType" className="font-mono text-xs uppercase font-bold text-ink/70">Service Required</label>
                    <select 
                      id="projectType"
                      name="projectType"
                      className="w-full bg-paper border-2 border-ink rounded-[12px] px-6 py-4 font-sans font-bold focus:outline-none focus:border-primary appearance-none cursor-pointer"
                    >
                      <option>SITE EXCAVATION</option>
                      <option>STRUCTURAL DEMOLITION</option>
                      <option>BULK EARTHMOVING</option>
                      <option>HEAVY LOGISTICS</option>
                      <option>CONSULTATION</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="font-mono text-xs uppercase font-bold text-ink/70">Briefing Details</label>
                    <textarea 
                      required
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="DESCRIBE PROJECT SCOPE..."
                      className="w-full bg-paper border-2 border-ink rounded-[12px] px-6 py-4 font-sans font-bold placeholder:text-ink/30 focus:outline-none focus:border-primary focus:bg-dots transition-all resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={status === "submitting"}
                    className="group w-full bg-ink text-primary py-5 rounded-[16px] border-2 border-ink font-headline text-2xl uppercase hard-shadow hover:translate-x-[4px] hover:translate-y-[4px] hover:hard-shadow-none transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                  >
                    {status === "submitting" ? "Processing..." : (
                      <>
                        Initialize Deployment <Send className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
