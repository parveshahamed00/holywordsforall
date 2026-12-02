export interface TraditionStyle {
  accentColor: string;
  accentTint: string;
  accentRing: string;
  symbolTitle: string;
}

export const DEFAULT_TRADITION_STYLE: TraditionStyle = {
  accentColor: '#3C4043',
  accentTint: 'rgba(60, 64, 67, 0.07)',
  accentRing: 'rgba(60, 64, 67, 0.16)',
  symbolTitle: 'Sacred tradition emblem',
};

/**
 * Per-tradition visual configuration.
 * All accentColor values maintain >= 4.5:1 contrast against #FFFFFF.
 */
export const TRADITION_STYLES: Record<string, TraditionStyle> = {
  christianity: {
    accentColor: '#3B4E87',
    accentTint: 'rgba(59, 78, 135, 0.07)',
    accentRing: 'rgba(59, 78, 135, 0.16)',
    symbolTitle: 'Christian Cross',
  },
  islam: {
    accentColor: '#1B6B4A',
    accentTint: 'rgba(27, 107, 74, 0.07)',
    accentRing: 'rgba(27, 107, 74, 0.16)',
    symbolTitle: 'Crescent and Star',
  },
  hinduism: {
    accentColor: '#B44C1E',
    accentTint: 'rgba(180, 76, 30, 0.07)',
    accentRing: 'rgba(180, 76, 30, 0.16)',
    symbolTitle: 'Om Symbol',
  },
  buddhism: {
    accentColor: '#8E5A00',
    accentTint: 'rgba(142, 90, 0, 0.08)',
    accentRing: 'rgba(142, 90, 0, 0.18)',
    symbolTitle: 'Dharmachakra (Dharma Wheel)',
  },
  sikhism: {
    accentColor: '#1E4E8C',
    accentTint: 'rgba(30, 78, 140, 0.07)',
    accentRing: 'rgba(30, 78, 140, 0.16)',
    symbolTitle: 'Khanda',
  },
  judaism: {
    accentColor: '#1B628E',
    accentTint: 'rgba(27, 98, 142, 0.07)',
    accentRing: 'rgba(27, 98, 142, 0.16)',
    symbolTitle: 'Star of David',
  },
  jainism: {
    accentColor: '#9C2B4B',
    accentTint: 'rgba(156, 43, 75, 0.07)',
    accentRing: 'rgba(156, 43, 75, 0.16)',
    symbolTitle: 'Ahimsa Hand',
  },
  zoroastrianism: {
    accentColor: '#8A451C',
    accentTint: 'rgba(138, 69, 28, 0.07)',
    accentRing: 'rgba(138, 69, 28, 0.16)',
    symbolTitle: 'Faravahar',
  },
  bahai: {
    accentColor: '#136A63',
    accentTint: 'rgba(19, 106, 99, 0.07)',
    accentRing: 'rgba(19, 106, 99, 0.16)',
    symbolTitle: 'Nine-Pointed Star',
  },
  taoism: {
    accentColor: '#3B6854',
    accentTint: 'rgba(59, 104, 84, 0.07)',
    accentRing: 'rgba(59, 104, 84, 0.16)',
    symbolTitle: 'Taijitu (Yin-Yang)',
  },
  confucianism: {
    accentColor: '#6A3D6E',
    accentTint: 'rgba(106, 61, 110, 0.07)',
    accentRing: 'rgba(106, 61, 110, 0.16)',
    symbolTitle: 'Ren (Humaneness) Symbol',
  },
  shinto: {
    accentColor: '#A62B22',
    accentTint: 'rgba(166, 43, 34, 0.07)',
    accentRing: 'rgba(166, 43, 34, 0.16)',
    symbolTitle: 'Torii Gate',
  },
};

export function getTraditionStyle(traditionId: string): TraditionStyle {
  return TRADITION_STYLES[traditionId] ?? DEFAULT_TRADITION_STYLE;
}
