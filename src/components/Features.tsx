import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Sparkles, 
  Settings, 
  Zap, 
  Shield, 
  Globe, 
  Edit3,
  Clock,
  Award
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Professional Drafts",
    description: "Generate polished, professional emails instantly with perfect grammar and structure",
    color: "text-blue-600"
  },
  {
    icon: Settings,
    title: "Customizable Tone",
    description: "Choose from formal, professional, friendly, or casual tones to match your needs",
    color: "text-green-600"
  },
  {
    icon: Zap,
    title: "Fast & Accurate",
    description: "AI-powered grammar and style correction with lightning-fast generation",
    color: "text-purple-600"
  },
  {
    icon: Shield,
    title: "Privacy-Safe",
    description: "Your data is never stored or shared - complete privacy and security",
    color: "text-red-600"
  },
  {
    icon: Globe,
    title: "Multi-language Support",
    description: "Write emails in English, German, French, Spanish, and more languages",
    color: "text-indigo-600"
  },
  {
    icon: Edit3,
    title: "Smart Templates",
    description: "Pre-built templates for follow-ups, apologies, requests, and invitations",
    color: "text-orange-600"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            <Award className="w-3 h-3 mr-1" />
            Premium Features
          </Badge>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Everything You Need for Perfect Emails
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Powerful AI features that help you write better emails faster
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow dark:bg-gray-800">
              <div className="flex items-start space-x-4">
                <div className={cn("p-3 rounded-lg bg-gray-100 dark:bg-gray-700", feature.color)}>
                  <feature.icon className={cn("w-6 h-6", feature.color)} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-md">
            <Clock className="w-5 h-5 text-blue-600" />
            <span className="font-medium dark:text-white">
              Save 10+ minutes per email with AI assistance
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}