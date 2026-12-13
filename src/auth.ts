import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { verifyCredentials } from "@/features/auth/service";

export const { auth, handlers, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  logger: {
    error(error) {
      const type = "type" in error ? String(error.type) : error.name;
      // A session cookie this server cannot decrypt (signed with another AUTH_SECRET, e.g. by
      // another app on the same localhost) already resolves to "signed out"; it is not a fault.
      if (type === "JWTSessionError") {
        console.warn("[auth] Ignored a session cookie this server cannot read; treating the request as signed out.");
        return;
      }
      console.error(`[auth][error] ${type}: ${error.message}`, error.cause ?? "");
    },
  },
  pages: { signIn: "/login" },
  callbacks: {
    session({ session, token }) {
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    },
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (typeof credentials.email !== "string" || typeof credentials.password !== "string") return null;
        return verifyCredentials(credentials.email, credentials.password);
      },
    }),
  ],
});
