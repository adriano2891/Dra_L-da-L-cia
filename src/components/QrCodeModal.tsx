import {useEffect, useState} from 'react';
import QRCode from 'qrcode';
import {Check, Copy, Download, Printer, X} from 'lucide-react';
import {DOCTOR_PROFILE, buildWhatsAppUrl} from '../data/doctorProfile';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type QrTarget = 'card' | 'whatsapp';

export function QrCodeModal({isOpen, onClose}: QrCodeModalProps) {
  const [qrTarget, setQrTarget] = useState<QrTarget>('card');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrSvg, setQrSvg] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const targetUrl =
    qrTarget === 'card'
      ? typeof window !== 'undefined'
        ? window.location.href
        : ''
      : buildWhatsAppUrl('rotina');

  useEffect(() => {
    if (!isOpen || !targetUrl) return;

    let cancelled = false;

    const generateCodes = async () => {
      try {
        const [pngUrl, svgMarkup] = await Promise.all([
          QRCode.toDataURL(targetUrl, {
            width: 640,
            margin: 2,
            color: {
              dark: '#1E293B',
              light: '#FFFFFF',
            },
            errorCorrectionLevel: 'H',
          }),
          QRCode.toString(targetUrl, {
            type: 'svg',
            margin: 2,
            color: {
              dark: '#1E293B',
              light: '#FFFFFF',
            },
            errorCorrectionLevel: 'H',
          }),
        ]);

        if (!cancelled) {
          setQrDataUrl(pngUrl);
          setQrSvg(svgMarkup);
        }
      } catch {
        // Silently guard QR rendering failure
      }
    };

    generateCodes();

    return () => {
      cancelled = true;
    };
  }, [isOpen, targetUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download =
      qrTarget === 'card'
        ? 'QR_Cartao_Dra_Leda_Lucia.png'
        : 'QR_WhatsApp_Dra_Leda_Lucia.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSvg = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      qrTarget === 'card'
        ? 'QR_Cartao_Dra_Leda_Lucia.svg'
        : 'QR_WhatsApp_Dra_Leda_Lucia.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyTargetUrl = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  const handlePrintCard = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1E293B]/55 backdrop-blur-xs sm:items-center sm:p-4 print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="w-full max-h-[92dvh] overflow-y-auto rounded-t-3xl border border-[#EFE3E5] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:max-w-md sm:rounded-3xl sm:p-6 print:max-h-none print:max-w-sm print:overflow-visible print:border-[#D9B8BE] print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex justify-center sm:hidden print:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-[#EFE3E5]" />
        </div>

        <div className="mb-4 flex items-start justify-between gap-4 print:hidden">
          <div>
            <h2 id="qr-modal-title" className="font-serif text-xl font-semibold text-[#1E293B]">
              Cartão QR Code para Divulgação
            </h2>
            <p className="mt-0.5 text-xs text-[#5A6577]">
              Pronto para leitura imediata, receção de clínica ou impressão.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de QR Code"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#EFE3E5] text-[#5A6577] transition-colors hover:bg-[#FDF9F8] hover:text-[#1E293B] focus-visible:outline-2 focus-visible:outline-[#B86B77]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Target Switcher */}
        <div
          role="group"
          aria-label="Destino do QR Code"
          className="mb-5 grid grid-cols-2 gap-1 rounded-xl border border-[#EFE3E5] bg-[#FDF9F8] p-1 print:hidden"
        >
          <button
            type="button"
            onClick={() => setQrTarget('card')}
            className={`min-h-[44px] rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap truncate sm:px-3 sm:text-xs focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
              qrTarget === 'card'
                ? 'border border-[#EFE3E5] bg-white text-[#1E293B] shadow-xs'
                : 'text-[#5A6577] hover:text-[#1E293B]'
            }`}
          >
            Cartão Digital Completo
          </button>
          <button
            type="button"
            onClick={() => setQrTarget('whatsapp')}
            className={`min-h-[44px] rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap truncate sm:px-3 sm:text-xs focus-visible:outline-2 focus-visible:outline-[#B86B77] ${
              qrTarget === 'whatsapp'
                ? 'border border-[#EFE3E5] bg-white text-[#229A5E] shadow-xs'
                : 'text-[#5A6577] hover:text-[#1E293B]'
            }`}
          >
            WhatsApp Direto
          </button>
        </div>

        {/* Printable Commercial Card Preview */}
        <div className="rounded-2xl border border-[#EFE3E5] bg-[#FDF9F8] p-4 text-center sm:p-5">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[#B86B77]">
            {DOCTOR_PROFILE.specialtyKicker}
          </p>
          <h3 className="mt-1 font-serif text-xl font-bold text-[#1E293B]">
            {DOCTOR_PROFILE.name}
          </h3>
          <p className="mt-0.5 text-xs text-[#5A6577]">
            Clínica Docta (Telheiras, Lisboa) · Clínica 4Kids (Cascais)
          </p>

          <div className="mx-auto my-4 flex h-40 w-40 items-center justify-center rounded-2xl border border-[#EFE3E5] bg-white p-3 sm:h-48 sm:w-48">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR Code para ${qrTarget === 'card' ? 'o cartão digital' : 'o WhatsApp'} da Dra. Lêda Lúcia`}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-xs text-[#5A6577]">A gerar QR Code...</span>
            )}
          </div>

          <p className="break-words text-xs font-semibold text-[#1E293B] tabular-nums">
            {DOCTOR_PROFILE.phoneDisplay} · {DOCTOR_PROFILE.email}
          </p>
          <p className="mt-1 text-[11px] text-[#5A6577]">
            {qrTarget === 'card'
              ? 'Aponte a câmara para abrir o cartão e agendar consulta'
              : 'Aponte a câmara para agendar na Clínica Docta via WhatsApp'}
          </p>
        </div>

        {/* Export & Print Controls */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 print:hidden">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#B86B77] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A15965] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            Descarregar PNG
          </button>

          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#EFE3E5] bg-white px-3 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:bg-[#FDF9F8] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
          >
            <Download className="h-4 w-4 text-[#B86B77] shrink-0" aria-hidden="true" />
            Exportar SVG
          </button>

          <button
            type="button"
            onClick={handleCopyTargetUrl}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#EFE3E5] bg-white px-3 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:bg-[#FDF9F8] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
          >
            {copiedUrl ? (
              <Check className="h-4 w-4 text-[#229A5E] shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-[#B86B77] shrink-0" aria-hidden="true" />
            )}
            {copiedUrl ? 'Link copiado' : 'Copiar endereço'}
          </button>

          <button
            type="button"
            onClick={handlePrintCard}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#EFE3E5] bg-white px-3 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:bg-[#FDF9F8] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B86B77]"
          >
            <Printer className="h-4 w-4 text-[#B86B77] shrink-0" aria-hidden="true" />
            Imprimir Cartão
          </button>
        </div>
      </div>
    </div>
  );
}
