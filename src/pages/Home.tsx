import { useRef } from 'react';
import { Acomodacoes } from '../components/sections/Acomodacoes';
import { Experiencias } from '../components/sections/Experiencias';
import { Gastronomia } from '../components/sections/Gastronomia';
import { Hero } from '../components/sections/Hero';
import { Localizacao } from '../components/sections/Localizacao';
import { NossaHistoria } from '../components/sections/NossaHistoria';
import { AmbientCanopyLayer } from '../components/ui/AmbientCanopyLayer';
import { SeoSchema } from '../components/ui/SeoSchema';
import { HOME_CONTENT } from '../data/home';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative bg-paper">
      <SeoSchema
        title={HOME_CONTENT.seo.title}
        description={HOME_CONTENT.seo.description}
        path="/"
        includeResortSchema
      />
      <Hero />

      {/* Continuum orgânico em papel artesanal unindo Nossa História, Localização, Acomodações e Experiências */}
      <div className="relative">
        <AmbientCanopyLayer />
        <NossaHistoria />
        <Localizacao />
        <Acomodacoes />
        <Experiencias />
      </div>

      <Gastronomia />
    </div>
  );
}
