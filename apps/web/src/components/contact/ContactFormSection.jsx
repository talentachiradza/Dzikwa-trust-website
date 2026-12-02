import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { contactUs } from '@/service/serviceApi.js';

const ContactFormSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiry_type: 'general'
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await contactUs(formData);
      toast({
        title: "Message Sent!",
        description: "We have received your message and will contact you shortly.",
        className: "bg-green-600 text-white"
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', inquiry_type: 'general' });
    } catch (err) {
      console.error(err);
      toast({ title: "Sending Failed", description: "Please try again later or email us directly.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
              <input type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-custom outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email *</label>
              <input type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-custom outline-none" required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
              <input type="tel" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-custom outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Inquiry Type</label>
              <select value={formData.inquiry_type} onChange={(e) => handleInputChange('inquiry_type', e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-custom outline-none">
                <option value="general">General Inquiry</option>
                <option value="volunteer">Volunteering</option>
                <option value="donation">Donation</option>
                <option value="partnership">Partnership</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Message *</label>
            <textarea value={formData.message} onChange={(e) => handleInputChange('message', e.target.value)} rows={5} className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-custom outline-none resize-none" required />
          </div>
          <Button type="submit" size="lg" disabled={loading} className="w-full bg-primary-custom hover:bg-primary-custom/90 text-white font-bold py-4">
            {loading ? 'Sending...' : 'Send Message'} <Send className="ml-2 w-4 h-4" />
          </Button>
      </form>
    </motion.div>
  );
};

export default ContactFormSection;