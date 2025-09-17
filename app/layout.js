import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar/Navbar";
import { AuthProvider } from "./Providers";
import { ProfileProvider } from "./contexts/ProfileContext";
import { SearchProvider } from "./contexts/SearchContext";
import { FilterProvider } from "./contexts/FilterContext";
import { Suspense } from "react";
import Loading from "./loading";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "BookingGo",
  description: "A booking platform with authentication, accommodation management, and interactive UI.",
  openGraph: {
    title: "BookingGo",
    description: "A booking platform with authentication, accommodation management, and interactive UI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BookingGo",
    description: "A booking platform with authentication, accommodation management, and interactive UI.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
        <link
          rel="icon"
          href="/favicon.ico"
        />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <ProfileProvider>
            {" "}
            <Suspense fallback={<Loading />}>
              <SearchProvider>
                <FilterProvider>
                  <header>
                    <Navbar />
                  </header>

                  <main> {children}</main>
                </FilterProvider>
              </SearchProvider>
            </Suspense>
          </ProfileProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
