import { PaintBrush, PaintBucket, Sparkle, Wrench } from "@phosphor-icons/react";
import { SectionTitle } from "../components/SectionTitle";
import { assortment } from "../site-data";

const icons = [PaintBucket, PaintBrush, Sparkle, Wrench];

export function Assortment() {
  return (
    <section className="section assortment-section" id="assortment">
      <div className="container">
        <SectionTitle
          number="02 /"
          eyebrow="Ассортимент"
          title="Материалы для всего процесса"
          description="От подготовки поверхности до финишной полировки — поможем собрать совместимый комплект без лишних позиций."
        />
        <div className="assortment-list">
          {assortment.map((item, index) => {
            const Icon = icons[index];
            return (
              <article className="assortment-item" key={item.title}>
                <Icon size={28} weight="duotone" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
