import { FormEvent, useEffect, useRef } from "react";
import { ArrowRight, WhatsappLogo, X } from "@phosphor-icons/react";
import { contact } from "../site-data";

type RequestDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function RequestDialog({ open, onClose }: RequestDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const makeModel = String(formData.get("makeModel") ?? "").trim();
    const year = String(formData.get("year") ?? "").trim();
    const colorCode = String(formData.get("colorCode") ?? "").trim();
    const details = String(formData.get("details") ?? "").trim();

    const message = [
      "Здравствуйте! Нужна консультация по подбору автоэмали.",
      `Автомобиль: ${makeModel}`,
      year ? `Год: ${year}` : "",
      colorCode ? `Код цвета: ${colorCode}` : "",
      details ? `Комментарий: ${details}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${contact.whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
    onClose();
  };

  return (
    <dialog ref={dialogRef} className="request-dialog" onClose={onClose} onCancel={onClose}>
      <button className="dialog-close" type="button" onClick={onClose} aria-label="Закрыть форму">
        <X size={22} />
      </button>
      <p className="dialog-kicker">Заявка на подбор</p>
      <h2>Подготовим сообщение специалисту</h2>
      <p className="dialog-copy">
        Заполните данные об автомобиле — откроется WhatsApp с готовым сообщением. Сайт ничего не сохраняет.
      </p>

      <form className="request-form" onSubmit={handleSubmit}>
        <label>
          Марка и модель
          <input name="makeModel" type="text" placeholder="Например, Toyota Camry" required autoFocus />
        </label>
        <div className="form-row">
          <label>
            Год выпуска
            <input name="year" type="text" inputMode="numeric" placeholder="2018" />
          </label>
          <label>
            Код цвета
            <input name="colorCode" type="text" placeholder="Если известен" />
          </label>
        </div>
        <label>
          Что нужно подобрать
          <textarea name="details" rows={3} placeholder="Краска, лак, объём или другие детали" />
        </label>
        <button className="button button-primary dialog-submit" type="submit">
          <WhatsappLogo size={21} weight="fill" />
          Открыть WhatsApp
          <ArrowRight size={18} />
        </button>
      </form>
    </dialog>
  );
}
