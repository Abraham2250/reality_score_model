/**
 * Results Dashboard - Displays RealityScore analysis results
 * 
 * EDIT THIS FILE TO:
 * - Customize score interpretation messages
 * - Add historical data charts (Phase 3)
 * - Add streak tracking (Phase 3)
 * - Add badges/achievements (Phase 3)
 * - Customize the balance bar visualization
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { LogOut, Calendar, TrendingUp, Trophy } from 'lucide-react';

// ============================================
// TYPE DEFINITIONS
// ============================================

interface ScoreData {
  reality_score: number;
  real_percentage: number;
  digital_percentage: number;
  feedback_tip: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const [scoreData, setScoreData] = useState<ScoreData | null>(null);
  const [reflection, setReflection] = useState<string>('');

  // Load score data from localStorage on mount
  useEffect(() => {
    const storedScore = localStorage.getItem('latest_score');
    const storedReflection = localStorage.getItem('latest_reflection');
    
    if (storedScore) {
      setScoreData(JSON.parse(storedScore));
    }
    if (storedReflection) {
      setReflection(storedReflection);
    }
    
    // If no score data exists, redirect to reflection page
    if (!storedScore) {
      navigate('/reflection');
    }
  }, [navigate]);

  /**
   * Get score interpretation color and message
   * CUSTOMIZE: Adjust score ranges and messages as needed
   */
  const getScoreInterpretation = (score: number) => {
    if (score >= 70) {
      return {
        color: 'text-accent',
        gradient: 'bg-gradient-score-high',
        message: 'Excellent balance! 🌟',
        description: "You're making great choices connecting with reality."
      };
    } else if (score >= 40) {
      return {
        color: 'text-secondary',
        gradient: 'bg-gradient-score-mid',
        message: 'Good effort! 👍',
        description: "You're on the right track. Small improvements can make a big difference."
      };
    } else {
      return {
        color: 'text-destructive',
        gradient: 'bg-gradient-score-low',
        message: 'Room to grow 🌱',
        description: "No judgment—tomorrow is a fresh start. Let's find one offline activity to try."
      };
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNewReflection = () => {
    navigate('/reflection');
  };

  if (!scoreData) {
    return null; // Will redirect in useEffect
  }

  const interpretation = getScoreInterpretation(scoreData.reality_score);

  return (
    <div className="min-h-screen bg-gradient-calm">
      {/* Header */}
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

      {/* Main Dashboard Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Score Display Card */}
          <Card className="shadow-gentle animate-fade-in">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl">Your RealityScore</CardTitle>
              <CardDescription>Today's balance analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Large Score Display */}
              <div className="text-center space-y-4">
                <div className={`inline-block ${interpretation.gradient} rounded-full p-1`}>
                  <div className="bg-background rounded-full px-12 py-8">
                    <div className={`text-7xl font-bold ${interpretation.color}`}>
                      {scoreData.reality_score}
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">out of 100</div>
                  </div>
                </div>
                
                {/* Interpretation Message */}
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold">{interpretation.message}</h3>
                  <p className="text-muted-foreground max-w-lg mx-auto">
                    {interpretation.description}
                  </p>
                </div>
              </div>

              {/* Real vs Digital Balance Bar */}
              <div className="space-y-4 pt-4">
                <h4 className="font-semibold text-center">Today's Balance</h4>
                <div className="space-y-2">
                  {/* Visual Balance Bar */}
                  <div className="flex h-12 rounded-lg overflow-hidden shadow-sm">
                    <div 
                      className="bg-accent flex items-center justify-center text-white font-semibold transition-all"
                      style={{ width: `${scoreData.real_percentage}%` }}
                    >
                      {scoreData.real_percentage > 15 && `${scoreData.real_percentage}% Real`}
                    </div>
                    <div 
                      className="bg-muted flex items-center justify-center text-foreground font-semibold transition-all"
                      style={{ width: `${scoreData.digital_percentage}%` }}
                    >
                      {scoreData.digital_percentage > 15 && `${scoreData.digital_percentage}% Digital`}
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <div className="flex justify-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-accent"></div>
                      <span>Real World Activities</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-muted"></div>
                      <span>Digital Activities</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Feedback Tip */}
              <div className="bg-primary/5 rounded-lg p-6 border border-primary/20">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💡</div>
                  <div>
                    <h4 className="font-semibold mb-2">Coach's Tip</h4>
                    <p className="text-muted-foreground">{scoreData.feedback_tip}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Phase 3 Placeholder Cards - Collapsed for now */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* 7-Day History Placeholder */}
            <Card className="shadow-card opacity-60">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Score History</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Coming in Phase 3: Track your progress over the past 7 days
                </p>
              </CardContent>
            </Card>

            {/* Streaks Placeholder */}
            <Card className="shadow-card opacity-60">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Daily Streak</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Coming in Phase 3: Build consistency with daily check-ins
                </p>
              </CardContent>
            </Card>

            {/* Badges Placeholder */}
            <Card className="shadow-card opacity-60">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Achievements</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Coming in Phase 3: Earn badges for milestones
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Action Button */}
          <div className="text-center">
            <Button 
              size="lg"
              onClick={handleNewReflection}
              className="px-8"
            >
              Reflect on Tomorrow
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
