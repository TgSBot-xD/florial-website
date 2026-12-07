import { ArrowUpRight, MapPin, Phone } from "@phosphor-icons/react";
import { PhotoPreview } from "../components/PhotoPreview";
import { SectionTitle } from "../components/SectionTitle";
import { stores } from "../site-data";

export function Stores() {
  return (
    <section className="section stores-section" id="stores">
      <div className="container">
        <SectionTitle
          number="05 /"
          eyebrow="Магазины"
          title="Два магазина в Уфе"
          description="Наличие товаров можно уточнить по телефону. Часы работы и маршрут смотрите в Яндекс Картах или 2ГИС."
        />
        <div className="stores-list">
          {stores.map((store, index) => (
            <article className="store-row" key={store.id}>
              <div className="store-index">0{index + 1}</div>
              <PhotoPreview src={store.image} alt={store.imageAlt} loading="lazy" />
              <div className="store-details">
                <h3>{store.name}</h3>
                <p className="store-address"><MapPin size={20} weight="fill" /> {store.address}</p>
                <a className="store-phone" href={store.phoneHref}><Phone size={19} /> {store.phone}</a>
                <div className="route-links">
                  <a href={store.yandexUrl} target="_blank" rel="noreferrer">Яндекс Карты <ArrowUpRight size={17} /></a>
                  <a href={store.twoGisUrl} target="_blank" rel="noreferrer">2ГИС <ArrowUpRight size={17} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
