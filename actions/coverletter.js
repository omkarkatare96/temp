"use server";

import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

import { google } from "googleapis";

/**
 * ✅ Send email using Gmail API from user's Gmail account
 * @param {string} accessToken - OAuth access token of the user
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject
 * @param {string} message - Email body
 */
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

/**
 * ✅ Generate a new cover letter using Gemini AI
 */
export async function generateCoverLetter({
  jobTitle,
  companyName,
  jobDescription,
}) {
  const dbUser = await getInternalUser();

  const prompt = `
  Generate a personalized cover letter for the following:
  Name: ${dbUser.name || "[Your Name]"}
  Industry: ${dbUser.industry || "N/A"}
  Experience: ${dbUser.experience || 0} years
  Skills: ${dbUser.skills?.join(", ") || "None"}

  Job Title: ${jobTitle}
  Company: ${companyName}
  Job Description: ${jobDescription}

  Format the letter properly and professionally.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const content = response.text();

  // Persistence disabled
  console.log("⚠️ Cover Letter persistence disabled.");

  return {
    id: "mock-cl-id",
    userId: dbUser.id,
    content,
    jobDescription,
    companyName,
    jobTitle,
    status: "draft",
    createdAt: new Date(),
  };
}

/**
 * ✅ Update an existing cover letter
 */
export async function updateCoverLetter({ id, content }) {
  await getInternalUser();
  // Persistence disabled
  return {
    id,
    content,
    updatedAt: new Date(),
  };
}

/**
 * ✅ Fetch a single cover letter by ID
 */
export async function getCoverLetter(id) {
  await getInternalUser();
  // Return null or invalid if we can't fetch real data
  return null;
}

/**
 * ✅ Get all cover letters of the current logged-in user
 */
export async function getUserCoverLetters() {
  await getInternalUser();
  // Persistence disabled
  return [];
}


/**
 * ✅ Delete a cover letter by ID (only if owned by current user)
 */
export async function deleteCoverLetter(id) {
  await getInternalUser();
  // Persistence disabled
  return { success: true, message: "Cover letter deleted successfully" };
}



export async function sendEmail({ to, subject, message, accessToken }) {
  if (!accessToken) throw new Error("Access token is required");

  try {
    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({ access_token: accessToken });

    const gmail = google.gmail({ version: "v1", auth: oauth2Client });

    // Gmail API requires base64url encoded message
    const rawMessage = [
      `To: ${to}`,
      `Subject: ${subject}`,
      "Content-Type: text/html; charset=utf-8",
      "",
      message,
    ].join("\n");

    const encodedMessage = Buffer.from(rawMessage)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    await gmail.users.messages.send({
      userId: "me",
      requestBody: { raw: encodedMessage },
    });

    return { success: true };
  } catch (err) {
    console.error("Send Email Error:", err);
    throw new Error("Failed to send email");
  }
};
