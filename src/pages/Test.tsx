import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Clock, Flag } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Test = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const exam = searchParams.get("exam") || "jee-main";
  const subject = searchParams.get("subject") || "physics";
  const count = parseInt(searchParams.get("count") || "10");

  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [selectedAnswer, setSelectedAnswer] = useState("");

  // Sample question (in real app, this would come from backend)
  const sampleQuestion = {
    id: 1,
    question: "A body of mass 2 kg is moving with a velocity of 10 m/s. What is its kinetic energy?",
    options: [
      { id: "a", text: "100 J" },
      { id: "b", text: "200 J" },
      { id: "c", text: "50 J" },
      { id: "d", text: "150 J" },
    ],
  };

  const handleNext = () => {
    if (currentQuestion < count) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    navigate("/results");
  };

  const progress = (currentQuestion / count) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <div className="container mx-auto px-4 py-8">
        {/* Test Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{exam.toUpperCase().replace("-", " ")} - {subject}</h1>
            <p className="text-muted-foreground">Question {currentQuestion} of {count}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-lg bg-card px-4 py-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="font-semibold">15:30</span>
            </div>
            <Button variant="outline" onClick={handleSubmit} className="gap-2">
              <Flag className="h-4 w-4" />
              Submit
            </Button>
          </div>
        </div>

        <Progress value={progress} className="mb-6" />

        {/* Question Card */}
        <Card className="mx-auto max-w-4xl">
          <CardContent className="p-8">
            <div className="mb-6">
              <h2 className="mb-4 text-xl font-semibold">
                Question {currentQuestion}
              </h2>
              <p className="text-lg">{sampleQuestion.question}</p>
            </div>

            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
              <div className="space-y-3">
                {sampleQuestion.options.map((option) => (
                  <div
                    key={option.id}
                    className={`flex items-center space-x-3 rounded-lg border-2 p-4 transition-colors ${
                      selectedAnswer === option.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem value={option.id} id={option.id} />
                    <Label
                      htmlFor={option.id}
                      className="flex-1 cursor-pointer font-normal"
                    >
                      {option.text}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>

            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentQuestion(Math.max(1, currentQuestion - 1))}
                disabled={currentQuestion === 1}
              >
                Previous
              </Button>
              <Button onClick={handleNext} disabled={!selectedAnswer}>
                {currentQuestion === count ? "Submit Test" : "Next"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Test;
