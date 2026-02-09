"use client";

import React from "react";
import {
  Brain,
  Target,
  Compass,
  LayoutTemplate,
  FileSearch,
  Mail,
  Wrench,
  LogIn,
  UserPlus,
  ChevronDown,
} from "lucide-react";
import {
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const HeaderClient = () => {
  // Primary navigation - Career Discovery focused
  const primaryNav = [
    {
      name: "Career Discovery",
      href: "/dashboard",
      icon: Compass,
      description: "Explore career paths",
    },
    {
      name: "Aptitude Test",
      href: "/interview",
      icon: Brain,
      description: "Assess your strengths",
    },
    {
      name: "Career Matches",
      href: "/gemini_res",
      icon: Target,
      description: "Find your fit",
    },
  ];

  // Secondary tools - Optional career tools
  const careerTools = [
    {
      name: "Resume Builder",
      href: "/resume",
      icon: LayoutTemplate,
      description: "Create professional resumes",
      color: "blue",
    },
    {
      name: "ATS Score Checker",
      href: "/resume",
      icon: FileSearch,
      description: "Check resume compatibility",
      color: "green",
    },
    {
      name: "Cover Letter Generator",
      href: "/ai-cover-letter",
      icon: Mail,
      description: "Generate cover letters",
      color: "purple",
    },
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-green-100 text-green-600",
      purple: "bg-purple-100 text-purple-600",
    };
    return (
      colorMap[color as keyof typeof colorMap] || "bg-gray-100 text-gray-600"
    );
  };

  return (
    <div className="flex items-center space-x-3">
      <SignedIn>
        {/* Primary Navigation - Career Discovery */}
        <Link href="/dashboard">
          <Button
            variant="outline"
            className="flex items-center gap-2 text-sm bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 text-blue-700 hover:text-blue-800 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Compass className="w-4 h-4" />
            <span className="hidden md:block font-medium">
              Career Discovery
            </span>
          </Button>
        </Link>

        <Link href="/interview">
          <Button
            variant="outline"
            className="flex items-center gap-2 text-sm bg-white hover:bg-purple-50 border-purple-200 text-purple-700 hover:text-purple-800 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Brain className="w-4 h-4" />
            <span className="hidden md:block font-medium">Aptitude Test</span>
          </Button>
        </Link>

        {/* Secondary Tools Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="flex items-center gap-2 text-sm bg-white hover:bg-gray-50 border-gray-200 text-gray-700 hover:text-gray-900 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Wrench className="w-4 h-4" />
              <span className="hidden md:block font-medium">Career Tools</span>
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-72 bg-white border border-gray-200 shadow-xl rounded-xl p-2"
            align="end"
          >
            <div className="px-3 py-2 border-b border-gray-100">
              <p className="text-sm font-semibold text-gray-900">
                Optional Career Tools
              </p>
              <p className="text-xs text-gray-500">
                Use after discovering your career path
              </p>
            </div>

            {careerTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <DropdownMenuItem
                  key={index}
                  asChild
                  className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors mt-1"
                >
                  <Link href={tool.href} className="flex items-center gap-3 w-full">
                    <div
                      className={`p-2 rounded-lg ${getColorClasses(
                        tool.color
                      )}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {tool.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                </DropdownMenuItem>
              );
            })}

            <DropdownMenuSeparator className="my-2" />

            <div className="px-3 py-2">
              <p className="text-xs text-gray-500 text-center">
                Complete your career assessment first
              </p>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Profile */}
        <div className="border-l border-gray-200 pl-3 ml-1">
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                userButtonAvatarBox:
                  "w-9 h-9 border-2 border-blue-200 shadow-sm",
                userButtonAvatar: "rounded-full",
                userButtonAction: "hidden",
              },
            }}
          />
        </div>
      </SignedIn>

      <SignedOut>
        {/* Sign In Button */}
        <Link href="/sign-in">
          <Button
            variant="outline"
            className="flex items-center gap-2 text-sm bg-white hover:bg-gray-50 border-gray-300 text-gray-700 hover:text-gray-900 transition-all duration-200 shadow-sm hover:shadow-md px-4"
          >
            <LogIn className="w-4 h-4" />
            <span className="font-medium">Sign In</span>
          </Button>
        </Link>

        {/* Sign Up Button */}
        <Link href="/sign-up">
          <Button
            variant="default"
            className="flex items-center gap-2 text-sm bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-200 px-4"
          >
            <UserPlus className="w-4 h-4" />
            <span className="font-medium">Sign Up</span>
          </Button>
        </Link>
      </SignedOut>
    </div>
  );
};

export default HeaderClient;