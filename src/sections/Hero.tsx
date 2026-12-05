import { Phone, WhatsappLogo } from "@phosphor-icons/react";
import { contact } from "../site-data";

type HeroProps = {
  onRequest: () => void;
};

export function Hero({ onRequest }: HeroProps) {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Автоэмали · подбор цвета · Уфа</p>
        <h1>Цвет совпадает.<br />Работа продолжается.</h1>
        <p className="hero-description">
          Профессиональный подбор автоэмалей и материалы для кузовного ремонта. Работаем с 2003 года.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={contact.primaryPhoneHref}>
            <Phone size={21} weight="fill" />
            Позвонить
          </a>
          <a className="text-action" href={contact.whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsappLogo size={23} />
            Написать в WhatsApp
          </a>
        </div>
        <button className="request-link" type="button" onClick={onRequest}>
          Оставить заявку на подбор
        </button>
        <p className="hero-proof">Два магазина в Уфе и более 5000 товаров в наличии.</p>
      </div>

      <div className="hero-media">
        <img
          src="/images/hero-workstation.webp"
          alt="Рабочее место профессионального подбора автоэмали FLORIAL"
          width="1440"
          height="900"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
