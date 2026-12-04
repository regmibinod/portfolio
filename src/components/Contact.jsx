import { useState } from "react";
import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";
import useReveal from "../hooks/useReveal";

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;
const empty = { name: "", email: "", message: "", website: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

export default function Contact() {
  const ref = useReveal();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (values.website) return; // honeypot: bots fill this hidden field
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (!FORM_ID) {
      // No form service set: open the visitor's email app instead
      const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`);
      window.location.href = `mailto:${profile.email}?subject=Portfolio%20message&body=${body}`;
      return setStatus("success");
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section reveal" ref={ref}>
      <div className="container contact">
        <div>
          <SectionTitle>Contact</SectionTitle>
          <p>Have a project or a job in mind? Send me a message.</p>
          <p className="links-list">
            <a href={`mailto:${profile.email}`}>{profile.email}</a><br />
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><br />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
        <form onSubmit={submit} noValidate className="card form">
          {["name", "email"].map((f) => (
            <div className="field" key={f}>
              <label htmlFor={f}>{f === "name" ? "Name" : "Email"}</label>
              <input id={f} name={f} type={f === "email" ? "email" : "text"} value={values[f]} onChange={change} aria-invalid={!!errors[f]} />
              {errors[f] && <span className="error" role="alert">{errors[f]}</span>}
            </div>
          ))}
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" value={values.message} onChange={change} aria-invalid={!!errors.message} />
            {errors.message && <span className="error" role="alert">{errors.message}</span>}
          </div>
          <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" value={values.website} onChange={change} />
          <button className="btn" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "success" && <p className="success" role="status">Message sent. I will reply soon.</p>}
          {status === "error" && <p className="error" role="alert">Message not sent. Check your connection and try again, or email me directly.</p>}
        </form>
      </div>
    </section>
  );
}
