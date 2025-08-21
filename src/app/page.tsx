import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Star,
  AudioLines,
  Zap,
  Clock,
  Users,
  Phone,
  Share2Icon,
  AudioLinesIcon,
  Podcast,
} from "lucide-react";
import Link from "next/link";
import ButtonsCard from "@/components/ui/buttons-card";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import PulsatingWaveform from "@/components/ui/audio-waveform";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { AnimatedThemeToggler } from "@/components/animated-theme-toggler";
import { BentoCard, BentoGrid } from "@/components/bento-grid";
import AnimatedBeamMultipleOutputDemo from "@/components/ui/animated-beam-multiple-outputs";
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/scroll-based-velocity";
import { Globe } from "@/components/globe";
import { InteractiveHoverButton } from "@/components/interactive-hover-button";

const feature = [
  {
    Icon: Share2Icon,
    name: "Integrations",
    description: "Supports 10+ integrations and counting.",
    href: "#",
    background: (
      <AnimatedBeamMultipleOutputDemo className="absolute right-2 top-4 h-[300px] border-none transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)] group-hover:scale-105" />
    ),
    className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
  },
  {
    Icon: Podcast,
    name: "Multi-Language Support",
    description:
      "Serve customers in their preferred language. Our AI agents support English, Hindi and more.",
    background: (
      <img
        src="/lang.gif"
        className="absolute -top-40 opacity-40 transform transition-all duration-300 ease-out will-change-transform group-hover:scale-105"
      />
    ),
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
  },
  {
    Icon: Clock,
    name: "Instant Response Time",
    description:
      "Zero wait times with immediate, accurate responses to customer queries 24/7.",
    background: (
      <img className="absolute -right-20 -top-20 opacity-60 transform transition-all duration-300 ease-out will-change-transform group-hover:scale-105" />
    ),
    className:
      "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4 border-gray-300",
  },
  {
    Icon: Users,
    name: "Unlimited Scalability",
    description:
      "Handle thousands of calls simultaneously without hiring more staff or infrastructure.",
    background: (
      <img className="absolute -right-20 -top-20 opacity-60 transform transition-all duration-300 ease-out will-change-transform group-hover:scale-105" />
    ),
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
  },
  {
    Icon: Phone,
    name: "Consistent Quality",
    description:
      "Every interaction maintains the same high standard of service with our trained AI agents.",
    background: (
      <img
        src="/twilio.png"
        alt="Twilio"
        className="absolute -top-20 opacity-60 transform transition-all duration-300 ease-out will-change-transform group-hover:scale-105"
      />
    ),
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
  },
];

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

/**
 * Next.js page component that renders the SonarAI marketing homepage.
 *
 * Composes header, hero, features, benefits, testimonials, CTA with a globe
 * illustration, and footer using the project's UI components and data-driven
 * feature arrays. The component is purely presentational and contains no
 * data fetching or side effects.
 *
 * @returns The homepage JSX element for SonarAI.
 */
export default function HomePage() {
  return (
    <div className="font-[Poppins] w-full min-h-screen bg-gradient-to-br from-muted/30 via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl flex h-16 items-center justify-between">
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
              className="text-sm font-manrope hover:text-violet-300 transition-colors"
            >
              Features
            </a>
            <a
              href="#benefits"
              className="text-sm font-manrope hover:text-violet-300 transition-colors"
            >
              Benefits
            </a>
          </nav>

          <div className="flex items-center space-x-5">
            <AnimatedThemeToggler />
            <Link href="/login">
            </Link>
          </div>
  </div>
  </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

  <div className="w-full relative px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
              AI-Powered Customer Support
            </AnimatedShinyText>
            <h1 className="font-geist text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Automated. Intelligent.
              <span className="block text-primary italic font-light">
                Always ready
              </span>
            </h1>
            <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg font-manrope text-muted-foreground leading-relaxed px-4 sm:px-0">
              Deliver world-class customer support with AI-powered IVR agents.
              Replace traditional call centers with intelligent IVR agents that
              resolve queries instantly.
            </p>
            <div className="mt-8 sm:mt-10 flex justify-center">
              <Link href="/login">
                <ButtonsCard className="font-manrope text-base w-full sm:w-auto ">
                  Get Started
                </ButtonsCard>
              </Link>
            </div>
            <PulsatingWaveform barCount={200} height="70px" className="mt-6" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 bg-muted/30">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
          <ScrollVelocityContainer className="text-4xl md:text-7xl font-bold mb-5">
            <ScrollVelocityRow baseVelocity={10} direction={1}>
              INTELLIGENT • AUTOMATED • SEAMLESS • SCALABLE •
            </ScrollVelocityRow>
            <ScrollVelocityRow baseVelocity={10} direction={-1}>
              CONTEXTUAL • MULTILINGUAL • INTUITIVE • SECURE •
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
          <BentoGrid className="lg:grid-rows-3 border-gray-300">
            {feature.map((featur) => (
              <BentoCard key={featur.name} {...featur} />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 sm:py-24 bg-muted/30">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
      <section className="py-16 sm:py-24 relative overflow-hidden">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-32 sm:mb-40 lg:mb-48">
            <h2 className="font-geist text-2xl sm:text-3xl font-bold tracking-tight lg:text-4xl mb-4 sm:mb-6">
              Ready to Transform Your Customer Support?
            </h2>
            <p className="text-base sm:text-lg font-manrope text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Join hundreds of businesses that have revolutionized their
              customer experience with AI-powered support.
            </p>
            <Link href="/login">
              <ButtonsCard className="font-manrope text-base w-full sm:w-auto text-center">
                Try SonarAI Free – No Credit Card Needed
              </ButtonsCard>
            </Link>
          </div>
        </div>

        {/* Globe positioned to touch the bottom of the section */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 pointer-events-none z-0">
          <div className="w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px]">
            <Globe className="w-full h-full" />
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t bg-muted/30">
  <div className="container mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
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
              © 2025 SonarAI — Built by engineers, for real-world operations
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
