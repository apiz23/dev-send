import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "DevSend – Email Delivery API for Developers",
    description:
        "DevSend is a powerful SaaS email delivery service that lets developers send emails easily via REST API with templates, tokens, and custom HTML support.",
    keywords: ["DevSend", "email", "API", "SMTP", "SaaS", "Node.js", "Express"],
    openGraph: {
        title: "DevSend",
        description: "Send emails like a pro — powered by DevSend API",
        url: "https://devsend.io",
        siteName: "DevSend",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "DevSend Email API",
            },
        ],
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange
                >
                    <Navbar />
                    {children}
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
