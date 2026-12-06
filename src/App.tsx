import { useState } from "react";
import { RequestDialog } from "./components/RequestDialog";
import { SiteHeader } from "./components/SiteHeader";
import { AboutGallery } from "./sections/AboutGallery";
import { Assortment } from "./sections/Assortment";
import { Hero } from "./sections/Hero";
import { PaintMatch } from "./sections/PaintMatch";
import { SiteFooter } from "./sections/SiteFooter";
import { Stores } from "./sections/Stores";

export function App() {
  const [requestOpen, setRequestOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Перейти к содержанию</a>
      <SiteHeader />
      <main id="main-content" className="site-main">
        <Hero onRequest={() => setRequestOpen(true)} />
        <PaintMatch onRequest={() => setRequestOpen(true)} />
        <Assortment />
        <AboutGallery />
        <Stores />
      </main>
      <SiteFooter onRequest={() => setRequestOpen(true)} />
      <RequestDialog open={requestOpen} onClose={() => setRequestOpen(false)} />
    </>
  );
}
