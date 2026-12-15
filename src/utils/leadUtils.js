export const PROPERTY_TYPES = [
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4 BHK",
  "Plot",
  "Commercial",
  "Other",
];

export const LEAD_SOURCES = [
  "Facebook",
  "Google",
  "Referral",
  "Website",
  "Walk-in",
  "Other",
];

export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Site Visit",
  "Closed",
];

export function formatBudget(amount) {
  if (!amount && amount !== 0) return "-";
  return "₹" + Number(amount).toLocaleString("en-IN");
}

export function formatCompactBudget(amount) {
  const num = Number(amount);
  if (!num && num !== 0) return "-";
  if (num >= 10000000) {
    return "₹" + (num / 10000000).toFixed(2).replace(/\.00$/, "") + " Cr";
  }
  if (num >= 100000) {
    return "₹" + (num / 100000).toFixed(2).replace(/\.00$/, "") + " L";
  }
  return formatBudget(num);
}

export function formatDate(dateValue) {
  if (!dateValue) return "-";
  const date = new Date(dateValue);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(dateValue) {
  if (!dateValue) return "-";
  const date = new Date(dateValue);
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function validateLeadForm(formData) {
  const errors = {};

  if (!formData.name.trim()) {
    errors.name = "Full name is required";
  } else if (formData.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  const digits = formData.phone.replace(/\D/g, "");
  if (!formData.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Enter a valid 10 to 15 digit phone number";
  }

  if (formData.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      errors.email = "Enter a valid email address";
    }
  }

  if (!formData.budget || Number(formData.budget) <= 0) {
    errors.budget = "Budget must be greater than 0";
  }

  if (!formData.location.trim()) {
    errors.location = "Location is required";
  }

  if (!formData.propertyType) {
    errors.propertyType = "Select a property type";
  }

  if (!formData.source) {
    errors.source = "Select a lead source";
  }

  return errors;
}
