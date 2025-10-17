import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const response = await fetch("https://dev-send-api.vercel.app/send", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.DEVSEND_API_KEY || ""}`,
            },
            body: JSON.stringify(body),
        });

        const data = await response.json();
        return NextResponse.json(data, { status: response.status });
    } catch (err) {
        console.error("Proxy error:", err);

        const message =
            err instanceof Error
                ? err.message
                : "Proxy failed to connect";

        return NextResponse.json(
            { success: false, error: message },
            { status: 500 }
        );
    }
}
