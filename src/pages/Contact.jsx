import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, Linkedin, Twitter } from 'lucide-react';
import SEO from '../components/SEO';

const Contact = () => {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Thakur Capital Advisors LLP",
      "telephone": "+91-9960282824",
      "email": "tushar.thakur@thakurcapitaladvisors.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Office 103, First Floor, One Mall, Aundh-Ravet BRTS Road",
        "addressLocality": "Ravet",
        "postalCode": "412101",
        "addressRegion": "Maharashtra",
        "addressCountry": "IN"
      }
    }
  };

  return (
    <>
      <SEO 
        title="Contact Us | Request Consultation" 
        description="Get in touch with Thakur Capital Advisors LLP in Pune for strategic financial advisory. Phone: +91-9960282824. Email: tushar.thakur@thakurcapitaladvisors.com"
        schema={contactSchema}
      />

      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight"
          >
            The <span className="text-gold">Next Step</span> in Your Growth
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg italic">
            Connect with our advisory board to discuss your capital requirements and strategic objectives.
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-3xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-navy mb-8 font-serif">Reach Our Experts</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-accent text-gold rounded-full flex items-center justify-center shrink-0 border border-gold/20">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy/50 uppercase tracking-widest mb-1">Call Us</p>
                    <p className="text-xl font-bold text-navy">+91-9960282824</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-accent text-gold rounded-full flex items-center justify-center shrink-0 border border-gold/20">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy/50 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-xl font-bold text-navy break-all lg:break-normal">tushar.thakur@thakurcapitaladvisors.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-accent text-gold rounded-full flex items-center justify-center shrink-0 border border-gold/20">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy/50 uppercase tracking-widest mb-1">Our Headquarters</p>
                    <p className="text-xl font-bold text-navy">Office 103, First Floor, One Mall, Aundh-Ravet BRTS Road, Ravet - 412101</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-navy text-white rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl" />
                <h3 className="text-xl font-bold mb-4 font-serif italic text-gold">Follow Our Insights</h3>
                <div className="flex space-x-4">
                    <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold/20 transition-colors"><Linkedin size={22} className="text-gold" /></a>
                    <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold/20 transition-colors"><Twitter size={22} className="text-gold" /></a>
                    <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold/20 transition-colors"><MessageSquare size={22} className="text-gold" /></a>
                </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contact;
