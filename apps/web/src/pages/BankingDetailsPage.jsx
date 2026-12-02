import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Copy, Check, Building2, Smartphone, QrCode } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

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

const BankingDetailsPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Banking Details | Dzikwa Trust</title>
        <meta 
          name="description" 
          content="Official banking details, EcoCash, and QR code for Dzikwa Trust Fund donations and payments." 
        />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Banking Details
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Support Dzikwa Trust Fund through direct bank transfers, mobile money, or by scanning our QR code.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            
            {/* Bank Transfer Section */}
            <motion.div variants={itemVariants}>
              <Card className="h-full shadow-sm hover:shadow-md transition-shadow border-border">
                <CardHeader className="bg-primary/5 border-b border-border pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Bank Transfer</CardTitle>
                      <CardDescription>Direct deposit to our account</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">Stanbic Bank Zimbabwe Ltd.</p>
                    <p className="text-sm text-muted-foreground">Minerva Branch Harare</p>
                    <p className="text-sm text-muted-foreground">Account Name: <strong>Dzikwa Trust Fund</strong></p>
                  </div>
                  
                  <div className="space-y-4">
                    <CopyableField label="USD Account No." value="9140000915725" />
                    <CopyableField label="ZWG Account No." value="9140002053933" />
                    <CopyableField label="Swift Code" value="SBICZWHX" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <div className="space-y-8">
              {/* Mobile Money Section */}
              <motion.div variants={itemVariants}>
                <Card className="shadow-sm hover:shadow-md transition-shadow border-border">
                  <CardHeader className="bg-primary/5 border-b border-border pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">Mobile Money</CardTitle>
                        <CardDescription>EcoCash Biller Code</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="bg-muted p-4 rounded-lg space-y-2 text-sm text-foreground">
                      <p><strong>Instructions:</strong></p>
                      <ol className="list-decimal list-inside space-y-1 ml-1">
                        <li>Dial the USSD code below</li>
                        <li>Enter your EcoCash PIN to confirm</li>
                        <li>Save the confirmation message</li>
                      </ol>
                    </div>
                    <CopyableField label="EcoCash USSD Code" value="*153*2*2*055473*Amount#" />
                  </CardContent>
                </Card>
              </motion.div>

              {/* QR Code Section */}
              <motion.div variants={itemVariants}>
                <Card className="shadow-sm hover:shadow-md transition-shadow border-border">
                  <CardHeader className="bg-primary/5 border-b border-border pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                        <QrCode className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">Scan to Pay</CardTitle>
                        <CardDescription>Dzikwa Trust Fund QR</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 flex flex-col items-center space-y-4">
                    <div className="p-4 bg-white border border-border rounded-xl shadow-sm">
                      <img 
                        src="https://horizons-cdn.hostinger.com/4687d767-cfc1-44fd-82d4-60b45d3ef921/8c56372d6501842a448f97a9799ea3fa.jpg" 
                        alt="QR code for Dzikwa Trust Fund Banking Details" 
                        className="w-48 h-48 object-contain"
                      />
                    </div>
                    <p className="text-sm font-medium text-center text-muted-foreground">
                      Dzikwa Trust Fund Banking Details
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BankingDetailsPage;