import { useEffect, useState } from "react";
import { X } from "@phosphor-icons/react";
import { SectionTitle } from "../components/SectionTitle";
import { galleryImages } from "../site-data";

export function AboutGallery() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[number] | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedImage]);

  return (
    <>
      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div>
            <SectionTitle
              number="03 /"
              eyebrow="О нас"
              title="Работаем с теми, кто красит"
            />
            <div className="about-copy">
              <p>
                FLORIAL открыли в 2003 году на Северном авторынке. Сейчас у нас два магазина и более 5000 позиций в ассортименте.
              </p>
              <p>
                К нам приезжают автомаляры, кузовные мастера и автовладельцы. Разбираемся в задаче и подбираем то, что действительно понадобится в работе.
              </p>
            </div>
          </div>
          <img
            src="/images/interior-wide.webp"
            alt="Просторный торговый зал FLORIAL"
            loading="lazy"
            width="1200"
            height="760"
          />
        </div>
      </section>

      <section className="section gallery-section" aria-labelledby="gallery-title">
        <div className="container">
          <div className="gallery-heading">
            <div>
              <p className="section-kicker"><span>04 /</span> В магазинах</p>
              <h2 id="gallery-title">Посмотрите, что есть на полках</h2>
            </div>
            <p>Обычные фотографии наших торговых залов, рабочих мест и ассортимента.</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <button
                className={`gallery-item gallery-item-${index + 1}`}
                type="button"
                key={image.src}
                onClick={() => setSelectedImage(image)}
                aria-label={`Открыть фотографию: ${image.alt}`}
              >
                <img src={image.src} alt={image.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedImage ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
          onClick={(event) => {
            if (event.currentTarget === event.target) setSelectedImage(null);
          }}
        >
          <button type="button" className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Закрыть фотографию">
            <X size={24} />
          </button>
          <img src={selectedImage.src} alt={selectedImage.alt} />
        </div>
      ) : null}
    </>
  );
}
