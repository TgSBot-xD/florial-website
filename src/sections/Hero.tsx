import { Phone, WhatsappLogo } from "@phosphor-icons/react";
import { PhotoPreview } from "../components/PhotoPreview";
import { contact } from "../site-data";

type HeroProps = {
  onRequest: () => void;
};

export function Hero({ onRequest }: HeroProps) {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Магазины автоэмалей · Уфа</p>
        <h1>Автоэмали<br />и материалы</h1>
        <p className="hero-description">
          Подбираем краску по образцу или коду цвета. В продаже также грунты, лаки, абразивы и другие материалы для кузовного ремонта.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={contact.primaryPhoneHref}>
            <Phone size={21} weight="fill" />
            Позвонить в магазин
          </a>
          <a className="text-action" href={contact.whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsappLogo size={23} />
            WhatsApp
          </a>
        </div>
        <button className="request-link" type="button" onClick={onRequest}>
          Оставить заявку на подбор
        </button>
        <p className="hero-proof">Два магазина в Уфе. Работаем с 2003 года.</p>
      </div>

      <div className="hero-media">
        <PhotoPreview
          src="/images/hero-workstation.webp"
          alt="Рабочее место колориста FLORIAL"
          width="1440"
          height="900"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
