import { MapPin, Mail, Phone, Github, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  const footerSections = [
    {
      title: "Platform",
      links: [
        { label: "Report Issue", href: "#report" },
        { label: "Track Issues", href: "#track" },
        { label: "Issue Map", href: "#map" },
        { label: "Community", href: "#community" }
      ]
    },
    {
      title: "Government",
      links: [
        { label: "Admin Portal", href: "/admin" },
        { label: "Analytics", href: "/analytics" },
        { label: "API Documentation", href: "/docs" },
        { label: "Integration Guide", href: "/integration" }
      ]
    },
    {
      title: "Resources",
      links: [
        { label: "Help Center", href: "/help" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Contact Support", href: "/support" }
      ]
    }
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container max-w-screen-xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="h-8 w-8 text-accent" />
              <span className="font-bold text-xl">CivicReport</span>
            </div>
            <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
              Empowering communities through transparent civic issue reporting and resolution. 
              Building better cities, one report at a time.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-foreground/60 hover:text-accent transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-secondary-foreground/60 hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-secondary-foreground/60 hover:text-accent transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href} 
                      className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-secondary-foreground/20 mt-12 pt-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Email Support</p>
                <p className="text-sm text-secondary-foreground/80">support@civicreport.gov</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Emergency Hotline</p>
                <p className="text-sm text-secondary-foreground/80">1-800-CIVIC-911</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">City Hall</p>
                <p className="text-sm text-secondary-foreground/80">123 Government Ave, City</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-secondary-foreground/60">
            © 2024 CivicReport Platform. All rights reserved.
          </p>
          <p className="text-sm text-secondary-foreground/60 mt-2 md:mt-0">
            Built with ❤️ for better communities
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;