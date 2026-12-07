import { PhotoPreview } from "../components/PhotoPreview";
import { SectionTitle } from "../components/SectionTitle";
import { galleryImages } from "../site-data";

export function AboutGallery() {
  return (
    <>
      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div>
            <SectionTitle
              number="03 /"
              eyebrow="О нас"
              title="История FLORIAL"
            />
            <div className="about-copy">
              <p>
                Первый магазин FLORIAL открыли в 2003 году на Северном авторынке. Сейчас у нас два магазина в Уфе и более 5 000 позиций в ассортименте.
              </p>
              <p>
                Среди наших покупателей есть автомаляры, кузовные мастера и те, кто ремонтирует свою машину самостоятельно. Подскажем, какие материалы подойдут для вашей работы.
              </p>
            </div>
          </div>
          <PhotoPreview
            src="/images/interior-wide.webp"
            alt="Торговый зал FLORIAL"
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
              <h2 id="gallery-title">Фото наших магазинов</h2>
            </div>
            <p>Торговые залы, ассортимент и рабочее место колориста.</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <PhotoPreview
                className={`gallery-item gallery-item-${index + 1}`}
                key={image.src}
                src={image.src}
                alt={image.alt}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
