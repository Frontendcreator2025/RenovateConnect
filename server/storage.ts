import { 
  type User, 
  type InsertUser, 
  type Contractor, 
  type InsertContractor,
  type Project, 
  type InsertProject,
  type Bid, 
  type InsertBid,
  type Message, 
  type InsertMessage,
  type Review, 
  type InsertReview,
  type ProjectWithBids,
  type ContractorWithUser,
  type MessageWithUsers
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Contractor operations
  getContractor(id: string): Promise<Contractor | undefined>;
  getContractorByUserId(userId: string): Promise<Contractor | undefined>;
  createContractor(contractor: InsertContractor): Promise<Contractor>;
  getTopContractors(limit: number): Promise<ContractorWithUser[]>;
  updateContractorRating(contractorId: string, rating: number, reviewCount: number): Promise<void>;
  
  // Project operations
  getProject(id: string): Promise<Project | undefined>;
  getProjectWithBids(id: string): Promise<ProjectWithBids | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  getRecentProjects(limit: number): Promise<Project[]>;
  getProjectsByHomeowner(homeownerId: string): Promise<Project[]>;
  updateProjectBidCount(projectId: string): Promise<void>;
  updateProjectStatus(projectId: string, status: string): Promise<void>;
  
  // Bid operations
  getBid(id: string): Promise<Bid | undefined>;
  createBid(bid: InsertBid): Promise<Bid>;
  getBidsByProject(projectId: string): Promise<(Bid & { contractor: ContractorWithUser })[]>;
  getBidsByContractor(contractorId: string): Promise<(Bid & { project: Project })[]>;
  updateBidStatus(bidId: string, status: string): Promise<void>;
  
  // Message operations
  getMessage(id: string): Promise<Message | undefined>;
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesByProject(projectId: string): Promise<MessageWithUsers[]>;
  getConversations(userId: string): Promise<{ projectId: string; project: Project; lastMessage: MessageWithUsers; unreadCount: number }[]>;
  markMessagesAsRead(projectId: string, userId: string): Promise<void>;
  
  // Review operations
  createReview(review: InsertReview): Promise<Review>;
  getReviewsByContractor(contractorId: string): Promise<(Review & { homeowner: User; project: Project })[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private contractors: Map<string, Contractor> = new Map();
  private projects: Map<string, Project> = new Map();
  private bids: Map<string, Bid> = new Map();
  private messages: Map<string, Message> = new Map();
  private reviews: Map<string, Review> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Create sample users
    const homeowner1: User = {
      id: "user-1",
      username: "johnsmith",
      email: "john@example.com",
      password: "password",
      userType: "homeowner",
      firstName: "John",
      lastName: "Smith",
      phone: "(555) 123-4567",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64",
      createdAt: new Date(),
    };

    const contractor1User: User = {
      id: "user-2",
      username: "davidrodriguez",
      email: "david@example.com",
      password: "password",
      userType: "contractor",
      firstName: "David",
      lastName: "Rodriguez",
      phone: "(555) 234-5678",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64",
      createdAt: new Date(),
    };

    const contractor2User: User = {
      id: "user-3",
      username: "sarahmitchell",
      email: "sarah@example.com",
      password: "password",
      userType: "contractor",
      firstName: "Sarah",
      lastName: "Mitchell",
      phone: "(555) 345-6789",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c2e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64",
      createdAt: new Date(),
    };

    this.users.set(homeowner1.id, homeowner1);
    this.users.set(contractor1User.id, contractor1User);
    this.users.set(contractor2User.id, contractor2User);

    // Create sample contractors
    const contractor1: Contractor = {
      id: "contractor-1",
      userId: contractor1User.id,
      companyName: "Rodriguez Construction",
      specialty: "Kitchen & Bathroom Specialist",
      bio: "8+ years of experience in kitchen and bathroom renovations. Licensed and insured.",
      experience: 8,
      licenseNumber: "CA-12345",
      insurance: true,
      verified: true,
      rating: "5.00",
      reviewCount: 47,
      location: "San Francisco, CA",
      serviceAreas: ["San Francisco", "Oakland", "San Jose"],
      portfolio: [
        {
          title: "Modern Kitchen Remodel",
          description: "Complete kitchen renovation with custom cabinets",
          image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
        }
      ]
    };

    const contractor2: Contractor = {
      id: "contractor-2",
      userId: contractor2User.id,
      companyName: "Mitchell General Contracting",
      specialty: "General Contractor",
      bio: "Full-service general contractor specializing in residential renovations.",
      experience: 12,
      licenseNumber: "CA-67890",
      insurance: true,
      verified: true,
      rating: "4.90",
      reviewCount: 63,
      location: "Los Angeles, CA",
      serviceAreas: ["Los Angeles", "Beverly Hills", "Santa Monica"],
      portfolio: []
    };

    this.contractors.set(contractor1.id, contractor1);
    this.contractors.set(contractor2.id, contractor2);

    // Create sample projects
    const project1: Project = {
      id: "project-1",
      homeownerId: homeowner1.id,
      title: "Master Bathroom Renovation",
      description: "Complete bathroom remodel including new tiles, vanity, shower, and lighting. Looking for experienced contractors with portfolio examples.",
      category: "bathroom",
      budgetMin: "15000",
      budgetMax: "25000",
      timeline: "3-months",
      location: "San Francisco, CA",
      status: "active",
      images: ["https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"],
      requirements: "Licensed contractor required, must provide references",
      bidCount: 5,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.projects.set(project1.id, project1);

    // Create sample bid
    const bid1: Bid = {
      id: "bid-1",
      projectId: project1.id,
      contractorId: contractor1.id,
      amount: "18500",
      timeline: "2-3 weeks",
      proposal: "I can complete your bathroom renovation with high-quality materials and craftsmanship. My quote includes all materials and labor.",
      status: "pending",
      materials: "Premium tiles, vanity, fixtures",
      laborCost: "6500",
      materialCost: "12000",
      createdAt: new Date(),
    };

    this.bids.set(bid1.id, bid1);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getContractor(id: string): Promise<Contractor | undefined> {
    return this.contractors.get(id);
  }

  async getContractorByUserId(userId: string): Promise<Contractor | undefined> {
    return Array.from(this.contractors.values()).find(c => c.userId === userId);
  }

  async createContractor(insertContractor: InsertContractor): Promise<Contractor> {
    const id = randomUUID();
    const contractor: Contractor = {
      ...insertContractor,
      id,
      rating: "0.00",
      reviewCount: 0,
    };
    this.contractors.set(id, contractor);
    return contractor;
  }

  async getTopContractors(limit: number): Promise<ContractorWithUser[]> {
    const contractors = Array.from(this.contractors.values())
      .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
      .slice(0, limit);
    
    return Promise.all(
      contractors.map(async contractor => ({
        ...contractor,
        user: (await this.getUser(contractor.userId))!
      }))
    );
  }

  async updateContractorRating(contractorId: string, rating: number, reviewCount: number): Promise<void> {
    const contractor = this.contractors.get(contractorId);
    if (contractor) {
      contractor.rating = rating.toFixed(2);
      contractor.reviewCount = reviewCount;
      this.contractors.set(contractorId, contractor);
    }
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjectWithBids(id: string): Promise<ProjectWithBids | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;

    const projectBids = Array.from(this.bids.values()).filter(bid => bid.projectId === id);
    const bidsWithContractors = await Promise.all(
      projectBids.map(async bid => ({
        ...bid,
        contractor: {
          ...(await this.getContractor(bid.contractorId))!,
          user: (await this.getUser((await this.getContractor(bid.contractorId))!.userId))!
        }
      }))
    );

    return {
      ...project,
      bids: bidsWithContractors
    };
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      bidCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async getRecentProjects(limit: number): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(p => p.status === "active")
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime())
      .slice(0, limit);
  }

  async getProjectsByHomeowner(homeownerId: string): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(p => p.homeownerId === homeownerId)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async updateProjectBidCount(projectId: string): Promise<void> {
    const project = this.projects.get(projectId);
    if (project) {
      const bidCount = Array.from(this.bids.values()).filter(bid => bid.projectId === projectId).length;
      project.bidCount = bidCount;
      this.projects.set(projectId, project);
    }
  }

  async updateProjectStatus(projectId: string, status: string): Promise<void> {
    const project = this.projects.get(projectId);
    if (project) {
      project.status = status;
      project.updatedAt = new Date();
      this.projects.set(projectId, project);
    }
  }

  async getBid(id: string): Promise<Bid | undefined> {
    return this.bids.get(id);
  }

  async createBid(insertBid: InsertBid): Promise<Bid> {
    const id = randomUUID();
    const bid: Bid = {
      ...insertBid,
      id,
      createdAt: new Date(),
    };
    this.bids.set(id, bid);
    await this.updateProjectBidCount(insertBid.projectId);
    return bid;
  }

  async getBidsByProject(projectId: string): Promise<(Bid & { contractor: ContractorWithUser })[]> {
    const projectBids = Array.from(this.bids.values()).filter(bid => bid.projectId === projectId);
    return Promise.all(
      projectBids.map(async bid => ({
        ...bid,
        contractor: {
          ...(await this.getContractor(bid.contractorId))!,
          user: (await this.getUser((await this.getContractor(bid.contractorId))!.userId))!
        }
      }))
    );
  }

  async getBidsByContractor(contractorId: string): Promise<(Bid & { project: Project })[]> {
    const contractorBids = Array.from(this.bids.values()).filter(bid => bid.contractorId === contractorId);
    return Promise.all(
      contractorBids.map(async bid => ({
        ...bid,
        project: (await this.getProject(bid.projectId))!
      }))
    );
  }

  async updateBidStatus(bidId: string, status: string): Promise<void> {
    const bid = this.bids.get(bidId);
    if (bid) {
      bid.status = status;
      this.bids.set(bidId, bid);
    }
  }

  async getMessage(id: string): Promise<Message | undefined> {
    return this.messages.get(id);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async getMessagesByProject(projectId: string): Promise<MessageWithUsers[]> {
    const projectMessages = Array.from(this.messages.values())
      .filter(msg => msg.projectId === projectId)
      .sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
    
    return Promise.all(
      projectMessages.map(async message => ({
        ...message,
        sender: (await this.getUser(message.senderId))!,
        receiver: (await this.getUser(message.receiverId))!
      }))
    );
  }

  async getConversations(userId: string): Promise<{ projectId: string; project: Project; lastMessage: MessageWithUsers; unreadCount: number }[]> {
    const userMessages = Array.from(this.messages.values())
      .filter(msg => msg.senderId === userId || msg.receiverId === userId);
    
    const conversationMap = new Map<string, Message[]>();
    userMessages.forEach(msg => {
      if (!conversationMap.has(msg.projectId)) {
        conversationMap.set(msg.projectId, []);
      }
      conversationMap.get(msg.projectId)!.push(msg);
    });

    const conversations = [];
    for (const [projectId, messages] of conversationMap.entries()) {
      const project = await this.getProject(projectId);
      if (!project) continue;
      
      const sortedMessages = messages.sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
      const lastMessage = sortedMessages[0];
      const unreadCount = messages.filter(msg => msg.receiverId === userId && !msg.read).length;
      
      conversations.push({
        projectId,
        project,
        lastMessage: {
          ...lastMessage,
          sender: (await this.getUser(lastMessage.senderId))!,
          receiver: (await this.getUser(lastMessage.receiverId))!
        },
        unreadCount
      });
    }

    return conversations.sort((a, b) => b.lastMessage.createdAt!.getTime() - a.lastMessage.createdAt!.getTime());
  }

  async markMessagesAsRead(projectId: string, userId: string): Promise<void> {
    for (const [id, message] of this.messages.entries()) {
      if (message.projectId === projectId && message.receiverId === userId) {
        message.read = true;
        this.messages.set(id, message);
      }
    }
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = {
      ...insertReview,
      id,
      createdAt: new Date(),
    };
    this.reviews.set(id, review);

    // Update contractor rating
    const contractorReviews = Array.from(this.reviews.values()).filter(r => r.contractorId === insertReview.contractorId);
    const avgRating = contractorReviews.reduce((sum, r) => sum + r.rating, 0) / contractorReviews.length;
    await this.updateContractorRating(insertReview.contractorId, avgRating, contractorReviews.length);

    return review;
  }

  async getReviewsByContractor(contractorId: string): Promise<(Review & { homeowner: User; project: Project })[]> {
    const contractorReviews = Array.from(this.reviews.values()).filter(r => r.contractorId === contractorId);
    return Promise.all(
      contractorReviews.map(async review => ({
        ...review,
        homeowner: (await this.getUser(review.homeownerId))!,
        project: (await this.getProject(review.projectId))!
      }))
    );
  }
}

export const storage = new MemStorage();
