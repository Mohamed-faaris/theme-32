import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  TextField,
} from "@mui/material";
import { Button } from "@mui/material";
import { Mail, Phone, MapPin, Calendar, Linkedin, Twitter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "contact@drvelumani.com",
      link: "mailto:contact@drvelumani.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Mumbai, India",
      link: "#",
    },
    {
      icon: Calendar,
      title: "Speaking Inquiries",
      value: "Schedule a Call",
      link: "#",
    },
  ];

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Connect for speaking engagements, mentorship opportunities, media
              interviews, or to discuss how we can work together to drive
              positive change.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="hover-lift animate-fade-in-up">
              <CardHeader>
                <Typography
                  variant="h5"
                  component="h2"
                  sx={{ fontFamily: "Playfair Display, serif" }}
                >
                  Send a Message
                </Typography>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <TextField
                      label="Name *"
                      variant="outlined"
                      fullWidth
                      required
                      value={formData.name}
                      onChange={handleChange}
                      name="name"
                      placeholder="Your full name"
                    />
                    <TextField
                      label="Email *"
                      variant="outlined"
                      fullWidth
                      required
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      name="email"
                      placeholder="your@email.com"
                    />
                  </div>

                  <TextField
                    label="Subject *"
                    variant="outlined"
                    fullWidth
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    name="subject"
                    placeholder="What would you like to discuss?"
                  />

                  <TextField
                    label="Message *"
                    variant="outlined"
                    fullWidth
                    required
                    multiline
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    name="message"
                    placeholder="Tell us more about your inquiry..."
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8 animate-slide-in-right">
              <Card className="hover-lift">
                <CardHeader>
                  <Typography
                    variant="h5"
                    component="h2"
                    sx={{ fontFamily: "Playfair Display, serif" }}
                  >
                    Contact Information
                  </Typography>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {info.title}
                        </h4>
                        <a
                          href={info.link}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="hover-lift">
                <CardHeader>
                  <Typography
                    variant="h5"
                    component="h2"
                    sx={{ fontFamily: "Playfair Display, serif" }}
                  >
                    Follow & Connect
                  </Typography>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center hover:bg-secondary-dark transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="w-6 h-6 text-white" />
                      </a>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Stay updated with latest insights, speaking engagements, and
                    thought leadership content.
                  </p>
                </CardContent>
              </Card>

              {/* Speaking Engagement CTA */}
              <Card className="bg-gradient-to-r from-secondary to-accent text-white hover-lift">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold font-playfair mb-3">
                    Book Speaking Engagement
                  </h3>
                  <p className="text-white/90 mb-4 text-sm">
                    Inspire your audience with insights from a proven
                    entrepreneur and healthcare visionary.
                  </p>
                  <Button variant="contained" color="secondary" fullWidth>
                    Check Availability
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
