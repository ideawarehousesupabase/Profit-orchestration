import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import bcrypt from "bcryptjs";
import { db } from "./firebase";

type User = { email: string };

type AuthCtx = {
  user: User | null;
  signUp: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  online: boolean;
  toggleOnline: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const SESSION_KEY = "po_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(SESSION_KEY);
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-primary">Loading...</div>;
  }

  const signUp = async (email: string, password: string) => {
    const e = email.trim().toLowerCase();
    if (!e || !password) return { ok: false, error: "Email and password required." };
    if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };

    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("email", "==", e));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        return { ok: false, error: "An account with this email already exists." };
      }

      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync(password, salt);

      await addDoc(usersRef, {
        email: e,
        password: hashedPassword,
        createdAt: new Date().toISOString()
      });

      const u = { email: e };
      setUser(u);
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      return { ok: true };
    } catch (error: any) {
      console.error("Firestore Error (SignUp):", error);
      return { ok: false, error: error.message || "An error occurred during sign up." };
    }
  };

  const signIn = async (email: string, password: string) => {
    const e = email.trim().toLowerCase();

    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("email", "==", e));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return { ok: false, error: "Invalid email or password." };
      }

      const userDoc = querySnapshot.docs[0].data();
      const isValid = bcrypt.compareSync(password, userDoc.password);

      if (!isValid) {
        return { ok: false, error: "Invalid email or password." };
      }

      const u = { email: e };
      setUser(u);
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      return { ok: true };
    } catch (error: any) {
      console.error("Firestore Error (SignIn):", error);
      return { ok: false, error: error.message || "Invalid email or password." };
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const toggleOnline = () => setOnline((v) => !v);

  return (
    <Ctx.Provider value={{ user, signUp, signIn, logout, online, toggleOnline }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}
