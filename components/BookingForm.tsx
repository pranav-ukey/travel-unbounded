"use client";

import { FormEvent, useState } from "react";

type FormData = {
  fullName: string;
  countryCode: string;
  contactNumber: string;
  email: string;
  dateOfTravel: string;
  numberOfPeople: string;
  hotelCategory: string;
  numberOfChildren: string;
};

const initialForm: FormData = {
  fullName: "",
  countryCode: "+91",
  contactNumber: "",
  email: "",
  dateOfTravel: "",
  numberOfPeople: "1",
  hotelCategory: "Standard",
  numberOfChildren: "0",
};

export default function BookingForm() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [serverError, setServerError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSuccess("");
    setServerError("");
  }

  function validate() {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required.";
    } else if (!/^[0-9]{7,15}$/.test(formData.contactNumber)) {
      newErrors.contactNumber = "Enter a valid contact number.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.dateOfTravel) {
      newErrors.dateOfTravel = "Travel date is required.";
    } else if (formData.dateOfTravel <= today) {
      newErrors.dateOfTravel = "Travel date must be in the future.";
    }

    if (Number(formData.numberOfPeople) < 1) {
      newErrors.numberOfPeople = "At least 1 person is required.";
    }

    if (Number(formData.numberOfChildren) < 0) {
      newErrors.numberOfChildren = "Children cannot be negative.";
    }

    return newErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSuccess("");
    setServerError("");

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          numberOfPeople: Number(formData.numberOfPeople),
          numberOfChildren: Number(formData.numberOfChildren),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(
          result.message || "Something went wrong. Please try again."
        );
        return;
      }

      setSuccess(
        "Thank you! Your enquiry has been submitted. Our travel expert will contact you within 24 hours."
      );

      setFormData(initialForm);
    } catch {
      setServerError(
        "Unable to submit your enquiry. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function ErrorMessage({ name }: { name: string }) {
    if (!errors[name]) return null;

    return (
      <p className="mt-1 text-sm text-red-600">
        {errors[name]}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-xl md:p-10"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-950">
          Travel Enquiry
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Tell us a little about your travel plans.
        </p>
      </div>

      {success && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800">
          <strong>✓ Enquiry submitted successfully</strong>
          <br />
          {success}
        </div>
      )}

      {serverError && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Full Name */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Full Name *
          </label>

          <input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />

          <ErrorMessage name="fullName" />
        </div>

        {/* Country Code */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Country Code *
          </label>

          <select
            name="countryCode"
            value={formData.countryCode}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          >
            <option value="+91">India (+91)</option>
            <option value="+1">USA/Canada (+1)</option>
            <option value="+44">UK (+44)</option>
            <option value="+254">Kenya (+254)</option>
            <option value="+61">Australia (+61)</option>
          </select>
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Contact Number *
          </label>

          <input
            type="tel"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            placeholder="9876543210"
            inputMode="numeric"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />

          <ErrorMessage name="contactNumber" />
        </div>

        {/* Email */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email *
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />

          <ErrorMessage name="email" />
        </div>

        {/* Date */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Date of Travel *
          </label>

          <input
            type="date"
            name="dateOfTravel"
            min={today}
            value={formData.dateOfTravel}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />

          <ErrorMessage name="dateOfTravel" />
        </div>

        {/* People */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Number of People *
          </label>

          <input
            type="number"
            name="numberOfPeople"
            min="1"
            value={formData.numberOfPeople}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />

          <ErrorMessage name="numberOfPeople" />
        </div>

        {/* Hotel */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Hotel Category *
          </label>

          <select
            name="hotelCategory"
            value={formData.hotelCategory}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          >
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Luxury">Luxury</option>
          </select>
        </div>

        {/* Children */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Number of Children
          </label>

          <input
            type="number"
            name="numberOfChildren"
            min="0"
            value={formData.numberOfChildren}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />

          <ErrorMessage name="numberOfChildren" />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-8 w-full rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit Enquiry"}
      </button>

      <p className="mt-4 text-center text-xs text-slate-400">
        By submitting this form, you&apos;re requesting a travel consultation.
      </p>
    </form>
  );
}