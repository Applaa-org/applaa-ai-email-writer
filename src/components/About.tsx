import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Mail, 
  Users, 
  TrendingUp,
  ArrowRight,
  Star
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <Brain className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              About AI Email Writer
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              AI Email Writer uses advanced natural language AI models to create clear, effective emails for every purpose. 
              Simply provide context, and get a ready-to-send email instantly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="p-6 text-center dark:bg-gray-800">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                10,000+ Emails
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Successfully generated for professionals worldwide
              </p>
            </Card>

            <Card className="p-6 text-center dark:bg-gray-800">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                5,000+ Users
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Trust our AI to write their important emails
              </p>
            </Card>

            <Card className="p-6 text-center dark:bg-gray-800">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                4.9/5 Rating
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                From satisfied users who love our service
              </p>
            </Card>
          </div>

          <Card className="p-8 dark:bg-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold mb-2 dark:text-white">
                  Ready to Transform Your Email Writing?
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Join thousands of professionals who save time with AI-powered email generation
                </p>
              </div>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                onClick={() => document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Writing
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}