"use client";

import { useState } from "react";
import { KeyRound, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ApiKeyRequestForm() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const name = formData.get("name")?.toString().trim();
        const email = formData.get("email")?.toString().trim();
        const message = formData.get("message")?.toString().trim() || "";

        if (!name || !email) {
            alert("❌ Please fill in your name and email.");
            setLoading(false);
            return;
        }

        // Email details
        const subject = encodeURIComponent("Request for DevSend API Key");
        const body = encodeURIComponent(
            `Hello Hafiz,\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n\nPlease provide an API key.\n\nThank you.`
        );

        // Gmail compose link
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=piz230601@gmail.com&su=${subject}&body=${body}`;

        // Open Gmail in a new tab
        window.open(gmailUrl, "_blank");

        alert("📧 Redirecting you to Gmail to send your API key request...");
        setLoading(false);
    };

    return (
        <section className="text-center mb-12 mt-32">
            <div className="bg-card border border-border rounded-xl p-6 max-w-xl mx-auto shadow-sm">
                <div className="flex items-center justify-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                        <KeyRound className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-xl font-bold text-foreground">
                            Request Your API Key
                        </h3>
                        <p className="text-muted-foreground text-sm">
                            Fill in the form below to request access
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <div>
                        <label className="text-sm font-medium text-foreground">
                            Name
                        </label>
                        <Input
                            name="name"
                            placeholder="Enter your full name"
                            required
                            className="mt-1"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-foreground">
                            Email
                        </label>
                        <Input
                            name="email"
                            type="email"
                            placeholder="Enter your email address"
                            required
                            className="mt-1"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-foreground">
                            Message (Optional)
                        </label>
                        <Textarea
                            name="message"
                            placeholder="Tell us why you need the API key..."
                            className="mt-1"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="group inline-flex items-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg space-x-2 w-full justify-center"
                    >
                        {loading ? (
                            <>
                                <Mail className="w-4 h-4 animate-pulse" />
                                <span>Sending...</span>
                            </>
                        ) : (
                            <>
                                <KeyRound className="w-4 h-4" />
                                <span>Request API Key</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                            </>
                        )}
                    </Button>
                </form>
            </div>
        </section>
    );
}
