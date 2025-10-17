"use client";

import { Button } from "@/components/ui/button";
import {
    Book,
    Terminal,
    Code,
    Mail,
    KeyRound,
    FileText,
    Copy,
    Check,
} from "lucide-react";
import { useState } from "react";

export default function DocumentationPage() {
    const [copiedSections, setCopiedSections] = useState<Set<number>>(
        new Set()
    );

    const copyToClipboard = (text: string, sectionIndex: number) => {
        navigator.clipboard.writeText(text);
        setCopiedSections((prev) => new Set(prev).add(sectionIndex));
        setTimeout(() => {
            setCopiedSections((prev) => {
                const newSet = new Set(prev);
                newSet.delete(sectionIndex);
                return newSet;
            });
        }, 2000);
    };

    const documentationSections = [
        {
            icon: KeyRound,
            title: "Authentication",
            description: "Include your API key in headers:",
            code: `Authorization: Bearer YOUR_API_KEY_HERE`,
            note: "Keep your API key secure and never expose it in client-side code.",
        },
        {
            icon: FileText,
            title: "Plain Text Email",
            description: "Send a simple plain text email without HTML.",
            code: `{
  "to": "hello@example.com",
  "subject": "Plain Text Email",
  "text": "This is a plain text email.",
  "fromName": "Text Bot"
}`,
            note: "Perfect for simple notifications and transactional emails.",
        },
        {
            icon: Mail,
            title: "HTML Email",
            description: "Send an email with rich HTML content.",
            code: `{
  "to": "user@example.com",
  "subject": "HTML Email",
  "html": "<h1>Hello!</h1><p>This is an HTML email.</p>",
  "fromName": "HTML Bot"
}`,
            note: "Use HTML for rich, styled email content with images and formatting.",
        },
        {
            icon: Code,
            title: "Text + HTML Email",
            description:
                "Include both text and html. HTML displays by default, and text is fallback for clients that don't render HTML.",
            code: `{
  "to": "user@example.com",
  "subject": "Text + HTML Email",
  "text": "Fallback text for email clients.",
  "html": "<h1>Hello!</h1><p>This is the HTML version.</p>",
  "fromName": "Hybrid Bot"
}`,
            note: "Best practice for maximum compatibility across email clients.",
        },
        {
            icon: Mail,
            title: "CC / BCC / Reply-To",
            description:
                "Add recipients in CC, BCC or set a custom reply-to address.",
            code: `{
  "to": "user@example.com",
  "subject": "Email with CC and BCC",
  "text": "Hello! Email with CC/BCC.",
  "fromName": "DevSend Bot",
  "cc": ["team@example.com"],
  "bcc": ["secret@example.com"],
  "replyTo": "support@devsend.io"
}`,
            note: "CC and BCC accept arrays of email addresses.",
        },
        {
            icon: FileText,
            title: "Attachments & Inline Images",
            description:
                "Include files or inline images in your email. Use cid to embed images inline.",
            code: `{
  "to": "user@example.com",
  "subject": "Email with Attachments",
  "text": "Email with files attached.",
  "fromName": "Attachment Bot",
  "attachments": [
    {
      "filename": "welcome.png",
      "path": "./assets/welcome.png",
      "cid": "welcomeImage"
    },
    {
      "filename": "document.pdf",
      "path": "./files/document.pdf"
    }
  ]
}`,
            note: "Maximum attachment size: 25MB per file. Use CID for inline images in HTML.",
        },
        {
            icon: Code,
            title: "Node.js Example",
            description: "Complete example using Node.js 18+ with fetch API",
            code: `// Node.js 18+ fetch API
const response = await fetch("https://api.devsend.com/send", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    to: "user@example.com",
    subject: "Hello from DevSend!",
    text: "Plain text fallback.",
    html: "<h1>Hello!</h1><p>HTML version.</p>",
    fromName: "DevSend Docs",
    cc: ["manager@example.com"],
    bcc: ["ceo@example.com"],
    replyTo: "support@devsend.io",
    attachments: [
      { filename: "logo.png", path: "./assets/logo.png", cid: "logoImage" }
    ]
  })
});
const data = await response.json();
console.log(data);`,
            note: "Make sure to handle errors and implement retry logic for production use.",
        },
        {
            icon: Terminal,
            title: "Error Handling",
            description: "Common HTTP status codes and their meanings",
            code: `400 Bad Request → Missing or invalid fields
401 Unauthorized → Invalid or missing API key
429 Too Many Requests → Rate limit exceeded
500 Internal Server Error → Service issue, try again later
503 Service Unavailable → Temporary service outage`,
            note: "Always implement proper error handling in your application.",
        },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <section className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                        <Book className="w-4 h-4" />
                        <span>API Documentation</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                        DevSend API Reference
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
                        Welcome to{" "}
                        <span className="text-primary font-semibold">
                            DevSend
                        </span>{" "}
                        — the fastest email delivery API for developers. Send{" "}
                        <b>text or HTML</b> emails, CC/BCC, Reply-To, and
                        attachments with simple REST API.
                    </p>

                    {/* Quick Navigation */}
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        {documentationSections.map((section, index) => (
                            <a
                                key={index}
                                href={`#section-${index}`}
                                className="inline-flex items-center px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                            >
                                <section.icon className="w-4 h-4 mr-2" />
                                {section.title}
                            </a>
                        ))}
                    </div>
                </section>

                {/* Documentation Sections */}
                <div className="space-y-12">
                    {documentationSections.map((section, index) => {
                        const IconComponent = section.icon;
                        return (
                            <section
                                key={index}
                                id={`section-${index}`}
                                className="scroll-mt-24"
                            >
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                                        <IconComponent className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl md:text-3xl font-semibold mb-3 text-foreground">
                                            {section.title}
                                        </h2>
                                        <p className="text-muted-foreground text-lg leading-relaxed">
                                            {section.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Code Block */}
                                <div className="relative group">
                                    <div className="bg-card border border-border rounded-xl overflow-hidden">
                                        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b border-border">
                                            <span className="text-sm font-medium text-foreground">
                                                {section.title} Example
                                            </span>
                                            <Button
                                                onClick={() =>
                                                    copyToClipboard(
                                                        section.code,
                                                        index
                                                    )
                                                }
                                                className="flex items-center space-x-2 px-3 py-1 text-xs bg-background border border-border rounded-lg hover:bg-accent transition-colors"
                                            >
                                                {copiedSections.has(index) ? (
                                                    <>
                                                        <Check className="w-3 h-3 text-green-500" />
                                                        <span className="text-green-500">
                                                            Copied!
                                                        </span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy className="w-3 h-3" />
                                                        <span>Copy</span>
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                        <div className="p-6 overflow-x-auto">
                                            <pre className="text-sm leading-relaxed text-foreground font-mono">
                                                {section.code}
                                            </pre>
                                        </div>
                                    </div>
                                </div>

                                {/* Note */}
                                {section.note && (
                                    <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                                        <p className="text-sm text-blue-300 flex items-start gap-2">
                                            <span className="text-blue-400 mt-0.5">
                                                💡
                                            </span>
                                            <span>{section.note}</span>
                                        </p>
                                    </div>
                                )}
                            </section>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
