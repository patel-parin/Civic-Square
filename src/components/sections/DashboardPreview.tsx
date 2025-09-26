import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Eye, MapPin, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import dashboardImage from "@/assets/dashboard-preview.jpg";

const DashboardPreview = () => {
  const stats = [
    { label: "Issues Reported", value: "1,247", change: "+12%", icon: AlertTriangle, color: "primary" },
    { label: "Issues Resolved", value: "1,089", change: "+18%", icon: CheckCircle, color: "success" },
    { label: "Avg. Resolution Time", value: "3.2 days", change: "-0.5 days", icon: Clock, color: "accent" },
    { label: "Community Score", value: "87%", change: "+5%", icon: BarChart3, color: "warning" }
  ];

  const recentIssues = [
    {
      id: "CR-2024-0123",
      title: "Pothole on Main Street",
      category: "Road & Infrastructure", 
      status: "In Progress",
      priority: "High",
      reporter: "John D.",
      time: "2 hours ago",
      statusColor: "warning"
    },
    {
      id: "CR-2024-0122", 
      title: "Broken Street Light",
      category: "Street Lighting",
      status: "Resolved",
      priority: "Medium",
      reporter: "Sarah M.",
      time: "1 day ago",
      statusColor: "success"
    },
    {
      id: "CR-2024-0121",
      title: "Overflowing Garbage Bin",
      category: "Waste Management",
      status: "Assigned",
      priority: "Low",
      reporter: "Mike R.", 
      time: "3 days ago",
      statusColor: "accent"
    }
  ];

  const getStatusColorClasses = (color: string) => {
    switch (color) {
      case 'success':
        return 'bg-success/20 text-success';
      case 'warning':
        return 'bg-warning/20 text-warning';
      case 'accent':
        return 'bg-accent/20 text-accent';
      default:
        return 'bg-primary/20 text-primary';
    }
  };

  return (
    <section id="track" className="py-20 bg-muted/30">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Transparent Issue Tracking
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Track the progress of reported issues with real-time updates. Government officials and citizens 
            can monitor resolution progress together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="shadow-md border-0 bg-gradient-card hover:shadow-lg transition-all duration-normal">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                          <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                          <p className="text-xs text-success">{stat.change} from last month</p>
                        </div>
                        <div className={`w-10 h-10 rounded-lg bg-${stat.color}/20 flex items-center justify-center`}>
                          <Icon className={`w-5 h-5 text-${stat.color}`} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Recent Issues */}
            <Card className="shadow-xl border-0 bg-gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  Recent Issue Reports
                </CardTitle>
                <CardDescription>
                  Latest civic issues reported by community members
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentIssues.map((issue) => (
                    <div key={issue.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-foreground">{issue.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {issue.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>#{issue.id}</span>
                          <span>by {issue.reporter}</span>
                          <span>{issue.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColorClasses(issue.statusColor)}>
                          {issue.status}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {issue.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Issues
                </Button>
              </CardContent>
            </Card>

            {/* Progress Tracking */}
            <Card className="shadow-md border-0 bg-gradient-card">
              <CardHeader>
                <CardTitle>Monthly Resolution Progress</CardTitle>
                <CardDescription>Track how efficiently issues are being resolved</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Resolution Rate</span>
                    <span className="font-medium">87.4%</span>
                  </div>
                  <Progress value={87.4} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Community Satisfaction</span>
                    <span className="font-medium">92.1%</span>
                  </div>
                  <Progress value={92.1} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Response Time</span>
                    <span className="font-medium">94.3%</span>
                  </div>
                  <Progress value={94.3} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:sticky lg:top-8">
            <Card className="shadow-xl border-0 bg-gradient-card overflow-hidden">
              <div className="relative">
                <img 
                  src={dashboardImage} 
                  alt="Civic Dashboard Interface"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-2">Interactive Issue Map</h3>
                  <p className="text-white/90 text-sm">
                    View all reported issues on an interactive map with real-time status updates
                  </p>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <span className="text-sm">High Priority Issues</span>
                    <Badge variant="destructive" className="ml-auto">23</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-warning"></div>
                    <span className="text-sm">In Progress</span>
                    <Badge className="bg-warning/20 text-warning ml-auto">156</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-success"></div>
                    <span className="text-sm">Resolved This Week</span>
                    <Badge className="bg-success/20 text-success ml-auto">89</Badge>
                  </div>
                </div>
                <Button variant="civic" className="w-full mt-6">
                  <MapPin className="w-4 h-4 mr-2" />
                  Explore Issue Map
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;