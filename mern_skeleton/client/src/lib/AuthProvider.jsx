import { useMemo, useState } from "react";
import { AuthContext } from "./auth-context.js";
const STORAGE_KEY = "portfolio-session";

const readStoredSession = () => {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const session = JSON.parse(stored);
    if (typeof session?.token !== "string" || !session.user?._id) {
      window.sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return session;
  } catch {
    window.sessionStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession);

  const value = useMemo(() => ({
    session,
    signIn(sessionData) {
      if (!sessionData?.token || !sessionData.user?._id) {
        throw new Error("The server returned an invalid sign-in response.");
      }
      const nextSession = {
        token: sessionData.token,
        user: sessionData.user,
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
      setSession(nextSession);
      return nextSession;
    },
    async signOut(signOutRequest) {
      let requestError = null;
      try {
        await signOutRequest();
      } catch (error) {
        requestError = error;
      } finally {
        window.sessionStorage.removeItem(STORAGE_KEY);
        setSession(null);
      }
      return requestError;
    },
  }), [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
