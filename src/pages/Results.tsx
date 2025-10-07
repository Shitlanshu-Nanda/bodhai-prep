import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, TrendingUp, Target, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Results = () => {
  // Sample results (in real app, this would come from backend)
  const results = {
    score: 75,
    totalQuestions: 10,
    correct: 8,
    incorrect: 2,
    timeSpent: "12:45",
    accuracy: 80,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl">
          {/* Results Header */}
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <Award className="h-10 w-10 text-primary" />
            </div>
            <h1 className="mb-2 text-3xl font-bold">Test Completed!</h1>
            <p className="text-muted-foreground">Here's how you performed</p>
          </div>

          {/* Score Card */}
          <Card className="mb-6 border-2 border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="mb-2 text-6xl font-bold text-primary">{results.score}%</div>
              <p className="text-lg text-muted-foreground">Overall Score</p>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Correct Answers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold">{results.correct}</span>
                  <span className="text-muted-foreground">/ {results.totalQuestions}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Incorrect Answers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-destructive" />
                  <span className="text-2xl font-bold">{results.incorrect}</span>
                  <span className="text-muted-foreground">/ {results.totalQuestions}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <span className="text-2xl font-bold">{results.accuracy}%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Time Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold">{results.timeSpent}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/dashboard">
                  <Button size="lg">Back to Dashboard</Button>
                </Link>
                <Link to="/test-config">
                  <Button size="lg" variant="outline">
                    Take Another Test
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Results;
