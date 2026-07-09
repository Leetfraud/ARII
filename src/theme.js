export const COLOR_SCHEMES = ['Ink Navy', 'Oxblood', 'Plum'];

const THEMES = {
  'Ink Navy': {
    ink: '#1B2140',
    deep: '#2A3168',
    pos: '#2F7387',
    doneCol: '#396C7A',
    heroA: '#232B5E',
    heroB: '#181C42',
    heroC: '#10132E',
    mono: '#1B2046',
    pageA: '#1d224a',
    pageB: '#12152e',
    pageC: '#090b1a',
    deepRGB: '42,49,104',
    posRGB: '47,115,135',
  },
  Oxblood: {
    ink: '#3A1B23',
    deep: '#5C2A34',
    pos: '#8A6A2E',
    doneCol: '#7C6230',
    heroA: '#4C222C',
    heroB: '#34181F',
    heroC: '#230F15',
    mono: '#3E1D25',
    pageA: '#3a1b23',
    pageB: '#230f15',
    pageC: '#140a0d',
    deepRGB: '92,42,52',
    posRGB: '138,106,46',
  },
  Plum: {
    ink: '#2C1D3E',
    deep: '#443057',
    pos: '#7A6A34',
    doneCol: '#6E6030',
    heroA: '#382850',
    heroB: '#271A3A',
    heroC: '#170E26',
    mono: '#2E2044',
    pageA: '#2c1d3e',
    pageB: '#1a1228',
    pageC: '#0d0916',
    deepRGB: '68,48,87',
    posRGB: '122,106,52',
  },
};

export const MUTED = '#A49B8F';
export const CLAY = '#B4472F';
export const PAPER = '#F4EEE2';

export function buildTheme(colorScheme, keepGreenForMoney) {
  const T = { ...(THEMES[colorScheme] || THEMES['Ink Navy']) };
  if (keepGreenForMoney) {
    T.pos = '#2E7D5A';
    T.doneCol = '#3E7A5C';
    T.posRGB = '46,125,90';
  }
  return T;
}
