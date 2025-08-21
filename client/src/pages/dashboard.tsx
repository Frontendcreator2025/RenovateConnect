import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import ProjectCard from "@/components/project-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Activity, Gavel, MessageSquare, Star } from "lucide-react";
import { Link } from "wouter";
import type { Project } from "@shared/schema";

const Dashboard = () => {
  const { data: userProjects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects/homeowner/user-1"], // Hardcoded for demo
    queryFn: async () => {
      const response = await fetch("/api/projects/homeowner/user-1");
      return response.json();
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "in_progress":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Active";
      case "in_progress":
        return "In Progress";
      case "completed":
        return "Completed";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Dashboard</h1>
            <p className="text-gray-600">Manage your projects and track progress</p>
          </div>
          <div className="flex items-center space-x-4">
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px]" data-testid="project-status-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                <SelectItem value="active">Active Bidding</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Projects</CardTitle>
              </CardHeader>
              <CardContent>
                {projectsLoading ? (
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-16 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : userProjects.length === 0 ? (
                  <div className="text-center py-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Projects Yet</h3>
                    <p className="text-gray-600 mb-4">Get started by posting your first renovation project.</p>
                    <Link href="/projects">
                      <Button data-testid="post-first-project-dashboard">Post Your First Project</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {userProjects.map((project) => (
                      <div key={project.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2" data-testid={`project-title-${project.id}`}>
                              {project.title}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span data-testid={`project-category-${project.id}`}>{project.category}</span>
                              <span data-testid={`project-location-${project.id}`}>{project.location}</span>
                              <span data-testid={`project-created-${project.id}`}>
                                Posted {new Date(project.createdAt!).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <Badge className={getStatusColor(project.status)} data-testid={`project-status-${project.id}`}>
                            {getStatusLabel(project.status)}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-700 mb-4" data-testid={`project-description-${project.id}`}>
                          {project.description}
                        </p>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-6">
                            <div className="text-center">
                              <div className="text-lg font-semibold text-gray-900" data-testid={`project-bid-count-${project.id}`}>
                                {project.bidCount}
                              </div>
                              <div className="text-sm text-gray-600">Bids Received</div>
                            </div>
                            {project.budgetMin && project.budgetMax && (
                              <div className="text-center">
                                <div className="text-lg font-semibold text-gray-900" data-testid={`project-budget-display-${project.id}`}>
                                  ${parseInt(project.budgetMin).toLocaleString()} - ${parseInt(project.budgetMax).toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-600">Budget Range</div>
                              </div>
                            )}
                          </div>
                          <Button data-testid={`view-bids-${project.id}`}>
                            View Bids
                          </Button>
                        </div>
                        
                        {project.bidCount > 0 && (
                          <div className="border-t border-gray-200 pt-4">
                            <div className="flex items-center space-x-4">
                              <div className="flex -space-x-2">
                                <img
                                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32"
                                  alt="Contractor avatar"
                                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                                />
                                <img
                                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32"
                                  alt="Contractor avatar"
                                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                                />
                              </div>
                              <span className="text-sm text-gray-600" data-testid={`latest-bid-${project.id}`}>
                                Latest bids from verified contractors
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 p-2 rounded-full flex-shrink-0">
                      <Gavel className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900" data-testid="activity-new-bid">
                        New bid received for Master Bathroom Renovation
                      </p>
                      <p className="text-xs text-gray-600" data-testid="activity-time-1">2 hours ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="bg-green-100 p-2 rounded-full flex-shrink-0">
                      <MessageSquare className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900" data-testid="activity-message">
                        Message from contractor about project details
                      </p>
                      <p className="text-xs text-gray-600" data-testid="activity-time-2">4 hours ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="bg-yellow-100 p-2 rounded-full flex-shrink-0">
                      <Star className="h-4 w-4 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900" data-testid="activity-review">
                        Please review completed flooring project
                      </p>
                      <p className="text-xs text-gray-600" data-testid="activity-time-3">1 day ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-primary to-blue-600 text-white">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-sm mb-4 opacity-90">
                  Our support team is here to help you manage your projects and connect with the right contractors.
                </p>
                <Button variant="secondary" data-testid="contact-support">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
