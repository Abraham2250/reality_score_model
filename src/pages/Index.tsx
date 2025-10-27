/**
 * Landing Page - Welcome screen for non-authenticated users
 * 
 * EDIT THIS FILE TO:
 * - Customize marketing copy
 * - Add feature highlights
 * - Add testimonials
 * - Change call-to-action messaging
 */

import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Heart, Target } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Redirect authenticated users to reflection page
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/reflection');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-gradient-calm">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          
          {/* Logo/Icon */}
          <div className="text-8xl mb-4">⚖️</div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Find Your Balance with <span className="text-primary">RealityScore</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A gentle mirror that helps you reconnect with reality. 
            Track your daily balance between real and digital activities—without judgment, just insight.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              onClick={() => navigate('/signup')}
              className="px-8 text-lg"
            >
              Start Your Journey
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/login')}
              className="px-8 text-lg"
            >
              Log In
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
          {/* Feature 1 */}
          <Card className="shadow-card hover:shadow-gentle transition-shadow animate-fade-in">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Daily Insights</h3>
              <p className="text-muted-foreground">
                Get your personal RealityScore—a simple 0–100 index showing how balanced your day was.
              </p>
            </CardContent>
          </Card>

          {/* Feature 2 */}
          <Card className="shadow-card hover:shadow-gentle transition-shadow animate-fade-in [animation-delay:100ms]">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">No Judgment</h3>
              <p className="text-muted-foreground">
                RealityScore coaches you, it doesn't guilt you. Every reflection is a step toward awareness.
              </p>
            </CardContent>
          </Card>

          {/* Feature 3 */}
          <Card className="shadow-card hover:shadow-gentle transition-shadow animate-fade-in [animation-delay:200ms]">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10">
                <Target className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold">Gentle Guidance</h3>
              <p className="text-muted-foreground">
                Receive AI-powered tips to help you build healthier habits, one day at a time.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* How It Works Section */}
        <div className="max-w-3xl mx-auto mt-20 text-center space-y-8">
          <h2 className="text-3xl font-bold">How It Works</h2>
          
          <div className="space-y-6 text-left">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Reflect on Your Day</h3>
                <p className="text-muted-foreground">
                  Answer one simple question: "What did you do today?" Be honest with yourself.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Get Your RealityScore</h3>
                <p className="text-muted-foreground">
                  Our AI analyzes your reflection and gives you a personalized score showing the balance between real and digital time.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Grow Over Time</h3>
                <p className="text-muted-foreground">
                  Track your progress, build streaks, and discover patterns in how you spend your time.
                </p>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="pt-8">
            <Button 
              size="lg" 
              onClick={() => navigate('/signup')}
              className="px-12 text-lg"
            >
              Get Started Free
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
