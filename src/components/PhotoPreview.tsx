import { MagnifyingGlassPlus, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { createPortal } from "react-dom";
import { PhotoViewport } from "./PhotoViewport";

type PhotoProps = ComponentPropsWithoutRef<"img"> & {
  src: string;
  alt: string;
};

function PhotoDialog({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={alt}
      aria-describedby="photo-preview-help"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="lightbox-panel">
        <header className="lightbox-heading">
          <p>{alt}</p>
          <button type="button" className="lightbox-close" onClick={() => dialogRef.current?.close()} aria-label="Закрыть фотографию">
            <X size={24} aria-hidden="true" />
          </button>
        </header>
        <PhotoViewport src={src} alt={alt} />
        <p id="photo-preview-help" className="lightbox-help">
          <span className="lightbox-help-mouse">Колесо мыши — масштаб, перетаскивание — перемещение. Клавиши +/−, стрелки и 0.</span>
          <span className="lightbox-help-touch">Разведите два пальца для увеличения, потяните для перемещения.</span>
        </p>
      </div>
    </dialog>,
    document.body,
  );
}

export function PhotoPreview({ src, alt, className = "", ...imageProps }: PhotoProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`photo-trigger ${className}`.trim()}
        aria-label={`Открыть фотографию: ${alt}`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <img {...imageProps} src={src} alt={alt} draggable={false} />
        <span className="photo-trigger-icon" aria-hidden="true">
          <MagnifyingGlassPlus size={20} />
        </span>
      </button>
      {open && <PhotoDialog src={src} alt={alt} onClose={() => setOpen(false)} />}
    </>
  );
}
