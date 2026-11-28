import {useState} from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Share2,
} from 'lucide-react';
import {ClinicBookingModal} from './components/ClinicBookingModal';
import {FaqAccordion} from './components/FaqAccordion';
import {QrCodeModal} from './components/QrCodeModal';
import {
  ACADEMIC_CREDENTIALS,
  APPOINTMENT_REASONS,
  buildWhatsAppMessage,
  CARE_AREAS,
  CLINIC_LOCATIONS,
  ClinicId,
  DOCTOR_PROFILE,
  generateVCardContent,
  ReasonId,
} from './data/doctorProfile';

export default function App() {
  const [selectedClinic, setSelectedClinic] = useState<ClinicId>('any');
  const [selectedReason, setSelectedReason] = useState<ReasonId>('rotina');
  const [childNote, setChildNote] = useState('');
  const [portraitError, setPortraitError] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'copied' | 'shared'>('idle');
  const [vcardSaved, setVcardSaved] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [bookingClinic, setBookingClinic] = useState<ClinicId | null>(null);

  const whatsappPreview = buildWhatsAppMessage(selectedClinic, selectedReason, childNote);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(DOCTOR_PROFILE.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleDownloadVCard = () => {
    const vcard = generateVCardContent();
    const blob = new Blob([vcard], {type: 'text/vcard;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Dra_Leda_Lucia.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setVcardSaved(true);
    window.setTimeout(() => setVcardSaved(false), 2500);
  };

  const handleShareProfile = async () => {
    const shareData = {
      title: `${DOCTOR_PROFILE.name} | ${DOCTOR_PROFILE.specialty}`,
      text: DOCTOR_PROFILE.bio,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShareFeedback('shared');
        window.setTimeout(() => setShareFeedback('idle'), 2200);
        return;
      } catch {
        // User dismissed native share sheet or iframe blocked it
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('copied');
      window.setTimeout(() => setShareFeedback('idle'), 2200);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F7EAEB_0%,#FDF9F8_34%,#FDF9F8_100%)] text-[#1E293B]">
      {/* 3-Zone Top Bar */}
      <header className="border-b border-[#EFE3E5]/90 bg-[#FDF9F8]/90 backdrop-blur-sm print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="font-serif text-lg font-bold tracking-tight text-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86B77]"
          >
            {DOCTOR_PROFILE.name}
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 text-sm font-medium text-[#5A6577] md:flex"
          >
            <a
              href="#clinicas"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E293B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86B77]"
            >
              Clínicas
            </a>
            <a
              href="#atendimento"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E293B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86B77]"
            >
              Atendimento
            </a>
            <a
              href="#formacao"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E293B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86B77]"
            >
              Formação
            </a>
            <a
              href="#duvidas"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E293B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86B77]"
            >
              Dúvidas
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setBookingClinic(selectedClinic)}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#229A5E] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1C824F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A5E]"
          >
            Agendar Consulta
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="mx-auto max-w-5xl px-4 py-6 pb-24 sm:px-6 sm:py-10 md:pb-12 print:hidden"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[410px_1fr] lg:gap-10">
          {/* Left Column: High-Conversion Digital Business Card */}
          <section
            aria-label="Cartão digital de apresentação e marcação"
            className="mx-auto w-full max-w-[440px] rounded-[28px] border border-[#EFE3E5] bg-white p-6 text-center shadow-[0_16px_40px_rgba(184,107,119,0.12)] sm:p-7 lg:sticky lg:top-6 lg:max-w-none"
          >
            {/* Portrait Frame */}
            <div className="mx-auto mb-4 aspect-square h-36 w-36 shrink-0 rounded-full bg-gradient-to-br from-[#B86B77] to-[#E3A5AE] p-[3px] shadow-[0_6px_18px_rgba(184,107,119,0.18)]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#F7EAEB]">
                {!portraitError ? (
                  <img
                    src={DOCTOR_PROFILE.portraitPath}
                    alt="Dra. Lêda Lúcia, Pediatra e Infectologista Pediátrica"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="block h-full w-full rounded-full object-cover object-top"
                  />
                ) : (
                  <div
                    aria-label="Iniciais Dra. Lêda Lúcia"
                    className="flex h-full w-full items-center justify-center font-serif text-3xl font-bold text-[#B86B77]"
                  >
                    {DOCTOR_PROFILE.shortInitials}
                  </div>
                )}
              </div>
            </div>

            {/* Editorial Specialty Kicker */}
            <p className="mb-1.5 text-xs font-semibold tracking-[0.06em] text-[#B86B77]">
              {DOCTOR_PROFILE.specialtyKicker}
            </p>

            <h1 className="mb-2 font-serif text-[28px] font-bold leading-tight text-[#1E293B] text-balance sm:text-[30px]">
              {DOCTOR_PROFILE.name}
            </h1>

            <p className="mx-auto mb-5 max-w-[34ch] text-[14.5px] leading-relaxed text-[#5A6577]">
              {DOCTOR_PROFILE.bio}
            </p>

            {/* Quick WhatsApp Qualification Assistant */}
            <div className="mb-4 space-y-3 rounded-2xl border border-[#EFE3E5] bg-[#FDF9F8] p-4 text-left">
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  1. Escolha a clínica
                </span>
                <div
                  role="group"
                  aria-label="Selecionar clínica para agendamento"
                  className="grid grid-cols-3 gap-1 rounded-xl border border-[#EFE3E5] bg-white p-1"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedClinic('any')}
                    className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                      selectedClinic === 'any'
                        ? 'bg-[#F7EAEB] text-[#B86B77]'
                        : 'text-[#5A6577] hover:text-[#1E293B]'
                    }`}
                  >
                    Qualquer
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedClinic('docta')}
                    className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                      selectedClinic === 'docta'
                        ? 'bg-[#F7EAEB] text-[#B86B77]'
                        : 'text-[#5A6577] hover:text-[#1E293B]'
                    }`}
                  >
                    Lisboa · Docta
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedClinic('4kids')}
                    className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                      selectedClinic === '4kids'
                        ? 'bg-[#F7EAEB] text-[#B86B77]'
                        : 'text-[#5A6577] hover:text-[#1E293B]'
                    }`}
                  >
                    Cascais · 4Kids
                  </button>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  2. Motivo da consulta
                </span>
                <div
                  role="group"
                  aria-label="Selecionar motivo da consulta"
                  className="grid grid-cols-2 gap-1.5"
                >
                  {APPOINTMENT_REASONS.map((reason) => {
                    const active = selectedReason === reason.id;
                    return (
                      <button
                        key={reason.id}
                        type="button"
                        onClick={() => setSelectedReason(reason.id)}
                        className={`min-h-[40px] rounded-xl border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors duration-150 truncate focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                          active
                            ? 'border-[#B86B77] bg-white text-[#B86B77]'
                            : 'border-[#EFE3E5] bg-white text-[#5A6577] hover:border-[#D9B8BE] hover:text-[#1E293B]'
                        }`}
                      >
                        {reason.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="child-note-input"
                  className="mb-1 block text-xs font-semibold text-[#1E293B]"
                >
                  3. Nome ou idade da criança (opcional)
                </label>
                <input
                  id="child-note-input"
                  type="text"
                  maxLength={50}
                  value={childNote}
                  onChange={(e) => setChildNote(e.target.value)}
                  placeholder="Ex.: Maria, 3 anos"
                  className="min-h-[40px] w-full rounded-xl border border-[#EFE3E5] bg-white px-3 py-2 text-xs text-[#1E293B] placeholder:text-[#8A94A6] focus:border-[#B86B77] focus:outline-none"
                />
              </div>

              <p className="border-t border-[#EFE3E5] pt-2.5 text-[11px] leading-relaxed text-[#5A6577]">
                <span className="font-semibold text-[#1E293B]">Pré-visualização: </span>
                &ldquo;{whatsappPreview}&rdquo;
              </p>
            </div>

            {/* Primary WhatsApp CTA */}
            <button
              type="button"
              onClick={() => setBookingClinic(selectedClinic)}
              className="mb-3.5 flex min-h-[58px] w-full flex-col items-center justify-center rounded-2xl bg-[#229A5E] px-5 py-3.5 text-white shadow-[0_8px_20px_rgba(34,154,94,0.24)] transition-all duration-150 hover:bg-[#1C824F] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A5E]"
            >
              <span className="flex items-center gap-2 text-[15px] font-bold whitespace-nowrap">
                <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                Agendar Consulta pelo WhatsApp
              </span>
              <span className="mt-0.5 text-xs font-normal text-white/90 tabular-nums">
                {DOCTOR_PROFILE.phoneDisplay} · Tlm e WhatsApp
              </span>
            </button>

            {/* Commercial Sharing & Contact Utilities */}
            <div className="grid grid-cols-2 gap-2 border-t border-[#EFE3E5] pt-4 text-xs font-semibold text-[#5A6577]">
              <button
                type="button"
                onClick={() => setIsQrOpen(true)}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#FDF9F8] px-2.5 py-2 text-[#1E293B] transition-colors duration-150 hover:bg-[#F7EAEB] hover:text-[#B86B77] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
              >
                <QrCode className="h-3.5 w-3.5 text-[#B86B77] shrink-0" aria-hidden="true" />
                <span>QR Code</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadVCard}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#FDF9F8] px-2.5 py-2 transition-colors duration-150 hover:bg-[#F7EAEB] hover:text-[#1E293B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
              >
                {vcardSaved ? (
                  <Check className="h-3.5 w-3.5 text-[#229A5E] shrink-0" aria-hidden="true" />
                ) : (
                  <Download className="h-3.5 w-3.5 text-[#B86B77] shrink-0" aria-hidden="true" />
                )}
                <span>{vcardSaved ? 'Guardado (.vcf)' : 'Guardar contacto'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#FDF9F8] px-2.5 py-2 transition-colors duration-150 hover:bg-[#F7EAEB] hover:text-[#1E293B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
              >
                {copiedPhone ? (
                  <Check className="h-3.5 w-3.5 text-[#229A5E] shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#B86B77] shrink-0" aria-hidden="true" />
                )}
                <span>{copiedPhone ? 'Número copiado' : 'Copiar número'}</span>
              </button>

              <button
                type="button"
                onClick={handleShareProfile}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#FDF9F8] px-2.5 py-2 transition-colors duration-150 hover:bg-[#F7EAEB] hover:text-[#1E293B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
              >
                {shareFeedback !== 'idle' ? (
                  <Check className="h-3.5 w-3.5 text-[#229A5E] shrink-0" aria-hidden="true" />
                ) : (
                  <Share2 className="h-3.5 w-3.5 text-[#B86B77] shrink-0" aria-hidden="true" />
                )}
                <span>
                  {shareFeedback === 'copied'
                    ? 'Link copiado'
                    : shareFeedback === 'shared'
                      ? 'Partilhado'
                      : 'Partilhar cartão'}
                </span>
              </button>
            </div>
          </section>

          {/* Right Column: Commercial Authority, Clinics, Timeline & FAQ */}
          <div className="mx-auto w-full max-w-[440px] space-y-8 lg:max-w-none">
            {/* Section 1: Locais de Atendimento */}
            <section id="clinicas" aria-labelledby="heading-clinicas">
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2
                  id="heading-clinicas"
                  className="font-serif text-xl font-semibold text-[#1E293B]"
                >
                  Locais de Atendimento
                </h2>
                <span className="text-xs font-medium text-[#5A6577]">Lisboa · Cascais</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CLINIC_LOCATIONS.map((clinic) => {
                  const isSelected = selectedClinic === clinic.id;
                  return (
                    <div
                      key={clinic.id}
                      className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#B86B77] bg-white shadow-[0_8px_24px_rgba(184,107,119,0.10)]'
                          : 'border-[#EFE3E5] bg-white hover:border-[#D9B8BE]'
                      }`}
                    >
                      <div>
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <h3 className="font-serif text-lg font-semibold text-[#B86B77]">
                            {clinic.name}
                          </h3>
                          <MapPin className="h-4 w-4 text-[#B86B77] shrink-0" aria-hidden="true" />
                        </div>
                        <p className="text-sm font-medium text-[#1E293B]">{clinic.city}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5A6577]">
                          {clinic.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EFE3E5] pt-3">
                        <a
                          href={clinic.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#1E293B] transition-colors duration-150 hover:text-[#B86B77] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
                        >
                          <span>Abrir no mapa</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedClinic(clinic.id);
                            setBookingClinic(clinic.id);
                          }}
                          className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                            isSelected
                              ? 'bg-[#B86B77] text-white hover:bg-[#A15965]'
                              : 'bg-[#FDF9F8] text-[#1E293B] border border-[#EFE3E5] hover:bg-[#F7EAEB] hover:border-[#D9B8BE] hover:text-[#B86B77]'
                          }`}
                        >
                          Agendar aqui
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Section 2: Áreas de Acompanhamento */}
            <section
              id="atendimento"
              aria-labelledby="heading-atendimento"
              className="rounded-3xl border border-[#EFE3E5] bg-white p-6 sm:p-7"
            >
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h2
                    id="heading-atendimento"
                    className="font-serif text-xl font-semibold text-[#1E293B]"
                  >
                    Acompanhamento Clínico
                  </h2>
                  <p className="mt-1 text-sm text-[#5A6577]">
                    Consulta presencial com atenção individualizada à criança e à família.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingClinic(selectedClinic)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-[#EFE3E5] bg-[#FDF9F8] px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#229A5E] hover:text-[#229A5E] whitespace-nowrap sm:self-auto focus-visible:outline-2 focus-visible:outline-[#229A5E]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#229A5E] shrink-0" aria-hidden="true" />
                  Marcar consulta
                </button>
              </div>

              <div className="divide-y divide-[#EFE3E5]">
                {CARE_AREAS.map((area) => (
                  <div key={area.number} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-sm font-semibold text-[#B86B77] tabular-nums shrink-0">
                        {area.number}
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold text-[#1E293B]">{area.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#5A6577]">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Linha do Tempo Académica */}
            <section
              id="formacao"
              aria-labelledby="heading-formacao"
              className="rounded-3xl border border-[#EFE3E5] bg-white p-6 sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2
                    id="heading-formacao"
                    className="font-serif text-xl font-semibold text-[#1E293B]"
                  >
                    Formação Académica
                  </h2>
                  <p className="mt-1 text-sm text-[#5A6577]">
                    Percurso clínico e académico reconhecido no Brasil e em Portugal.
                  </p>
                </div>
                <GraduationCap
                  className="h-5 w-5 text-[#B86B77] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <ol className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-[#EFE3E5]">
                {ACADEMIC_CREDENTIALS.map((credential) => (
                  <li key={credential.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#B86B77] bg-white"
                    />
                    <span className="block text-[11px] font-semibold tracking-[0.04em] text-[#B86B77]">
                      {credential.stage}
                    </span>
                    <div className="mt-0.5 flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="text-[15px] font-semibold text-[#1E293B]">
                        {credential.title}
                      </span>
                      <span className="text-sm text-[#5A6577] sm:text-right">
                        {credential.institution}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 4: Perguntas Frequentes dos Pais */}
            <section
              id="duvidas"
              aria-labelledby="heading-duvidas"
              className="rounded-3xl border border-[#EFE3E5] bg-white p-6 sm:p-7"
            >
              <h2
                id="heading-duvidas"
                className="mb-1 font-serif text-xl font-semibold text-[#1E293B]"
              >
                Dúvidas Frequentes dos Pais
              </h2>
              <p className="mb-4 text-sm text-[#5A6577]">
                Esclarecimentos rápidos sobre consultas, especialidade e locais de atendimento.
              </p>

              <FaqAccordion />
            </section>
          </div>
        </div>
      </main>

      {/* Structured Clinic Directory Footer */}
      <footer
        id="contacto"
        className="mt-8 border-t border-[#EFE3E5] bg-white pt-10 pb-28 text-left text-xs text-[#5A6577] md:pb-10 print:hidden"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.05fr_1fr_1fr] md:gap-8">
            {/* Column 1: Doctor Identity & Direct Contact */}
            <div className="flex flex-col justify-between space-y-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.06em] text-[#B86B77]">
                  {DOCTOR_PROFILE.specialtyKicker}
                </p>
                <h2 className="mt-1 font-serif text-lg font-semibold text-[#1E293B]">
                  {DOCTOR_PROFILE.fullName}
                </h2>
                <p className="mt-2 max-w-[34ch] text-xs leading-relaxed text-[#5A6577]">
                  {DOCTOR_PROFILE.bio}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-[#EFE3E5] pt-4">
                <div>
                  <span className="block text-[11px] font-semibold text-[#1E293B]">
                    Contacto direto
                  </span>
                  <a
                    href={DOCTOR_PROFILE.phoneHref}
                    className="mt-0.5 inline-block text-sm font-semibold text-[#1E293B] tabular-nums transition-colors hover:text-[#B86B77]"
                  >
                    {DOCTOR_PROFILE.phoneDisplay}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${DOCTOR_PROFILE.email}`}
                    className="inline-block text-xs font-medium text-[#5A6577] transition-colors hover:text-[#B86B77]"
                  >
                    {DOCTOR_PROFILE.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Columns 2 & 3: Clinic Contact Cards */}
            {CLINIC_LOCATIONS.map((clinic) => (
              <div
                key={clinic.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EFE3E5] bg-[#FDF9F8] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#EFE3E5] pb-2.5">
                    <h3 className="font-serif text-base font-semibold text-[#1E293B]">
                      {clinic.companyName}
                    </h3>
                    <span className="text-[11px] font-semibold text-[#B86B77] shrink-0">
                      {clinic.region}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold text-[#1E293B]">
                      Endereço
                    </span>
                    <address className="mt-0.5 not-italic leading-relaxed text-[#5A6577] tabular-nums">
                      {clinic.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold text-[#1E293B]">
                      Telefones
                    </span>
                    <ul className="mt-1 space-y-1">
                      {clinic.phones.map((phone) => (
                        <li key={phone}>
                          <a
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E293B] tabular-nums transition-colors hover:text-[#B86B77]"
                          >
                            <span>{phone}</span>
                            {phone === DOCTOR_PROFILE.phoneDisplay && (
                              <span className="text-[11px] font-normal text-[#5A6577]">
                                · Direto
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE3E5] pt-3">
                  <a
                    href={clinic.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#B86B77] transition-colors hover:text-[#96505B]"
                  >
                    <span>{clinic.websiteDisplay}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={clinic.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#1E293B] transition-colors hover:text-[#B86B77]"
                  >
                    <span>Ver mapa</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#EFE3E5] pt-5 text-[11px] text-[#5A6577] sm:flex-row">
            <p>
              {DOCTOR_PROFILE.fullName} · {DOCTOR_PROFILE.specialty}
            </p>
            <a
              href="#top"
              className="font-semibold text-[#1E293B] transition-colors hover:text-[#B86B77]"
            >
              Voltar ao topo
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Conversion Bar (< 15% viewport height) */}
      {!isQrOpen && !bookingClinic && (
        <div
          aria-label="Ações rápidas de agendamento"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EFE3E5] bg-white/95 px-3 py-2 backdrop-blur-md md:hidden print:hidden"
        >
          <div className="mx-auto flex max-w-[440px] items-center gap-2">
            <button
              type="button"
              onClick={() => setBookingClinic(selectedClinic)}
              className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#229A5E] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1C824F] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A5E]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Agendar pelo WhatsApp
            </button>
            <a
              href={DOCTOR_PROFILE.phoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#EFE3E5] bg-[#FDF9F8] px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#D9B8BE] whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-[#B86B77] shrink-0" aria-hidden="true" />
              Ligar
            </a>
          </div>
        </div>
      )}

      {/* Commercial QR Code Modal */}
      <QrCodeModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />

      {/* Clinic Appointment Form Modal */}
      <ClinicBookingModal
        clinicId={bookingClinic}
        initialReason={selectedReason}
        initialChildNote={childNote}
        onClose={() => setBookingClinic(null)}
        onClinicChange={(id) => {
          setBookingClinic(id);
          setSelectedClinic(id);
        }}
      />
    </div>
  );
}
