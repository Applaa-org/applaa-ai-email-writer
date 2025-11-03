import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Copy, Download, RefreshCw, Sparkles, Mail, User, Target, Clock } from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";
import { cn } from "@/lib/utils";

interface EmailTemplate {
  recipient: string;
  purpose: string;
  tone: string;
  length: string;
  additionalContext: string;
}

export default function EmailGenerator() {
  const [template, setTemplate] = useState<EmailTemplate>({
    recipient: "",
    purpose: "",
    tone: "professional",
    length: "medium",
    additionalContext: ""
  });
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const generateEmail = async () => {
    if (!template.purpose.trim()) {
      showError("Please describe the email purpose");
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation with a delay
    setTimeout(() => {
      const email = generateEmailContent(template);
      setGeneratedEmail(email);
      setShowResult(true);
      setIsGenerating(false);
      showSuccess("Email generated successfully!");
    }, 1500);
  };

  const generateEmailContent = (template: EmailTemplate): string => {
    const { recipient, purpose, tone, length, additionalContext } = template;
    
    const greetings = {
      formal: "Dear",
      professional: "Hello",
      friendly: "Hi",
      casual: "Hey"
    };

    const closings = {
      formal: "Sincerely",
      professional: "Best regards",
      friendly: "Best",
      casual: "Cheers"
    };

    const name = recipient || "there";
    const greeting = `${greetings[tone as keyof typeof greetings]} ${name},`;
    
    let body = "";
    if (purpose.toLowerCase().includes("follow-up") || purpose.toLowerCase().includes("meeting")) {
      body = `I hope this email finds you well. I wanted to follow up on our recent meeting and ensure we're aligned on the next steps. ${additionalContext}`;
    } else if (purpose.toLowerCase().includes("request")) {
      body = `I hope you're doing well. I'm reaching out to request your assistance with ${purpose}. ${additionalContext}`;
    } else if (purpose.toLowerCase().includes("apology")) {
      body = `I want to sincerely apologize for ${purpose}. I understand this may have caused inconvenience and I take full responsibility. ${additionalContext}`;
    } else {
      body = `I'm writing to ${purpose}. ${additionalContext}`;
    }

    // Adjust length
    if (length === "short") {
      body = body.split('.')[0] + ".";
    } else if (length === "long") {
      body += " I would appreciate the opportunity to discuss this further and provide any additional information you might need. Please let me know a convenient time for us to connect.";
    }

    const closing = closings[tone as keyof typeof closings];
    
    return `${greeting}\n\n${body}\n\n${closing},\n[Your Name]`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedEmail);
      showSuccess("Email copied to clipboard!");
    } catch (error) {
      showError("Failed to copy email");
    }
  };

  const downloadEmail = () => {
    const blob = new Blob([generatedEmail], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "generated-email.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showSuccess("Email downloaded successfully!");
  };

  const regenerateEmail = () => {
    generateEmail();
  };

  return (
    <section id="generator" className="py-16 bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Generate Your Perfect Email
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Describe what you need, choose your tone, and let AI do the rest
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card className="p-6 shadow-lg">
              <div className="space-y-6">
                <div>
                  <label className="flex items-center text-sm font-medium mb-2">
                    <User className="w-4 h-4 mr-2" />
                    Recipient (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., John Smith, Marketing Team"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600"
                    value={template.recipient}
                    onChange={(e) => setTemplate({...template, recipient: e.target.value})}
                  />
                </div>

                <div>
                  <label className="flex items-center text-sm font-medium mb-2">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Purpose *
                  </label>
                  <Textarea
                    placeholder="e.g., Write a polite follow-up email to a client about a missed meeting"
                    className="min-h-[100px]"
                    value={template.purpose}
                    onChange={(e) => setTemplate({...template, purpose: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center text-sm font-medium mb-2">
                      <Target className="w-4 h-4 mr-2" />
                      Tone
                    </label>
                    <Select value={template.tone} onValueChange={(value) => setTemplate({...template, tone: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="formal">Formal</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="friendly">Friendly</SelectItem>
                        <SelectItem value="casual">Casual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="flex items-center text-sm font-medium mb-2">
                      <Clock className="w-4 h-4 mr-2" />
                      Length
                    </label>
                    <Select value={template.length} onValueChange={(value) => setTemplate({...template, length: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="long">Long</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="flex items-center text-sm font-medium mb-2">
                    Additional Context
                  </label>
                  <Textarea
                    placeholder="Any additional details or context..."
                    className="min-h-[80px]"
                    value={template.additionalContext}
                    onChange={(e) => setTemplate({...template, additionalContext: e.target.value})}
                  />
                </div>

                <Button 
                  onClick={generateEmail}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Email
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Results Area */}
            <Card className={cn("p-6 shadow-lg transition-all", showResult ? "opacity-100" : "opacity-50")}>
              {showResult ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Generated Email</h3>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={copyToClipboard}
                        className="flex items-center"
                      >
                        <Copy className="w-4 h-4 mr-1" />
                        Copy
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadEmail}
                        className="flex items-center"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={regenerateEmail}
                        className="flex items-center"
                      >
                        <RefreshCw className="w-4 h-4 mr-1" />
                        Regenerate
                      </Button>
                    </div>
                  </div>
                  <Separator />
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-md whitespace-pre-line font-mono text-sm">
                    {generatedEmail}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full min-h-[400px] text-gray-500">
                  <div className="text-center">
                    <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Your generated email will appear here</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}