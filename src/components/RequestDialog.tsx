import { FormEvent, useEffect, useRef, useState } from "react";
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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmissionState("idle");
      dialog.showModal();
    }

    if (!open && dialog.open) dialog.close();
  }, [open]);

  const closeDialog = () => {
    formRef.current?.reset();
    setSubmissionState("idle");
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionState === "sending") return;

    const formData = new FormData(event.currentTarget);
    const templateParams = {
      customer_name: String(formData.get("customerName") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      car: String(formData.get("car") ?? "").trim(),
      year: String(formData.get("year") ?? "").trim() || "Не указан",
      color_code: String(formData.get("colorCode") ?? "").trim() || "Не указан",
      details: String(formData.get("details") ?? "").trim() || "Без комментария",
      page_url: window.location.href,
      submitted_at: new Date().toLocaleString("ru-RU"),
    };

    if (!isEmailjsConfigured) {
      setSubmissionState("error");
      return;
    }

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
    }

    formRef.current?.reset();
    setSubmissionState("success");
  };

  return (
    <dialog ref={dialogRef} className="request-dialog" onClose={closeDialog} onCancel={closeDialog}>
      <button className="dialog-close" type="button" onClick={closeDialog} aria-label="Закрыть форму">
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

            <form ref={formRef} className="request-form" onSubmit={handleSubmit} aria-busy={submissionState === "sending"}>
              <div className="form-row form-row-contact">
                <label>
                  Как к вам обращаться
                  <input name="customerName" type="text" placeholder="Имя" autoComplete="name" required autoFocus />
                </label>
                <label>
                  Телефон
                  <input name="phone" type="tel" placeholder="+7 900 000-00-00" autoComplete="tel" required />
                </label>
              </div>

              <label>
                Автомобиль
                <input name="car" type="text" placeholder="Например, Toyota Camry" autoComplete="off" required />
              </label>

              <div className="form-row">
                <label>
                  Год выпуска
                  <input name="year" type="text" inputMode="numeric" maxLength={4} placeholder="2018" />
                </label>
                <label>
                  Код цвета
                  <input name="colorCode" type="text" placeholder="Если известен" autoCapitalize="characters" />
                </label>
              </div>

              <label>
                Что планируете красить?
                <textarea name="details" rows={3} placeholder="Деталь, объём работ и что уже есть из материалов" />
              </label>

              <label className="consent-field">
                <input name="consent" type="checkbox" required />
                <span>Согласен на обработку контактных данных для ответа на заявку.</span>
              </label>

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
