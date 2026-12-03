import nodemailer from "nodemailer";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Testtransport: genererer en mail uden at sende den til en mailserver.
const transporter = nodemailer.createTransport({
  streamTransport: true,
  buffer: true,
  newline: "unix",
});

export async function sendProjectEmail(project, email) {
  const result = await transporter.sendMail({
    from: "PortfolioOS <no-reply@portfolioos.local>",
    to: email,
    subject: "Nyt projekt i PortfolioOS",
    text: `Projektet "${project.title}" er oprettet.\n\n${project.description}`,
  });

  const outboxPath =
    process.env.MAIL_DIRECTORY ?? fileURLToPath(new URL("./data/mail", import.meta.url));

  await mkdir(outboxPath, { recursive: true });
  const fileName = `project-${project.id}-${Date.now()}.eml`;
  await writeFile(join(outboxPath, fileName), result.message, { mode: 0o600 });
}
