import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { contactUs } from '@/service/serviceApi.js';
import { Send, User, Mail, Phone, Gift, Package, BookOpen, Utensils, Shirt, Loader2 } from 'lucide-react';
import BackButton from '@/components/ui/BackButton';

const InKindDonationPage = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    items: '',
    message: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.items) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const submissionData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `In-Kind Donation Inquiry from ${formData.name}`,
        message: `Items to donate: ${formData.items}\n\nAdditional message: ${formData.message || 'N/A'}`,
        inquiry_type: 'in-kind-donation'
      };
      
      await contactUs(submissionData);

      toast({
        title: `✅ Thank You, ${formData.name}!`,
        description: "Your in-kind donation inquiry has been sent. We will contact you shortly to coordinate.",
      });

      setFormData({ name: '', email: '', phone: '', items: '', message: '' });
    } catch (err) {
      toast({
        title: "❌ Failed to send inquiry.",
        description: err.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const neededItems = [
    { icon: BookOpen, text: 'School Supplies & Books' },
    { icon: Utensils, text: 'Non-perishable Food Items' },
    { icon: Shirt, text: 'Clothing & Shoes (New or Gently Used)' },
    { icon: Package, text: 'Office & Program Equipment' },
  ];

  return (
    <>
      <Helmet>
        <title>In-Kind Donations - Dzikwa Trust</title>
        <meta name="description" content="Support Dzikwa Trust by donating goods and materials. Your in-kind contributions directly help our programs and the communities we serve." />
      </Helmet>

      <section className="relative py-32 bg-gradient-to-r from-blue-500 to-primary-custom overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <BackButton label="Back to Donations" className="text-white hover:text-white/80 hover:bg-white/10 mb-6 mx-auto" />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            In-Kind Donations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Your material contributions provide essential resources that empower our communities directly.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-custom mb-6">What We Need</h2>
              <p className="text-lg text-gray-600 mb-8">
                Your generous donations of goods and materials are vital to the success of our programs. Below is a list of items we are currently in most need of.
              </p>
              <div className="space-y-4">
                {neededItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center bg-white p-4 rounded-lg shadow-sm"
                  >
                    <item.icon className="w-8 h-8 text-primary-custom mr-4" />
                    <span className="text-lg font-semibold text-dark-custom">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 md:p-12 rounded-xl shadow-2xl"
            >
              <h2 className="text-3xl font-bold text-dark-custom mb-2 text-center">Arrange Your Donation</h2>
              <p className="text-center text-gray-600 mb-8">Please fill out the form below to let us know what you'd like to donate.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-dark-custom mb-2">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} placeholder="Your Name" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-custom" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark-custom mb-2">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} placeholder="your.email@example.com" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-custom" required />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-dark-custom mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="tel" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} placeholder="Your Phone Number (Optional)" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-custom" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-dark-custom mb-2">Description of Items *</label>
                  <div className="relative">
                    <Gift className="absolute left-3 top-4 w-5 h-5 text-gray-400" />
                    <textarea value={formData.items} onChange={(e) => handleInputChange('items', e.target.value)} placeholder="e.g., 2 boxes of children's books, 1 laptop" rows={4} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-custom resize-none" required />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-dark-custom mb-2">Additional Message</label>
                  <textarea value={formData.message} onChange={(e) => handleInputChange('message', e.target.value)} placeholder="Any additional details or questions (optional)" rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-custom resize-none" />
                </div>

                <div className="text-center">
                  <Button type="submit" size="lg" disabled={loading} className="bg-primary-custom hover:bg-primary-hover text-white py-3 text-lg font-semibold rounded-full w-full md:w-auto px-12">
                    {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Send className="mr-2 w-5 h-5" />}
                    {loading ? 'Submitting...' : 'Submit Donation Inquiry'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InKindDonationPage;