import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application Title",
  description: "Application Description",
  applicationName: "Application Name",
  publisher: "Application Publisher",
  creator: "Application Creator",
  metadataBase: new URL("http://localhost:3000"),
  authors: [
    { name: "Muhammad Afief Abdurrahman", url: "https://afief.toscamedia.net" },
  ],
};
