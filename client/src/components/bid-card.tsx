import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Shield, Clock, DollarSign } from "lucide-react";
import type { Bid, ContractorWithUser } from "@shared/schema";

interface BidCardProps {
  bid: Bid & { contractor: ContractorWithUser };
  onAccept?: () => void;
  onReject?: () => void;
  onViewProfile?: () => void;
  showActions?: boolean;
}

const BidCard = ({ bid, onAccept, onReject, onViewProfile, showActions = true }: BidCardProps) => {
  const renderStars = (rating: string) => {
    const ratingNum = parseFloat(rating);
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < Math.floor(ratingNum) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "pending":
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  const formatAmount = (amount: string) => {
    return `$${parseInt(amount).toLocaleString()}`;
  };

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`bid-card-${bid.id}`}>
      <CardContent className="p-6">
        {/* Header with contractor info and bid status */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage 
                src={bid.contractor.user.avatar} 
                alt={`${bid.contractor.user.firstName} ${bid.contractor.user.lastName}`}
              />
              <AvatarFallback data-testid={`bid-contractor-initials-${bid.id}`}>
                {bid.contractor.user.firstName[0]}{bid.contractor.user.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg text-gray-900" data-testid={`bid-contractor-name-${bid.id}`}>
                {bid.contractor.user.firstName} {bid.contractor.user.lastName}
              </h3>
              <p className="text-sm text-gray-600" data-testid={`bid-contractor-specialty-${bid.id}`}>
                {bid.contractor.specialty}
              </p>
              {bid.contractor.companyName && (
                <p className="text-xs text-gray-500" data-testid={`bid-company-name-${bid.id}`}>
                  {bid.contractor.companyName}
                </p>
              )}
            </div>
          </div>
          <Badge className={getStatusColor(bid.status)} data-testid={`bid-status-${bid.id}`}>
            {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
          </Badge>
        </div>

        {/* Contractor credentials */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center">
            {renderStars(bid.contractor.rating)}
            <span className="text-sm text-gray-600 ml-1" data-testid={`bid-contractor-rating-${bid.id}`}>
              {bid.contractor.rating} ({bid.contractor.reviewCount} reviews)
            </span>
          </div>
          {bid.contractor.verified && (
            <div className="flex items-center">
              <Shield className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600 font-medium" data-testid={`bid-contractor-verified-${bid.id}`}>
                Verified
              </span>
            </div>
          )}
        </div>

        {/* Bid amount and timeline */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center">
            <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
            <div>
              <div className="text-lg font-semibold text-gray-900" data-testid={`bid-amount-${bid.id}`}>
                {formatAmount(bid.amount)}
              </div>
              <div className="text-xs text-gray-500">Total Bid</div>
            </div>
          </div>
          {bid.timeline && (
            <div className="flex items-center">
              <Clock className="h-4 w-4 text-gray-400 mr-2" />
              <div>
                <div className="text-sm font-medium text-gray-900" data-testid={`bid-timeline-${bid.id}`}>
                  {bid.timeline}
                </div>
                <div className="text-xs text-gray-500">Timeline</div>
              </div>
            </div>
          )}
        </div>

        {/* Cost breakdown if available */}
        {(bid.laborCost || bid.materialCost) && (
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Cost Breakdown</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {bid.laborCost && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Labor:</span>
                  <span className="font-medium" data-testid={`bid-labor-cost-${bid.id}`}>
                    {formatAmount(bid.laborCost)}
                  </span>
                </div>
              )}
              {bid.materialCost && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Materials:</span>
                  <span className="font-medium" data-testid={`bid-material-cost-${bid.id}`}>
                    {formatAmount(bid.materialCost)}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Proposal */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Proposal</h4>
          <p className="text-sm text-gray-700 line-clamp-3" data-testid={`bid-proposal-${bid.id}`}>
            {bid.proposal}
          </p>
        </div>

        {/* Materials if specified */}
        {bid.materials && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Materials Included</h4>
            <p className="text-sm text-gray-700" data-testid={`bid-materials-${bid.id}`}>
              {bid.materials}
            </p>
          </div>
        )}

        {/* Action buttons */}
        {showActions && bid.status === "pending" && (
          <div className="flex space-x-3">
            <Button 
              onClick={onAccept}
              className="flex-1"
              data-testid={`bid-accept-${bid.id}`}
            >
              Accept Bid
            </Button>
            <Button 
              variant="outline" 
              onClick={onReject}
              className="flex-1"
              data-testid={`bid-reject-${bid.id}`}
            >
              Decline
            </Button>
            <Button 
              variant="ghost" 
              onClick={onViewProfile}
              data-testid={`bid-view-profile-${bid.id}`}
            >
              View Profile
            </Button>
          </div>
        )}

        {/* Contact options for accepted bids */}
        {bid.status === "accepted" && (
          <div className="flex space-x-3">
            <Button className="flex-1" data-testid={`bid-contact-${bid.id}`}>
              Contact Contractor
            </Button>
            <Button variant="outline" onClick={onViewProfile} data-testid={`bid-view-profile-accepted-${bid.id}`}>
              View Profile
            </Button>
          </div>
        )}

        {/* Submission date */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500" data-testid={`bid-submitted-date-${bid.id}`}>
            Submitted {new Date(bid.createdAt!).toLocaleDateString()} at {new Date(bid.createdAt!).toLocaleTimeString()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default BidCard;
