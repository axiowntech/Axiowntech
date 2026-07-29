import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, phone, state, service } = body;

    // Basic validation
    if (!name || !email || !phone || !state || !service) {
      return Response.json(
        {
          success: false,
          message: "All fields are required.",
        },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Website <info@axiowntech.com>", // Your verified email
      to: "info@axiowntech.com",             // Your Zoho inbox
      replyTo: email,                        // Customer email for Reply button
      subject: `New Contact Form - ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8" />
        </head>
        <body style="font-family: Arial, sans-serif; background:#f5f5f5; padding:30px;">
        
          <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:10px;padding:30px;border:1px solid #e5e5e5;">
            
            <h2 style="color:#2563eb;margin-bottom:20px;">
              New Contact Form Submission
            </h2>

            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:10px;font-weight:bold;">Name</td>
                <td style="padding:10px;">${name}</td>
              </tr>

              <tr>
                <td style="padding:10px;font-weight:bold;">Email</td>
                <td style="padding:10px;">
                  <a href="mailto:${email}">
                    ${email}
                  </a>
                </td>
              </tr>

              <tr>
                <td style="padding:10px;font-weight:bold;">Phone</td>
                <td style="padding:10px;">${phone}</td>
              </tr>

              <tr>
                <td style="padding:10px;font-weight:bold;">State</td>
                <td style="padding:10px;">${state}</td>
              </tr>

              <tr>
                <td style="padding:10px;font-weight:bold;">Service</td>
                <td style="padding:10px;">${service}</td>
              </tr>
            </table>

            <hr style="margin:30px 0;" />

            <p style="font-size:13px;color:#777;">
              This email was automatically generated from the
              <strong>AxiownTech</strong> website contact form.
            </p>

          </div>

        </body>
        </html>
      `,
    });

    if (error) {
      console.error(error);

      return Response.json(
        {
          success: false,
          message: error.message,
        },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      message: "Email sent successfully.",
      data,
    });

  } catch (err) {
    console.error(err);

    return Response.json(
      {
        success: false,
        message: err.message,
      },
      { status: 500 }
    );
  }
}