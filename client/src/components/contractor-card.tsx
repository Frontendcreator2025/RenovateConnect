import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Star } from "lucide-react";
import type { ContractorWithUser } from "@shared/schema";

interface ContractorCardProps {
  contractor: ContractorWithUser;
}

const ContractorCard = ({ contractor }: ContractorCardProps) => {
  const renderStars = (rating: string) => {
    const ratingNum = parseFloat(rating);
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(ratingNum) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <Card className="hover:shadow-lg transition-shadow" data-testid={`contractor-card-${contractor.id}`}>
      <CardContent className="p-6 text-center">
        <img
          src={contractor.user.avatar || `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=128`}
          alt={`${contractor.user.firstName} ${contractor.user.lastName}`}
          className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
          data-testid={`contractor-avatar-${contractor.id}`}
        />
        
        <h3 className="font-semibold text-lg text-gray-900 mb-1" data-testid={`contractor-name-${contractor.id}`}>
          {contractor.user.firstName} {contractor.user.lastName}
        </h3>
        <p className="text-sm text-gray-600 mb-3" data-testid={`contractor-specialty-${contractor.id}`}>
          {contractor.specialty}
        </p>
        
        <div className="flex items-center justify-center mb-3">
          <div className="flex">
            {renderStars(contractor.rating)}
          </div>
          <span className="text-sm text-gray-600 ml-2" data-testid={`contractor-rating-${contractor.id}`}>
            {contractor.rating} ({contractor.reviewCount} reviews)
          </span>
        </div>
        
        {contractor.verified && (
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-4 w-4 text-green-500 mr-2" />
            <span className="text-sm text-green-600 font-medium" data-testid={`contractor-verified-${contractor.id}`}>
              Verified & Insured
            </span>
          </div>
        )}
        
        <Button className="w-full" data-testid={`contractor-view-profile-${contractor.id}`}>
          View Profile
        </Button>
      </CardContent>
    </Card>
  );
};

export default ContractorCard;
