import { useState, type FormEvent } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shuffle } from "@/components/animations";
import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "message";

type FieldErrors = Partial<Record<FieldName, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const inputClassName =
    "w-full rounded-lg border px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-0.8";

  const clearFieldError = (field: FieldName) => {
    setFieldErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  };

  const getFieldClassName = (field: FieldName) =>
    cn(
      inputClassName,
      fieldErrors[field]
        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500"
        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500",
    );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";

    const errors: FieldErrors = {};

    if (!name) {
      errors.name = "Name is mandatory.";
    }

    if (!email) {
      errors.email = "Email is mandatory.";
    } else if (!emailPattern.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!message) {
      errors.message = "Message is mandatory.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("https://formspree.io/f/mkgrkwpn", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (res.ok) {
        form.reset();
        toast.success("Message submitted successfully.");
      }
    } catch {
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-4 sm:px-6 md:px-12 lg:px-20 py-8 sm:py-10 md:py-12 lg:py-14 scroll-mt-28 md:scroll-mt-32"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-start gap-3">
          <span className="inline-flex items-center gap-2">
            <span className="w-6 h-px bg-indigo-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">Say hello</span>
          </span>
          <div className="text-3xl sm:text-5xl md:text-7xl font-bold text-gray-900 leading-none tracking-tight">
            <Shuffle
              text="Contact Me"
              shuffleDirection="right"
              duration={0.35}
              animationMode="evenodd"
              shuffleTimes={1}
              ease="power3.out"
              stagger={0.03}
              threshold={0.1}
              triggerOnce={true}
              triggerOnHover
              respectReducedMotion={true}
              loop={false}
              loopDelay={0}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.1fr,1.1fr] gap-6 md:gap-8 items-start">
          <Card className="shadow-none border border-gray-200 rounded-2xl bg-white/95 backdrop-blur">
            <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8 px-5 sm:px-8 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">Get in touch</h3>
                <p className="text-sm sm:text-base leading-relaxed text-gray-600">
                  I am interested in freelance opportunities, full-time roles, and collaborative projects. If you
                  would like to discuss an idea or a potential role, feel free to reach out.
                </p>
              </div>

              <div className="flex flex-col gap-3 text-sm text-gray-700">
                <a
                  href="mailto:promisepal1509@gmail.com"
                  className="inline-flex items-center gap-3 hover:text-indigo-600 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="hidden sm:inline font-medium">Email</span>
                  <span className="truncate">promisepal1509@gmail.com</span>
                </a>
                <a
                  href="tel:+917080720508"
                  className="inline-flex items-center gap-3 hover:text-indigo-600 transition-colors"
                >
                  <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="hidden sm:inline font-medium">Phone</span>
                  <span>+91-7080720508</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/promise-pal-499b83216/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-indigo-600 transition-colors break-all"
                >
                  <Linkedin className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="hidden sm:inline font-medium">LinkedIn</span>
                  <span>/in/promise-pal-499b83216</span>
                </a>
                <a
                  href="https://github.com/promise1402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-indigo-600 transition-colors"
                >
                  <Github className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="hidden sm:inline font-medium">GitHub</span>
                  <span>@promise1402</span>
                </a>
              </div>

              <div className="pt-2">
                <Badge className="w-fit bg-gray-900 text-white hover:bg-gray-800 rounded-full px-4 py-1.5 text-xs font-medium">
                  <a
                    href="https://drive.google.com/uc?export=download&id=1FZClD74Hfmvp4oZj0GidBHsmnJGpZXa1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download Resume
                  </a>
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none border border-gray-200 rounded-2xl bg-white/95 backdrop-blur">
            <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8 px-5 sm:px-8">
              <form id="contact-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-sm font-medium text-gray-800">
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    onChange={() => clearFieldError("name")}
                    className={getFieldClassName("name")}
                  />
                  {fieldErrors.name && <span className="text-xs text-rose-600">{fieldErrors.name}</span>}
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-sm font-medium text-gray-800">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    onChange={() => clearFieldError("email")}
                    className={getFieldClassName("email")}
                  />
                  {fieldErrors.email && <span className="text-xs text-rose-600">{fieldErrors.email}</span>}
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-800">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className={cn(inputClassName, "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500")}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="message" className="text-sm font-medium text-gray-800">
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    aria-invalid={Boolean(fieldErrors.message)}
                    onChange={() => clearFieldError("message")}
                    className={`${getFieldClassName("message")} resize-none`}
                  />
                  {fieldErrors.message && <span className="text-xs text-rose-600">{fieldErrors.message}</span>}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center rounded-full bg-gray-900 text-white px-6 py-2.5 text-sm font-medium mt-2 hover:bg-gray-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;













