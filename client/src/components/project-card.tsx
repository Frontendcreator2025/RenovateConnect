import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const getBudgetDisplay = () => {
    if (project.budgetMin && project.budgetMax) {
      const min = parseInt(project.budgetMin);
      const max = parseInt(project.budgetMax);
      return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    }
    return "Budget TBD";
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      bathroom: "bg-blue-100 text-blue-800",
      kitchen: "bg-green-100 text-green-800",
      flooring: "bg-purple-100 text-purple-800",
      painting: "bg-yellow-100 text-yellow-800",
      electrical: "bg-orange-100 text-orange-800",
      plumbing: "bg-cyan-100 text-cyan-800",
      roofing: "bg-red-100 text-red-800",
      landscaping: "bg-emerald-100 text-emerald-800",
    };
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const getProjectImage = (category: string) => {
    const images = {
      bathroom: "https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      kitchen: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      living_room: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    };
    return images[category as keyof typeof images] || images.kitchen;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow" data-testid={`project-card-${project.id}`}>
      <img
        src={project.images?.[0] || getProjectImage(project.category)}
        alt={project.title}
        className="w-full h-48 object-cover rounded-t-lg"
        data-testid={`project-image-${project.id}`}
      />
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <Badge className={getCategoryColor(project.category)} data-testid={`project-category-${project.id}`}>
            {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
          </Badge>
          <span className="text-primary font-semibold" data-testid={`project-budget-${project.id}`}>
            {getBudgetDisplay()}
          </span>
        </div>
        
        <h3 className="font-semibold text-lg text-gray-900 mb-2" data-testid={`project-title-${project.id}`}>
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3" data-testid={`project-description-${project.id}`}>
          {project.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600" data-testid={`project-location-${project.id}`}>
              {project.location}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600" data-testid={`project-bids-${project.id}`}>
              {project.bidCount} bids
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
