import { currentUser } from "@clerk/nextjs/server";
import { db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export const checkUser = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  try {
    const userDocRef = doc(db, "users", user.id);
    const userSnapshot = await getDoc(userDocRef);

    if (userSnapshot.exists()) {
      return userSnapshot.data();
    }

    const name = `${user.firstName} ${user.lastName}`;
    const newUser = {
      clerkUserId: user.id,
      name,
      email: user.emailAddresses[0]?.emailAddress || "",
      imageUrl: user.imageUrl || "",
      industry: null, // Initialize as null
      experience: null,
      bio: null,
      skills: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await setDoc(userDocRef, newUser);
    return newUser;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
};

