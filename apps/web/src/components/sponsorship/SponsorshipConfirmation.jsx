import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { CheckCircle, Home, Heart } from 'lucide-react';

const SponsorshipConfirmation = () => {
  const location = useLocation();
  const { applicationId, sponsorName } = location.state || {};

  if (!applicationId) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">No application found</h2>
            <Link to="/"><Button>Return Home</Button></Link>
        </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gray-50 p-4">
      <Card className="max-w-xl w-full text-center shadow-xl border-t-8 border-green-500">
        <CardHeader>
          <div className="mx-auto bg-green-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4">
             <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900">Thank You, {sponsorName}!</CardTitle>
          <CardDescription className="text-lg mt-2">Your sponsorship application has been received successfully.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-left">
           <div className="bg-gray-100 p-4 rounded-lg">
             <p className="text-sm text-gray-600 uppercase font-semibold">Application ID</p>
             <p className="text-xl font-mono font-bold text-gray-800">{applicationId}</p>
           </div>
           
           <div className="space-y-2">
              <h3 className="font-semibold text-lg">Next Steps:</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700">
                 <li>We will review your application within 2-3 business days.</li>
                 <li>You will receive an email with payment instructions upon approval.</li>
                 <li>Once finalized, you'll get access to your child's full profile and updates.</li>
              </ul>
           </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
           <Link to="/" className="w-full sm:w-auto">
             <Button variant="outline" className="w-full"><Home className="mr-2 w-4 h-4" /> Return Home</Button>
           </Link>
           <Link to="/sponsor-a-child" className="w-full sm:w-auto">
             <Button className="w-full bg-primary-custom hover:bg-primary-hover"><Heart className="mr-2 w-4 h-4" /> Sponsor Another Child</Button>
           </Link>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SponsorshipConfirmation;