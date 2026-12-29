"use client";

import { useState } from "react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/shared/Button";
import { getWhatsAppUrl } from "@/lib/utils";

interface ContactFormProps {
  initialService?: string;
}

export function ContactForm({ initialService = "" }: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const validate = (): string | null => {
    if (fullName.trim().length < 2) {
      return "Please enter your full name.";
    }
    if (phone.trim().length < 7) {
      return "Please enter a valid phone number.";
    }
    if (!service) {
      return "Please select the service you require.";
    }
    if (message.trim().length < 10) {
      return "Please tell us a little about your session or event (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          service,
          eventDate,
          message,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ??
            "Unable to submit your inquiry right now. Please contact us via WhatsApp or phone."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Thank you. Your inquiry has been received by Beki Pictures."
      );
      setFullName("");
      setPhone("");
      setService("");
      setEventDate("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your inquiry. Please reach us directly via WhatsApp or phone."
      );
    }
  };

  const whatsappDirect = getWhatsAppUrl(
    SITE_CONFIG.phone,
    `Hello Beki Pictures, my name is ${fullName || "[Your Name]"}. I would like to inquire about ${service || "a photography/videography session"}${eventDate ? ` on ${eventDate}` : ""}.`
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-white/70 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] placeholder:text-[#77716B]/60 focus:outline-none focus:border-[#A47C55] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+251 ..."
            className="w-full bg-white/70 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] placeholder:text-[#77716B]/60 focus:outline-none focus:border-[#A47C55] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="service"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            Service Required *
          </label>
          <select
            id="service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full bg-white/70 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] focus:outline-none focus:border-[#A47C55] transition-colors"
          >
            <option value="">Select a service</option>
            {SERVICES.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Custom Photography & Videography Package">
              Custom Photography &amp; Videography
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="eventDate"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            Event / Session Date
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full bg-white/70 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] focus:outline-none focus:border-[#A47C55] transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your occasion, preferred location in Adama, or any questions you have..."
          className="w-full bg-white/70 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] placeholder:text-[#77716B]/60 focus:outline-none focus:border-[#A47C55] transition-colors resize-y"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="p-4 bg-[#211C19] text-[#F7F4EF] border-l-2 border-[#A47C55] font-sans text-sm space-y-2"
        >
          <p>{feedback}</p>
          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs uppercase tracking-[0.16em] text-[#A47C55] underline underline-offset-4"
          >
            Send this inquiry via WhatsApp instead &rarr;
          </a>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="p-4 bg-[#E8DFD3] text-[#211C19] border-l-2 border-[#A47C55] font-sans text-sm"
        >
          {feedback}
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          variant="dark"
          size="lg"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "SENDING INQUIRY..." : "SEND INQUIRY"}
        </Button>

        <Button href={whatsappDirect} external variant="outline" size="lg">
          WHATSAPP BOOKING
        </Button>
      </div>
    </form>
  );
}
