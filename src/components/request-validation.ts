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

export function validateRequest(values: ReturnType<typeof readRequest>, currentYear = new Date().getFullYear()): RequestErrors {
  const errors: RequestErrors = {};
  if (!values.customerName || values.customerName.length > 100 || !/\p{L}/u.test(values.customerName)) {
    errors.customerName = "Укажите имя (до 100 символов).";
  }
  if (values.phone.length > 40 || !normalizePhone(values.phone)) {
    errors.phone = "Введите телефон в формате +7 900 000-00-00 или с международным кодом.";
  }
  if (!values.car || values.car.length > 120 || !/[\p{L}\p{N}]/u.test(values.car)) {
    errors.car = "Укажите автомобиль (до 120 символов).";
  }
  if (values.year && (!/^\d{4}$/.test(values.year) || Number(values.year) < 1886 || Number(values.year) > currentYear + 1)) {
    errors.year = `Введите год от 1886 до ${currentYear + 1}.`;
  }
  if (values.colorCode.length > 50) errors.colorCode = "Код цвета — до 50 символов.";
  if (values.details.length > 1000) errors.details = "Комментарий — до 1000 символов.";
  if (!values.consent) errors.consent = "Подтвердите согласие на обработку данных.";
  return errors;
}
