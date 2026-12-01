export type ClinicId = 'any' | 'docta' | '4kids';
export type ReasonId = 'rotina' | 'infeccao' | 'vacinacao' | 'retorno';

export interface ClinicLocation {
  id: 'docta' | '4kids';
  name: string;
  companyName: string;
  city: string;
  region: string;
  summary: string;
  addressLines: string[];
  phones: string[];
  website: string;
  websiteDisplay: string;
  mapsUrl: string;
  whatsappContext: string;
}

export interface AcademicCredential {
  id: string;
  stage: string;
  title: string;
  institution: string;
}

export interface CareArea {
  number: string;
  title: string;
  description: string;
}

export interface AppointmentReason {
  id: ReasonId;
  label: string;
  whatsappPhrase: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DOCTOR_PROFILE = {
  name: 'Dra. Lêda Lúcia',
  fullName: 'Dra. Lêda Lúcia Moraes Ferreira',
  shortInitials: 'LL',
  specialty: 'Pediatra & Infectologista Pediátrica',
  specialtyKicker: 'Pediatra · Infectologista Pediátrica',
  bio: 'Cuidado pediátrico e especializado em infecções infantis com rigor científico e acolhimento.',
  phoneDisplay: '+351 911 526 980',
  phoneHref: 'tel:+351911526980',
  whatsappNumber: '351911526980',
  email: 'ledaluciamf@gmail.com',
  portraitPath: '/assets/doctor-portrait-v3.png',
} as const;

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'docta',
    name: 'Clínica Docta',
    companyName: 'Docta',
    city: 'Telheiras, Lisboa',
    region: 'Lisboa',
    summary: 'Atendimento pediátrico e de infectologia pediátrica em Lisboa.',
    addressLines: [
      'Rua Manuel Rodrigues da Silva 4, Telheiras',
      '1600-503 Lisboa, Portugal',
    ],
    phones: ['+351 919 745 950', '+351 911 526 980', '+351 21 478 9290'],
    website: 'https://docta.pt/',
    websiteDisplay: 'docta.pt',
    mapsUrl: 'https://maps.google.com/?q=Clinica+Docta+Telheiras+Lisboa',
    whatsappContext: 'na Clínica Docta (Telheiras, Lisboa)',
  },
  {
    id: '4kids',
    name: 'Clínica 4Kids',
    companyName: '4Kids Clínica Pediátrica',
    city: 'Cascais',
    region: 'Cascais',
    summary: 'Consultas presenciais dedicadas à saúde infantil na linha de Cascais.',
    addressLines: [
      'Av. de Sintra 1135, 1º andar',
      '2750-496 Cascais, Lisboa, Portugal',
    ],
    phones: ['+351 910 516 358', '+351 911 526 980'],
    website: 'https://www.4kidsclinicapediatrica.com/',
    websiteDisplay: '4kidsclinicapediatrica.com',
    mapsUrl: 'https://maps.google.com/?q=Clinica+Pediatrica+4Kids+Cascais',
    whatsappContext: 'na Clínica 4Kids (Cascais)',
  },
];

export const APPOINTMENT_REASONS: AppointmentReason[] = [
  {
    id: 'rotina',
    label: 'Pediatria / Rotina',
    whatsappPhrase: 'para uma consulta de pediatria e vigilância infantil',
  },
  {
    id: 'infeccao',
    label: 'Infeção / Febre',
    whatsappPhrase: 'para avaliação em infectologia pediátrica (infeções ou febre)',
  },
  {
    id: 'vacinacao',
    label: 'Vacinação / Prevenção',
    whatsappPhrase: 'para orientação sobre vacinação e prevenção infantil',
  },
  {
    id: 'retorno',
    label: 'Seguimento / Dúvida',
    whatsappPhrase: 'para consulta de seguimento ou esclarecimento clínico',
  },
];

export const CARE_AREAS: CareArea[] = [
  {
    number: '01.',
    title: 'Pediatria Geral e Vigilância Infantil',
    description:
      'Acompanhamento regular do crescimento, nutrição e marcos do desenvolvimento do recém-nascido à adolescência.',
  },
  {
    number: '02.',
    title: 'Infectologia Pediátrica Especializada',
    description:
      'Avaliação diagnóstica e seguimento clínico de infecções respiratórias, febres prolongadas e quadros infecciosos recorrentes.',
  },
  {
    number: '03.',
    title: 'Prevenção, Vacinação e Acolhimento',
    description:
      'Orientação baseada em evidência científica para apoiar pais e cuidadores com tranquilidade e clareza em cada etapa.',
  },
];

export const ACADEMIC_CREDENTIALS: AcademicCredential[] = [
  {
    id: 'ebmsp',
    stage: 'Docência & Doutoramento',
    title: 'Doutora e Professora Adjunta',
    institution: 'Escola Bahiana de Medicina',
  },
  {
    id: 'unifesp',
    stage: 'Mestrado',
    title: 'Mestre',
    institution: 'Universidade Federal de São Paulo (UNIFESP)',
  },
  {
    id: 'usp',
    stage: 'Especialização Hospitalar',
    title: 'Residência Médica',
    institution: 'USP Ribeirão Preto',
  },
  {
    id: 'ufba',
    stage: 'Formação Base',
    title: 'Graduação',
    institution: 'Universidade Federal da Bahia (UFBA)',
  },
  {
    id: 'nova',
    stage: 'Equivalência em Portugal',
    title: 'Revalidação em Portugal',
    institution: 'Universidade Nova de Lisboa',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'agendamento',
    question: 'Como posso agendar uma consulta rapidamente?',
    answer:
      'Pode selecionar a clínica e o motivo da consulta no assistente acima e tocar em "Agendar Consulta pelo WhatsApp", ou contactar diretamente através do telemóvel +351 911 526 980 e do e-mail ledaluciamf@gmail.com.',
  },
  {
    id: 'especialidade',
    question: 'Quando devo procurar uma Infectologista Pediátrica?',
    answer:
      'Além da consulta pediátrica de rotina, a infectologia pediátrica é indicada para crianças com infecções respiratórias ou urinárias recorrentes, febre prolongada, dúvidas sobre vacinação especial ou investigação de quadros infecciosos específicos.',
  },
  {
    id: 'clinicas',
    question: 'Em que locais realiza atendimento presencial?',
    answer:
      'A Dra. Lêda Lúcia atende presencialmente na Clínica Docta (Telheiras, Lisboa) e na Clínica 4Kids (Cascais). Pode consultar a localização exata nos cartões das clínicas com ligação direta ao Google Maps.',
  },
  {
    id: 'contacto-direto',
    question: 'É possível guardar o contacto ou partilhar o cartão com outro familiar?',
    answer:
      'Sim. Pode guardar todos os dados diretamente na agenda do telemóvel através do botão "Guardar contacto" (.vcf), copiar o número ou gerar o QR Code para partilha imediata.',
  },
];

export function buildWhatsAppMessage(
  clinicId: ClinicId,
  reasonId: ReasonId,
  childNote?: string
): string {
  const clinic = CLINIC_LOCATIONS.find((c) => c.id === clinicId);
  const reason = APPOINTMENT_REASONS.find((r) => r.id === reasonId);

  const base = 'Olá, gostaria de agendar uma consulta com a Dra. Lêda Lúcia';
  const clinicPart = clinic ? ` ${clinic.whatsappContext}` : '';
  const reasonPart = reason ? ` ${reason.whatsappPhrase}` : '';
  const cleanedNote = childNote?.trim();
  const notePart = cleanedNote ? ` (Criança / Idade: ${cleanedNote})` : '';

  return `${base}${clinicPart}${reasonPart}${notePart}.`;
}

export function buildWhatsAppUrl(
  clinicId: ClinicId,
  reasonId: ReasonId = 'rotina',
  childNote?: string
): string {
  const message = buildWhatsAppMessage(clinicId, reasonId, childNote);
  return `https://wa.me/${DOCTOR_PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type ShiftPreference = 'indiferente' | 'manha' | 'tarde';

export interface BookingFormData {
  clinicId: ClinicId;
  guardianName: string;
  guardianPhone: string;
  patientName: string;
  patientAge: string;
  reasonId: ReasonId;
  shift: ShiftPreference;
  notes: string;
}

export const SHIFT_PREFERENCES: {id: ShiftPreference; label: string}[] = [
  {id: 'indiferente', label: 'Indiferente'},
  {id: 'manha', label: 'Manhã'},
  {id: 'tarde', label: 'Tarde'},
];

export function buildDetailedWhatsAppMessage(data: BookingFormData): string {
  const clinic = CLINIC_LOCATIONS.find((c) => c.id === data.clinicId);
  const reason = APPOINTMENT_REASONS.find((r) => r.id === data.reasonId);
  const shiftLabel = SHIFT_PREFERENCES.find((s) => s.id === data.shift)?.label ?? 'Indiferente';

  const clinicClause = clinic ? ` ${clinic.whatsappContext}` : '';
  const lines = [
    `Olá, Dra. Lêda Lúcia. Gostaria de solicitar agendamento de consulta${clinicClause}.`,
    '',
    '*Dados do Responsável:*',
    `• Nome: ${data.guardianName.trim()}`,
    `• Contacto: ${data.guardianPhone.trim()}`,
    '',
    '*Dados do Paciente:*',
    `• Criança: ${data.patientName.trim()}`,
    `• Idade: ${data.patientAge.trim()}`,
    '',
    '*Detalhes da Consulta:*',
    `• Motivo: ${reason ? reason.label : 'Consulta Pediátrica'}`,
    `• Preferência de turno: ${shiftLabel}`,
  ];

  if (data.notes.trim()) {
    lines.push(`• Observações: ${data.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildDetailedWhatsAppUrl(data: BookingFormData): string {
  const message = buildDetailedWhatsAppMessage(data);
  return `https://wa.me/${DOCTOR_PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function generateVCardContent(): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Lúcia;Dra. Lêda;;;',
    'FN:Dra. Lêda Lúcia',
    'TITLE:Pediatra & Infectologista Pediátrica',
    `TEL;TYPE=CELL,VOICE:${DOCTOR_PROFILE.phoneDisplay.replace(/\s+/g, '')}`,
    `EMAIL;TYPE=INTERNET:${DOCTOR_PROFILE.email}`,
    'ADR;TYPE=WORK:;;Clínica Docta - Telheiras;Lisboa;;;Portugal',
    'ADR;TYPE=WORK:;;Clínica 4Kids;Cascais;;;Portugal',
    'NOTE:Cuidado pediátrico e especializado em infecções infantis — Lisboa e Cascais.',
    'END:VCARD',
  ].join('\r\n');
}
