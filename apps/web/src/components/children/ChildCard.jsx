import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, User, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

const ChildCard = ({ child }) => {
  const { id, full_name, age, location, biography, profile_photo_url, sponsorship_status } = child;

  // Truncate biography
  const bioSnippet = biography?.length > 100 ? `${biography.substring(0, 100)}...` : biography;
  
  // Fallback image
  const imageSrc = profile_photo_url || "https://placehold.co/400x400/e2e8f0/1e293b?text=Photo+Coming+Soon";

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 group h-full flex flex-col">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={imageSrc} 
          alt={full_name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3">
          <Badge className={cn(
            "font-semibold shadow-sm",
            sponsorship_status === 'Sponsored' ? "bg-green-500 hover:bg-green-600" : 
            sponsorship_status === 'Pending' ? "bg-yellow-500 hover:bg-yellow-600" : 
            "bg-primary-custom hover:bg-primary-hover"
          )}>
            {sponsorship_status || 'Available'}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{full_name}</h3>
          <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full whitespace-nowrap">
            {age} Years
          </span>
        </div>
        
        <div className="flex items-center text-gray-500 mb-4 text-sm">
          <MapPin className="w-4 h-4 mr-1 text-primary-custom" />
          {location || 'Zimbabwe'}
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {bioSnippet || "A bright child waiting for a chance to shine."}
        </p>
      </CardContent>
      
      <CardFooter className="p-5 pt-0 mt-auto">
        <Link to={`/sponsor-a-child/${id}`} className="w-full">
          <Button className="w-full bg-primary-custom hover:bg-primary-hover text-white gap-2 group-hover:gap-3 transition-all">
            Learn More <Heart className="w-4 h-4 fill-white/20" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ChildCard;