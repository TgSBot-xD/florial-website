import { Phone, WhatsappLogo } from "@phosphor-icons/react";
import { contact } from "../site-data";

type HeroProps = {
  onRequest: () => void;
};

export function Hero({ onRequest }: HeroProps) {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Автоэмали и материалы · Уфа</p>
        <h1>Подберём цвет.<br />Соберём материалы.</h1>
        <p className="hero-description">
          Подбираем автоэмаль по образцу и коду. В магазинах есть всё для подготовки, окраски и полировки.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={contact.primaryPhoneHref}>
            <Phone size={21} weight="fill" />
            Позвонить в магазин
          </a>
          <a className="text-action" href={contact.whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsappLogo size={23} />
            Написать
          </a>
        </div>
        <button className="request-link" type="button" onClick={onRequest}>
          Отправить данные для подбора
        </button>
        <p className="hero-proof">Работаем в Уфе с 2003 года. Два магазина.</p>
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
