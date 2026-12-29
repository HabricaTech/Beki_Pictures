"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/shared/Button";
import { cn, getWhatsAppUrl } from "@/lib/utils";

interface ContactFormProps {
  initialService?: string;
}

const SESSION_LOCATIONS = [
  "Beki Pictures Studio (German City Mall)",
  "On-Location in Adama",
  "To Be Discussed",
] as const;

export function ContactForm({ initialService = "" }: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [sessionLocation, setSessionLocation] = useState<string>(
    SESSION_LOCATIONS[0]
  );
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const serviceOptions = [
    ...SERVICES.map((item) => item.title),
    "Custom Photography & Videography",
  ];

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

    const compiledMessage = `Preferred Setting: ${sessionLocation}\n\n${message.trim()}`;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          service,
          eventDate,
          message: compiledMessage,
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
    [
      `Hello Beki Pictures, my name is ${fullName.trim() || "[Your Name]"}.`,
      `I would like to inquire about: ${service || "a photography / videography session"}.`,
      `Setting: ${sessionLocation}.`,
      eventDate ? `Preferred Date: ${eventDate}.` : null,
      message.trim() ? `Details: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" ")
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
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

      {/* Step 1: Service Selection Pills */}
      <div>
        <div className="flex items-baseline justify-between mb-3">
          <label
            htmlFor="service"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B]"
          >
            01 · Service Required *
          </label>
          {service && (
            <span className="font-sans text-[11px] text-[#A47C55]">
              Selected
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {serviceOptions.map((option) => {
            const isSelected = service === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setService(option)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans border transition-colors duration-200",
                  isSelected
                    ? "bg-[#211C19] text-[#F7F4EF] border-[#211C19]"
                    : "bg-white/75 text-[#292929] border-[#292929]/15 hover:border-[#A47C55] hover:text-[#A47C55]"
                )}
              >
                {isSelected && <Check className="w-3 h-3 text-[#A47C55]" />}
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {/* Accessible select kept in sync for keyboard/screen-reader users */}
        <select
          id="service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="sr-only"
          aria-label="Service Required"
        >
          <option value="">Select a service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Step 2: Personal Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            02 · Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-white/80 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] placeholder:text-[#77716B]/60 focus:outline-none focus:border-[#A47C55] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            03 · Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+251 ..."
            className="w-full bg-white/80 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] placeholder:text-[#77716B]/60 focus:outline-none focus:border-[#A47C55] transition-colors"
          />
        </div>
      </div>

      {/* Step 3: Session Setting & Preferred Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="sessionLocation"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            04 · Preferred Setting
          </label>
          <select
            id="sessionLocation"
            name="sessionLocation"
            value={sessionLocation}
            onChange={(e) => setSessionLocation(e.target.value)}
            className="w-full bg-white/80 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] focus:outline-none focus:border-[#A47C55] transition-colors"
          >
            {SESSION_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="eventDate"
            className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
          >
            05 · Event / Session Date
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full bg-white/80 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] focus:outline-none focus:border-[#A47C55] transition-colors"
          />
        </div>
      </div>

      {/* Step 4: Message */}
      <div>
        <label
          htmlFor="message"
          className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-2"
        >
          06 · Tell Us About Your Moment *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share the occasion, preferred timing, number of people, or any questions you have..."
          className="w-full bg-white/80 border border-[#292929]/20 px-4 py-3.5 font-sans text-sm text-[#292929] placeholder:text-[#77716B]/60 focus:outline-none focus:border-[#A47C55] transition-colors resize-y"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="p-5 bg-[#211C19] text-[#F7F4EF] border-l-2 border-[#A47C55] font-sans text-sm space-y-2.5"
        >
          <p>{feedback}</p>
          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#A47C55] underline underline-offset-4 hover:text-white transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Send this exact inquiry via WhatsApp &rarr;</span>
          </a>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="p-5 bg-[#E8DFD3] text-[#211C19] border-l-2 border-[#A47C55] font-sans text-sm"
        >
          {feedback}
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <Button
          type="submit"
          variant="dark"
          size="lg"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "SENDING INQUIRY..." : "SEND INQUIRY"}
        </Button>

        <a
          href={whatsappDirect}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#A47C55] text-white font-sans text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#8C6743] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Book via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
