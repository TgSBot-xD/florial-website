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
          title="Подберём оттенок по коду или образцу"
          description="Работаем с автоэмалями разных систем, готовим небольшие объёмы и заправляем краску в аэрозольные баллоны."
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
              Специалист сверит оттенок, подскажет подходящую систему материалов и поможет избежать несовместимых составов.
            </p>
            <ul className="check-list">
              <li><CheckCircle size={21} weight="fill" /> Подбор по лючку, детали или коду цвета</li>
              <li><CheckCircle size={21} weight="fill" /> Краска от 10 мл под конкретную задачу</li>
              <li><CheckCircle size={21} weight="fill" /> Консультация по грунту, лаку и расходникам</li>
            </ul>
            <button className="button button-outline" type="button" onClick={onRequest}>
              Подготовить заявку
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
