export interface CalculationMethod {
  id: string;
  label: string;
  subuhAngle: number;
  isyaAngle: number;
  compactLabel?: boolean;
}

export const CALCULATION_METHODS: CalculationMethod[] = [
  {
    id: 'kemenag',
    label: 'Kemenag RI',
    subuhAngle: -20,
    isyaAngle: -18,
  },
  {
    id: 'persis',
    label: 'Persatuan Islam',
    subuhAngle: -20,
    isyaAngle: -18,
  },
  {
    id: 'nu',
    label: 'Nahdhatul Ulama',
    subuhAngle: -20,
    isyaAngle: -18,
  },
  {
    id: 'muhammadiyah',
    label: 'Muhammadiyah',
    subuhAngle: -18,
    isyaAngle: -18,
    compactLabel: true,
  },
  {
    id: 'egyptian',
    label: 'Egyptian General Authority of Survey',
    subuhAngle: -19.5,
    isyaAngle: -17.5,
    compactLabel: true,
  },
  {
    id: 'isna',
    label: 'Islamic Society of North America',
    subuhAngle: -18,
    isyaAngle: -18,
    compactLabel: true,
  },
  {
    id: 'mwl',
    label: 'Muslim World League',
    subuhAngle: -18,
    isyaAngle: -17,
  },
  {
    id: 'karachi',
    label: 'University of Islamic Science, Karachi',
    subuhAngle: -18,
    isyaAngle: -18,
    compactLabel: true,
  },
];
