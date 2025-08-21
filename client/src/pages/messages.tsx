import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Send, Phone, Video } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { MessageWithUsers, InsertMessage } from "@shared/schema";

interface Conversation {
  projectId: string;
  project: {
    id: string;
    title: string;
    category: string;
  };
  lastMessage: MessageWithUsers;
  unreadCount: number;
}

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: conversations = [], isLoading: conversationsLoading } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations/user-1"], // Hardcoded for demo
    queryFn: async () => {
      const response = await fetch("/api/conversations/user-1");
      return response.json();
    },
  });

  const { data: messages = [], isLoading: messagesLoading } = useQuery<MessageWithUsers[]>({
    queryKey: ["/api/messages/project", selectedConversation],
    queryFn: async () => {
      if (!selectedConversation) return [];
      const response = await fetch(`/api/messages/project/${selectedConversation}`);
      return response.json();
    },
    enabled: !!selectedConversation,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: InsertMessage) => {
      const response = await apiRequest("POST", "/api/messages", messageData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages/project", selectedConversation] });
      queryClient.invalidateQueries({ queryKey: ["/api/conversations/user-1"] });
      setNewMessage("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    // For demo purposes, we'll determine the receiver as the first contractor
    // In a real app, this would be determined from the conversation context
    sendMessageMutation.mutate({
      projectId: selectedConversation,
      senderId: "user-1",
      receiverId: "user-2", // Hardcoded for demo
      content: newMessage.trim(),
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const selectedConversationData = conversations.find(c => c.projectId === selectedConversation);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-gray-600">Communicate with contractors about your projects</p>
        </div>

        <Card className="overflow-hidden">
          <div className="flex h-[600px]">
            {/* Conversations List */}
            <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <h3 className="font-semibold text-gray-900">Conversations</h3>
              </div>
              
              {conversationsLoading ? (
                <div className="p-4 space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-200 rounded mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : conversations.length === 0 ? (
                <div className="p-8 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Messages</h3>
                  <p className="text-gray-600">Start a conversation by posting a project and receiving bids from contractors.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {conversations.map((conversation) => (
                    <div
                      key={conversation.projectId}
                      onClick={() => setSelectedConversation(conversation.projectId)}
                      className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                        selectedConversation === conversation.projectId 
                          ? "border-l-4 border-primary bg-blue-50" 
                          : ""
                      }`}
                      data-testid={`conversation-${conversation.projectId}`}
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={conversation.lastMessage.sender.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"}
                          alt={`${conversation.lastMessage.sender.firstName} ${conversation.lastMessage.sender.lastName}`}
                          className="w-10 h-10 rounded-full object-cover"
                          data-testid={`conversation-avatar-${conversation.projectId}`}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900 truncate" data-testid={`conversation-project-${conversation.projectId}`}>
                              {conversation.project.title}
                            </p>
                            <span className="text-xs text-gray-500">
                              {new Date(conversation.lastMessage.createdAt!).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate" data-testid={`conversation-last-message-${conversation.projectId}`}>
                            {conversation.lastMessage.content}
                          </p>
                          {conversation.unreadCount > 0 && (
                            <Badge className="mt-1" data-testid={`conversation-unread-${conversation.projectId}`}>
                              {conversation.unreadCount} new
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {!selectedConversation ? (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Conversation</h3>
                    <p className="text-gray-600">Choose a conversation from the left to start messaging.</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Chat Header */}
                  {selectedConversationData && (
                    <div className="p-4 border-b border-gray-200 bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <img
                            src={selectedConversationData.lastMessage.sender.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"}
                            alt="Contact"
                            className="w-10 h-10 rounded-full object-cover"
                            data-testid="chat-header-avatar"
                          />
                          <div>
                            <h3 className="font-semibold text-gray-900" data-testid="chat-header-name">
                              {selectedConversationData.lastMessage.sender.firstName} {selectedConversationData.lastMessage.sender.lastName}
                            </h3>
                            <p className="text-sm text-gray-600" data-testid="chat-header-project">
                              {selectedConversationData.project.title}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm" data-testid="chat-phone-button">
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" data-testid="chat-video-button">
                            <Video className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4" data-testid="messages-container">
                    {messagesLoading ? (
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="animate-pulse">
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                              <div className="flex-1 max-w-md">
                                <div className="h-16 bg-gray-200 rounded-lg"></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex items-start space-x-3 ${
                            message.senderId === "user-1" ? "justify-end" : ""
                          }`}
                          data-testid={`message-${message.id}`}
                        >
                          {message.senderId !== "user-1" && (
                            <img
                              src={message.sender.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32"}
                              alt={`${message.sender.firstName} ${message.sender.lastName}`}
                              className="w-8 h-8 rounded-full object-cover"
                              data-testid={`message-avatar-${message.id}`}
                            />
                          )}
                          <div className={`flex-1 max-w-md ${message.senderId === "user-1" ? "order-first" : ""}`}>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-sm font-medium text-gray-900" data-testid={`message-sender-${message.id}`}>
                                {message.senderId === "user-1" ? "You" : `${message.sender.firstName} ${message.sender.lastName}`}
                              </span>
                              <span className="text-xs text-gray-500" data-testid={`message-time-${message.id}`}>
                                {new Date(message.createdAt!).toLocaleTimeString()}
                              </span>
                            </div>
                            <div className={`rounded-lg p-3 ${
                              message.senderId === "user-1" 
                                ? "bg-primary text-white" 
                                : "bg-gray-100 text-gray-900"
                            }`}>
                              <p className="text-sm" data-testid={`message-content-${message.id}`}>
                                {message.content}
                              </p>
                            </div>
                          </div>
                          {message.senderId === "user-1" && (
                            <img
                              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32"
                              alt="Your profile"
                              className="w-8 h-8 rounded-full object-cover"
                              data-testid={`message-your-avatar-${message.id}`}
                            />
                          )}
                        </div>
                      ))
                    )}
                  </div>
                  
                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message..."
                        className="flex-1"
                        disabled={sendMessageMutation.isPending}
                        data-testid="message-input"
                      />
                      <Button 
                        onClick={handleSendMessage}
                        disabled={sendMessageMutation.isPending || !newMessage.trim()}
                        data-testid="send-message-button"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Messages;
