import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, MapPin, Upload, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ReportForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const issueCategories = [
    "Road & Infrastructure",
    "Street Lighting",
    "Waste Management", 
    "Water & Drainage",
    "Parks & Recreation",
    "Public Safety",
    "Noise Complaints",
    "Building Code Violations",
    "Other"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Issue Reported Successfully!",
        description: "Your report has been submitted and assigned ticket #CR-2024-0123. You'll receive updates via email.",
      });
    }, 2000);
  };

  return (
    <section id="report" className="py-20">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Report a Civic Issue
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Help improve your community by reporting issues. Our team will review and address your concerns promptly.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl border-0 bg-gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="w-5 h-5 text-primary" />
                Issue Report Form
              </CardTitle>
              <CardDescription>
                Please provide as much detail as possible to help us resolve the issue quickly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Issue Category</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {issueCategories.map((category) => (
                          <SelectItem key={category} value={category.toLowerCase().replace(/\s+/g, '-')}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority Level</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low - Minor inconvenience</SelectItem>
                        <SelectItem value="medium">Medium - Affects daily life</SelectItem>
                        <SelectItem value="high">High - Safety concern</SelectItem>
                        <SelectItem value="urgent">Urgent - Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Issue Title</Label>
                  <Input 
                    id="title"
                    placeholder="Brief description of the issue"
                    required
                    className="text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Detailed Description</Label>
                  <Textarea 
                    id="description"
                    placeholder="Provide detailed information about the issue, including when it started, how it affects you, and any other relevant details..."
                    required
                    className="min-h-32 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="location"
                      placeholder="Street address or nearby landmark"
                      required
                      className="text-base flex-1"
                    />
                    <Button type="button" variant="outline" size="icon" className="shrink-0">
                      <MapPin className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Click the location icon to auto-detect your current location
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Photo Evidence</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer group">
                    <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2 group-hover:text-primary transition-colors" />
                    <p className="text-muted-foreground mb-2">
                      <span className="font-medium">Click to upload photos</span> or drag and drop
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG, WebP up to 10MB each (max 5 photos)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-4 bg-primary-light rounded-lg">
                  <input type="checkbox" id="anonymous" className="rounded" />
                  <Label htmlFor="anonymous" className="text-sm text-primary">
                    Submit this report anonymously
                  </Label>
                </div>

                <Button 
                  type="submit" 
                  variant="hero" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Submitting Report...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Issue Report
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ReportForm;