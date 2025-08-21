import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Shield, Star } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import ProjectCard from "@/components/project-card";
import ContractorCard from "@/components/contractor-card";
import type { Project, ContractorWithUser } from "@shared/schema";

const Home = () => {
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects?limit=3");
      return response.json();
    },
  });

  const { data: contractors = [], isLoading: contractorsLoading } = useQuery<ContractorWithUser[]>({
    queryKey: ["/api/contractors"],
    queryFn: async () => {
      const response = await fetch("/api/contractors?limit=4");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Connect with <span className="text-primary">Trusted Contractors</span> for Your Renovation Projects
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Post your home renovation project and receive competitive bids from verified, licensed contractors in your area.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/projects">
                  <Button size="lg" className="text-lg px-8 py-4" data-testid="hero-post-project">
                    Post Your Project
                  </Button>
                </Link>
                <Link href="/contractors">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-4" data-testid="hero-browse-contractors">
                    Browse Contractors
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900" data-testid="stats-projects">15,000+</div>
                  <div className="text-sm text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900" data-testid="stats-contractors">3,500+</div>
                  <div className="text-sm text-gray-600">Verified Contractors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900" data-testid="stats-rating">4.8/5</div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Beautiful modern kitchen renovation"
                className="rounded-xl shadow-2xl w-full"
                data-testid="hero-image"
              />
              
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Shield className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900" data-testid="hero-badge-title">Kitchen Remodel</div>
                    <div className="text-sm text-gray-600" data-testid="hero-badge-subtitle">Completed in 3 weeks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recent Projects</h2>
            <p className="text-lg text-gray-600">See what homeowners in your area are renovating</p>
          </div>
          
          {projectsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                    <div className="h-16 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/projects">
              <Button variant="outline" size="lg" data-testid="view-all-projects">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Contractors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Top-Rated Contractors</h2>
            <p className="text-lg text-gray-600">Connect with verified professionals in your area</p>
          </div>
          
          {contractorsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded mb-4 w-3/4 mx-auto"></div>
                    <div className="h-8 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contractors.map((contractor) => (
                <ContractorCard key={contractor.id} contractor={contractor} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">RenovateConnect</h3>
              <p className="text-gray-300 mb-6 max-w-md">
                Connecting homeowners with trusted, verified contractors for all their renovation needs. Build your dream home with confidence.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Homeowners</h4>
              <ul className="space-y-2 text-gray-300">
                <li><Link href="/projects"><span className="hover:text-white transition-colors">Post a Project</span></Link></li>
                <li><Link href="/contractors"><span className="hover:text-white transition-colors">Browse Contractors</span></Link></li>
                <li><Link href="/dashboard"><span className="hover:text-white transition-colors">Dashboard</span></Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Contractors</h4>
              <ul className="space-y-2 text-gray-300">
                <li><span className="hover:text-white transition-colors cursor-pointer">Join as Contractor</span></li>
                <li><Link href="/projects"><span className="hover:text-white transition-colors">Browse Projects</span></Link></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Help Center</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 RenovateConnect. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">Privacy Policy</span>
              <span className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">Terms of Service</span>
              <span className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">Contact Us</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
