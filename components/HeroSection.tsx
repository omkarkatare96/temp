"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Target,
  Brain,
  TrendingUp,
  Compass,
  Lightbulb,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BarChart3,
  Map,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [firstLine, setFirstLine] = useState("");
  const [currentWord, setCurrentWord] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const firstLineText = "Discover Your Perfect Career Path";
  const rotatingWords = [
    "AI Guidance",
    "Aptitude Tests",
    "Career Insights",
    "Smart Matching",
  ];
  const subtitle =
    "Take comprehensive aptitude assessments, discover careers that match your unique strengths, and get personalized roadmaps to achieve your goals.";

  // Typewriter effect for first line
  useEffect(() => {
    let currentIndex = 0;

    const typeFirstLine = () => {
      if (currentIndex <= firstLineText.length) {
        setFirstLine(firstLineText.slice(0, currentIndex));
        currentIndex++;
        setTimeout(typeFirstLine, 80);
      } else {
        setTimeout(() => {
          startWordCycling();
        }, 500);
      }
    };

    typeFirstLine();
  }, []);

  // Word cycling effect
  const startWordCycling = () => {
    let currentCycle = 0;

    const cycleWords = async () => {
      while (true) {
        const word = rotatingWords[currentCycle % rotatingWords.length];

        for (let i = 0; i <= word.length; i++) {
          await new Promise((resolve) => setTimeout(resolve, 100));
          setCurrentWord(word.slice(0, i));
        }

        await new Promise((resolve) => setTimeout(resolve, 3000));

        for (let i = word.length; i >= 0; i--) {
          await new Promise((resolve) => setTimeout(resolve, 60));
          setCurrentWord(word.slice(0, i));
        }

        await new Promise((resolve) => setTimeout(resolve, 1000));
        currentCycle++;
      }
    };

    cycleWords();
  };

  // Cursor blink effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  const features = [
    {
      title: "Aptitude Assessment",
      desc: "Comprehensive tests to identify your natural strengths, interests, and abilities across multiple domains.",
      icon: Brain,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Career Matching",
      desc: "AI-powered analysis matches you with careers that align with your aptitude, interests, and goals.",
      icon: Target,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Skill Gap Analysis",
      desc: "Identify exactly what skills you need to develop to succeed in your chosen career path.",
      icon: BarChart3,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Career Roadmap",
      desc: "Get step-by-step guidance on education, certifications, and milestones for your career journey.",
      icon: Map,
      color: "from-orange-500 to-orange-600",
    },
    {
      title: "Industry Insights",
      desc: "Explore salary trends, job growth, and market demand for different career paths.",
      icon: TrendingUp,
      color: "from-red-500 to-red-600",
    },
    {
      title: "Personalized Guidance",
      desc: "Receive AI-powered recommendations tailored to your unique profile and aspirations.",
      icon: Compass,
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  const stats = [
    { number: "25K+", label: "Students Guided" },
    { number: "50K+", label: "Aptitude Tests Taken" },
    { number: "200+", label: "Career Paths" },
    { number: "95%", label: "Satisfaction Rate" },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Engineering Student",
      text: "The aptitude test helped me discover my passion for data science. I never would have considered it without Gradify!",
    },
    {
      name: "Rahul Verma",
      role: "Commerce Graduate",
      text: "I was confused between finance and marketing. The career matching showed me exactly why marketing suits my strengths.",
    },
    {
      name: "Ananya Patel",
      role: "High School Senior",
      text: "The roadmap feature gave me a clear path from where I am to my dream career. It's like having a personal career counselor!",
    },
  ];

  const faqs = [
    {
      question: "How accurate are the aptitude tests?",
      answer:
        "Our aptitude tests are designed by career counseling experts and validated against industry standards. They assess multiple dimensions including logical reasoning, verbal ability, numerical skills, and interest patterns to provide comprehensive insights.",
    },
    {
      question: "How does the career matching algorithm work?",
      answer:
        "Our AI analyzes your aptitude test results, interests, educational background, and career preferences. It then matches you with careers based on success patterns from thousands of professionals and current market trends.",
    },
    {
      question: "Is Gradify only for students?",
      answer:
        "While Gradify is optimized for students and early-career professionals, anyone looking to discover new career paths or validate their current direction can benefit from our assessments and guidance.",
    },
    {
      question: "What if I'm undecided about my interests?",
      answer:
        "That's exactly what we're here for! Our comprehensive assessments help you discover interests you might not have considered. The tests reveal your natural inclinations and strengths.",
    },
    {
      question: "Do I need to complete everything at once?",
      answer:
        "No! You can take assessments at your own pace. Your progress is saved, and you can return anytime to continue your career discovery journey.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Hero Section with Animation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Trusted By Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <GraduationCap className="h-4 w-4" />
            Trusted by 25,000+ students worldwide
          </motion.div>

          {/* Animated Heading */}
          <div className="mb-6">
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight font-sans mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {firstLine}
            </motion.h1>

            <motion.div
              className="text-3xl sm:text-4xl lg:text-5xl font-bold min-h-[60px] flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <span className="text-gray-700 mr-3">with</span>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {currentWord}
                <span
                  className={`${showCursor ? "opacity-100" : "opacity-0"
                    } transition-opacity duration-100`}
                >
                  |
                </span>
              </span>
            </motion.div>
          </div>

          <motion.p
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.3 }}
          >
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Start Career Discovery
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/interview">
              <Button
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg font-semibold"
              >
                Take Aptitude Test
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your Complete Career Discovery Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI-powered tools to help you discover, plan, and prepare for your
            ideal career path
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Hear from students who found their perfect career path
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about career discovery
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border border-gray-200 rounded-xl px-6 shadow-sm"
            >
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Sparkles className="h-12 w-12 text-white mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Discover Your Future?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have found clarity and direction
              in their career journey
            </p>
            <Link href="/dashboard">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;