import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { 
  DollarSign, Gift, Heart, Sparkles, Globe, Users, Target, ArrowRight, 
  Copy, Check, Building2, Smartphone, QrCode 
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import DonationFormSection from '@/components/donation/DonationFormSection';
import TrustIndicatorsSection from '@/components/donation/TrustIndicatorsSection';
import ImpactStoriesSection from '@/components/donation/ImpactStoriesSection';

const CopyableField = ({ label, value }) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    toast({
      title: "Copied to clipboard",
      description: `${label} has been copied.`,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-semibold text-muted-foreground">{label}</label>
      <div className="flex items-center space-x-2">
        <Input 
          readOnly 
          value={value} 
          className="bg-muted/50 font-mono text-foreground"
        />
        <Button 
          variant="outline" 
          size="icon" 
          onClick={handleCopy}
          className="shrink-0"
          title={`Copy ${label}`}
        >
          {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
};

const DonationPage = () => {
  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const sparkleVariants = {
    animate: {
      rotate: [0, 360],
      scale: [1, 1.2, 1],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const qrBankingInfo = `Bank: Stanbic Bank Zimbabwe Ltd.\nAccount: 9140000915725\nSwift: SBICZWHX`;

  return (
    <>
      <Helmet>
        <title>Donate - Dzikwa Trust | Support Our Mission</title>
        <meta name="description" content="Your donation empowers communities in Zimbabwe through education, wellbeing, and sustainable development. Make a one-time or monthly contribution today." />
        <meta property="og:title" content="Donate - Dzikwa Trust | Support Our Mission" />
        <meta property="og:description" content="Your donation empowers communities in Zimbabwe through education, wellbeing, and sustainable development. Make a one-time or monthly contribution today." />
      </Helmet>

      {/* Hero Section with Dynamic Background */}
      <section className="relative py-32 bg-primary from-primary via-accent to-secondary overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 w-24 h-24 bg-primary-custom rounded-full blur-lg"
            animate={{
              x: [-50, 50, -50],
              y: [-30, 30, -30]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            variants={sparkleVariants}
            animate="animate"
            className="inline-block mb-6"
          >
            <Sparkles className="w-16 h-16 text-primary-custom mx-auto" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent"
          >
            Transform Lives Today
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed"
          >
            Every contribution creates a ripple of hope, education, and sustainable change across Zimbabwe
          </motion.p>
        </div>
      </section>

      {/* Main Content Section */}
      <div className="py-20 bg-gradient-to-br from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
            {/* Donation Form - Full Width */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="w-full"
            >
              <DonationFormSection />
            </motion.div>

            {/* Banking Details Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-foreground">Direct Transfers & Mobile Money</h2>
                <p className="text-muted-foreground mt-2">Support us directly using our official accounts.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Bank Details Card */}
                <Card className="shadow-xl border-border">
                  <CardHeader className="bg-primary/5 border-b border-border pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">Banking Details</CardTitle>
                        <CardDescription>Direct deposit information</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    <div className="space-y-1">
                      <p className="font-semibold text-foreground">Stanbic Bank Zimbabwe Ltd.</p>
                      <p className="text-sm text-muted-foreground">Minerva Branch, Harare</p>
                      <p className="text-sm text-muted-foreground">Account Name: <strong>Dzikwa Trust Fund</strong></p>
                    </div>
                    
                    <div className="space-y-4">
                      <CopyableField label="USD Account No." value="9140000915725" />
                      <CopyableField label="ZWG Account No." value="9140002053933" />
                      <CopyableField label="Swift Code" value="SBICZWHX" />
                    </div>

                    <div className="pt-4 border-t border-border mt-4">
                      <div className="flex items-center space-x-2 mb-4 text-foreground font-semibold">
                        <Smartphone className="w-5 h-5 text-primary" />
                        <span>EcoCash Mobile Money</span>
                      </div>
                      <CopyableField label="EcoCash USSD Code" value="*153*2*2*055473*Amount#" />
                    </div>
                  </CardContent>
                </Card>

                {/* QR Codes Card */}
                <Card className="shadow-xl border-border">
                  <CardHeader className="bg-primary/5 border-b border-border pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                        <QrCode className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">Quick Scan</CardTitle>
                        <CardDescription>Scan to access details or donate</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full items-center">
                      
                      {/* Generated Banking Info QR */}
                      <div className="flex flex-col items-center space-y-4">
                        <div className="p-4 bg-white border border-border rounded-xl shadow-sm">
                          <QRCodeSVG 
                            value={qrBankingInfo} 
                            size={160}
                            level="M"
                            includeMargin={false}
                          />
                        </div>
                        <div className="text-center">
                          <p className="font-semibold text-foreground">Banking Details QR</p>
                          <p className="text-xs text-muted-foreground">Scan to copy bank info</p>
                        </div>
                      </div>

                      {/* Static Scan to Donate QR */}
                      <div className="flex flex-col items-center space-y-4">
                        <div className="p-4 bg-white border border-border rounded-xl shadow-sm">
                          <img 
                            src="https://horizons-cdn.hostinger.com/4687d767-cfc1-44fd-82d4-60b45d3ef921/36ba29b6401540d5df461281f6f10910.jpg" 
                            alt="Scan to Donate QR Code" 
                            className="w-[160px] h-[160px] object-contain"
                          />
                        </div>
                        <div className="text-center">
                          <p className="font-semibold text-foreground">Scan to Donate QR</p>
                          <p className="text-xs text-muted-foreground">Scan to make a payment</p>
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>

            {/* Other Ways to Give & International Donors - Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <motion.div variants={floatingVariants} animate="animate">
                  <Card className="shadow-2xl rounded-2xl border-0 bg-gradient-to-br from-card to-accent/5 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <CardHeader className="card-container pb-4">
                      <div className="card-icon-wrapper-horizontal">
                        <motion.div
                          whileHover={{ rotate: 15, scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <Gift className="w-10 h-10 text-primary" />
                        </motion.div>
                        <CardTitle className="text-2xl text-foreground">Other Ways to Give</CardTitle>
                      </div>
                    </CardHeader>

                    <CardContent className="card-container pt-0 space-y-6">
                      <p className="text-muted-foreground leading-relaxed">
                        Your support comes in many forms. Explore creative ways to make a lasting impact.
                      </p>

                      <div className="space-y-4">
                        <Link to="/in-kind-donation" className="block">
                          <motion.div
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                          >
                            <Button
                              className="w-full rounded-xl border-2 hover:border-primary/50 group transition-all duration-300"
                              variant="outline"
                            >
                              <span className="flex items-center justify-between w-full">
                                In-Kind Donations
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                              </span>
                            </Button>
                          </motion.div>
                        </Link>

                        <Link to="/sponsor-a-child" className="block">
                          <motion.div
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                          >
                            <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-xl group transition-all duration-300 shadow-lg">
                              <span className="flex items-center justify-between w-full">
                                Sponsor a Child
                                <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              </span>
                            </Button>
                          </motion.div>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <motion.div variants={floatingVariants} animate="animate" style={{ animationDelay: '1s' }}>
                  <Card className="shadow-2xl rounded-2xl border-0 bg-gradient-to-br from-primary to-secondary text-primary-foreground overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Animated Globe Icon */}
                    <motion.div
                      className="absolute top-4 right-4 opacity-20"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <Globe className="w-24 h-24" />
                    </motion.div>

                    <CardHeader className="card-container pb-4 relative z-10">
                      <div className="card-icon-wrapper-horizontal">
                        <motion.div
                          whileHover={{ rotate: -15, scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <Heart className="w-10 h-10 text-white" />
                        </motion.div>
                        <CardTitle className="text-2xl text-white">International Donors</CardTitle>
                      </div>
                    </CardHeader>

                    <CardContent className="card-container pt-0 relative z-10">
                      <p className="opacity-90 mb-6 leading-relaxed text-white">
                        Join our global network through our Finnish sister organization, Children of Zimbabwe Society.
                        Donations may be tax-deductible in Germany, UK, and USA.
                      </p>

                      <motion.div
                        whileHover={{ y: -2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      >
                        <Button
                          variant="secondary"
                          className="w-full bg-white text-primary hover:bg-gray-100 rounded-xl font-semibold shadow-lg group transition-all duration-300"
                          onClick={() => window.open('https://www.zimbabwenlapset.org/', '_blank')}
                        >
                          <span className="flex items-center justify-center gap-2">
                            <Globe className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            Visit Finnish Society Site
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <TrustIndicatorsSection />
      <ImpactStoriesSection />
    </>
  );
};

export default DonationPage;