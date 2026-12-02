import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle, Smartphone, CreditCard, ArrowLeft } from 'lucide-react';

const PaynowCheckoutPage = () => {
  const navigate = useNavigate();
  const [donationInfo, setDonationInfo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('ecocash');
  const [processing, setProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null); // 'success', 'failed'

  useEffect(() => {
    const pendingDonation = localStorage.getItem('dzikwa_donation_pending');
    if (pendingDonation) {
      setDonationInfo(JSON.parse(pendingDonation));
    } else {
      navigate('/donate');
    }
  }, [navigate]);

  const handlePayment = () => {
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      const isSuccess = Math.random() > 0.2; // 80% success rate
      if (isSuccess) {
        const existingDonations = JSON.parse(localStorage.getItem('dzikwa_donations') || '[]');
        existingDonations.push(donationInfo);
        localStorage.setItem('dzikwa_donations', JSON.stringify(existingDonations));
        localStorage.removeItem('dzikwa_donation_pending');
        setPaymentStatus('success');
      } else {
        setPaymentStatus('failed');
      }
      setProcessing(false);
    }, 3000);
  };

  if (!donationInfo) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-light-custom">
        <Loader2 className="w-12 h-12 animate-spin text-primary-custom" />
      </div>
    );
  }

  const renderPaymentStatus = () => {
    if (!paymentStatus) return null;

    const isSuccess = paymentStatus === 'success';
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-xl p-8 text-center shadow-2xl max-w-md w-full"
        >
          {isSuccess ? (
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          ) : (
            <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
          )}
          <h2 className="text-2xl font-bold text-dark-custom mb-2">
            {isSuccess ? 'Payment Successful!' : 'Payment Failed'}
          </h2>
          <p className="text-gray-600 mb-6">
            {isSuccess
              ? `Thank you, ${donationInfo.donor.name}, for your generous donation of $${donationInfo.amount}! A receipt has been sent to ${donationInfo.donor.email}.`
              : 'Something went wrong while processing your payment. Please try again.'}
          </p>
          <Button
            onClick={() => navigate(isSuccess ? '/' : '/donate')}
            className="w-full"
          >
            {isSuccess ? 'Back to Home' : 'Try Again'}
          </Button>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <>
      <Helmet>
        <title>Paynow Checkout - Dzikwa Trust</title>
        <meta name="description" content="Complete your secure donation via Paynow." />
      </Helmet>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <AnimatePresence>{renderPaymentStatus()}</AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <img src="https://binduramunicipality.co.zw/wp-content/uploads/2024/07/topup-logo22-1-1.jpg" alt="Paynow Logo" className="h-8" />
              <img src="https://www.dzikwatrust.org/wp-content/uploads/2023/12/dzikwa-logo-hhh.png" alt="Dzikwa Trust Logo" className="h-8 w-8 rounded-full" />
            </div>

            <div className="text-center mb-8">
              <p className="text-primary"><strong>Dzikwa Trust</strong></p>
              <p className="text-4xl font-bold text-dark-custom">${donationInfo.amount}</p>
              {donationInfo.recurring && <p className="text-primary-custom font-semibold">Billed Monthly</p>}
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-dark-custom">Select Payment Method</h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod('ecocash')}
                  className={`flex items-center justify-center gap-2 p-4 border-2 rounded-lg transition-all ${paymentMethod === 'ecocash' ? 'border-primary-custom bg-primary-custom/5' : 'border-gray-200'
                    }`}
                >
                  <Smartphone className="w-5 h-5" />
                  <span>Mobile</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('visa')}
                  className={`flex items-center justify-center gap-2 p-4 border-2 rounded-lg transition-all ${paymentMethod === 'visa' ? 'border-primary-custom bg-primary-custom/5' : 'border-gray-200'
                    }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Card</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={paymentMethod}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {paymentMethod === 'ecocash' ? (
                    <div className="space-y-2 pt-4">
                      <label className="font-medium text-sm">Ecocash Number</label>
                      <input
                        type="tel"
                        placeholder="e.g. 0772123456"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-custom"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2 pt-4">
                      <label className="font-medium text-sm">Card Details</label>
                      <input
                        type="text"
                        placeholder="Card Number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-custom mb-2"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-custom"
                        />
                        <input
                          type="text"
                          placeholder="CVC"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-custom"
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8">
              <Button
                onClick={handlePayment}
                disabled={processing}
                className="w-full bg-primary hover:bg-green-700 text-lg py-3"
              >
                {processing ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  `Pay $${donationInfo.amount}`
                )}
              </Button>
            </div>

            <div className="text-center mt-4">
              <button onClick={() => navigate('/donate')} className="text-sm text-gray-500 hover:text-dark-custom flex items-center justify-center gap-1 mx-auto">
                <ArrowLeft size={14} />
                Cancel and return to Dzikwa Trust
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default PaynowCheckoutPage;