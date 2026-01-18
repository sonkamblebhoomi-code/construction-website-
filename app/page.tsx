import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Hammer,
  Home,
  Users,
  Wrench,
  Lightbulb,
  PaintBucket,
  HardHat,
  Layers,
  Drill,
  PanelTop,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="relative bg-primary text-primary-foreground py-32 md:py-48 mt-20 overflow-hidden">
        {/* Hero banner background image - full cover */}
        <div className="absolute inset-0">
          <Image src="/images/hero-banner.png" alt="" fill className="object-cover object-top" />
        </div>

        {/* Gradient overlay - dark blue from left to right */}
        <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/70 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance drop-shadow-lg">
              Building Your Dreams Into Reality
            </h1>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/95 text-pretty leading-relaxed drop-shadow">
              Your vision our foundation - Professional construction services with over 20 years of excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" asChild className="shadow-lg">
                <Link href="/contact">Get a Quote</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary shadow-lg"
                asChild
              >
                <Link href="/projects">View Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 md:py-32 bg-blue-50">
        <div className="container mx-auto px-4">
          {/* Title above cards */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16 text-balance text-center text-blue-900">
            Who Are We?
          </h2>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start lg:items-center">
            {/* Left partition - Two responsive cards */}
            <div className="space-y-6">
              {/* Card 1 */}
              <div className="bg-blue-100/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 hover-lift animate-slide-in-left">
                <p className="text-sm md:text-base lg:text-lg text-blue-900 leading-relaxed">
                  VMS Infra Group is a professionally managed construction company offering end-to-end solutions
                  across the project lifecycle, from concept and design to execution and handover. Backed by
                  experienced engineers, skilled work force and strong project management systems we consistently
                  deliver projects that meet the highest standards of quality, durability and compliance.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-blue-100/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 hover-lift animate-slide-in-left animation-delay-200">
                <p className="text-sm md:text-base lg:text-lg text-blue-900 leading-relaxed">
                  We don't just build structures; we build the stage for your future.
                  At VMS Infra Group, we treat your vision as our blueprint, ensuring that every beam placed and
                  every finish applied reflects our commitment to turning ambitious concepts into enduring landmarks.
                </p>
              </div>
            </div>

            {/* Right partition - Stacked layered images */}
            <div className="relative w-full h-80 md:h-96 lg:h-full lg:min-h-96">
              {/* Layer 1 - intro-1.png (back) */}
              <div className="absolute top-0 left-0 w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden shadow-lg z-0 border-3 border-blue-200 animate-scale-in hover-scale">
                <Image src="/images/intro-1.png" alt="Construction planning" fill className="object-cover" />
              </div>

              {/* Layer 2 - intro-2.png */}
              <div className="absolute top-12 left-20 md:top-16 md:left-24 lg:top-20 lg:left-32 w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden shadow-xl z-10 border-3 border-blue-100 animate-scale-in animation-delay-200 hover-scale animate-float">
                <Image src="/images/intro-2.png" alt="Construction execution" fill className="object-cover" />
              </div>

              {/* Layer 3 - intro-3.png */}
              <div className="absolute top-24 left-40 md:top-32 md:left-48 lg:top-40 lg:left-56 w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden shadow-2xl z-20 border-3 border-blue-100 animate-scale-in animation-delay-400 hover-scale animate-float animation-delay-100">
                <Image src="/images/intro-3.png" alt="Construction completion" fill className="object-cover" />
              </div>

              {/* Layer 4 - intro-4.png (front) */}
              <div className="absolute top-36 left-60 md:top-48 md:left-72 lg:top-60 lg:left-80 w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden shadow-2xl z-30 border-3 border-blue-100 animate-scale-in animation-delay-600 hover-scale animate-float animation-delay-200">
                <Image src="/images/intro-4.png" alt="Construction final" fill className="object-cover" />
              </div>

              {/* Layer 4 - intro-4.png (front) */}
              {/* <div className="absolute bottom-0 right-0 w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden shadow-2xl z-30 border-3 border-blue-100">
                <Image src="/images/intro-4.png" alt="Construction final" fill className="object-cover" />
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      {/* <section className="py-16 md:py-24 bg-secondary">
        <div className="relative h-64 md:h-96">
          <Image src="/images/team-banner.png" alt="" fill className="object-cover" />
        </div>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance">Our Team</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
            Meet the experienced leadership driving innovation and excellence in every project
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10">
                  <Image
                    src="/professional-construction-ceo-headshot.jpg"
                    alt="Founder & CEO"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-1">Rajesh Kumar</h3>
                <p className="text-primary font-semibold mb-3">Founder & CEO</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  With over 25 years of experience in the construction industry, Rajesh has led VMS Infra Group to
                  become a trusted name in quality construction. His vision for sustainable and innovative building
                  solutions continues to drive the company forward.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10">
                  <Image
                    src="/professional-construction-president-headshot.jpg"
                    alt="President"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-1">Priya Sharma</h3>
                <p className="text-primary font-semibold mb-3">President</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Priya brings 18 years of expertise in project management and client relations. Her strategic
                  leadership ensures seamless execution of complex projects while maintaining the highest standards of
                  quality and client satisfaction.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10">
                  <Image
                    src="/professional-construction-director-headshot.jpg"
                    alt="Director"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-1">Amit Patel</h3>
                <p className="text-primary font-semibold mb-3">Director</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Amit oversees technical operations with 20 years of structural engineering experience. His deep
                  understanding of construction methodologies and commitment to safety ensures every project meets
                  rigorous quality benchmarks.
                </p>
              </CardContent>
            </Card>

          </div>
        </div>
      </section> */}

      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* 1. Background Image Component */}
        <Image
          src="/images/canvas.png"
          alt="Team Banner"
          fill
          priority
          className="object-cover -z-10"
        />

        {/* 2. Optional Overlay (Darkens the image so text is readable) */}
        <div className="absolute inset-0 bg-black/50 -z-10" />

        <div className="container relative mx-auto px-4">
          {/* 3. Text colors updated to white for better contrast against background */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance text-white">
            Our Team
          </h2>
          <p className="text-center text-gray-200 mb-12 max-w-2xl mx-auto text-pretty">
            Meet the experienced leadership driving innovation and excellence in every project
          </p>

          {/* Horizontal scrolling container */}
          <div className="relative overflow-hidden">
            <div className="flex gap-8 animate-scroll">
              {/* First set of cards */}
              <Card className="text-center bg-white/95 backdrop-blur-sm hover-lift hover-glow flex-shrink-0 w-80">
                <CardContent className="pt-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10 border-4 border-white shadow-lg">
                    <Image
                      src="/professional-construction-ceo-headshot.jpg"
                      alt="Founder & CEO"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Rajesh Kumar</h3>
                  <p className="text-primary font-semibold mb-3">Founder & CEO</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    With over 25 years of experience in the construction industry, Rajesh has led VMS Infra Group to
                    become a trusted name in quality construction.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white/95 backdrop-blur-sm hover-lift hover-glow flex-shrink-0 w-80">
                <CardContent className="pt-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10 border-4 border-white shadow-lg">
                    <Image
                      src="/professional-construction-president-headshot.jpg"
                      alt="President"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Priya Sharma</h3>
                  <p className="text-primary font-semibold mb-3">President</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Priya brings 18 years of expertise in project management. Her strategic leadership ensures
                    seamless execution of complex projects and client satisfaction.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white/95 backdrop-blur-sm hover-lift hover-glow flex-shrink-0 w-80">
                <CardContent className="pt-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10 border-4 border-white shadow-lg">
                    <Image
                      src="/professional-construction-director-headshot.jpg"
                      alt="Director"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Amit Patel</h3>
                  <p className="text-primary font-semibold mb-3">Director</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Amit oversees technical operations with 20 years of structural engineering experience, ensuring
                    safety and rigorous quality benchmarks.
                  </p>
                </CardContent>
              </Card>

              {/* Duplicate set for infinite scroll */}
              <Card className="text-center bg-white/95 backdrop-blur-sm hover-lift hover-glow flex-shrink-0 w-80">
                <CardContent className="pt-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10 border-4 border-white shadow-lg">
                    <Image
                      src="/professional-construction-ceo-headshot.jpg"
                      alt="Founder & CEO"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Rajesh Kumar</h3>
                  <p className="text-primary font-semibold mb-3">Founder & CEO</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    With over 25 years of experience in the construction industry, Rajesh has led VMS Infra Group to
                    become a trusted name in quality construction.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white/95 backdrop-blur-sm hover-lift hover-glow flex-shrink-0 w-80">
                <CardContent className="pt-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10 border-4 border-white shadow-lg">
                    <Image
                      src="/professional-construction-president-headshot.jpg"
                      alt="President"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Priya Sharma</h3>
                  <p className="text-primary font-semibold mb-3">President</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Priya brings 18 years of expertise in project management. Her strategic leadership ensures
                    seamless execution of complex projects and client satisfaction.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white/95 backdrop-blur-sm hover-lift hover-glow flex-shrink-0 w-80">
                <CardContent className="pt-6">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10 border-4 border-white shadow-lg">
                    <Image
                      src="/professional-construction-director-headshot.jpg"
                      alt="Director"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Amit Patel</h3>
                  <p className="text-primary font-semibold mb-3">Director</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Amit oversees technical operations with 20 years of structural engineering experience, ensuring
                    safety and rigorous quality benchmarks.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Building2 className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Our Vision</h2>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Deliver reliable construction solutions through disciplined planning, superior craftsmanship, and
              uncompromising safety, ensuring every project adds lasting value for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Why Choose Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover-lift animate-fade-in-up">
              <CardContent className="pt-6">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 animate-float">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">20+ Years of Expertise</h3>
                <ul className="text-sm text-muted-foreground space-y-2 text-left">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Industry veterans with proven track record</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Deep knowledge of construction best practices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Experienced team of engineers and craftsmen</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift animate-fade-in-up animation-delay-200">
              <CardContent className="pt-6">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 animate-float animation-delay-100">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">150+ Successful Projects</h3>
                <ul className="text-sm text-muted-foreground space-y-2 text-left">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Diverse portfolio across residential and commercial</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>100% client satisfaction rate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Award-winning construction excellence</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift animate-fade-in-up animation-delay-400">
              <CardContent className="pt-6">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 animate-float animation-delay-200">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Transparent Quotation</h3>
                <ul className="text-sm text-muted-foreground space-y-2 text-left">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Detailed breakdown of all costs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>No hidden charges or surprises</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Clear communication at every stage</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift animate-fade-in-up animation-delay-600">
              <CardContent className="pt-6">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 animate-float animation-delay-300">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Timely Delivery</h3>
                <ul className="text-sm text-muted-foreground space-y-2 text-left">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Strict adherence to project timelines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Efficient project management systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>On-time handover guaranteed</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Our Commitment</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <Card className="hover-lift hover-glow animate-fade-in-up">
              <CardContent className="pt-6">
                <div className="gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg animate-float">
                  <HardHat className="h-9 w-9 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Safety First</h3>
                <p className="text-muted-foreground text-sm">
                  Uncompromising commitment to safety standards, ensuring secure work environments for our team and
                  clients.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift hover-glow animate-fade-in-up animation-delay-200">
              <CardContent className="pt-6">
                <div className="gradient-secondary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg animate-float animation-delay-100">
                  <Hammer className="h-9 w-9 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Quality Assurance</h3>
                <p className="text-muted-foreground text-sm">
                  Superior craftsmanship and rigorous quality control at every stage to ensure lasting durability.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift hover-glow animate-fade-in-up animation-delay-400">
              <CardContent className="pt-6">
                <div className="gradient-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg animate-float animation-delay-200">
                  <Hammer className="h-9 w-9 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Financing Plans</h3>
                <p className="text-muted-foreground text-sm">
                  Fast-Track Project Kickoff with Milestone-Aligned Payments and Zero-Delay Momentum.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift hover-glow animate-fade-in-up animation-delay-600">
              <CardContent className="pt-6">
                <div className="gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg animate-float animation-delay-300">
                  <CheckCircle2 className="h-9 w-9 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Compliance</h3>
                <p className="text-muted-foreground text-sm">
                  Full adherence to building codes, regulations, and industry standards for peace of mind.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="relative h-64 rounded-lg overflow-hidden hover-scale animate-fade-in-up shadow-lg">
              <Image src="/images/8.png" alt="Construction site management" fill className="object-cover" />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden hover-scale animate-fade-in-up animation-delay-200 shadow-lg">
              <Image src="/images/2.png" alt="Quality construction work" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance">Our Services</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
            Comprehensive construction solutions tailored to your needs
          </p>

          {/* Interiors */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Home className="h-8 w-8 text-primary" />
              <h3 className="text-2xl md:text-3xl font-bold">Interiors</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="overflow-hidden hover-lift animate-fade-in-up">
                <div className="relative h-48">
                  <Image src="/images/interior-1.png" alt="Kitchen design" fill className="object-cover" />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Kitchen Design & Renovation</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Modern kitchen layouts with premium fittings and efficient space utilization
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-lift animate-fade-in-up animation-delay-100">
                <div className="relative h-48">
                  <Image src="/images/interior-2.png" alt="Electrical work" fill className="object-cover" />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Electrical & Lighting</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Complete electrical solutions with modern lighting fixtures and energy-efficient designs
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-lift animate-fade-in-up animation-delay-200">
                <div className="relative h-48">
                  <Image src="/images/interior-3.png" alt="Flooring" fill className="object-cover" />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Flooring Solutions</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Tiles, hardwood, marble, and engineered flooring installation with precision
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-lift animate-fade-in-up animation-delay-300">
                <div className="relative h-48">
                  <Image src="/images/interior-4.png" alt="Painting & Wall Finishing" fill className="object-cover" />
                </div>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <PaintBucket className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Painting & Wall Finishing</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Professional painting services, texture finishes, and decorative wall treatments
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-lift animate-fade-in-up animation-delay-400">
                <div className="relative h-48">
                  <Image src="/images/interior-5.png" alt="False Ceiling & Partition" fill className="object-cover" />
                </div>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <PanelTop className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">False Ceiling & Partition</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Gypsum board, POP, and grid false ceiling with modern partition solutions
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-lift animate-fade-in-up animation-delay-500">
                <div className="relative h-48">
                  <Image src="/images/interior-6.png" alt="Plumbing & Sanitary" fill className="object-cover" />
                </div>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Wrench className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Plumbing & Sanitary</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Complete plumbing installations, bathroom fittings, and water supply systems
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Redevelopment */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Hammer className="h-8 w-8 text-primary" />
              <h3 className="text-2xl md:text-3xl font-bold">Redevelopment</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="overflow-hidden hover-lift animate-fade-in-up">
                <div className="relative h-48">
                  <Image src="/images/5.png" alt="Renovation" fill className="object-cover" />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Complete Renovation</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Full property makeovers transforming old spaces into modern living areas
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-100">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Structural Modifications</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Safe and compliant structural alterations including wall removal and additions
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Home className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Heritage Restoration</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Careful restoration of heritage buildings preserving architectural character
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Wrench className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Facade Upgrades</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Modern exterior improvements including cladding, painting, and weatherproofing
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-400">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Space Optimization</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Intelligent redesign to maximize usable space and improve functionality
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-500">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Hammer className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Demolition & Rebuild</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Safe demolition services with eco-friendly disposal and rebuild planning
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Structural Work */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="h-8 w-8 text-primary" />
              <h3 className="text-2xl md:text-3xl font-bold">Structural Work</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="overflow-hidden hover-lift animate-fade-in-up">
                <div className="relative h-48">
                  <Image src="/images/8.png" alt="Structural construction" fill className="object-cover" />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Foundation & RCC Work</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Strong foundation systems and reinforced concrete construction for durability
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-lift animate-fade-in-up animation-delay-100">
                <div className="relative h-48">
                  <Image src="/images/2.png" alt="Ceiling work" fill className="object-cover" />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Masonry & Brickwork</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Expert masonry services including load-bearing and partition walls
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <HardHat className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Steel Fabrication</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Custom steel structures, beams, columns, and framework construction
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Drill className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Concrete Casting</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    High-quality concrete pouring for slabs, beams, and columns with proper curing
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-400">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">High-Rise Construction</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Multi-story building construction with advanced engineering techniques
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up animation-delay-500">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Hammer className="h-5 w-5 text-primary" />
                    <h4 className="font-bold">Structural Repairs</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Crack repair, waterproofing, and structural strengthening services
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Start Your Project?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-primary-foreground/90 text-pretty">
            Let's turn your vision into reality. Contact us today for a free consultation and transparent quotation.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">Contact Us Today</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
