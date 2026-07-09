import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Read from environment variables, fallback to requested defaults
    const validEmail = process.env.ADMIN_EMAIL;
    const validPassword = process.env.ADMIN_PASSWORD;

    if (email === validEmail && password === validPassword) {
      // Generate a truly random token on every successful login
      const randomToken = crypto.randomUUID();

      return NextResponse.json(
        {
          success: true,
          token: randomToken,
          user: {
            email: validEmail,
            role: "executive",
          },
        },
        { status: 200 }
      );
    }

    // Invalid credentials
    return NextResponse.json(
      {
        success: false,
        message: "Invalid email or password.",
      },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Bad request formatting.",
      },
      { status: 400 }
    );
  }
}