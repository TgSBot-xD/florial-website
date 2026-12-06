import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { SectionTitle } from "../components/SectionTitle";

type PaintMatchProps = {
  onRequest: () => void;
};

export function PaintMatch({ onRequest }: PaintMatchProps) {
  return (
    <section className="section section-lined" id="paint-match">
      <div className="container">
        <SectionTitle
          number="01 /"
          eyebrow="Подбор краски"
          title="Подбор без лишних догадок"
          description="Привезите лючок, деталь или назовите код цвета. Колорист проверит оттенок и рассчитает нужный объём."
        />

        <div className="paint-match-grid">
          <img
            className="paint-match-image"
            src="/images/gallery-02.jpg"
            alt="Оборудование и рабочее место для подбора автомобильной краски"
            loading="lazy"
            width="1680"
            height="1260"
          />
          <div className="paint-match-content">
            <p>
              Сначала уточним, что и как вы планируете красить. Затем подберём эмаль и совместимые материалы для всей работы.
            </p>
            <ul className="check-list">
              <li><CheckCircle size={21} weight="fill" /> По лючку, детали или заводскому коду</li>
              <li><CheckCircle size={21} weight="fill" /> От 10 мл; при необходимости — в аэрозольный баллон</li>
              <li><CheckCircle size={21} weight="fill" /> Лак, грунт и растворитель из совместимой системы</li>
            </ul>
            <button className="button button-outline" type="button" onClick={onRequest}>
              Отправить данные
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
