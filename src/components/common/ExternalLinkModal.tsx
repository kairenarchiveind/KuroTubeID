import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ExternalLink, ShieldAlert } from 'lucide-react';
import { Modal } from './Overlays';
import { Button } from './Button';
import { isTrustedInternalUrl, tokenizeSocialText } from '../../utils/socialText';
import { enDynamic, useT } from '../../i18n';

interface ExternalLinkModalProps {
  url: string | null;
  onClose: () => void;
}

export const ExternalLinkModal: React.FC<ExternalLinkModalProps> = ({ url, onClose }) => {
  const { isEn, t } = useT();
  if (!url) return null;

  let domain = url;
  try {
    domain = new URL(url).hostname;
  } catch {
    // ignore parse fallback
  }

  const warningTemplate = isEn
    ? enDynamic.externalLinkWarning
    : 'Anda akan meninggalkan {brand} menuju situs pihak ketiga. Pastikan Anda mempercayai domain ini sebelum memasukkan data pribadi atau kata sandi.';
  const [beforeBrand, afterBrand] = warningTemplate.split('{brand}');

  return (
    <Modal
      isOpen={Boolean(url)}
      onClose={onClose}
      size="sm"
      title={
        <div className="flex items-center gap-2 text-amber-400">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>{t('External Link Warning', 'Peringatan Tautan Eksternal')}</span>
        </div>
      }
      footer={
        <>
          <Button type="button" variant="ghost" size="sm" data-sfx="cancel" onClick={onClose}>
            {t('Cancel', 'Batal')}
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            data-sfx="confirm"
            data-testid="external_link_confirm_button"
            leftIcon={<ExternalLink className="w-4 h-4" />}
            onClick={() => {
              window.open(url, '_blank', 'noopener,noreferrer');
              onClose();
            }}
          >
            {t('Continue Opening', 'Lanjutkan Buka')}
          </Button>
        </>
      }
    >
      <div className="space-y-3 text-xs font-['KuroFont']">
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {beforeBrand}
            <strong>KuroTube</strong>
            {afterBrand || ''}
          </p>
        </div>

        <div className="p-3 rounded-xl bg-[#0b1120] border border-[#242e44] space-y-1">
          <span className="text-[10px] font-bold uppercase text-slate-400">{t('Destination Domain', 'Domain Tujuan')}</span>
          <div className="text-sm font-black text-[#38bdf8] truncate">{domain}</div>
          <div className="text-[11px] text-slate-400 break-all line-clamp-2">{url}</div>
        </div>
      </div>
    </Modal>
  );
};

interface RichSocialTextProps {
  text: string;
  onExternalUrlClick: (url: string) => void;
  className?: string;
}

export const RichSocialText: React.FC<RichSocialTextProps> = ({
  text,
  onExternalUrlClick,
  className = '',
}) => {
  const navigate = useNavigate();
  const tokens = tokenizeSocialText(text);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'hashtag') {
          const cleanTag = tok.value.slice(1).toLowerCase();
          return (
            <button
              key={`ht_${idx}`}
              type="button"
              data-sfx="navigation"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/topic/${encodeURIComponent(cleanTag)}`);
              }}
              className="text-[#38bdf8] hover:underline font-bold cursor-pointer inline"
            >
              {tok.value}
            </button>
          );
        }
        if (tok.type === 'mention') {
          const handle = tok.value.slice(1);
          return (
            <button
              key={`mn_${idx}`}
              type="button"
              data-sfx="navigation"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/channel/${encodeURIComponent(handle)}`);
              }}
              className="text-[#f472b6] hover:underline font-bold cursor-pointer inline"
            >
              {tok.value}
            </button>
          );
        }
        if (tok.type === 'url') {
          return (
            <button
              key={`url_${idx}`}
              type="button"
              data-sfx="navigation"
              onClick={(e) => {
                e.stopPropagation();
                if (isTrustedInternalUrl(tok.value)) {
                  try {
                    const parsed = new URL(tok.value);
                    const hashPath = parsed.hash ? parsed.hash.replace(/^#/, '') : parsed.pathname;
                    navigate(hashPath || '/');
                  } catch {
                    onExternalUrlClick(tok.value);
                  }
                } else {
                  onExternalUrlClick(tok.value);
                }
              }}
              className="text-sky-400 underline hover:text-sky-300 break-all cursor-pointer inline"
            >
              {tok.value}
            </button>
          );
        }
        return <React.Fragment key={`tx_${idx}`}>{tok.value}</React.Fragment>;
      })}
    </span>
  );
};
