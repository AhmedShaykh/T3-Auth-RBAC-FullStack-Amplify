import nodemailer from "nodemailer";

const domain = process.env.NEXT_PUBLIC_APP_URL;

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
});

const fromEmail = process.env.GMAIL_USER;

const sendMail = async (to: string, subject: string, html: string) => {

    try {

        const info = await transporter.sendMail({
            from: fromEmail,
            to,
            subject,
            html
        });

        console.log("Email sent:", info.messageId);

    } catch (error) {

        console.error("Email sending error:", error);

        throw new Error("Failed to send email");

    }

};

export const sendPasswordResetEmail = async (email: string, token: string) => {

    const resetLink = `${domain}/auth/new-password?token=${token}`;

    await sendMail(
        email,
        "Reset your password",
        `<p>Click <a href="${resetLink}">here</a> to reset password.</p>`
    );
};

export const sendVerificationEmail = async (email: string, token: string) => {

    const confirmLink = `${domain}/auth/new-verification?token=${token}`;

    await sendMail(
        email,
        "Confirm your email",
        `<p>Click <a href="${confirmLink}">here</a> to confirm email.</p>`
    );
};

export const sendTwoFactorTokenEmail = async (email: string, token: string) => {

    await sendMail(
        email,
        "2FA Code",
        `<p>Your 2FA code: ${token}</p>`
    );
};