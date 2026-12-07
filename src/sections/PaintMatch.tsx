import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { PhotoPreview } from "../components/PhotoPreview";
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
          title="Как подбираем краску"
          description="Если не знаете код цвета, привезите лючок бензобака или другую окрашенную деталь."
        />

        <div className="paint-match-grid">
          <PhotoPreview
            className="paint-match-image"
            src="/images/gallery-02.jpg"
            alt="Оборудование для подбора автомобильной краски"
            loading="lazy"
            width="1680"
            height="1260"
          />
          <div className="paint-match-content">
            <p>
              Расскажите колористу, какую деталь будете красить. Он поможет рассчитать количество краски и подобрать к ней остальные материалы.
            </p>
            <ul className="check-list">
              <li><CheckCircle size={21} weight="fill" /> Подбор по образцу или заводскому коду</li>
              <li><CheckCircle size={21} weight="fill" /> От 10 мл, в том числе в аэрозольный баллон</li>
              <li><CheckCircle size={21} weight="fill" /> Совместимые лак, грунт и растворитель</li>
            </ul>
            <button className="button button-outline" type="button" onClick={onRequest}>
              Оставить заявку
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
