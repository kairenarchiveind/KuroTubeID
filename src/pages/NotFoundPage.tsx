import React, { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { Button } from '../components/common/Button';
import { useAppStore } from '../store/useAppStore';
import { getTranslation } from '../i18n';

const NotFoundPageInner: React.FC = () => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const t = useMemo(() => getTranslation(language), [language]);
  const handleBackHome = useCallback(() => navigate('/'), [navigate]);

  return (
    <div className="min-h-[70vh] w-full min-w-0 flex flex-col items-center justify-center p-5 text-center max-w-lg mx-auto font-['KuroFont']">
      <div className="mb-4">
        <TakoMascot expression="sad" size={160} interactive={true} />
      </div>

      <div className="text-4xl sm:text-5xl font-black text-[#f472b6] mb-2 font-['KuroFont']">
        404
      </div>

      <h1 className="text-xl sm:text-2xl font-bold text-white mb-2 font-['KuroFont']">
        {t.common.pageNotFound}
      </h1>

      <p className="text-sm text-slate-300 mb-6 leading-relaxed">
        {t.common.pageNotFoundDesc}
      </p>

      <Button variant="primary" size="md" data-sfx="navigation" onClick={handleBackHome}>
        {t.common.backToHome}
      </Button>
    </div>
  );
};

export const NotFoundPage = React.memo(NotFoundPageInner);
