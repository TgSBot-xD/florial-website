import { Phone, WhatsappLogo } from "@phosphor-icons/react";
import { contact, navigation } from "../site-data";

type SiteFooterProps = {
  onRequest: () => void;
};

export function SiteFooter({ onRequest }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-cta">
        <div>
          <p className="section-kicker"><span>06 /</span> Связаться</p>
          <h2>Нужно подобрать цвет или материалы?</h2>
        </div>
        <div className="footer-actions">
          <a className="button button-primary" href={contact.primaryPhoneHref}><Phone size={20} weight="fill" /> Позвонить</a>
          <a className="button button-outline" href={contact.whatsappUrl} target="_blank" rel="noreferrer"><WhatsappLogo size={21} /> WhatsApp</a>
          <button className="request-link" type="button" onClick={onRequest}>Отправить заявку</button>
        </div>
      </div>

      <div className="container footer-bottom">
        <a className="brand footer-brand" href="#top" aria-label="FLORIAL — наверх">
          <img src="/images/florial-logo.png" alt="FLORIAL" width="300" height="70" />
        </a>
        <div className="footer-phones">
          <a href="tel:+79174389793">+7 (917) 438-97-93</a>
          <a href="tel:+79173753668">+7 (917) 375-36-68</a>
          <a href="tel:+79867022876">+7 (986) 702-28-76</a>
        </div>
        <nav className="footer-nav" aria-label="Навигация в подвале">
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <p className="copyright">© {new Date().getFullYear()} FLORIAL</p>
      </div>
    </footer>
  );
}
