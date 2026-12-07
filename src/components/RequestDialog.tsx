import { FormEvent, type ChangeEvent, useEffect, useRef, useState } from "react";
import { formatPhoneInput, formatYearInput, getRequestErrorMessages, normalizePhone, readRequest, requestFields, validateRequest, type RequestErrors, type RequestField } from "./request-validation";
import emailjs from "@emailjs/browser";
import { CheckCircle, PaperPlaneTilt, WarningCircle, X } from "@phosphor-icons/react";
import { emailjsConfig, isEmailjsConfigured } from "../emailjs-config";
import { contact } from "../site-data";

type RequestDialogProps = {
  open: boolean;
  onClose: () => void;
};

type SubmissionState = "idle" | "sending" | "success" | "error";

export function RequestDialog({ open, onClose }: RequestDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [errors, setErrors] = useState<RequestErrors>({});
  const [attempted, setAttempted] = useState(false);
  const sendingRef = useRef(false);

  const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const raw = input.value;
    const position = input.selectionStart ?? raw.length;
    const digitsAfter = raw.slice(position).replace(/\D/g, "").length;
    const formatted = formatPhoneInput(raw);
    input.value = formatted;
    let cursor = formatted.length;
    let remaining = digitsAfter;
    while (cursor > 2 && remaining > 0) {
      cursor--;
      if (/\d/.test(formatted[cursor])) remaining--;
    }
    input.setSelectionRange(cursor, cursor);
  };

  const fieldProps = (field: RequestField) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `request-error-${field}` : undefined,
  });
  const errorMessages = getRequestErrorMessages();
  const fieldError = (field: RequestField) => (
    <span className="field-error" id={`request-error-${field}`} aria-live="polite" aria-atomic="true">
      <span className="field-error-space" aria-hidden="true">{errorMessages[field]}</span>
      {errors[field] ? <span>{errors[field]}</span> : null}
    </span>
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmissionState("idle");
      setErrors({});
      setAttempted(false);
      dialog.showModal();
    }

    if (!open && dialog.open) dialog.close();
  }, [open]);

  const closeDialog = () => {
    if (sendingRef.current) return;
    formRef.current?.reset();
    setErrors({});
    setAttempted(false);
    setSubmissionState("idle");
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendingRef.current) return;

    const form = event.currentTarget;
    const values = readRequest(new FormData(form));
    const nextErrors = validateRequest(values);
    setAttempted(true);
    setErrors(nextErrors);
    const firstInvalid = requestFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setSubmissionState("idle");
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const templateParams = {
      customer_name: values.customerName,
      phone: normalizePhone(values.phone) ?? values.phone,
      car: values.car,
      year: values.year || "Не указан",
      color_code: values.colorCode || "Не указан",
      details: values.details || "Без комментария",
      page_url: window.location.href,
      submitted_at: new Date().toLocaleString("ru-RU"),
    };

    if (!isEmailjsConfigured) {
      setSubmissionState("error");
      return;
    }

    sendingRef.current = true;
    setSubmissionState("sending");

    try {
      await emailjs.send(emailjsConfig.serviceId, emailjsConfig.templateId, templateParams, {
        publicKey: emailjsConfig.publicKey,
        limitRate: {
          id: "paint-selection-request",
          throttle: 10_000,
        },
      });
    } catch (error) {
      console.error("EmailJS submission failed:", error);
      setSubmissionState("error");
      return;
    } finally {
      sendingRef.current = false;
    }

    formRef.current?.reset();
    setErrors({});
    setAttempted(false);
    setSubmissionState("success");
  };

  return (
    <dialog ref={dialogRef} className="request-dialog" onClose={closeDialog} onCancel={(event) => { event.preventDefault(); closeDialog(); }}>
      <button className="dialog-close" type="button" onClick={closeDialog} disabled={submissionState === "sending"} aria-label="Закрыть форму">
        <X size={21} />
      </button>

      <div className="dialog-shell">
        {submissionState === "success" ? (
          <div className="dialog-result" role="status">
            <CheckCircle size={46} weight="fill" aria-hidden="true" />
            <p className="dialog-kicker">Заявка отправлена</p>
            <h2>Спасибо. Скоро свяжемся.</h2>
            <p className="dialog-copy">
              Специалист уточнит детали и скажет, что лучше привезти для подбора цвета.
            </p>
            <button className="button button-primary" type="button" onClick={closeDialog}>Закрыть</button>
          </div>
        ) : (
          <>
            <p className="dialog-kicker">Заявка на подбор</p>
            <h2>Расскажите об автомобиле</h2>
            <p className="dialog-copy">
              Оставьте контакты и коротко опишите задачу. Мы позвоним, уточним детали и подскажем, что привезти.
            </p>

            <form ref={formRef} className="request-form" onSubmit={handleSubmit} noValidate onChange={(event) => {
              if (attempted) setErrors(validateRequest(readRequest(new FormData(event.currentTarget))));
              if (submissionState === "error") setSubmissionState("idle");
            }} aria-busy={submissionState === "sending"}>
              <div className="form-row form-row-contact">
                <label>
                  Как к вам обращаться
                  <input name="customerName" type="text" placeholder="Имя" autoComplete="name" required autoFocus maxLength={100} readOnly={submissionState === "sending"} {...fieldProps("customerName")} />
                  {fieldError("customerName")}
                </label>
                <label>
                  Телефон
                  <input name="phone" type="tel" placeholder="+7 900 000-00-00" autoComplete="tel" inputMode="tel" required
                    onFocus={(event) => {
                      if (!event.currentTarget.value) {
                        event.currentTarget.value = "+7";
                        event.currentTarget.setSelectionRange(2, 2);
                      }
                    }}
                    onBlur={(event) => {
                      if (event.currentTarget.value === "+7") event.currentTarget.value = "";
                    }}
                    onChange={handlePhoneChange}
                    onKeyDown={(event) => {
                      const input = event.currentTarget;
                      const start = input.selectionStart ?? 0;
                      const end = input.selectionEnd ?? 0;
                      if (start !== end) return;
                      if (event.key === "Backspace" && start <= 2) event.preventDefault();
                      if (event.key === "Delete" && start < 2) event.preventDefault();
                      if (event.key === "Backspace" && start > 2 && /[ -]/.test(input.value[start - 1])) {
                        input.setSelectionRange(start - 1, start - 1);
                      }
                      if (event.key === "Delete" && /[ -]/.test(input.value[start] ?? "")) {
                        input.setSelectionRange(start + 1, start + 1);
                      }
                    }}
                    readOnly={submissionState === "sending"} {...fieldProps("phone")} />
                  {fieldError("phone")}
                </label>
              </div>

              <label>
                Автомобиль
                <input name="car" type="text" placeholder="Например, Toyota Camry" autoComplete="off" required maxLength={120} readOnly={submissionState === "sending"} {...fieldProps("car")} />
                {fieldError("car")}
              </label>

              <div className="form-row">
                <label>
                  Год выпуска
                  <input name="year" type="text" inputMode="numeric" onChange={(event) => { event.currentTarget.value = formatYearInput(event.currentTarget.value); }} placeholder="2018" readOnly={submissionState === "sending"} {...fieldProps("year")} />
                  {fieldError("year")}
                </label>
                <label>
                  Код цвета
                  <input name="colorCode" type="text" placeholder="Если известен" autoCapitalize="characters" maxLength={50} readOnly={submissionState === "sending"} {...fieldProps("colorCode")} />
                  {fieldError("colorCode")}
                </label>
              </div>

              <label>
                Что планируете красить?
                <textarea name="details" rows={3} placeholder="Деталь, объём работ и что уже есть из материалов" maxLength={1000} readOnly={submissionState === "sending"} {...fieldProps("details")} />
                {fieldError("details")}
              </label>

              <div className="consent-group">
                <label className="consent-field">
                  <input name="consent" type="checkbox" required disabled={submissionState === "sending"} {...fieldProps("consent")} />
                  <span>Согласен на обработку контактных данных для ответа на заявку.</span>
                </label>
                {fieldError("consent")}
              </div>

              {submissionState === "error" ? (
                <p className="form-message form-message-error" role="alert">
                  <WarningCircle size={18} weight="fill" aria-hidden="true" />
                  <span>
                    Не получилось отправить заявку. Позвоните нам: <a href={contact.primaryPhoneHref}>{contact.primaryPhone}</a>
                  </span>
                </p>
              ) : null}

              <button className="button button-primary dialog-submit" type="submit" disabled={submissionState === "sending"}>
                <PaperPlaneTilt size={20} weight="fill" aria-hidden="true" />
                {submissionState === "sending" ? "Отправляем…" : "Отправить заявку"}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
