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

export async function generateResumeFromInput(input) {
  const user = await getInternalUser();

  const prompt = `
You're a resume writer. Generate a resume in JSON format:

{
  "summary": "Professional summary...",
  "skills": ["skill1", ...],
  "experience": ["exp line 1", ...],
  "education": ["edu 1", ...],
  "projects": ["project 1", ...]
}

User Info:
- Role: ${input.role}
- Skills: ${input.skills.join(", ")}
- Experience: ${input.experience}
- Education: ${input.education}

IMPORTANT: Return ONLY the valid JSON string. No extra commentary.
`;

  const result = await model.generateContent(prompt);
  const rawText = result.response
    .text()
    .replace(/```(?:json)?/g, "")
    .trim();

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    console.error(
      "❌ Error parsing JSON from Gemini:",
      err,
      "\nText:",
      rawText
    );
    throw new Error("Gemini returned invalid JSON.");
  }

  const content = JSON.stringify(parsed, null, 2);

  // Persistence disabled
  console.log("⚠️ Resume persistence disabled.");

  return {
    id: "mock-resume-id",
    userId: user.id,
    content,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

export async function getUserResume() {
  await getInternalUser();
  // Return null or throw to indicate no saved resume, or return a mock if needed.
  // Returning null allows UI to handle "create your first resume" state.
  return null;
}

export async function updateResume(updatedResumeData) {
  await getInternalUser();

  // Validate the updated resume data structure
  const validatedData = {
    summary: updatedResumeData.summary || "",
    skills: Array.isArray(updatedResumeData.skills)
      ? updatedResumeData.skills
      : [],
    experience: Array.isArray(updatedResumeData.experience)
      ? updatedResumeData.experience
      : [],
    education: Array.isArray(updatedResumeData.education)
      ? updatedResumeData.education
      : [],
    projects: Array.isArray(updatedResumeData.projects)
      ? updatedResumeData.projects
      : [],
  };

  const content = JSON.stringify(validatedData, null, 2);

  // Persistence disabled
  return {
    success: true,
    message: "Resume updated successfully (Mock)",
    resume: JSON.parse(content),
  };
}

export async function updateResumeSection(section, data) {
  await getInternalUser();
  // Mock simple update since we can't persist
  return {
    success: true,
    message: `${section} updated successfully (Mock)`,
    resume: {}, // Empty or mock
  };
}

export async function addResumeItem(section, item) {
  await getInternalUser();
  return {
    success: true,
    message: `Item added to ${section} successfully (Mock)`,
    resume: {},
  };
}

export async function removeResumeItem(section, index) {
  await getInternalUser();
  return {
    success: true,
    message: `Item removed from ${section} successfully (Mock)`,
    resume: {},
  };
}

// Dummy keywords — you can load real ones per role or industry
const JOB_KEYWORDS = [
  { term: "JavaScript", weight: 5 },
  { term: "React", weight: 5 },
  { term: "Node.js", weight: 4 },
  { term: "MongoDB", weight: 3 },
  { term: "REST", weight: 3 },
  { term: "TypeScript", weight: 4 },
  { term: "Git", weight: 2 },
  { term: "HTML", weight: 1 },
  { term: "CSS", weight: 1 },
  { term: "Agile", weight: 2 },
];

export async function checkAtsScoreFromText(text) {
  await getInternalUser();

  const lowerText = text.toLowerCase();
  let totalWeight = 0;
  let matchedWeight = 0;
  const matchedKeywords = [];

  for (const { term, weight } of JOB_KEYWORDS) {
    totalWeight += weight;
    const regex = new RegExp(`\\b${term.toLowerCase()}\\b`, "g");
    const matches = lowerText.match(regex);
    if (matches && matches.length > 0) {
      matchedWeight += weight;
      matchedKeywords.push(term);
    }
  }

  const logicScore = Math.round((matchedWeight / totalWeight) * 100);

  // AI Evaluation
  const aiPrompt = `
You are an ATS (Applicant Tracking System) simulator. Evaluate the following resume text and give:
1. An overall ATS score (0-100)
2. At least 3 improvement suggestions to increase match for tech jobs.

Resume:
"""
${text}
"""
Return your answer in this format:

{
  "aiScore": number,
  "suggestions": ["string", "string", "string"]
}
`;

  let aiScore = null;
  let suggestions = [];

  try {
    const result = await model.generateContent(aiPrompt);
    const rawText = result.response
      .text()
      .replace(/```(json)?/g, "")
      .trim();
    const aiOutput = JSON.parse(rawText);
    aiScore = aiOutput.aiScore;
    suggestions = aiOutput.suggestions || [];
  } catch (err) {
    console.error("❌ AI scoring failed:", err);
  }

  const finalScore = aiScore ?? logicScore;

  // Persistence disabled

  return {
    score: finalScore,
    matchedKeywords,
    suggestions,
    logicScore,
    aiScore,
  };
}

export async function getResumeWithAtsScore() {
  await getInternalUser();
  // Return null since we don't persist
  return null;
}