import { betterAuth } from "better-auth";

// Example Better Auth setup - configure based on your needs
// You'll need to set up your database adapter and providers
// For Prisma: import { prismaAdapter } from "better-auth/adapters/prisma";
export const auth = betterAuth({
  // database: prismaAdapter(prisma), // Uncomment when you have Prisma set up
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  basePath: "/api/auth",
  emailAndPassword: {
    enabled: true,
  },
  // Add your providers here
  // socialProviders: {
  //   github: {
  //     clientId: process.env.GITHUB_CLIENT_ID!,
  //     clientSecret: process.env.GITHUB_CLIENT_SECRET!,
  //   },
  // },
});

export type Session = typeof auth.$Infer.Session;
