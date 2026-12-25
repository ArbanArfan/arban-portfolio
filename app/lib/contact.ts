export type ContactInput = { name: string; email: string; message: string; botcheck: string };
export type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export function validate({ name, email, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = "Enter an email address like name@company.com.";
  if (message.trim().length < 10) errors.message = "Write at least a sentence so I know how to help.";
  return errors;
}

/** Resolves only when Web3Forms confirms it accepted the message. Anything else throws. */
export async function sendMessage(input: ContactInput): Promise<void> {
  if (input.botcheck) return; // Hidden field. People never fill it in, bots do.
  const key = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!key) throw new Error("VITE_WEB3FORMS_KEY is not set");
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: key,
      subject: `Portfolio message from ${input.name.trim()}`,
      from_name: "Portfolio",
      name: input.name.trim(),
      email: input.email.trim(),
      message: input.message.trim(),
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || !result?.success) throw new Error("The message was not accepted");
}
