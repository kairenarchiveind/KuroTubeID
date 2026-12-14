import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EWalletLogo, QrisOfficialBadge } from './EWalletLogos';
import { CoinIcon } from '../icons/KuroIcons';
import { getIntlLocale, useT } from '../../i18n';

interface DynamicQrisGeneratorProps {
  amountCoins: number;
  fiatAmountIdr: number;
  orderNumber: string;
  onPaymentSuccess: (coins: number, fiat: number, orderId: string, provider: string) => void;
  onCancel: () => void;
}

export const DynamicQrisGenerator: React.FC<DynamicQrisGeneratorProps> = React.memo(({
  amountCoins,
  fiatAmountIdr,
  orderNumber,
  onPaymentSuccess,
  onCancel,
}) => {
  const { language, t } = useT();
  const locale = getIntlLocale(language);
  // 15 Minutes Countdown Timer
  const [timeLeft, setTimeLeft] = useState<number>(15 * 60);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const mountedRef = useRef(true);
  const copyTimerRef = useRef<number | null>(null);
  const verifyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      mountedRef.current = false;
      window.clearInterval(interval);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (verifyTimerRef.current !== null) window.clearTimeout(verifyTimerRef.current);
    };
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const handleCopyOrder = useCallback(() => {
    navigator.clipboard?.writeText(orderNumber);
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setCopied(false);
    }, 2000);
  }, [orderNumber]);

  const handleSimulatePayment = useCallback(() => {
    setIsVerifying(true);
    if (verifyTimerRef.current !== null) window.clearTimeout(verifyTimerRef.current);
    verifyTimerRef.current = window.setTimeout(() => {
      if (!mountedRef.current) return;
      setIsVerifying(false);
      onPaymentSuccess(
        amountCoins,
        fiatAmountIdr,
        orderNumber,
        t('Instant QRIS (All E-Wallets)', 'QRIS Instan (Semua E-Wallet)')
      );
    }, 1200);
  }, [amountCoins, fiatAmountIdr, orderNumber, onPaymentSuccess, t]);

  const handleDownloadQR = useCallback(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 400, 400);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('KuroTube QRIS Pay', 200, 40);
      ctx.font = '14px sans-serif';
      ctx.fillText(`Rp ${fiatAmountIdr.toLocaleString(locale)}`, 200, 70);
      ctx.fillText(`Order: ${orderNumber}`, 200, 95);
      ctx.fillRect(80, 120, 240, 240);
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `QRIS-${orderNumber}.png`;
      a.click();
    }
  }, [fiatAmountIdr, orderNumber, locale]);

  return (
    <div className="flex flex-col items-center max-w-sm mx-auto text-slate-100 font-['KuroFont',sans-serif] select-none">
      {/* Dynamic QRIS Paper Card with High-Definition Symmetrical Layout */}
      <div className="w-full bg-white text-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-200/80 relative overflow-hidden">
        {/* Top Header: Official QRIS Ribbon */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
          <QrisOfficialBadge />
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
              NMID
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-700">
              ID102026110901
            </span>
          </div>
        </div>

        {/* Merchant Info */}
        <div className="text-center mb-3">
          <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
            KuroTube Official
          </h3>
          <p className="text-[11px] text-slate-500 font-medium">
            PT Kuro Kreasi Digital • Jakarta, Indonesia
          </p>
        </div>

        {/* Symmetrical High-Definition QR Code Frame */}
        <div className="relative mx-auto w-56 h-56 bg-white p-3 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center shadow-inner group">
          {/* Authentic High-Density SVG QR Matrix */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-slate-900 drop-shadow-xs"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Corner Finder Pattern: Top-Left */}
            <rect x="0" y="0" width="28" height="28" rx="4" />
            <rect x="4" y="4" width="20" height="20" rx="2" fill="white" />
            <rect x="8" y="8" width="12" height="12" rx="2" />

            {/* Corner Finder Pattern: Top-Right */}
            <rect x="72" y="0" width="28" height="28" rx="4" />
            <rect x="76" y="4" width="20" height="20" rx="2" fill="white" />
            <rect x="80" y="8" width="12" height="12" rx="2" />

            {/* Corner Finder Pattern: Bottom-Left */}
            <rect x="0" y="72" width="28" height="28" rx="4" />
            <rect x="4" y="76" width="20" height="20" rx="2" fill="white" />
            <rect x="8" y="80" width="12" height="12" rx="2" />

            {/* Timing Patterns */}
            <rect x="32" y="12" width="4" height="4" />
            <rect x="40" y="12" width="4" height="4" />
            <rect x="48" y="12" width="4" height="4" />
            <rect x="56" y="12" width="4" height="4" />
            <rect x="64" y="12" width="4" height="4" />

            <rect x="12" y="32" width="4" height="4" />
            <rect x="12" y="40" width="4" height="4" />
            <rect x="12" y="48" width="4" height="4" />
            <rect x="12" y="56" width="4" height="4" />
            <rect x="12" y="64" width="4" height="4" />

            {/* Dense Data Dots (Deterministic pattern for amount) */}
            <rect x="32" y="24" width="4" height="4" />
            <rect x="44" y="24" width="4" height="4" />
            <rect x="52" y="24" width="4" height="4" />
            <rect x="64" y="24" width="4" height="4" />

            <rect x="28" y="36" width="4" height="4" />
            <rect x="36" y="36" width="4" height="4" />
            <rect x="48" y="36" width="4" height="4" />
            <rect x="60" y="36" width="4" height="4" />
            <rect x="68" y="36" width="4" height="4" />

            <rect x="24" y="48" width="4" height="4" />
            <rect x="32" y="48" width="4" height="4" />
            <rect x="64" y="48" width="4" height="4" />
            <rect x="72" y="48" width="4" height="4" />

            <rect x="28" y="60" width="4" height="4" />
            <rect x="40" y="60" width="4" height="4" />
            <rect x="52" y="60" width="4" height="4" />
            <rect x="68" y="60" width="4" height="4" />

            <rect x="36" y="72" width="4" height="4" />
            <rect x="48" y="72" width="4" height="4" />
            <rect x="56" y="72" width="4" height="4" />
            <rect x="64" y="72" width="4" height="4" />
            <rect x="76" y="72" width="4" height="4" />
            <rect x="84" y="72" width="4" height="4" />

            <rect x="36" y="84" width="4" height="4" />
            <rect x="44" y="84" width="4" height="4" />
            <rect x="56" y="84" width="4" height="4" />
            <rect x="68" y="84" width="4" height="4" />
            <rect x="80" y="84" width="4" height="4" />
            <rect x="92" y="84" width="4" height="4" />

            {/* Alignment Pattern */}
            <rect x="70" y="70" width="16" height="16" rx="2" />
            <rect x="73" y="73" width="10" height="10" rx="1" fill="white" />
            <rect x="76" y="76" width="4" height="4" rx="0.5" />
          </svg>

          {/* Centered KuroCoin Crest in the QR */}
          <div className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-white p-1 shadow-lg border border-amber-300/80 flex items-center justify-center">
            <CoinIcon size={30} active />
          </div>
        </div>

        {/* Amount to Pay */}
        <div className="text-center mt-3 pt-3 border-t border-slate-100">
          <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider block">
            {t('Total Payment', 'Total Pembayaran')}
          </span>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-0.5">
            Rp {fiatAmountIdr.toLocaleString(locale)}
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 font-bold text-xs mt-1">
            <CoinIcon size={15} active />
            <span>+{amountCoins} KuroCoin</span>
          </div>
        </div>

        {/* 15-Minute Expiry Countdown */}
        <div className="flex items-center justify-center gap-1.5 mt-3 text-xs font-semibold text-slate-600 bg-slate-50 py-1.5 rounded-xl border border-slate-100">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t('Valid for:', 'Berlaku hingga:')}</span>
          <span className="font-mono font-bold text-rose-600">{formattedTime}</span>
        </div>

        {/* Supported Indonesian Payment Logos Grid (Symmetrical & HD) */}
        <div className="mt-4 pt-3 border-t border-slate-100 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            {t('Supported by All E-Wallets & Mobile Banking', 'Didukung Oleh Semua E-Wallet & Mobile Banking')}
          </p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <EWalletLogo type="gopay" size="sm" />
            <EWalletLogo type="dana" size="sm" />
            <EWalletLogo type="ovo" size="sm" />
            <EWalletLogo type="shopeepay" size="sm" />
            <EWalletLogo type="linkaja" size="sm" />
            <EWalletLogo type="bca" size="sm" />
          </div>
        </div>
      </div>

      {/* Action Buttons for QRIS Interaction */}
      <div className="w-full space-y-2 mt-4 font-['KuroFont']">
        {/* Main Instant Verification Button */}
        <button
          type="button"
          data-sfx="confirm"
          onClick={handleSimulatePayment}
          disabled={isVerifying}
          className="kuro-press w-full py-3 rounded-xl font-black text-xs sm:text-sm bg-gradient-to-r from-[#2596be] via-[#38bdf8] to-[#0284c7] text-[#0e121a] hover:brightness-110 transition-opacity duration-150 flex items-center justify-center gap-2 shadow-lg shadow-[#0284c7]/30 cursor-pointer disabled:opacity-50"
        >
          {isVerifying ? (
            <>
              <div className="w-4 h-4 border-2 border-[#0e121a] border-t-transparent rounded-full animate-spin" />
              <span>{t('Verifying Bank Indonesia QRIS...', 'Memverifikasi QRIS Bank Indonesia...')}</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>{t('Check Status / Simulate Payment Success', 'Cek Status / Simulasi Bayar Berhasil')}</span>
            </>
          )}
        </button>

        {/* Secondary Buttons: Download & Copy Order ID */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            data-sfx="confirm"
            onClick={handleDownloadQR}
            className="kuro-press py-2.5 px-3 rounded-xl text-xs font-bold bg-[#141824] hover:bg-[#1f283d] text-slate-200 border border-[#242e44] transition-colors duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{t('Download QR', 'Unduh QR')}</span>
          </button>

          <button
            type="button"
            data-sfx="confirm"
            onClick={handleCopyOrder}
            className="kuro-press py-2.5 px-3 rounded-xl text-xs font-bold bg-[#141824] hover:bg-[#1f283d] text-slate-200 border border-[#242e44] transition-colors duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>{copied ? t('Copied!', 'Tersalin!') : t('Copy Order No.', 'Salin No. Pesanan')}</span>
          </button>
        </div>

        <button
          type="button"
          data-sfx="cancel"
          onClick={onCancel}
          className="w-full py-2 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer text-center"
        >
          {t('Cancel & Change Method', 'Batalkan & Ganti Metode')}
        </button>
      </div>
    </div>
  );
});
