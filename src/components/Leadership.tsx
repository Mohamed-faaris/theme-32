import { Card, CardContent } from "@mui/material";
import { Button } from "@mui/material";
import { BookOpen, Mic, Video, Users } from "lucide-react";

const Leadership = () => {
  const content = [
    {
      icon: BookOpen,
      title: "Articles & Insights",
      description:
        "Thought-provoking articles on entrepreneurship, healthcare innovation, and leadership",
      count: "50+ Articles",
      color: "bg-primary",
    },
    {
      icon: Mic,
      title: "Podcast Appearances",
      description:
        "Sharing wisdom and experiences on leading business and entrepreneurship podcasts",
      count: "25+ Episodes",
      color: "bg-secondary",
    },
    {
      icon: Video,
      title: "Video Interviews",
      description:
        "In-depth discussions on building sustainable businesses and social impact",
      count: "30+ Videos",
      color: "bg-accent",
    },
    {
      icon: Users,
      title: "Mentorship Programs",
      description:
        "Guiding the next generation of entrepreneurs through structured mentorship",
      count: "100+ Mentees",
      color: "bg-primary",
    },
  ];

  const topics = [
    "Entrepreneurial Mindset & Resilience",
    "Healthcare Innovation & Accessibility",
    "Building Scalable Business Models",
    "Leadership in Crisis Management",
    "Social Impact Through Business",
    "From Research to Entrepreneurship",
  ];

  return (
    <section id="leadership" className="py-20 bg-muted">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Thought Leadership
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Sharing decades of entrepreneurial wisdom, scientific insights,
              and leadership experience to inspire and guide the next generation
              of innovators.
            </p>
          </div>

          {/* Content Types */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {content.map((item, index) => (
              <Card
                key={index}
                className="hover-lift animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 ${item.color} rounded-lg flex items-center justify-center mx-auto mb-4`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="text-primary font-semibold text-sm">
                    {item.count}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Featured Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 animate-fade-in-up">
              <h3 className="text-3xl font-bold font-playfair text-foreground">
                Key Speaking Topics
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Dr. Velumani's speaking engagements cover a wide range of topics
                that blend scientific rigor with entrepreneurial wisdom,
                offering audiences practical insights from his remarkable
                journey.
              </p>
              <div className="space-y-3">
                {topics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-foreground font-medium">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="bg-gradient-to-br from-primary to-secondary text-white hover-lift animate-scale-in">
              <CardContent className="p-8">
                <h4 className="text-2xl font-bold font-playfair mb-4">
                  Latest Insights
                </h4>
                <blockquote className="text-lg text-white/90 mb-6 italic">
                  "Innovation is not just about creating something new; it's
                  about creating something that makes a meaningful difference in
                  people's lives."
                </blockquote>
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <h5 className="font-semibold mb-2">Recent Article</h5>
                    <p className="text-sm text-white/80">
                      "Building Healthcare Accessibility: Lessons from Three
                      Decades of Innovation"
                    </p>
                  </div>
                  <Button variant="contained" color="secondary" fullWidth>
                    Read Latest Article
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <Card className="bg-background border-2 border-primary hover-lift">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold font-playfair text-foreground mb-4">
                Request Content or Collaboration
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Interested in featuring Dr. Velumani's insights in your
                publication, podcast, or event? Let's discuss how his
                experiences can add value to your audience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="contained" color="primary">
                  Request Interview
                </Button>
                <Button variant="outlined">Media Kit</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
