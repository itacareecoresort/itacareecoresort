// Acervo fotográfico oficial em WebP — Suíte Deluxe
import deluxeCapa from '../assets/images/suites/deluxe/deluxe-01-capa.webp?format=webp&w=480;768;1280;1920&as=picture';
import deluxeVaranda from '../assets/images/suites/deluxe/deluxe-02-varanda.webp?format=webp&w=480;768;1280;1920&as=picture';
import deluxeEstar from '../assets/images/suites/deluxe/deluxe-03-estar.webp?format=webp&w=480;768;1280;1920&as=picture';
import deluxeBanheiro from '../assets/images/suites/deluxe/deluxe-04-banheiro.webp?format=webp&w=480;768;1280;1920&as=picture';
import deluxeCloset from '../assets/images/suites/deluxe/deluxe-05-closet.webp?format=webp&w=480;768;1280;1920&as=picture';

// Acervo fotográfico oficial em WebP — Suíte Master
import masterCapa from '../assets/images/suites/master/master-01-capa.webp?format=webp&w=480;768;1280;1920&as=picture';
import masterMar from '../assets/images/suites/master/master-02-mar.webp?format=webp&w=480;768;1280;1920&as=picture';
import masterVaranda from '../assets/images/suites/master/master-03-varanda.webp?format=webp&w=480;768;1280;1920&as=picture';
import masterQuarto from '../assets/images/suites/master/master-04-quarto.webp?format=webp&w=480;768;1280;1920&as=picture';
import masterSuite from '../assets/images/suites/master/master-05-suite.webp?format=webp&w=480;768;1280;1920&as=picture';

import type { SuitePhotoMeta } from './home';
import type { ImagetoolsPicture } from '../types/media';

export const SUITE_PICTURES: Record<SuitePhotoMeta['key'], ImagetoolsPicture> = {
  'deluxe-capa': deluxeCapa,
  'deluxe-varanda': deluxeVaranda,
  'deluxe-estar': deluxeEstar,
  'deluxe-banheiro': deluxeBanheiro,
  'deluxe-closet': deluxeCloset,
  'master-capa': masterCapa,
  'master-mar': masterMar,
  'master-varanda': masterVaranda,
  'master-quarto': masterQuarto,
  'master-suite': masterSuite,
};
