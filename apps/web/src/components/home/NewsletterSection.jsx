import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { subscribeNewsletter } from "@/service/serviceApi.js";

const NewsletterSection = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleNewsletterSignup = async () => {
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      toast({
        title: "Please enter a valid email address.",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    setLoading(true);
    try {
      await subscribeNewsletter(email);
      toast({
        title: "✅ Subscription successful!",
        description: `Thank you for subscribing.`,
        duration: 5000,
      });
      setEmail("");
    } catch (error) {
      console.error(error);
      const isDuplicate = error.code === '23505' || error.message.includes("already subscribed");
      toast({
        title: "❌ Subscription failed",
        description: isDuplicate ? "This email address is already subscribed." : "Something went wrong. Please try again!",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-md text-white">
            Stay Connected With Our Mission
          </h2>
          <p className="text-xl mb-8 opacity-90 drop-shadow-sm text-white">
            Get updates on our programs, success stories, and ways you can make
            a difference.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-[10px] text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              disabled={loading}
            />
            <Button
              onClick={handleNewsletterSignup}
              disabled={loading}
              className="bg-primary hover:bg-primary-custom text-white font-semibold px-8 py-3 rounded-[10px]"
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;