import { Check, Copy, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { contact, site } from "../content/site";
import { sendMessage, validate, type ContactErrors, type ContactInput } from "../lib/contact";
import { image } from "../lib/images";

type Status = "idle" | "sending" | "sent" | "failed" | "preview";
const fields = [
  { name: "name", label: "Your name", autoComplete: "name", type: "text" },
  { name: "email", label: "Your email", autoComplete: "email", type: "email" },
] as const;

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({}), [status, setStatus] = useState<Status>("idle"), [replyTo, setReplyTo] = useState(""), [copied, setCopied] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as ContactInput;
    const found = validate(data), first = Object.keys(found)[0];
    setErrors(found);
    if (first) { setStatus("idle"); (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    if (import.meta.env.VITE_PREVIEW) { setStatus("preview"); return; }
    setStatus("sending");
    try { await sendMessage(data); setReplyTo(data.email.trim()); setStatus("sent"); form.current?.reset(); } catch { setStatus("failed"); }
  }
  const clear = (name: keyof ContactErrors) => errors[name] && setErrors({ ...errors, [name]: undefined });
  const error = (name: keyof ContactErrors) => <p className="error" id={`${name}-error`}>{errors[name]}</p>;
  async function copy() { try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* The address is on screen to select. */ } }

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div className="contact-card rise">
          <div className="contact-text">
            <h2>{contact.title}</h2>
            <p>{contact.intro}</p>
            <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
            <button type="button" className="btn outline" onClick={copy}>{copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}<span role="status">{copied ? "Email copied" : "Copy email"}</span></button>
            <img className="contact-plane" data-gone={status === "sent" || status === "preview"} src={image("3d-send")} alt="" width={613} height={495} loading="lazy" />
          </div>
          <form ref={form} onSubmit={submit} noValidate aria-label="Send me a message">
            {fields.map((f) => <div key={f.name}><label htmlFor={f.name}>{f.label}</label><input id={f.name} {...f} aria-invalid={!!errors[f.name]} aria-describedby={`${f.name}-error`} onInput={() => clear(f.name)} />{error(f.name)}</div>)}
            <div><label htmlFor="message">Message</label><textarea id="message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby="message-error" onInput={() => clear("message")} />{error("message")}</div>
            <input className="trap" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="btn navy" type="submit" aria-disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}<Send aria-hidden="true" /></button>
            <p className="form-status" role="status" data-status={status}>
              {status === "sent" && `Message sent. I’ll reply to ${replyTo}.`}
              {status === "failed" && <>Your message wasn’t sent. Try again, or email <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
              {status === "preview" && `This is the design preview, so nothing was sent. On the live site this goes to ${site.email}.`}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
