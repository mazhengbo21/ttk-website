export const products = [] as const;

export type Product = (typeof products)[number];

export const seriesLabels = {
  windstorm: {
    zh: '风暴山行',
    en: 'WINDSTORM MOUNTAIN TREK'
  },
  'function-membrane': {
    zh: '野行防透',
    en: 'FUNCTION MEMBRANE'
  },
  'eco-fabric': {
    zh: '源起自然',
    en: 'ECO-FABRIC'
  },
  'tech-yarn': {
    zh: '特纱匠造',
    en: 'TECH YARN'
  }
} as const;


