/**
 * Daily Reflection Page - Main input screen for daily check-ins
 * 
 * EDIT THIS FILE TO:
 * - Customize the reflection prompt
 * - Add character counter
 * - Add guided questions/prompts
 * - Save drafts locally
 * - Connect to your FastAPI /api/score endpoint
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { LogOut, Sparkles } from 'lucide-react';

export default function DailyReflection() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { toast } = useToast();
  
  // Reflection input state
  const [reflection, setReflection] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle reflection submission
   * TODO: Connect to FastAPI /api/score endpoint
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation: Make sure they wrote something
    if (!reflection.trim()) {
      toast({
        variant: "destructive",
        title: "No reflection entered",
        description: "Please share what you did today before submitting.",
      });
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Get auth token for API call
      const token = localStorage.getItem('auth_token');

      // PLACEHOLDER API CALL - REPLACE WITH YOUR FASTAPI BACKEND
      // const response = await fetch('/api/score', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${token}`
      //   },
      //   body: JSON.stringify({ text: reflection })
      // });
      // const data = await response.json();

      // MOCK API RESPONSE - REMOVE WHEN BACKEND IS READY
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API processing
      
      const mockResponse = {
        reality_score: Math.floor(Math.random() * 40) + 30, // Random score 30-70
        real_percentage: Math.floor(Math.random() * 50) + 20, // 20-70%
        digital_percentage: 0, // Will calculate
        feedback_tip: "Great reflection! Try to add one more offline activity tomorrow."
      };
      mockResponse.digital_percentage = 100 - mockResponse.real_percentage;

      // Store results in localStorage for the dashboard to read
      localStorage.setItem('latest_score', JSON.stringify(mockResponse));
      localStorage.setItem('latest_reflection', reflection);

      // Navigate to results dashboard
      navigate('/dashboard');

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis failed",
        description: "Could not analyze your reflection. Please try again.",
      });
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Handle logout
   */
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-calm">
      {/* Header with user info and logout */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚖️</span>
            <h1 className="text-xl font-semibold">RealityScore</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content - Centered reflection card */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <Card className="shadow-gentle animate-fade-in">
            <CardHeader className="text-center space-y-2">
              <div className="mx-auto mb-4 text-6xl">✨</div>
              <CardTitle className="text-3xl font-bold">Daily Reflection</CardTitle>
              <CardDescription className="text-base">
                Take a moment to think about your day. What did you do? Where did you spend your time?
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Main Reflection Prompt */}
                <div className="space-y-3">
                  <label 
                    htmlFor="reflection" 
                    className="text-lg font-medium block"
                  >
                    What did you do today?
                  </label>
                  <Textarea
                    id="reflection"
                    placeholder="I started my morning with coffee while checking emails. Then I had a team meeting, worked on some code, took a walk during lunch..."
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    className="min-h-[300px] text-base resize-none"
                    disabled={isSubmitting}
                  />
                  <p className="text-sm text-muted-foreground">
                    Be honest with yourself. This is a judgment-free space to reflect on your day.
                  </p>
                </div>

                {/* Submit Button - Secondary color (warm, encouraging) */}
                <Button 
                  type="submit" 
                  className="w-full text-lg py-6"
                  variant="default"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
                      Analyzing your day...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Analyze My Day
                    </>
                  )}
                </Button>
              </form>

              {/* Encouraging Footer Message */}
              <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>💡 Your reflection helps you understand how you're spending your time</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
