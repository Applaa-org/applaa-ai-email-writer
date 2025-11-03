import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Clock, 
  Handshake, 
  AlertCircle, 
  Calendar,
  TrendingUp,
  Star,
  ArrowRight
} from "lucide-react";

const templates = [
  {
    icon: Clock,
    title: "Follow-Up Email",
    description: "Polite follow-up after meetings or missed connections",
    category: "Business",
    color: "text-blue-600"
  },
  {
    icon: Handshake,
    title: "Business Proposal",
    description: "Professional proposals and partnership requests",
    category: "Sales",
    color: "text-green-600"
  },
  {
    icon: AlertCircle,
    title: "Apology Email",
    description: "Sincere apologies for mistakes or delays",
    category: "Personal",
    color: "text-red-600"
  },
  {
    icon: Calendar,
    title: "Meeting Invitation",
    description: "Schedule meetings and send calendar invites",
    category: "Business",
    color: "text-purple-600"
  },
  {
    icon: TrendingUp,
    title: "Job Application",
    description: "Professional applications and cover letters",
    category: "Career",
    color: "text-orange-600"
  },
  {
    icon: Star,
    title: "Thank You Note",
    description: "Express gratitude and appreciation",
    category: "Personal",
    color: "text-yellow-600"
  }
];

export default function Templates() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            Quick Templates
          </Badge>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Start with Proven Templates
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Jumpstart your email writing with our collection of professionally crafted templates
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {templates.map((template, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer group dark:bg-gray-800">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-700 ${template.color}`}>
                  <template.icon className={`w-6 h-6 ${template.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold dark:text-white">
                      {template.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    {template.description}
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    {template.category}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
            onClick={() => document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View All Templates
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}