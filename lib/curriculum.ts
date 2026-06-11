export type Chapter = {
  id: string;
  num: string;
  title: string;
  subject: string;
  stdId: string;
  subjId: string;
  mdFile?: string;
};

export type Subject = {
  id: string;
  label: string;
  chapters: Chapter[];
};

export type Standard = {
  id: string;
  label: string;
  subjects: Subject[];
};

const SCI_CHAPTERS: Chapter[] = [
  { id: 'ch01', num: '01', title: 'Gravitation',                         subject: 'Physics',   stdId: 'std10', subjId: 'sci', mdFile: 'Ch01_Gravitation.md' },
  { id: 'ch02', num: '02', title: 'Periodic Classification of Elements', subject: 'Chemistry', stdId: 'std10', subjId: 'sci', mdFile: 'Ch02_Periodic_Classification_of_Elements.md' },
  { id: 'ch03', num: '03', title: 'Chemical Reactions and Equations',    subject: 'Chemistry', stdId: 'std10', subjId: 'sci', mdFile: 'Ch03_Chemical_Reactions_and_Equations.md' },
  { id: 'ch04', num: '04', title: 'Effects of Electric Current',         subject: 'Physics',   stdId: 'std10', subjId: 'sci', mdFile: 'Ch04_Effects_of_Electric_Current.md' },
  { id: 'ch05', num: '05', title: 'Heat',                                subject: 'Physics',   stdId: 'std10', subjId: 'sci', mdFile: 'Ch05_Heat.md' },
  { id: 'ch06', num: '06', title: 'Refraction of Light',                 subject: 'Physics',   stdId: 'std10', subjId: 'sci', mdFile: 'Ch06_Refraction_of_Light.md' },
  { id: 'ch07', num: '07', title: 'Lenses',                              subject: 'Physics',   stdId: 'std10', subjId: 'sci', mdFile: 'Ch07_Lenses.md' },
  { id: 'ch08', num: '08', title: 'Metallurgy',                          subject: 'Chemistry', stdId: 'std10', subjId: 'sci', mdFile: 'Ch08_Metallurgy.md' },
  { id: 'ch09', num: '09', title: 'Carbon Compounds',                    subject: 'Chemistry', stdId: 'std10', subjId: 'sci', mdFile: 'Ch09_Carbon_Compounds.md' },
  { id: 'ch10', num: '10', title: 'Space Missions',                      subject: 'Science',   stdId: 'std10', subjId: 'sci', mdFile: 'Ch10_Space_Missions.md' },
];

const STD10_MATH_CHAPTERS: Chapter[] = [
  { id: 'm10ch01', num: '01', title: 'Real Numbers',             subject: 'Mathematics', stdId: 'std10', subjId: 'mat' },
  { id: 'm10ch02', num: '02', title: 'Polynomials',              subject: 'Mathematics', stdId: 'std10', subjId: 'mat' },
  { id: 'm10ch03', num: '03', title: 'Quadratic Equations',      subject: 'Mathematics', stdId: 'std10', subjId: 'mat' },
  { id: 'm10ch04', num: '04', title: 'Arithmetic Progressions',  subject: 'Mathematics', stdId: 'std10', subjId: 'mat' },
  { id: 'm10ch05', num: '05', title: 'Trigonometry',             subject: 'Mathematics', stdId: 'std10', subjId: 'mat' },
  { id: 'm10ch06', num: '06', title: 'Statistics & Probability', subject: 'Mathematics', stdId: 'std10', subjId: 'mat' },
];

const STD12_PHY_CHAPTERS: Chapter[] = [
  { id: 'p12ch01', num: '01', title: 'Rotational Dynamics',  subject: 'Physics', stdId: 'std12', subjId: 'phy' },
  { id: 'p12ch02', num: '02', title: 'Oscillations',         subject: 'Physics', stdId: 'std12', subjId: 'phy' },
  { id: 'p12ch03', num: '03', title: 'Wave Optics',          subject: 'Physics', stdId: 'std12', subjId: 'phy' },
  { id: 'p12ch04', num: '04', title: 'Electrostatics',       subject: 'Physics', stdId: 'std12', subjId: 'phy' },
  { id: 'p12ch05', num: '05', title: 'Current Electricity',  subject: 'Physics', stdId: 'std12', subjId: 'phy' },
  { id: 'p12ch06', num: '06', title: 'Semiconductors',       subject: 'Physics', stdId: 'std12', subjId: 'phy' },
];

const STD12_CHE_CHAPTERS: Chapter[] = [
  { id: 'c12ch01', num: '01', title: 'Solid State',             subject: 'Chemistry', stdId: 'std12', subjId: 'che' },
  { id: 'c12ch02', num: '02', title: 'Solutions',               subject: 'Chemistry', stdId: 'std12', subjId: 'che' },
  { id: 'c12ch03', num: '03', title: 'Electrochemistry',        subject: 'Chemistry', stdId: 'std12', subjId: 'che' },
  { id: 'c12ch04', num: '04', title: 'Chemical Kinetics',       subject: 'Chemistry', stdId: 'std12', subjId: 'che' },
  { id: 'c12ch05', num: '05', title: 'p-Block Elements',        subject: 'Chemistry', stdId: 'std12', subjId: 'che' },
  { id: 'c12ch06', num: '06', title: 'Coordination Compounds',  subject: 'Chemistry', stdId: 'std12', subjId: 'che' },
];

const STD12_MAT_CHAPTERS: Chapter[] = [
  { id: 'm12ch01', num: '01', title: 'Mathematical Logic',    subject: 'Mathematics', stdId: 'std12', subjId: 'mat' },
  { id: 'm12ch02', num: '02', title: 'Matrices',              subject: 'Mathematics', stdId: 'std12', subjId: 'mat' },
  { id: 'm12ch03', num: '03', title: 'Differentiation',       subject: 'Mathematics', stdId: 'std12', subjId: 'mat' },
  { id: 'm12ch04', num: '04', title: 'Integration',           subject: 'Mathematics', stdId: 'std12', subjId: 'mat' },
  { id: 'm12ch05', num: '05', title: 'Probability',           subject: 'Mathematics', stdId: 'std12', subjId: 'mat' },
  { id: 'm12ch06', num: '06', title: 'Differential Equations',subject: 'Mathematics', stdId: 'std12', subjId: 'mat' },
];

const STD12_BIO_CHAPTERS: Chapter[] = [
  { id: 'b12ch01', num: '01', title: 'Reproduction in Plants',        subject: 'Biology', stdId: 'std12', subjId: 'bio' },
  { id: 'b12ch02', num: '02', title: 'Genetics & Inheritance',        subject: 'Biology', stdId: 'std12', subjId: 'bio' },
  { id: 'b12ch03', num: '03', title: 'Molecular Basis of Inheritance',subject: 'Biology', stdId: 'std12', subjId: 'bio' },
  { id: 'b12ch04', num: '04', title: 'Evolution',                     subject: 'Biology', stdId: 'std12', subjId: 'bio' },
  { id: 'b12ch05', num: '05', title: 'Human Health & Disease',        subject: 'Biology', stdId: 'std12', subjId: 'bio' },
  { id: 'b12ch06', num: '06', title: 'Biotechnology',                 subject: 'Biology', stdId: 'std12', subjId: 'bio' },
];

export const CURRICULUM: Standard[] = [
  {
    id: 'std10', label: '10th Standard',
    subjects: [
      { id: 'sci', label: 'Science',     chapters: SCI_CHAPTERS },
      { id: 'mat', label: 'Mathematics', chapters: STD10_MATH_CHAPTERS },
    ],
  },
  {
    id: 'std12', label: '12th Standard',
    subjects: [
      { id: 'phy', label: 'Physics',     chapters: STD12_PHY_CHAPTERS },
      { id: 'che', label: 'Chemistry',   chapters: STD12_CHE_CHAPTERS },
      { id: 'mat', label: 'Mathematics', chapters: STD12_MAT_CHAPTERS },
      { id: 'bio', label: 'Biology',     chapters: STD12_BIO_CHAPTERS },
    ],
  },
];

export function getAllChapters(): Chapter[] {
  return CURRICULUM.flatMap(std => std.subjects.flatMap(subj => subj.chapters));
}

export function getChapter(stdId: string, subjId: string, chapterId: string): Chapter | undefined {
  const std = CURRICULUM.find(s => s.id === stdId);
  const subj = std?.subjects.find(s => s.id === subjId);
  return subj?.chapters.find(c => c.id === chapterId);
}
