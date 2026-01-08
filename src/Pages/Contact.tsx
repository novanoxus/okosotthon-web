// src/pages/Contact.tsx
import emailjs from "emailjs-com";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_rq8sgdj",
      "template_rq8sgdj",
      e.currentTarget,
      "gv8mH2bBpwJM8571t"
    )
    .then(() => setSent(true))
    .catch(console.error);
  };

  return (
    <div className="max-w-xl mx-auto p-10">
      <h2 className="text-3xl font-bold mb-6">Kapcsolat</h2>

      {sent ? (
        <p className="text-green-600">
          Köszönjük! Hamarosan felvesszük veled a kapcsolatot.
        </p>
      ) : (
        <form onSubmit={sendEmail} className="space-y-4">
          <input name="from_name" placeholder="Név" className="input" required />
          <input name="from_email" type="email" placeholder="Email" className="input" required />
          <textarea name="message" placeholder="Üzenet" className="input h-32" required />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Küldés
          </button>
        </form>
      )}
    </div>
  );
}
