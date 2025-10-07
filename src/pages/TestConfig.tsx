import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Play } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

const TestConfig = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const examType = searchParams.get("exam") || "jee-main";
  
  const [subject, setSubject] = useState("physics");
  const [difficulty, setDifficulty] = useState("medium");
  const [questionCount, setQuestionCount] = useState("10");

  const handleStartTest = () => {
    navigate(`/test?exam=${examType}&subject=${subject}&difficulty=${difficulty}&count=${questionCount}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <div className="container mx-auto px-4 py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Configure Your Test</CardTitle>
            <CardDescription>
              Customize your practice test for {examType.toUpperCase().replace("-", " ")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Subject Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Select Subject</Label>
              <RadioGroup value={subject} onValueChange={setSubject}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="physics" id="physics" />
                  <Label htmlFor="physics" className="cursor-pointer font-normal">
                    Physics
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="chemistry" id="chemistry" />
                  <Label htmlFor="chemistry" className="cursor-pointer font-normal">
                    Chemistry
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="mathematics" id="mathematics" />
                  <Label htmlFor="mathematics" className="cursor-pointer font-normal">
                    Mathematics
                  </Label>
                </div>
                {examType === "neet" && (
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="biology" id="biology" />
                    <Label htmlFor="biology" className="cursor-pointer font-normal">
                      Biology
                    </Label>
                  </div>
                )}
              </RadioGroup>
            </div>

            {/* Difficulty Level */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Difficulty Level</Label>
              <RadioGroup value={difficulty} onValueChange={setDifficulty}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="easy" id="easy" />
                  <Label htmlFor="easy" className="cursor-pointer font-normal">
                    Easy
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="cursor-pointer font-normal">
                    Medium
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="hard" id="hard" />
                  <Label htmlFor="hard" className="cursor-pointer font-normal">
                    Hard
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Number of Questions */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Number of Questions</Label>
              <RadioGroup value={questionCount} onValueChange={setQuestionCount}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="10" id="10q" />
                  <Label htmlFor="10q" className="cursor-pointer font-normal">
                    10 Questions
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="20" id="20q" />
                  <Label htmlFor="20q" className="cursor-pointer font-normal">
                    20 Questions
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="30" id="30q" />
                  <Label htmlFor="30q" className="cursor-pointer font-normal">
                    30 Questions
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button onClick={handleStartTest} className="w-full gap-2" size="lg">
              <Play className="h-5 w-5" />
              Start Test
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestConfig;
