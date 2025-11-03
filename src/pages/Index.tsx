import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EmailGenerator from "@/components/EmailGenerator";
import Features from "@/components/Features";
import Templates from "@/components/Templates";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { MadeWithApplaa } from "@/components/made-with-applaa";

const Index = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />
      <Hero />
      <EmailGenerator />
      <Features />
      <Templates />
      <About />
      <Footer />
    </div>
  );
};

export default Index;