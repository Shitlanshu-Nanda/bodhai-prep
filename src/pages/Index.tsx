import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Brain, Target, TrendingUp, Sparkles, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <ThemeToggle />
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          <Sparkles className="h-4 w-4" />
          AI-Powered Learning
        </div>
        <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Master Your <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Competitive Exams</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          BodhAI uses advanced AI to personalize your learning journey for JEE, NEET, and BITSAT preparation
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/dashboard">
            <Button size="lg" className="gap-2">
              <BookOpen className="h-5 w-5" />
              Start Learning
            </Button>
          </Link>
          <Link to="/test-config">
            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">AI-Powered Tests</h3>
              <p className="text-muted-foreground">
                Adaptive assessments that adjust to your skill level and learning pace
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Personalized Learning</h3>
              <p className="text-muted-foreground">
                Custom study plans based on your strengths and weaknesses
              </p>
            </CardContent>
          </Card>

          <Link to="/analytics" className="block">
            <Card className="border-2 transition-all hover:border-primary hover:shadow-lg cursor-pointer">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Performance Analytics</h3>
                <p className="text-muted-foreground">
                  Detailed insights and visualizations to track your progress
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Smart Recommendations</h3>
              <p className="text-muted-foreground">
                AI suggests topics and questions based on your performance patterns
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Comprehensive Content</h3>
              <p className="text-muted-foreground">
                Questions covering Physics, Chemistry, Mathematics, and Biology
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Sparkles className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Exam-Ready</h3>
              <p className="text-muted-foreground">
                Simulate real exam conditions with timed tests and instant feedback
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-12">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Ready to Transform Your Learning?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Join thousands of students using AI-powered personalized learning to ace their competitive exams
            </p>
            <Link to="/dashboard">
              <Button size="lg" className="gap-2">
                Get Started Now
                <Sparkles className="h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Index;
