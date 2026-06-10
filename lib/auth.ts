import bcrypt from "bcrypt";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";
import { credentialsSchema } from "@/lib/validation";

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

if (!process.env.NEXTAUTH_SECRET) {
  throw new Error("NEXTAUTH_SECRET es obligatorio.");
}

const oauthProviders = [];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  oauthProviders.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  );
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  oauthProviders.push(
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  );
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma as never),
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/signIn",
  },
  providers: [
    ...oauthProviders,
    CredentialsProvider({
      name: "Credenciales",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Contrasena", type: "password" },
      },
      async authorize(credentials, request) {
        const parsed = credentialsSchema.safeParse(credentials);
        const ip = request?.headers?.["x-forwarded-for"] ?? request?.headers?.["x-real-ip"];
        const userAgent = request?.headers?.["user-agent"];

        if (!parsed.success) {
          throw new Error("Email o contrasena invalidos.");
        }

        const { email, password } = parsed.data;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !user.passwordHash) {
          await prisma.loginAudit.create({
            data: { email, success: false, ip: String(ip ?? ""), userAgent: String(userAgent ?? "") },
          });
          throw new Error("Credenciales incorrectas.");
        }

        if (user.lockedUntil && user.lockedUntil > new Date()) {
          throw new Error("Cuenta bloqueada temporalmente. Intenta nuevamente mas tarde.");
        }

        const isValid = await bcrypt.compare(password, user.passwordHash);

        if (!isValid) {
          const failedLoginAttempts = user.failedLoginAttempts + 1;
          const lockedUntil =
            failedLoginAttempts >= MAX_FAILED_ATTEMPTS
              ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000)
              : null;

          await prisma.user.update({
            where: { id: user.id },
            data: { failedLoginAttempts, lockedUntil },
          });
          await prisma.loginAudit.create({
            data: { email, success: false, ip: String(ip ?? ""), userAgent: String(userAgent ?? "") },
          });

          throw new Error(
            lockedUntil
              ? "Cuenta bloqueada por 15 minutos por intentos fallidos."
              : "Credenciales incorrectas.",
          );
        }

        await prisma.user.update({
          where: { id: user.id },
          data: { failedLoginAttempts: 0, lockedUntil: null, provider: user.provider ?? "credentials" },
        });
        await prisma.loginAudit.create({
          data: { email, success: true, ip: String(ip ?? ""), userAgent: String(userAgent ?? "") },
        });

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          provider: user.provider ?? "credentials",
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider && user.email) {
        await prisma.user.update({
          where: { email: user.email },
          data: { provider: account.provider },
        }).catch(() => null);
      }
      return true;
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
      }
      if (account?.provider) {
        token.provider = account.provider;
      }
      if (!token.provider && token.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: token.email },
          select: { id: true, provider: true },
        });
        token.id = token.id ?? dbUser?.id;
        token.provider = dbUser?.provider ?? "credentials";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? "");
        session.user.provider = String(token.provider ?? "credentials");
      }
      return session;
    },
  },
};
