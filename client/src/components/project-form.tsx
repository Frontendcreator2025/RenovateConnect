import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProjectSchema, type InsertProject } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";

interface ProjectFormProps {
  onSubmit: (data: InsertProject) => void;
  isLoading?: boolean;
}

const ProjectForm = ({ onSubmit, isLoading }: ProjectFormProps) => {
  const form = useForm<InsertProject>({
    resolver: zodResolver(insertProjectSchema),
    defaultValues: {
      homeownerId: "user-1", // Hardcoded for demo - in real app would come from auth
      title: "",
      description: "",
      category: "",
      budgetMin: "",
      budgetMax: "",
      timeline: "",
      location: "",
      requirements: "",
    },
  });

  const categories = [
    { value: "kitchen", label: "Kitchen" },
    { value: "bathroom", label: "Bathroom" },
    { value: "flooring", label: "Flooring" },
    { value: "painting", label: "Painting" },
    { value: "electrical", label: "Electrical" },
    { value: "plumbing", label: "Plumbing" },
    { value: "roofing", label: "Roofing" },
    { value: "landscaping", label: "Landscaping" },
  ];

  const budgetRanges = [
    { min: "0", max: "5000", label: "Under $5,000" },
    { min: "5000", max: "15000", label: "$5,000 - $15,000" },
    { min: "15000", max: "30000", label: "$15,000 - $30,000" },
    { min: "30000", max: "50000", label: "$30,000 - $50,000" },
    { min: "50000", max: "100000", label: "$50,000+" },
  ];

  const timelines = [
    { value: "asap", label: "ASAP" },
    { value: "1-month", label: "Within 1 month" },
    { value: "3-months", label: "Within 3 months" },
    { value: "6-months", label: "Within 6 months" },
    { value: "flexible", label: "Flexible" },
  ];

  const handleBudgetSelect = (value: string) => {
    const range = budgetRanges.find(r => `${r.min}-${r.max}` === value);
    if (range) {
      form.setValue("budgetMin", range.min);
      form.setValue("budgetMax", range.max);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Title</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="e.g., Kitchen Renovation"
                    {...field}
                    data-testid="project-title-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Category</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="project-category-select">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe your project in detail, including materials, timeline, and any specific requirements..."
                  className="min-h-[100px]"
                  {...field}
                  data-testid="project-description-textarea"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormItem>
            <FormLabel>Budget Range</FormLabel>
            <Select onValueChange={handleBudgetSelect}>
              <SelectTrigger data-testid="project-budget-select">
                <SelectValue placeholder="Select Budget Range" />
              </SelectTrigger>
              <SelectContent>
                {budgetRanges.map((range) => (
                  <SelectItem key={`${range.min}-${range.max}`} value={`${range.min}-${range.max}`}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>

          <FormField
            control={form.control}
            name="timeline"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Timeline</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="project-timeline-select">
                      <SelectValue placeholder="Select Timeline" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {timelines.map((timeline) => (
                      <SelectItem key={timeline.value} value={timeline.value}>
                        {timeline.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Location</FormLabel>
              <FormControl>
                <Input
                  placeholder="City, State"
                  {...field}
                  data-testid="project-location-input"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="requirements"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Requirements (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any specific requirements, licenses needed, etc."
                  {...field}
                  data-testid="project-requirements-textarea"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Once you post your project, verified contractors in your area will submit competitive bids. 
            You'll receive notifications and can review contractor profiles, portfolios, and reviews before making your decision.
          </AlertDescription>
        </Alert>

        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" data-testid="save-draft-button">
            Save Draft
          </Button>
          <Button 
            type="submit" 
            disabled={isLoading}
            data-testid="submit-project-button"
          >
            {isLoading ? "Posting..." : "Post Project"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ProjectForm;
