"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    if (!email || !message) {
      setError("Please fill out all fields.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/raj362256@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: email,
          message: message,
        }),
      });

      if (response.ok) {
        toast.success("Message Sent Successfully!", {
          description: "Thank you for reaching out. I'll get back to you soon.",
        });
        setEmail("");
        setMessage("");
      } else {
        throw new Error("Failed to send");
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
      toast.error("Failed to send message.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-surface-container/30 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] relative overflow-hidden"
    >
      <div>
        <label className="sr-only" htmlFor="email">Email Address</label>
        <input 
          className="w-full bg-surface/50 border-0 border-b border-white/20 focus:border-primary focus:ring-0 text-on-surface placeholder:text-on-surface-variant/50 px-0 py-3 font-inter text-sm md:text-base leading-[1.6] transition-colors bg-transparent outline-none disabled:opacity-50" 
          id="email" 
          name="email"
          placeholder="Your Email Address" 
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isSubmitting}
          required
        />
      </div>
      <div>
        <label className="sr-only" htmlFor="message">Message</label>
        <textarea 
          className="w-full bg-surface/50 border-0 border-b border-white/20 focus:border-primary focus:ring-0 text-on-surface placeholder:text-on-surface-variant/50 px-0 py-3 font-inter text-sm md:text-base leading-[1.6] transition-colors resize-none bg-transparent outline-none disabled:opacity-50" 
          id="message" 
          name="message"
          placeholder="Your Message" 
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={isSubmitting}
          required
        ></textarea>
      </div>

      {error && (
        <p className="font-inter text-sm text-red-400 text-center">{error}</p>
      )}

      <button 
        className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-primary-container text-white font-inter text-sm md:text-base leading-[1.6] font-medium hover:scale-[1.02] transition-transform duration-300 self-center shadow-[0_0_20px_rgba(103,80,164,0.2)] disabled:opacity-70 disabled:hover:scale-100 flex items-center gap-2" 
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
