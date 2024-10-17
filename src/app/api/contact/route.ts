// app/api/contact/route.js
import dbConnect from "../../../lib/connection";
import FormResponse from "../../../models/FormResponse";

export async function POST(request: any) {
  await dbConnect();

  try {
    const body = await request.json();

    const recaptchaResponse = await fetch(
      `https://www.google.com/recaptcha/api/siteverify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: "6LcX6HEgAAAAAJYaAy4zLCJJMG9DszrOB4zgwPNx",
          response: body.recaptchaToken,
        }),
      }
    );

    const recaptchaResult = await recaptchaResponse.json();

    if (!recaptchaResult.success) {
      return new Response(
        JSON.stringify({ message: "CAPTCHA verification failed" }),
        { status: 400 }
      );
    }

    const formResponse = new FormResponse({
      name: body.name,
      email: body.email,
      message: body.message,
    });

    await formResponse.save();

    return new Response(
      JSON.stringify({ message: "Form submitted successfully!" }),
      { status: 200 }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        message: "Error submitting form",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}
