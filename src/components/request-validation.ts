export const requestFields = ["customerName", "phone", "car", "year", "colorCode", "details", "consent"] as const;
export type RequestField = (typeof requestFields)[number];
export type RequestErrors = Partial<Record<RequestField, string>>;

export function readRequest(formData: FormData) {
  const read = (field: RequestField) => String(formData.get(field) ?? "").trim();
  return {
    customerName: read("customerName"),
    phone: read("phone"),
    car: read("car"),
    year: read("year"),
    colorCode: read("colorCode"),
    details: read("details"),
    consent: formData.get("consent") === "on",
  };
}

export function formatPhoneInput(value: string): string {
  const raw = value.trim();
  let digits = raw.replace(/\D/g, "");
  if (raw.startsWith("+7") || (digits.length === 11 && /^[78]/.test(digits))) digits = digits.slice(1);
  else if (/^[78]$/.test(digits)) digits = "";
  digits = digits.slice(0, 10);
  return "+7" + (digits.length ? " " + digits.slice(0, 3) : "") +
    (digits.length > 3 ? " " + digits.slice(3, 6) : "") +
    (digits.length > 6 ? "-" + digits.slice(6, 8) : "") +
    (digits.length > 8 ? "-" + digits.slice(8, 10) : "");
}

export function formatYearInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, 4);
}

export function normalizePhone(value: string): string | null {
  const phone = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(phone) || !/\d/.test(phone)) return null;
  const digits = phone.replace(/\D/g, "");
  if (!phone.startsWith("+") && /^\d{10}$/.test(digits)) return "+7" + digits;
  if (!phone.startsWith("+") && /^[78]\d{10}$/.test(digits)) return "+7" + digits.slice(1);
  if (phone.startsWith("+") && /^[1-9]\d{7,14}$/.test(digits)) {
    if (digits.startsWith("7") && digits.length !== 11) return null;
    return "+" + digits;
  }
  return null;
}

export function getRequestErrorMessages(currentYear = new Date().getFullYear()): Record<RequestField, string> {
  return {
    customerName: "Укажите имя (до 100 символов).",
    phone: "Введите 10 цифр номера телефона.",
    car: "Укажите автомобиль (до 120 символов).",
    year: `Введите год от 1886 до ${currentYear + 1}.`,
    colorCode: "Код цвета — до 50 символов.",
    details: "Комментарий — до 1000 символов.",
    consent: "Подтвердите согласие на обработку данных.",
  };
}

export function validateRequest(values: ReturnType<typeof readRequest>, currentYear = new Date().getFullYear()): RequestErrors {
  const errors: RequestErrors = {};
  const messages = getRequestErrorMessages(currentYear);
  if (!values.customerName || values.customerName.length > 100 || !/\p{L}/u.test(values.customerName)) {
    errors.customerName = messages.customerName;
  }
  if (!/^\+7 \d{3} \d{3}-\d{2}-\d{2}$/.test(values.phone)) {
    errors.phone = messages.phone;
  }
  if (!values.car || values.car.length > 120 || !/[\p{L}\p{N}]/u.test(values.car)) {
    errors.car = messages.car;
  }
  if (values.year && (!/^\d{4}$/.test(values.year) || Number(values.year) < 1886 || Number(values.year) > currentYear + 1)) {
    errors.year = messages.year;
  }
  if (values.colorCode.length > 50) errors.colorCode = messages.colorCode;
  if (values.details.length > 1000) errors.details = messages.details;
  if (!values.consent) errors.consent = messages.consent;
  return errors;
}
