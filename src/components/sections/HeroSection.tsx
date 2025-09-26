import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Camera, Clock } from "lucide-react";
import heroImage from "@/assets/civic-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-primary/80"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container max-w-screen-xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-light text-primary text-sm font-medium mb-6">
              <MapPin className="w-4 h-4 mr-2" />
              Powered by Your Community
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Report Issues,
              <span className="block text-accent">Transform Your City</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto lg:mx-0">
              Join thousands of citizens making their communities better. Report civic issues instantly with photos, track progress, and see real change happen.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="hero"
                size="lg"
                className="group"
                onClick={() => {
                  document.getElementById("report")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Report an Issue
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                onClick={() => {
                  document.getElementById("track")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View Issue Map
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-12 text-white/80">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-accent" />
                <span className="text-sm">Photo Upload</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-sm">GPS Location</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" />
                <span className="text-sm">Real-time Tracking</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <div className="relative">
              <div className="bg-gradient-card rounded-2xl p-6 shadow-xl backdrop-blur-sm border border-white/20">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Report</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-primary-light rounded-lg">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Pothole on Main St</p>
                      <p className="text-sm text-muted-foreground">Reported 2 hours ago</p>
                    </div>
                    <div className="px-2 py-1 bg-warning/20 text-warning text-xs rounded-full">
                      In Progress
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-success-light rounded-lg">
                    <div className="w-10 h-10 bg-success rounded-full flex items-center justify-center">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Broken Street Light</p>
                      <p className="text-sm text-muted-foreground">Reported yesterday</p>
                    </div>
                    <div className="px-2 py-1 bg-success/20 text-success text-xs rounded-full">
                      Resolved
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default HeroSection;