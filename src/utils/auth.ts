import { NextAuthOptions } from "next-auth";
import AzureAD from "next-auth/providers/azure-ad";

export const authOptions: NextAuthOptions = {
  // Configure one or more authentication providers
  providers: [
    AzureAD({
      clientId: process.env.AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
      tenantId: process.env.AZURE_AD_TENANT_ID!,
      authorization: {
        params: {
          scope: "openid profile email User.Read",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      // Persist the OAuth access_token to the token right after signin
      if (account) {
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;

        console.log("token", token);
        console.log("account", account);
        console.log("profile", profile);
      }

      return token;
    },
    async session({ session, token }) {
      // Send properties to the client, like an access_token from a provider.

      // @ts-ignore
      session.accessToken = token.accessToken;

      // @ts-ignore
      session.error = token.error;

      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
