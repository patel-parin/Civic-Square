import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Camera, Clock, Users, BarChart3, Shield } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Camera,
      title: "Photo & Video Reports",
      description: "Capture evidence with high-quality photos and videos. Visual proof helps authorities understand and prioritize issues faster.",
      color: "primary"
    },
    {
      icon: MapPin,
      title: "GPS Auto-Location",
      description: "Automatic location detection ensures precise issue reporting. No manual address entry needed - just point and report.",
      color: "accent"
    },
    {
      icon: Clock,
      title: "Real-time Tracking",
      description: "Track your reported issues from submission to resolution. Get notifications on status updates and completion.",
      color: "success"
    },
    {
      icon: Users,
      title: "Community Collaboration",
      description: "See what others are reporting in your area. Upvote important issues and collaborate for stronger community voices.",
      color: "warning"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Government officials get powerful insights with resolution metrics, heat maps, and performance analytics.",
      color: "secondary"
    },
    {
      icon: Shield,
      title: "Secure & Anonymous",
      description: "Report anonymously if preferred. Your data is protected with enterprise-grade security and privacy controls.",
      color: "primary"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'text-primary bg-primary-light';
      case 'accent':
        return 'text-accent bg-accent-light';
      case 'success':
        return 'text-success bg-success-light';
      case 'warning':
        return 'text-warning bg-warning-light';
      case 'secondary':
        return 'text-secondary bg-secondary-light';
      default:
        return 'text-primary bg-primary-light';
    }
  };

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Better Communities
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with citizen engagement to create transparent, 
            efficient civic issue resolution.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-lg transition-all duration-normal hover:-translate-y-1 border-0 shadow-md bg-gradient-card"
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${getColorClasses(feature.color)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-normal`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;