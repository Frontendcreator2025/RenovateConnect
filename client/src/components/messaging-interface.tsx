import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Phone, Video, MoreVertical } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

interface MessagingInterfaceProps {
  userId: string;
  selectedConversationId?: string;
  onConversationSelect?: (conversationId: string) => void;
  height?: string;
}

const MessagingInterface = ({ 
  userId, 
  selectedConversationId, 
  onConversationSelect,
  height = "600px"
}: MessagingInterfaceProps) => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(
    selectedConversationId || null
  );
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: conversations = [], isLoading: conversationsLoading } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations", userId],
    queryFn: async () => {
      const response = await fetch(`/api/conversations/${userId}`);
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
      queryClient.invalidateQueries({ queryKey: ["/api/conversations", userId] });
      setNewMessage("");
      scrollToBottom();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const markAsReadMutation = useMutation({
    mutationFn: async ({ projectId, userId }: { projectId: string; userId: string }) => {
      const response = await apiRequest("PATCH", `/api/messages/read/${projectId}/${userId}`, {});
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations", userId] });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (selectedConversationId && selectedConversationId !== selectedConversation) {
      setSelectedConversation(selectedConversationId);
    }
  }, [selectedConversationId, selectedConversation]);

  const handleConversationSelect = (conversationId: string) => {
    setSelectedConversation(conversationId);
    onConversationSelect?.(conversationId);
    
    // Mark messages as read
    markAsReadMutation.mutate({ projectId: conversationId, userId });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const selectedConversationData = conversations.find(c => c.projectId === selectedConversation);
    if (!selectedConversationData) return;

    // Determine receiver (the other person in the conversation)
    const receiverId = selectedConversationData.lastMessage.senderId === userId 
      ? selectedConversationData.lastMessage.receiverId 
      : selectedConversationData.lastMessage.senderId;

    sendMessageMutation.mutate({
      projectId: selectedConversation,
      senderId: userId,
      receiverId,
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

  const formatMessageTime = (date: Date) => {
    const now = new Date();
    const messageDate = new Date(date);
    const diffInHours = (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return messageDate.toLocaleDateString();
    }
  };

  return (
    <Card className="overflow-hidden" style={{ height }}>
      <div className="flex h-full">
        {/* Conversations List */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-semibold text-gray-900" data-testid="conversations-header">
              Messages
            </h3>
          </div>
          
          <ScrollArea className="flex-1">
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
                <p className="text-gray-600 text-sm">
                  Start a conversation by posting a project and receiving bids from contractors.
                </p>
              </div>
            ) : (
              <div>
                {conversations.map((conversation, index) => (
                  <div key={conversation.projectId}>
                    <div
                      onClick={() => handleConversationSelect(conversation.projectId)}
                      className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                        selectedConversation === conversation.projectId 
                          ? "border-l-4 border-primary bg-blue-50" 
                          : ""
                      }`}
                      data-testid={`conversation-item-${conversation.projectId}`}
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage 
                            src={conversation.lastMessage.sender.avatar} 
                            alt={`${conversation.lastMessage.sender.firstName} ${conversation.lastMessage.sender.lastName}`}
                          />
                          <AvatarFallback data-testid={`conversation-avatar-${conversation.projectId}`}>
                            {conversation.lastMessage.sender.firstName[0]}
                            {conversation.lastMessage.sender.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900 truncate" data-testid={`conversation-project-${conversation.projectId}`}>
                              {conversation.project.title}
                            </p>
                            <span className="text-xs text-gray-500" data-testid={`conversation-time-${conversation.projectId}`}>
                              {formatMessageTime(conversation.lastMessage.createdAt!)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate" data-testid={`conversation-last-message-${conversation.projectId}`}>
                            {conversation.lastMessage.senderId === userId ? "You: " : ""}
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
                    {index < conversations.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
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
                      <Avatar className="h-10 w-10">
                        <AvatarImage 
                          src={selectedConversationData.lastMessage.sender.avatar} 
                          alt="Contact"
                        />
                        <AvatarFallback data-testid="chat-header-avatar">
                          {selectedConversationData.lastMessage.sender.firstName[0]}
                          {selectedConversationData.lastMessage.sender.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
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
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" data-testid="chat-menu-button">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Project Details</DropdownMenuItem>
                          <DropdownMenuItem>Archive Conversation</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Block User</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4" data-testid="messages-container">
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
                          message.senderId === userId ? "justify-end" : ""
                        }`}
                        data-testid={`message-${message.id}`}
                      >
                        {message.senderId !== userId && (
                          <Avatar className="h-8 w-8">
                            <AvatarImage 
                              src={message.sender.avatar} 
                              alt={`${message.sender.firstName} ${message.sender.lastName}`}
                            />
                            <AvatarFallback data-testid={`message-avatar-${message.id}`}>
                              {message.sender.firstName[0]}{message.sender.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div className={`flex-1 max-w-md ${message.senderId === userId ? "order-first" : ""}`}>
                          <div className={`flex items-center space-x-2 mb-1 ${
                            message.senderId === userId ? "justify-end" : ""
                          }`}>
                            <span className="text-sm font-medium text-gray-900" data-testid={`message-sender-${message.id}`}>
                              {message.senderId === userId ? "You" : `${message.sender.firstName} ${message.sender.lastName}`}
                            </span>
                            <span className="text-xs text-gray-500" data-testid={`message-time-${message.id}`}>
                              {formatMessageTime(message.createdAt!)}
                            </span>
                          </div>
                          <div className={`rounded-lg p-3 ${
                            message.senderId === userId 
                              ? "bg-primary text-white" 
                              : "bg-gray-100 text-gray-900"
                          }`}>
                            <p className="text-sm whitespace-pre-wrap" data-testid={`message-content-${message.id}`}>
                              {message.content}
                            </p>
                          </div>
                        </div>
                        {message.senderId === userId && (
                          <Avatar className="h-8 w-8">
                            <AvatarImage 
                              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32" 
                              alt="Your profile"
                            />
                            <AvatarFallback data-testid={`message-your-avatar-${message.id}`}>
                              You
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
              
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
  );
};

export default MessagingInterface;
