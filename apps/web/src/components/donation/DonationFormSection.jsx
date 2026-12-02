import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, GraduationCap, Shield, TreePine, Award, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const DonationFormSection = () => {
  const { toast } = useToast();
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({ name: '', email: '' });

  const tiers = [
    { amount: 25, title: 'Supporter', icon: Heart, desc: 'School supplies for 1 child' },
    { amount: 50, title: 'Advocate', icon: Users, desc: 'Meals for 5 children' },
    { amount: 100, title: 'Champion', icon: GraduationCap, desc: '1 month education support' },
    { amount: 250, title: 'Guardian', icon: Shield, desc: 'Healthcare for 10 families' },
    { amount: 500, title: 'Patron', icon: TreePine, desc: 'Plant 100 trees' },
    { amount: 1000, title: 'Benefactor', icon: Award, desc: 'Full program sponsorship' }
  ];

  const handleDonate = () => {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
    if (!amount || amount <= 0) {
      toast({ title: "Invalid Amount", description: "Please enter a valid donation amount.", variant: "destructive" });
      return;
    }
    if (!donorInfo.name || !donorInfo.email) {
      toast({ title: "Details Required", description: "Please enter your name and email.", variant: "destructive" });
      return;
    }
    
    // Redirect to Paynow
    // In production, you might want to create a transaction record in DB first
    const paynowUrl = "https://www.paynow.co.zw/Payment/Link/?q=c2VhcmNoPWR6aWt3YXRydXN0JTQwYWZyaWNhb25saW5lLmNvLnp3JmFtb3VudD0xMC4wMCZyZWZlcmVuY2U9SU5WNjU2NzIzNDI0Jmw9MA==";
    window.location.href = paynowUrl;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
           <div className="text-center mb-10">
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Make a Donation</h2>
             <p className="text-gray-600">Choose an amount to support our mission.</p>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
             {tiers.map((tier) => {
               const Icon = tier.icon;
               const active = selectedAmount === tier.amount && !customAmount;
               return (
                 <motion.button
                   key={tier.amount}
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                   onClick={() => { setSelectedAmount(tier.amount); setCustomAmount(''); }}
                   className={`p-4 rounded-xl border-2 transition-all text-left relative ${active ? 'border-primary-custom bg-white shadow-md' : 'border-gray-200 bg-white/50 hover:border-primary-custom/50'}`}
                 >
                   {active && <Check className="absolute top-2 right-2 w-4 h-4 text-primary-custom" />}
                   <Icon className={`w-6 h-6 mb-2 ${active ? 'text-primary-custom' : 'text-gray-400'}`} />
                   <div className="font-bold text-xl">${tier.amount}</div>
                   <div className="text-xs text-gray-500 font-medium">{tier.title}</div>
                 </motion.button>
               );
             })}
           </div>

           <div className="mb-8">
             <label className="block font-semibold mb-2">Or enter custom amount:</label>
             <div className="relative">
               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
               <input 
                 type="number" 
                 value={customAmount} 
                 onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(0); }}
                 className="w-full pl-8 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-custom outline-none text-lg" 
                 placeholder="Other amount"
               />
             </div>
           </div>

           <div className="grid md:grid-cols-2 gap-4 mb-8">
             <div>
               <label className="block text-sm font-medium mb-1">Name</label>
               <input type="text" value={donorInfo.name} onChange={e => setDonorInfo({...donorInfo, name: e.target.value})} className="w-full p-3 border rounded-lg" placeholder="Your Name" />
             </div>
             <div>
               <label className="block text-sm font-medium mb-1">Email</label>
               <input type="email" value={donorInfo.email} onChange={e => setDonorInfo({...donorInfo, email: e.target.value})} className="w-full p-3 border rounded-lg" placeholder="Your Email" />
             </div>
           </div>

           <Button onClick={handleDonate} className="w-full py-6 text-lg bg-primary-custom hover:bg-primary-custom/90 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">
             Proceed to Paynow <Heart className="ml-2 w-5 h-5 fill-current" />
           </Button>
        </div>
      </div>
    </section>
  );
};

export default DonationFormSection;