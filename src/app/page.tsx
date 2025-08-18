import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquare,
  CheckCircle,
  Star,
  Menu,
  AudioLines,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import Image from "next/image";
import Link from "next/link";
import ButtonsCard from "@/components/ui/buttons-card";
import { HoverEffect } from "@/components/ui/card-hover-effect";

const features = [
  {
    title: "Smart IVR System",
    description:
      "AI-powered Interactive Voice Response that understands natural language and resolves queries instantly",
    link: "#",
    iconName: "Phone",
    iconBackground: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    title: "Conversational AI",
    description:
      "Natural conversations that feel human while providing accurate, instant responses to customer inquiries",
    link: "#",
    iconName: "MessageSquare",
    iconBackground: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    title: "Outbound Campaigns",
    description:
      "Proactive calls to customers about new offers, product updates, and personalized recommendations",
    link: "#",
    iconName: "TrendingUp",
    iconBackground: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    title: "24/7 Availability",
    description:
      "Round-the-clock customer support that never sleeps, ensuring your customers get help whenever they need it",
    link: "#",
    iconName: "Clock",
    iconBackground: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    title: "Customer Insights",
    description:
      "Deep analytics on customer interactions, preferences, and behavior patterns to improve your service",
    link: "#",
    iconName: "Users",
    iconBackground: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    title: "Instant Integration",
    description:
      "Seamlessly integrate with your existing CRM, helpdesk, and business systems in minutes, not months",
    link: "#",
    iconName: "Zap",
    iconBackground: "bg-primary/10",
    iconColor: "text-primary",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <AudioLines className="h-4 w-4" />
            </div>
            <span className="font-geist text-xl font-semibold text-primary">
              SonarAI
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#features"
              className="text-sm font-manrope hover:text-primary transition-colors"
            >
              Features
            </a>
            <a
              href="#benefits"
              className="text-sm font-manrope hover:text-primary transition-colors"
            >
              Benefits
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Link href="/login">
              <Button className="font-manrope">Login</Button>
            </Link>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

        <div className="container relative px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="default" className="mb-4 sm:mb-6 font-manrope">
              AI-Powered Customer Support
            </Badge>
            <h1 className="font-geist text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Customer Support at
              <span className="block text-primary italic font-light">
                Light Speed
              </span>
            </h1>
            <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg font-manrope text-muted-foreground leading-relaxed px-4 sm:px-0">
              Deliver world-class customer support with AI-powered IVR agents.
              Replace traditional call centers with intelligent IVR agents that
              resolve queries instantly.
            </p>
            <div className="mt-8 sm:mt-10 flex justify-center">
              <Link href="/login">
                <ButtonsCard className="font-manrope text-base w-full sm:w-auto">
                  Get Started
                </ButtonsCard>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 bg-muted/30">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
            <h2 className="font-geist text-2xl sm:text-3xl font-bold tracking-tight lg:text-4xl">
              Intelligent Customer Support Features
            </h2>
            <p className="mt-4 text-base sm:text-lg font-manrope text-muted-foreground">
              Our AI agents handle everything from incoming queries to proactive
              outbound calls
            </p>
          </div>
          <div className="max-w-6xl mx-auto">
            <HoverEffect items={features} />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16 sm:py-24">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24 items-center">
            <div>
              <h2 className="font-geist text-2xl sm:text-3xl font-bold tracking-tight lg:text-4xl mb-4 sm:mb-6">
                Transform Your Customer Experience
              </h2>
              <p className="text-base sm:text-lg font-manrope text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
                Replace expensive call centers with intelligent AI agents that
                provide better service at a fraction of the cost.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-geist font-semibold mb-1">
                      90% Cost Reduction
                    </h3>
                    <p className="font-manrope text-muted-foreground text-sm sm:text-base">
                      Dramatically reduce operational costs while improving
                      service quality
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-geist font-semibold mb-1">
                      Instant Response Time
                    </h3>
                    <p className="font-manrope text-muted-foreground text-sm sm:text-base">
                      Zero wait times with immediate, accurate responses to
                      customer queries
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-geist font-semibold mb-1">
                      Unlimited Scalability
                    </h3>
                    <p className="font-manrope text-muted-foreground text-sm sm:text-base">
                      Handle thousands of calls simultaneously without hiring
                      more staff
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-geist font-semibold mb-1">
                      Consistent Quality
                    </h3>
                    <p className="font-manrope text-muted-foreground text-sm sm:text-base">
                      Every interaction maintains the same high standard of
                      service
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-6 sm:p-8 flex items-center justify-center">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <Image
                    src="/ai-customer-support-dashboard.png"
                    alt="AI Customer Support Dashboard"
                    fill
                    className="object-contain "
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 sm:py-24 bg-muted/30">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
            <h2 className="font-geist text-2xl sm:text-3xl font-bold tracking-tight lg:text-4xl">
              Trusted by Industry Leaders
            </h2>
            <p className="mt-4 text-base sm:text-lg font-manrope text-muted-foreground">
              See how businesses are transforming their customer support with AI
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="font-manrope text-muted-foreground mb-4 text-sm sm:text-base">
                  "Our customer satisfaction scores increased by 40% after
                  implementing the AI support system. The response times are
                  incredible."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-geist font-semibold text-primary">
                      SJ
                    </span>
                  </div>
                  <div>
                    <p className="font-geist font-semibold">Sarah Johnson</p>
                    <p className="font-manrope text-sm text-muted-foreground">
                      CEO, TechCorp
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="font-manrope text-muted-foreground mb-4 text-sm sm:text-base">
                  "We reduced our support costs by 85% while improving service
                  quality. The AI handles complex queries better than our
                  previous team."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="font-geist font-semibold text-accent">
                      MR
                    </span>
                  </div>
                  <div>
                    <p className="font-geist font-semibold">
                      Michael Rodriguez
                    </p>
                    <p className="font-manrope text-sm text-muted-foreground">
                      Operations Director, RetailPlus
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg sm:col-span-2 lg:col-span-1">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="font-manrope text-muted-foreground mb-4 text-sm sm:text-base">
                  "The outbound calling feature has revolutionized our sales
                  process. We're reaching more customers with personalized
                  offers."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-geist font-semibold text-primary">
                      EL
                    </span>
                  </div>
                  <div>
                    <p className="font-geist font-semibold">Emily Liu</p>
                    <p className="font-manrope text-sm text-muted-foreground">
                      Head of Sales, GrowthCo
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-geist text-2xl sm:text-3xl font-bold tracking-tight lg:text-4xl mb-4 sm:mb-6">
              Ready to Transform Your Customer Support?
            </h2>
            <p className="text-base sm:text-lg font-manrope text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Join hundreds of businesses that have revolutionized their
              customer experience with AI-powered support.
            </p>
            <Link href="/login">
              <ButtonsCard className="font-manrope text-base w-full sm:w-auto">
                Try SonarAI Free – No Credit Card Needed
              </ButtonsCard>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-4 sm:col-span-2 md:col-span-1">
              <div className="flex items-center space-x-2">SonarAI</div>
              <p className="font-manrope text-sm text-muted-foreground">
                Transforming customer support with intelligent AI agents.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-geist font-semibold">Product</h3>
              <ul className="space-y-2 font-manrope text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Integrations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    API
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-geist font-semibold">Company</h3>
              <ul className="space-y-2 font-manrope text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-geist font-semibold">Resources</h3>
              <ul className="space-y-2 font-manrope text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Status
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t text-center">
            <p className="font-manrope text-sm text-muted-foreground">
              © 2025 SonarAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
