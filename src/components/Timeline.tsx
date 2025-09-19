import { Card, CardContent } from "@mui/material";
import { Chip } from "@mui/material";

const Timeline = () => {
  const milestones = [
    {
      year: "1955",
      title: "Humble Beginnings",
      description:
        "Born in a small village in Tamil Nadu, India, to a family of modest means",
      category: "Early Life",
      color: "bg-muted",
    },
    {
      year: "1979",
      title: "Scientific Foundation",
      description:
        "Completed PhD in Biochemistry, establishing strong scientific credentials",
      category: "Education",
      color: "bg-primary",
    },
    {
      year: "1979-1994",
      title: "BARC Research Years",
      description:
        "15 years of pioneering research at Bhabha Atomic Research Centre in nuclear medicine",
      category: "Research",
      color: "bg-secondary",
    },
    {
      year: "1996",
      title: "Thyrocare Foundation",
      description:
        "Founded Thyrocare Technologies with ₹1 lakh, starting the healthcare revolution",
      category: "Entrepreneurship",
      color: "bg-accent",
    },
    {
      year: "2000-2010",
      title: "Rapid Expansion",
      description:
        "Built nationwide network of diagnostic centers, making healthcare accessible",
      category: "Growth",
      color: "bg-primary",
    },
    {
      year: "2016",
      title: "IPO Success",
      description:
        "Thyrocare went public, achieving remarkable valuation and market recognition",
      category: "Milestone",
      color: "bg-secondary",
    },
    {
      year: "2021",
      title: "Strategic Partnership",
      description:
        "PharmEasy acquired majority stake, valuing company at ₹8,000+ crores",
      category: "Achievement",
      color: "bg-accent",
    },
    {
      year: "Present",
      title: "Mentorship & Legacy",
      description:
        "Actively mentoring entrepreneurs and sharing wisdom through speaking engagements",
      category: "Leadership",
      color: "bg-primary",
    },
  ];

  return (
    <section id="journey" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Entrepreneurial Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A timeline of transformation from a small-town scientist to a
              healthcare visionary, building one of India's most successful
              diagnostic companies.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

            {/* Timeline Items */}
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="relative timeline-item animate-slide-in-right"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="timeline-dot"></div>

                  <Card className="ml-8 hover-lift">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div className="flex items-center gap-3 mb-2 sm:mb-0">
                          <span className="text-2xl font-bold font-playfair text-primary">
                            {milestone.year}
                          </span>
                          <Chip
                            label={milestone.category}
                            variant="outlined"
                            size="small"
                          />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold font-playfair text-foreground mb-3">
                        {milestone.title}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed">
                        {milestone.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="bg-gradient-to-r from-primary to-secondary text-white hover-lift">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold font-playfair mb-4">
                  The Journey Continues
                </h3>
                <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
                  From startup struggles to IPO success, every milestone
                  represents countless lives impacted and a healthcare system
                  transformed.
                </p>
                <Chip
                  label="30+ Years of Innovation"
                  color="secondary"
                  sx={{ fontSize: "1.125rem", px: 3, py: 1 }}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
