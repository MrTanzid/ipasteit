import { UserProfile } from "./types";
import { safeLocalStorageGet, safeLocalStorageSet } from "@/lib/utils";

// Mock dev users
const mockUsers: UserProfile[] = [
  {
    id: "usr-001",
    email: "alex@ipasteit.bond",
    displayName: "alexdev",
    role: "admin",
    createdAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "usr-002",
    email: "developer@example.com",
    displayName: "devuser",
    role: "user",
    createdAt: "2024-03-20T00:00:00Z",
  },
];

let currentUser: UserProfile | null = null; // Default anonymous visitor for privacy-first paste creation

export async function getCurrentUser(): Promise<UserProfile | null> {
  if (typeof window !== "undefined") {
    const stored = safeLocalStorageGet("pb_user_session");
    if (!stored || stored === "anonymous") return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return currentUser;
}

export async function loginUser(email: string): Promise<UserProfile> {
  let user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    user = {
      id: `usr-${Date.now()}`,
      email,
      displayName: email.split("@")[0],
      role: "user",
      createdAt: new Date().toISOString(),
    };
    mockUsers.push(user);
  }
  currentUser = user;
  if (typeof window !== "undefined") {
    safeLocalStorageSet("pb_user_session", JSON.stringify(user));
  }
  return user;
}

export async function logoutUser(): Promise<void> {
  currentUser = null;
  if (typeof window !== "undefined") {
    safeLocalStorageSet("pb_user_session", "anonymous");
  }
}

