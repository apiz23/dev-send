"use client";

import { useState } from "react";
import {
    Shield,
    Zap,
    BarChart3,
    Code,
    Globe,
    Users,
    ArrowRight,
    Sparkles,
    Rocket,
    Terminal,
} from "lucide-react";
import ApiKeyRequestForm from "@/components/api-key-form";

export default function Home() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Email submitted:", email);
        alert("Thanks for your interest! We'll be in touch soon.");
        setEmail("");
    };

    const features = [
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Lightning Fast",
            description:
                "Send emails in milliseconds with our optimized infrastructure",
            color: "from-yellow-500 to-orange-500",
        },
        {
            icon: <Shield className="w-6 h-6" />,
            title: "Secure & Reliable",
            description:
                "Enterprise-grade security with 99.9% uptime guarantee",
            color: "from-green-500 to-emerald-500",
        },
        {
            icon: <BarChart3 className="w-6 h-6" />,
            title: "Real-time Analytics",
            description:
                "Track delivery, opens, and clicks with detailed insights",
            color: "from-blue-500 to-cyan-500",
        },
        {
            icon: <Code className="w-6 h-6" />,
            title: "Developer First",
            description:
                "RESTful API with comprehensive documentation and SDKs",
            color: "from-purple-500 to-pink-500",
        },
        {
            icon: <Globe className="w-6 h-6" />,
            title: "Global Infrastructure",
            description:
                "Multiple data centers worldwide for optimal performance",
            color: "from-indigo-500 to-blue-500",
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Scalable",
            description:
                "Grow from 1 to 1 million emails without changing your code",
            color: "from-red-500 to-pink-500",
        },
    ];

    const stats = [
        { number: "99.9%", label: "Uptime" },
        { number: "<100ms", label: "Delivery Time" },
        { number: "10M+", label: "Emails Sent" },
        { number: "24/7", label: "Support" },
    ];

    return (
        <div className="min-h-screen bg-background">
            <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center">
                        <div className="inline-flex items-center space-x-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8 border border-primary/30">
                            <Sparkles className="w-4 h-4" />
                            <span>Trusted by developers worldwide</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
                            SMTP API for
                            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent block mt-2">
                                Modern Apps
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
                            Send transactional and marketing emails with our
                            reliable SMTP SaaS API. Built for developers who
                            need performance, reliability, and ease of
                            integration.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                            <button className="group bg-primary text-primary-foreground px-8 py-4 rounded-xl hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 font-semibold text-lg flex items-center space-x-3 shadow-lg hover:shadow-xl">
                                <Rocket className="w-5 h-5" />
                                <span>Start Sending Emails</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="group border-2 border-border text-foreground px-8 py-4 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 font-semibold text-lg flex items-center space-x-3">
                                <Terminal className="w-5 h-5" />
                                <span>View Documentation</span>
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto mb-16">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                                        {stat.number}
                                    </div>
                                    <div className="text-sm text-muted-foreground font-medium">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="max-w-2xl mx-auto bg-[#1e1e1e] rounded-xl p-6 text-left border border-border shadow-lg">
                            {/* Top bar (like VS Code window buttons) */}
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <span className="text-gray-400 text-sm ml-2 font-mono">
                                    example.js
                                </span>
                            </div>

                            {/* Code block */}
                            <pre className="bg-[#1e1e1e] text-gray-200 text-sm overflow-x-auto font-mono leading-relaxed">
                                <code className="block p-4 rounded-lg">
                                    {`// Send email in just 3 lines of code
const response = await hafizMail.send({
  to: "user@example.com",
  subject: "Welcome to Our Service 🚀",
  html: "<h1>Hello!</h1><p>Welcome aboard!</p>",
  fromName: "Your App"
});

console.log("Email sent:", response.messageId);`}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-card/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            Built for{" "}
                            <span className="text-primary">Developers</span>
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Everything you need to send emails at scale, with a
                            developer-first approach that makes integration
                            seamless.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group bg-background rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 border border-border hover:border-primary/20"
                            >
                                <div
                                    className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                                >
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-semibold text-foreground mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed text-lg">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* API Key Request Section */}
            <section className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            Get Started in{" "}
                            <span className="text-primary">Minutes</span>
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Request your API key and start sending emails
                            immediately. No credit card required for the free
                            tier.
                        </p>
                    </div>
                    <ApiKeyRequestForm />
                </div>
            </section>
        </div>
    );
}
