"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { useState } from "react"
import { CheckCircle2 } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Luxury Residential Complex",
    category: "Structural Work",
    location: "Mumbai, Maharashtra",
    year: "2024",
    image: "/images/hero-banner.png",
    description: "Complete construction of 12-story residential tower with modern amenities and sustainable design.",
    workDetails: [
      "Foundation & RCC structural work",
      "Complete MEP installations",
      "High-rise construction with advanced safety measures",
      "Premium finishing and landscaping",
    ],
    feedback:
      "Outstanding quality and timely delivery. The structural integrity and attention to detail exceeded our expectations. Highly recommended!",
  },
  {
    id: 2,
    title: "Modern Kitchen Renovation",
    category: "Interiors",
    location: "Pune, Maharashtra",
    year: "2024",
    image: "/images/3.png",
    description: "Contemporary kitchen design with premium fittings, smart storage solutions, and elegant finishes.",
    workDetails: [
      "Custom modular kitchen design",
      "Premium countertop installation",
      "Advanced lighting solutions",
      "Plumbing and electrical upgrades",
    ],
    feedback:
      "Transformed our kitchen into a dream space! Professional team, transparent pricing, and beautiful execution. Worth every penny.",
  },
  {
    id: 3,
    title: "Commercial Building Facade",
    category: "Redevelopment",
    location: "Bengaluru, Karnataka",
    year: "2023",
    image: "/images/5.png",
    description: "Complete facade renovation with modern cladding and energy-efficient glazing systems.",
    workDetails: [
      "ACP cladding installation",
      "Energy-efficient glass facade",
      "Waterproofing and weatherproofing",
      "Structural repairs and reinforcement",
    ],
    feedback:
      "The facade transformation has completely revitalized our building. Excellent project management and quality workmanship throughout.",
  },
  {
    id: 4,
    title: "Heritage Home Restoration",
    category: "Redevelopment",
    location: "Goa",
    year: "2023",
    image: "/images/1.png",
    description: "Careful restoration of 100-year-old Portuguese villa preserving original architecture.",
    workDetails: [
      "Heritage structure assessment",
      "Preservation of original features",
      "Foundation strengthening",
      "Period-appropriate materials sourcing",
    ],
    feedback:
      "VMS Infra Group handled our heritage property with utmost care and respect. They preserved the soul while modernizing the functionality.",
  },
  {
    id: 5,
    title: "Infrastructure Development",
    category: "Structural Work",
    location: "Hyderabad, Telangana",
    year: "2023",
    image: "/images/8.png",
    description: "Large-scale infrastructure project including foundations, RCC work, and structural elements.",
    workDetails: [
      "Deep foundation systems",
      "Complex RCC structural elements",
      "Advanced formwork solutions",
      "Quality testing and compliance",
    ],
    feedback:
      "Impressive execution of complex structural work. The team's engineering expertise and safety protocols are commendable.",
  },
  {
    id: 6,
    title: "Premium Interior Fit-out",
    category: "Interiors",
    location: "Delhi NCR",
    year: "2024",
    image: "/images/6.png",
    description: "Complete interior renovation including lighting, electrical work, and custom installations.",
    workDetails: [
      "Designer lighting fixtures",
      "Complete electrical rewiring",
      "Custom carpentry and joinery",
      "Premium paint and finishes",
    ],
    feedback:
      "Exceptional attention to detail! The lighting design and electrical work have transformed our space beautifully.",
  },
  {
    id: 7,
    title: "Tile & Flooring Excellence",
    category: "Interiors",
    location: "Chennai, Tamil Nadu",
    year: "2023",
    image: "/images/4.png",
    description: "Premium flooring installation across residential apartments with imported materials.",
    workDetails: [
      "Imported marble and tile installation",
      "Precision leveling and alignment",
      "Underfloor preparation",
      "Grout and sealant application",
    ],
    feedback:
      "Flawless flooring installation! The precision and craftsmanship are evident in every corner. Truly professional work.",
  },
  {
    id: 8,
    title: "Structural Ceiling Work",
    category: "Structural Work",
    location: "Kolkata, West Bengal",
    year: "2024",
    image: "/images/2.png",
    description: "Advanced ceiling construction with modern structural techniques and quality materials.",
    workDetails: [
      "Gypsum board false ceiling",
      "Structural framing systems",
      "MEP coordination and integration",
      "Acoustic treatment solutions",
    ],
    feedback:
      "High-quality ceiling work with perfect finish. The team coordinated well with other trades and maintained the schedule.",
  },
  {
    id: 9,
    title: "Residential Plumbing Solutions",
    category: "Interiors",
    location: "Ahmedabad, Gujarat",
    year: "2023",
    image: "/images/7.png",
    description: "Complete plumbing and sanitary installations for multi-unit residential complex.",
    workDetails: [
      "Complete plumbing system design",
      "Premium sanitary ware installation",
      "Water supply and drainage systems",
      "Leak-proof testing and certification",
    ],
    feedback:
      "Excellent plumbing work with no issues post-completion. Transparent quotation and timely execution as promised.",
  },
]

export default function ProjectsPage() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Projects</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/90 text-pretty">
            Showcasing 150+ successful projects across residential, commercial, and infrastructure sectors
          </p>
        </div>
      </section>

      {/* Projects Grid - Updated with overlay hover effect */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="relative"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />

                    {/* Hover Overlay with Project Details on half the image */}
                    {hoveredProject === project.id && (
                      <div className="absolute inset-0 bg-primary/95 backdrop-blur-sm animate-in fade-in duration-300 overflow-y-auto">
                        <div className="p-4 h-full flex flex-col">
                          <div className="mb-3">
                            <h4 className="text-sm font-bold mb-2 text-primary-foreground">Work Details</h4>
                            <ul className="space-y-1.5">
                              {project.workDetails.map((detail, index) => (
                                <li key={index} className="text-xs flex items-start gap-1.5">
                                  <CheckCircle2 className="h-3 w-3 text-secondary mt-0.5 flex-shrink-0" />
                                  <span className="text-primary-foreground">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-auto pt-3 border-t border-primary-foreground/20">
                            <h4 className="text-sm font-bold mb-2 text-primary-foreground">Client Feedback</h4>
                            <p className="text-xs text-primary-foreground/90 leading-relaxed italic">
                              "{project.feedback}"
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="secondary">{project.category}</Badge>
                      <span className="text-sm text-muted-foreground">{project.year}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-balance">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{project.location}</p>
                    <p className="text-sm leading-relaxed">{project.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">
            Quality Work in Every Project
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image src="/images/1.png" alt="Project planning" fill className="object-cover" />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image src="/images/6.png" alt="Precision work" fill className="object-cover" />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image src="/images/4.png" alt="Quality finishing" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">Completed Projects</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">20+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Team Members</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
