import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, X } from "lucide-react";
import { base44 } from "@/api/base44Client";

const productTypes = [
  "PVC ID Cards",
  "NFC/RFID Cards",
  "Combo Cards",
  "Re-printable Cards",
  "SLE4442 Chip Cards",
  "Stainless Steel Cards",
  "Membership Cards",
  "Gift Cards",
  "Hotel Key Cards",
  "Other",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  product_type: "",
  quantity: "",
  message: "",
};

export default function EnquiryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [stage, setStage] = useState("idle"); // idle | loading | success
  const [submitError, setSubmitError] = useState(null);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email address";
    if (!form.product_type) errs.product_type = "Please select a product type";
    if (!form.quantity.trim()) errs.quantity = "Quantity is required";
    return errs;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStage("loading");

    // Show loader for 7 seconds minimum
    const minDelay = new Promise((r) => setTimeout(r, 7000));
    const submission = base44.functions.invoke("submitEnquiry", form);

    try {
      const [response] = await Promise.all([submission, minDelay]);
      if (response?.data?.success) {
        setStage("success");

        // Also send details to WhatsApp
        const whatsappMsg = [
          `*New Enquiry*`,
          `Name: ${form.name}`,
          `Email: ${form.email}`,
          form.phone ? `Phone: ${form.phone}` : null,
          `Product: ${form.product_type}`,
          `Quantity: ${form.quantity}`,
          form.message ? `Message: ${form.message}` : null,
        ]
          .filter(Boolean)
          .join("\n");

        window.open(
          `https://wa.me/60176320107?text=${encodeURIComponent(whatsappMsg)}`,
          "_blank"
        );
      } else {
        setStage("idle");
        setSubmitError(response?.data?.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStage("idle");
      setSubmitError("Could not reach the server. Please try again.");
    }
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStage("idle");
    setSubmitError(null);
  };

  if (stage === "success") {
    return (
      <div className="py-20 md:py-28 px-6 bg-white" id="contact">
        <div className="max-w-lg mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={44} className="text-emerald-600" />
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Enquiry Sent!
          </h2>
          <p className="text-gray-500 text-base md:text-lg font-body leading-relaxed mb-8">
            Thank you, {form.name}. We'll review your request and get back to you shortly.
          </p>
          <button
            onClick={resetForm}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-primary/90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-md shadow-primary/10"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="py-20 md:py-28 px-6 bg-gray-50/70" id="contact">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-xs md:text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
            Get in Touch
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Send an Enquiry
          </h2>
          <p className="text-gray-500 text-base font-body max-w-md mx-auto leading-relaxed">
            Tell us what you need and we'll get back with a quote within 24 hours.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10">
          {submitError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3">
              <X size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-red-700 text-sm font-body">{submitError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="enq-name" className="block text-gray-700 text-sm font-medium mb-1.5">
                Name <span className="text-primary">*</span>
              </label>
              <input
                id="enq-name"
                type="text"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Your full name"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors ${
                  errors.name ? "border-red-300 ring-1 ring-red-100" : "border-gray-200"
                }`}
              />
              {errors.name && <p className="mt-1 text-red-500 text-xs font-body">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="enq-email" className="block text-gray-700 text-sm font-medium mb-1.5">
                Email <span className="text-primary">*</span>
              </label>
              <input
                id="enq-email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="you@example.com"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors ${
                  errors.email ? "border-red-300 ring-1 ring-red-100" : "border-gray-200"
                }`}
              />
              {errors.email && <p className="mt-1 text-red-500 text-xs font-body">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="enq-phone" className="block text-gray-700 text-sm font-medium mb-1.5">
                Phone
              </label>
              <input
                id="enq-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+60 12 345 6789"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors"
              />
            </div>

            {/* Product type */}
            <div>
              <label htmlFor="enq-product" className="block text-gray-700 text-sm font-medium mb-1.5">
                Product Type <span className="text-primary">*</span>
              </label>
              <select
                id="enq-product"
                value={form.product_type}
                onChange={(e) => handleChange("product_type", e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-gray-900 text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors appearance-none ${
                  errors.product_type ? "border-red-300 ring-1 ring-red-100" : "border-gray-200"
                }`}
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center', paddingRight: '2.5rem' }}
              >
                <option value="" disabled>Select a product...</option>
                {productTypes.map((pt) => (
                  <option key={pt} value={pt}>{pt}</option>
                ))}
              </select>
              {errors.product_type && <p className="mt-1 text-red-500 text-xs font-body">{errors.product_type}</p>}
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="enq-qty" className="block text-gray-700 text-sm font-medium mb-1.5">
                Quantity <span className="text-primary">*</span>
              </label>
              <input
                id="enq-qty"
                type="text"
                value={form.quantity}
                onChange={(e) => handleChange("quantity", e.target.value)}
                placeholder="e.g. 500, 1,000, 5,000+"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors ${
                  errors.quantity ? "border-red-300 ring-1 ring-red-100" : "border-gray-200"
                }`}
              />
              {errors.quantity && <p className="mt-1 text-red-500 text-xs font-body">{errors.quantity}</p>}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="enq-msg" className="block text-gray-700 text-sm font-medium mb-1.5">
                Message
              </label>
              <textarea
                id="enq-msg"
                rows={4}
                value={form.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder="Any specific requirements, size, finish, chip type..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={stage === "loading"}
              className="w-full flex items-center justify-center gap-2.5 bg-primary text-primary-foreground py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-primary/90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-md shadow-primary/10 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {stage === "loading" ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Enquiry"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}