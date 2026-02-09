"use server";

import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function getInternalUser() {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) throw new Error("Unauthorized");

  const userDocRef = doc(db, "users", clerkUserId);
  const userSnapshot = await getDoc(userDocRef);

  if (!userSnapshot.exists()) throw new Error("User not found");
  return { id: clerkUserId, ...userSnapshot.data() };
}

// Get all job applications for user
export async function getUserJobApplications() {
  await getInternalUser();
  // Persistence disabled for migration
  return [];
}

// Create new job application
export async function createJobApplication(applicationData) {
  const user = await getInternalUser();
  // Persistence disabled for migration
  console.log("⚠️ Job Application persistence disabled.");
  return {
    id: "mock-id",
    userId: user.id,
    ...applicationData,
    status: applicationData.status || "APPLIED",
    createdAt: new Date(),
  };
}

// Update job application
export async function updateJobApplication(id, updateData) {
  const user = await getInternalUser();
  // Persistence disabled for migration
  return {
    id,
    userId: user.id,
    ...updateData,
    updatedAt: new Date(),
  };
}

// Delete job application
export async function deleteJobApplication(id) {
  await getInternalUser();
  // Persistence disabled for migration
  return { success: true };
}

// Get application statistics
export async function getApplicationStats() {
  await getInternalUser();
  // Persistence disabled for migration
  return {
    total: 0,
    byStatus: {
      WISHLIST: 0,
      APPLIED: 0,
      PHONE_SCREEN: 0,
      TECHNICAL_INTERVIEW: 0,
      ON_SITE: 0,
      OFFER_RECEIVED: 0,
      OFFER_ACCEPTED: 0,
      REJECTED: 0,
    },
    byPriority: {
      LOW: 0,
      MEDIUM: 0,
      HIGH: 0,
      URGENT: 0,
    },
    recentActivity: [],
  };
}

// AI-powered application suggestions
export async function getAISuggestions(jobDescription) {
  const prompt = `
    Analyze this job description and provide suggestions for the job application:

    Job Description:
    ${jobDescription}

    Provide your response in this JSON format:
    {
      "suggestedPriority": "LOW|MEDIUM|HIGH|URGENT",
      "keySkills": ["skill1", "skill2", "skill3"],
      "potentialFit": "LOW|MEDIUM|HIGH",
      "suggestedNotes": "Customized notes for this application",
      "estimatedSalary": "Salary range if mentioned or estimated"
    }

    Focus on being practical and actionable.
  `;

  try {
    const result = await model.generateContent(prompt);
    const rawText = result.response
      .text()
      .replace(/```(?:json)?/g, "")
      .trim();

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      console.error("Error parsing AI suggestions:", err);
      return null;
    }

    return parsed;
  } catch (error) {
    console.error("AI suggestion error:", error);
    return null;
  }
}

// Generate follow-up email using AI
export async function generateFollowUpEmail(applicationId) {
  const user = await getInternalUser();

  // Mock application data since we can't fetch from DB
  const application = {
    companyName: "[Company Name]",
    jobTitle: "[Job Title]",
    applicationDate: new Date().toLocaleDateString(),
  };

  const prompt = `
    Generate a professional follow-up email for a job application.

    Context:
    - Company: ${application.companyName}
    - Position: ${application.jobTitle}
    - Applicant: ${user.name}
    - Application Date: ${application.applicationDate}

    Write a polite, professional follow-up email that:
    1. Reiterates interest in the position
    2. Is respectful of the hiring manager's time
    3. Keeps it concise (under 150 words)
    4. Includes a call to action

    Return only the email content, no additional text.
  `;

  if (!application) throw new Error("Application not found");

  const prompt = `
    Generate a professional follow-up email for a job application.

    Context:
    - Company: ${application.companyName}
    - Position: ${application.jobTitle}
    - Applicant: ${user.name}
    - Application Date: ${application.applicationDate}

    Write a polite, professional follow-up email that:
    1. Reiterates interest in the position
    2. Is respectful of the hiring manager's time
    3. Keeps it concise (under 150 words)
    4. Includes a call to action

    Return only the email content, no additional text.
  `;

  try {
    const result = await model.generateContent(prompt);
    const emailContent = result.response.text().trim();

    return emailContent;
  } catch (error) {
    console.error("Follow-up email generation error:", error);
    return "Unable to generate follow-up email at this time.";
  }
}
