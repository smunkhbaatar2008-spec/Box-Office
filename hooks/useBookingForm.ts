import { FormEvent, useState } from "react";

export type BookingFormData = { fullName: string; phone: string };

const PHONE_REGEX = /^\d{8}$/;

export const useBookingForm = (onSubmit: (data: BookingFormData) => void | Promise<void>) => {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const errors = {
    fullName: fullName.trim().length < 2 ? "Please enter your full name." : "",
    phone: PHONE_REGEX.test(phone) ? "" : "Enter your 8-digit phone number.",
  };
  const isValid = !errors.fullName && !errors.phone;

  const changePhone = (value: string) => setPhone(value.replace(/\D/g, "").slice(0, 8));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!isValid || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit({ fullName: fullName.trim(), phone });
    } catch (error) {
      console.error(error);
      setSubmitError("Booking failed. Your seat may already be taken. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    fullName,
    setFullName,
    phone,
    changePhone,
    errors,
    showErrors: submitted,
    handleSubmit,
    isSubmitting,
    submitError,
  };
};