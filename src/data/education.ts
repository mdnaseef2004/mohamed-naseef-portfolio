export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  detail: string;
  status?: string;
}

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'bca',
    period: '2023–2026',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Yenepoya Deemed To Be University',
    detail: 'Undergraduate study in computer applications, software fundamentals, databases, and web technologies.',
    status: 'Undergraduate Degree',
  },
  {
    id: 'higher-secondary',
    period: '2021–2023',
    degree: 'Higher Secondary – Mathematics & Computer Science',
    institution: 'GHSS Bitherkad, Nilgiris, Tamil Nadu',
    detail: 'Higher Secondary education with focus on Mathematics and Computer Science.',
    status: 'Plus Two',
  },
  {
    id: 'sslc',
    period: '2020',
    degree: 'SSLC (Secondary School Leaving Certificate)',
    institution: 'Ideal Matric Higher Secondary School, Gudalur, Nilgiris',
    detail: 'Gudalur, Nilgiris, Tamil Nadu',
    status: 'High School',
  },
];
