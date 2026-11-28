import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, MapPin, MessageCircle, X} from 'lucide-react';
import {
  APPOINTMENT_REASONS,
  BookingFormData,
  buildDetailedWhatsAppUrl,
  CLINIC_LOCATIONS,
  ClinicId,
  DOCTOR_PROFILE,
  ReasonId,
  SHIFT_PREFERENCES,
  ShiftPreference,
} from '../data/doctorProfile';

interface ClinicBookingModalProps {
  clinicId: ClinicId | null;
  initialReason: ReasonId;
  initialChildNote?: string;
  onClose: () => void;
  onClinicChange: (clinicId: ClinicId) => void;
}

interface FormErrors {
  guardianName?: string;
  guardianPhone?: string;
  patientName?: string;
  patientAge?: string;
}

export function ClinicBookingModal({
  clinicId,
  initialReason,
  initialChildNote,
  onClose,
  onClinicChange,
}: ClinicBookingModalProps) {
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [reasonId, setReasonId] = useState<ReasonId>(initialReason);
  const [shift, setShift] = useState<ShiftPreference>('indiferente');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (clinicId) {
      setReasonId(initialReason);
      if (initialChildNote?.trim()) {
        const parts = initialChildNote.split(',').map((p) => p.trim());
        if (parts[0] && !patientName) {
          setPatientName(parts[0]);
        }
        if (parts[1] && !patientAge) {
          setPatientAge(parts[1]);
        }
      }
      setErrors({});
      setSubmittedUrl(null);
    }
  }, [clinicId, initialReason, initialChildNote]);

  useEffect(() => {
    if (!clinicId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [clinicId, onClose]);

  if (!clinicId) return null;

  const activeClinic = CLINIC_LOCATIONS.find((c) => c.id === clinicId);

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};

    if (guardianName.trim().length < 2) {
      nextErrors.guardianName = 'Indique o nome completo do responsável.';
    }

    const digits = guardianPhone.replace(/\D/g, '');
    if (digits.length < 9) {
      nextErrors.guardianPhone = 'Indique um contacto telefónico válido (mín. 9 dígitos).';
    }

    if (patientName.trim().length < 2) {
      nextErrors.patientName = 'Indique o nome da criança.';
    }

    if (!patientAge.trim()) {
      nextErrors.patientAge = 'Indique a idade (ex.: 4 anos ou 8 meses).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;

    const payload: BookingFormData = {
      clinicId,
      guardianName,
      guardianPhone,
      patientName,
      patientAge,
      reasonId,
      shift,
      notes,
    };

    const targetUrl = buildDetailedWhatsAppUrl(payload);
    setSubmittedUrl(targetUrl);

    const anchor = document.createElement('a');
    anchor.href = targetUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1E293B]/55 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-h-[92dvh] overflow-y-auto rounded-t-3xl border border-[#EFE3E5] bg-white shadow-2xl sm:max-w-lg sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Sheet Handle */}
        <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-[#EFE3E5]" />
        </div>

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#EFE3E5] bg-white/95 px-5 py-4 backdrop-blur-sm sm:px-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.06em] text-[#B86B77]">
              Pré-agendamento · {DOCTOR_PROFILE.name}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-0.5 font-serif text-xl font-semibold text-[#1E293B]"
            >
              {activeClinic ? `Agendar na ${activeClinic.name}` : 'Agendar Consulta'}
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#5A6577]">
              <MapPin className="h-3.5 w-3.5 text-[#B86B77] shrink-0" aria-hidden="true" />
              <span>{activeClinic ? activeClinic.city : 'Lisboa · Cascais'}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário de agendamento"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#EFE3E5] text-[#5A6577] transition-colors hover:bg-[#FDF9F8] hover:text-[#1E293B] focus-visible:outline-2 focus-visible:outline-[#B86B77]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6"
        >
          {/* Clinic Switcher */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
              Local de atendimento
            </span>
            <div
              role="group"
              aria-label="Alterar clínica"
              className="grid grid-cols-1 gap-1 rounded-xl border border-[#EFE3E5] bg-[#FDF9F8] p-1 min-[360px]:grid-cols-3"
            >
              <button
                type="button"
                onClick={() => onClinicChange('any')}
                className={`min-h-[44px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                  clinicId === 'any'
                    ? 'border border-[#EFE3E5] bg-white text-[#B86B77] shadow-xs'
                    : 'text-[#5A6577] hover:text-[#1E293B]'
                }`}
              >
                Qualquer
              </button>
              {CLINIC_LOCATIONS.map((loc) => {
                const selected = loc.id === clinicId;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onClinicChange(loc.id)}
                    className={`min-h-[44px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                      selected
                        ? 'border border-[#EFE3E5] bg-white text-[#B86B77] shadow-xs'
                        : 'text-[#5A6577] hover:text-[#1E293B]'
                    }`}
                  >
                    {loc.region} · {loc.id === 'docta' ? 'Docta' : '4Kids'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guardian Section */}
          <div className="space-y-3 border-t border-[#EFE3E5] pt-4">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B86B77]">
              Dados do Responsável
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-guardian-name"
                  className="mb-1 block text-xs font-semibold text-[#1E293B]"
                >
                  Nome do responsável *
                </label>
                <input
                  id="booking-guardian-name"
                  type="text"
                  required
                  value={guardianName}
                  onChange={(e) => {
                    setGuardianName(e.target.value);
                    if (errors.guardianName) setErrors((prev) => ({...prev, guardianName: undefined}));
                  }}
                  placeholder="Ex.: Ana Ferreira"
                  className={`min-h-[44px] w-full rounded-xl border bg-[#FDF9F8] px-3.5 py-2 text-[16px] text-[#1E293B] placeholder:text-[#8A94A6] focus:bg-white focus:outline-none sm:text-sm ${
                    errors.guardianName
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#EFE3E5] focus:border-[#B86B77]'
                  }`}
                />
                {errors.guardianName && (
                  <p className="mt-1 text-xs text-red-600">{errors.guardianName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-guardian-phone"
                  className="mb-1 block text-xs font-semibold text-[#1E293B]"
                >
                  Telemóvel / WhatsApp *
                </label>
                <input
                  id="booking-guardian-phone"
                  type="tel"
                  required
                  value={guardianPhone}
                  onChange={(e) => {
                    setGuardianPhone(e.target.value);
                    if (errors.guardianPhone)
                      setErrors((prev) => ({...prev, guardianPhone: undefined}));
                  }}
                  placeholder="Ex.: +351 912 345 678"
                  className={`min-h-[44px] w-full rounded-xl border bg-[#FDF9F8] px-3.5 py-2 text-[16px] text-[#1E293B] tabular-nums placeholder:text-[#8A94A6] focus:bg-white focus:outline-none sm:text-sm ${
                    errors.guardianPhone
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#EFE3E5] focus:border-[#B86B77]'
                  }`}
                />
                {errors.guardianPhone && (
                  <p className="mt-1 text-xs text-red-600">{errors.guardianPhone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Patient Section */}
          <div className="space-y-3 border-t border-[#EFE3E5] pt-4">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B86B77]">
              Dados do Paciente
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_160px]">
              <div>
                <label
                  htmlFor="booking-patient-name"
                  className="mb-1 block text-xs font-semibold text-[#1E293B]"
                >
                  Nome da criança *
                </label>
                <input
                  id="booking-patient-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    if (errors.patientName) setErrors((prev) => ({...prev, patientName: undefined}));
                  }}
                  placeholder="Ex.: Maria Ferreira"
                  className={`min-h-[44px] w-full rounded-xl border bg-[#FDF9F8] px-3.5 py-2 text-[16px] text-[#1E293B] placeholder:text-[#8A94A6] focus:bg-white focus:outline-none sm:text-sm ${
                    errors.patientName
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#EFE3E5] focus:border-[#B86B77]'
                  }`}
                />
                {errors.patientName && (
                  <p className="mt-1 text-xs text-red-600">{errors.patientName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-patient-age"
                  className="mb-1 block text-xs font-semibold text-[#1E293B]"
                >
                  Idade *
                </label>
                <input
                  id="booking-patient-age"
                  type="text"
                  required
                  value={patientAge}
                  onChange={(e) => {
                    setPatientAge(e.target.value);
                    if (errors.patientAge) setErrors((prev) => ({...prev, patientAge: undefined}));
                  }}
                  placeholder="Ex.: 3 anos"
                  className={`min-h-[44px] w-full rounded-xl border bg-[#FDF9F8] px-3.5 py-2 text-[16px] text-[#1E293B] placeholder:text-[#8A94A6] focus:bg-white focus:outline-none sm:text-sm ${
                    errors.patientAge
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#EFE3E5] focus:border-[#B86B77]'
                  }`}
                />
                {errors.patientAge && (
                  <p className="mt-1 text-xs text-red-600">{errors.patientAge}</p>
                )}
              </div>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-3 border-t border-[#EFE3E5] pt-4">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#B86B77]">
              Motivo e Preferência
            </h3>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                Motivo principal
              </span>
              <div className="grid grid-cols-1 gap-1.5 min-[360px]:grid-cols-2">
                {APPOINTMENT_REASONS.map((reason) => {
                  const active = reasonId === reason.id;
                  return (
                    <button
                      key={reason.id}
                      type="button"
                      onClick={() => setReasonId(reason.id)}
                      className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors truncate focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                        active
                          ? 'border-[#B86B77] bg-[#F7EAEB] text-[#B86B77]'
                          : 'border-[#EFE3E5] bg-[#FDF9F8] text-[#5A6577] hover:border-[#D9B8BE] hover:text-[#1E293B]'
                      }`}
                    >
                      {reason.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                Preferência de horário
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {SHIFT_PREFERENCES.map((option) => {
                  const active = shift === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setShift(option.id)}
                      className={`min-h-[44px] rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
                        active
                          ? 'border-[#B86B77] bg-[#F7EAEB] text-[#B86B77]'
                          : 'border-[#EFE3E5] bg-[#FDF9F8] text-[#5A6577] hover:border-[#D9B8BE] hover:text-[#1E293B]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="mb-1 block text-xs font-semibold text-[#1E293B]"
              >
                Observações ou sintomas breves (opcional)
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                maxLength={240}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Primeira consulta de acompanhamento, febre há 2 dias, atualização vacinal..."
                className="w-full resize-none rounded-xl border border-[#EFE3E5] bg-[#FDF9F8] px-3.5 py-2.5 text-[16px] text-[#1E293B] placeholder:text-[#8A94A6] focus:border-[#B86B77] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          {submittedUrl && (
            <div className="rounded-2xl border border-[#229A5E]/30 bg-[#229A5E]/8 p-3.5 text-xs text-[#1E293B]">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#229A5E] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Dados preparados para o WhatsApp.</p>
                  <p className="mt-0.5 text-[#5A6577]">
                    Caso não tenha sido redirecionado automaticamente,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#229A5E] underline underline-offset-2"
                    >
                      toque aqui para abrir o WhatsApp
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Submit CTA */}
          <div className="border-t border-[#EFE3E5] pt-4">
            <button
              type="submit"
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#229A5E] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(34,154,94,0.24)] transition-all duration-150 hover:bg-[#1C824F] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A5E]"
            >
              <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              Agendar agora
            </button>
            <p className="mt-2 text-center text-[11px] text-[#5A6577]">
              Será redirecionado para o WhatsApp oficial ({DOCTOR_PROFILE.phoneDisplay}) com os
              dados preenchidos.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
