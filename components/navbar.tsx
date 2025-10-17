import { Mail } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Navbar() {
    return (
        <>
            {/* Navigation */}
            <nav className="border-b border-border bg-card/80 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="relative">
                                <Mail className="w-8 h-8 text-primary" />
                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            </div>
                            <span className="text-xl font-bold text-foreground bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                                DevSend
                            </span>
                        </Link>
                        <div className="hidden md:flex space-x-8">
                            <Link
                                href="/documentation"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Documentation
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}
