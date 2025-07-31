import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Mic,
  Brain,
  Phone,
  BarChart3,
  Users,
  Shield,
  Zap,
  CheckCircle,
  Star,
  ArrowRight,
  Play,
  Volume2,
  Activity,
  Target,
  DollarSign,
  Clock,
  TrendingUp,
  Award,
  Headphones
} from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Mic,
    title: "AI Voice Agents",
    description: "Advanced voice AI that handles customer calls with human-like empathy and professionalism"
  },
  {
    icon: Brain,
    title: "Smart Analytics",
    description: "Real-time conversation analysis, sentiment tracking, and performance optimization"
  },
  {
    icon: Phone,
    title: "Automated Calling",
    description: "Intelligent call scheduling and management for loan collection and customer service"
  },
  {
    icon: BarChart3,
    title: "Performance Insights",
    description: "Comprehensive dashboards with collection rates, AI performance, and customer analytics"
  },
  {
    icon: Users,
    title: "Customer Management",
    description: "Complete CRM with customer segmentation, payment tracking, and interaction history"
  },
  {
    icon: Shield,
    title: "Compliance Ready",
    description: "Built-in compliance monitoring for banking regulations and customer privacy protection"
  }
]

const stats = [
  { label: "Collection Rate Increase", value: "45%", icon: TrendingUp },
  { label: "Average Call Time Reduction", value: "32%", icon: Clock },
  { label: "Customer Satisfaction", value: "4.8/5", icon: Star },
  { label: "Cost Savings", value: "67%", icon: DollarSign }
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Collection Manager",
    company: "Metro Bank",
    content: "Sonar AI transformed our loan collection process. Our agents can now handle 3x more calls with better outcomes.",
    rating: 5
  },
  {
    name: "Michael Rodriguez",
    role: "VP Operations",
    company: "Capital Finance",
    content: "The AI voice quality is incredible. Customers can't tell they're speaking with an AI agent. Collection rates improved by 40%.",
    rating: 5
  },
  {
    name: "Jessica Kim",
    role: "Customer Service Director",
    company: "First National Credit",
    content: "Real-time analytics help us optimize every conversation. The compliance features ensure we stay within regulations.",
    rating: 5
  }
]

const useCases = [
  {
    title: "Loan Collection",
    description: "Automated payment reminders and negotiation with empathetic AI agents",
    metrics: ["78% success rate", "4.6/5 satisfaction", "50% faster resolution"]
  },
  {
    title: "Customer Service",
    description: "24/7 customer support for account inquiries and payment assistance",
    metrics: ["92% first-call resolution", "30s avg response time", "95% accuracy"]
  },
  {
    title: "Payment Arrangements",
    description: "Intelligent payment plan negotiations and hardship assessments",
    metrics: ["85% arrangement success", "68% payment compliance", "40% cost reduction"]
  }
]

export default function LandingPage() {
  return (
    <div className="font-[Montserrat] min-h-screen bg-background mx-auto container">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
              <Mic className="h-4 w-4" />
            </div>
            <span className="text-xl font-bold">Sonar AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              <Activity className="mr-1 h-3 w-3" />
              AI-Powered Voice Technology
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Transform Your{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Collection Process
              </span>{" "}
              with AI
            </h1>
            <p className="mb-8 text-xl text-muted-foreground sm:text-2xl">
              Professional voice-driven AI system for banking and loan collection. 
              Increase collection rates, reduce costs, and improve customer satisfaction.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/signup">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="h-4 w-4" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardHeader className="pb-2">
                  <stat.icon className="mx-auto h-8 w-8 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Complete AI-Powered CRM Solution
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to automate and optimize your customer interactions
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Proven Results Across Use Cases
            </h2>
            <p className="text-lg text-muted-foreground">
              See how Sonar AI delivers results in real banking scenarios
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {useCases.map((useCase, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    {useCase.title}
                  </CardTitle>
                  <CardDescription>{useCase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {useCase.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-medium">{metric}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              How Sonar AI Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Simple setup, powerful results in three easy steps
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <Card className="relative">
              <CardHeader>
                <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  1
                </div>
                <CardTitle className="pt-4">Upload Customer Data</CardTitle>
                <CardDescription>
                  Import your customer database and configure AI voice parameters for your brand
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="relative">
              <CardHeader>
                <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  2
                </div>
                <CardTitle className="pt-4">AI Starts Calling</CardTitle>
                <CardDescription>
                  AI agents automatically call customers with personalized scripts and natural conversation flow
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="relative">
              <CardHeader>
                <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  3
                </div>
                <CardTitle className="pt-4">Monitor & Optimize</CardTitle>
                <CardDescription>
                  Track performance, analyze conversations, and continuously improve AI effectiveness
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Trusted by Leading Financial Institutions
            </h2>
            <p className="text-lg text-muted-foreground">
              See what collection managers and executives say about Sonar AI
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="mb-4 text-sm leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Ready to Transform Your Collection Process?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join hundreds of financial institutions using Sonar AI to improve collection rates and customer satisfaction.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/signup">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">
                  Schedule Demo
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
                  <Mic className="h-4 w-4" />
                </div>
                <span className="text-lg font-bold">Sonar AI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional voice-driven AI system for customer relationship management and automated calling.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Features</Link></li>
                <li><Link href="#" className="hover:text-foreground">Pricing</Link></li>
                <li><Link href="#" className="hover:text-foreground">API</Link></li>
                <li><Link href="#" className="hover:text-foreground">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">About</Link></li>
                <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
                <li><Link href="#" className="hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground">Terms</Link></li>
                <li><Link href="#" className="hover:text-foreground">Security</Link></li>
                <li><Link href="#" className="hover:text-foreground">Compliance</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Sonar AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
