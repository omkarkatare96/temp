"use server";

import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { currentUser, auth } from "@clerk/nextjs/server";
import { headers } from "next/headers";
interface UpdateUserData {
  industry: string;
  experience: number;
  bio: string;
  skills: string[];
}

export async function updateUser(data: UpdateUserData) {
  const user = await currentUser();
  console.log("✅ Clerk currentUser:", user);

  if (!user) {
    console.error("❌ No authenticated Clerk user.");
    throw new Error("User not authenticated");
  }

  // Firestore Logic
  try {
    const userDocRef = doc(db, "users", user.id);
    const userSnapshot = await getDoc(userDocRef);

    if (!userSnapshot.exists()) {
      throw new Error("User not found in Firestore");
    }

    // We only update the User document. Industry insights are no longer persisted.
    await updateDoc(userDocRef, {
      industry: data.industry,
      experience: data.experience,
      bio: data.bio,
      skills: Array.isArray(data.skills) ? data.skills : [],
      updatedAt: new Date().toISOString(),
    });

    return { updatedUser: { ...userSnapshot.data(), ...data } };
  } catch (error: any) {
    console.error("Error updating user:", error);
    throw new Error(error.message || "Failed to update user onboarding info");
  }
}
// ✅ Safe way to get Clerk User ID
export async function getUserIdFromClerkSafe(): Promise<string | null> {
  const { userId } = await auth();
  console.log("🧪 DEBUG USER:", userId);
  if (!userId) {
    console.warn("Clerk: No userId from auth()");
    return null;
  }
  //console.log("🧪 DEBUG COOKIES:", cookies().getAll());
  console.log("✅ Server UserID:", userId);
  return userId;
}
// ✅ Check if user completed onboarding
export async function getUserOnboardingStatus(): Promise<{
  isAuthenticated: boolean;
  isOnboarded: boolean;
}> {
  const userId = await getUserIdFromClerkSafe();
  //console.log("Auth UserID:", userId);
  if (!userId) {
    console.warn("User not authenticated");
    console.log(userId);
    return { isAuthenticated: false, isOnboarded: false };
  }

  // Firestore Logic
  try {
    const userDocRef = doc(db, "users", userId);
    const userSnapshot = await getDoc(userDocRef);

    if (!userSnapshot.exists()) {
      console.warn("User not found in Firestore");
      return { isAuthenticated: false, isOnboarded: false };
    }

    const userData = userSnapshot.data();

    const isOnboarded =
      !!userData.industry &&
      userData.experience !== null &&
      userData.bio !== null &&
      Array.isArray(userData.skills) &&
      userData.skills.length > 0;

    return { isAuthenticated: true, isOnboarded };
  } catch (error) {
    console.error("Error checking onboarding status:", error);
    return { isAuthenticated: false, isOnboarded: false };
  }
}
