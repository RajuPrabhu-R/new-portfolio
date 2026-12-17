import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import SectionHeader from "../components/SectionHeader.jsx";
import ContactExperience from "../components/ContactExperience.jsx";
import Magnetic from "../components/Magnetic.jsx";

const EMAIL = "rajuprabhu334381470@gmail.com";

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setFormData({ name: "", email: "", message: "" });
      setStatus("success");
    } catch (error) {
      console.error("EMAILJS ERROR:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-spacing relative overflow-hidden">
      <div className="editorial-container space-y-14">
        <SectionHeader
          index="05"
          sub="Get In Touch"
          title="Let's Build"
          accent="Together"
          caption="Available for creative frontend collaborations, freelance builds, and full-time engineering roles."
        />

        {/* Quick Email Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:px-8 rounded-2xl border border-white/10 bg-[#0c0c10]">
          <div className="space-y-1">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a]">
              Direct Electronic Mail
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="font-display text-lg sm:text-2xl font-semibold text-[#f2efe9] hover:text-[#d4ff3f] transition-colors break-all"
            >
              {EMAIL}
            </a>
          </div>

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="px-5 py-3 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#d4ff3f] hover:text-[#d4ff3f] font-mono-tech text-xs uppercase tracking-[0.16em] text-[#f2efe9] transition-colors cursor-pointer shrink-0"
            >
              {copied ? "Copied to Clipboard ✓" : "Copy Email"}
            </button>
          </Magnetic>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
          {/* Form Column */}
          <div className="xl:col-span-5 rounded-3xl border border-white/10 bg-[#0c0c10] p-7 sm:p-10">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 h-full justify-between"
            >
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a] mb-2.5"
                  >
                    01 / Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="editorial-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a] mb-2.5"
                  >
                    02 / Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@domain.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="editorial-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a] mb-2.5"
                  >
                    03 / Project Brief or Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your project, timeline, or idea..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="editorial-input resize-none"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Magnetic strength={0.18} className="w-full">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    data-cursor="SEND"
                    className="group w-full py-4 px-6 rounded-full bg-[#f2efe9] text-[#060608] font-display font-bold text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-3 transition-all duration-300 hover:bg-[#d4ff3f] disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {status === "sending" ? "Sending Message..." : "Send Message"}
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </button>
                </Magnetic>

                {status === "success" && (
                  <p className="font-mono-tech text-xs text-[#d4ff3f] text-center">
                    Message delivered successfully. I&apos;ll respond shortly.
                  </p>
                )}
                {status === "error" && (
                  <p className="font-mono-tech text-xs text-rose-400 text-center">
                    Could not send via EmailJS right now — please reach out directly via{" "}
                    <a href={`mailto:${EMAIL}`} className="underline">
                      email
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* 3D Desk Experience Column */}
          <div
            data-cursor="DRAG 3D"
            className="xl:col-span-7 min-h-[420px] sm:min-h-[520px] rounded-3xl border border-white/10 bg-[#1a130c] overflow-hidden relative"
          >
            <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#f2efe9]/85">
                3D WORKSPACE INTERACTIVE
              </span>
              {/* <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-[#d4ff3f]/30 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#d4ff3f]">
                Drag to Rotate
              </span> */}
            </div>

            <div className="w-full h-full cursor-grab active:cursor-grabbing">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
