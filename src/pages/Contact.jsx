import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend: this is where you would POST the form.
    setSent(true);
    setForm(EMPTY);
  };

  return (
    <main className="page prose">
      <h1>Contact</h1>
      <form className="contact" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={update} />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required value={form.message} onChange={update} />
        </div>
        <button type="submit" className="btn">Send message</button>
        {sent && <p className="status" role="status">Message sent. Thanks for getting in touch.</p>}
      </form>
    </main>
  );
}
