import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MascotExpression, MascotOutfitId } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { useGamificationStore } from '../../store/useGamificationStore';
import { playKawaiiSound, KawaiiSoundType } from './kawaiiAudio';
import { getMascotCostumeDef, normalizeMascotOutfitToken } from './costumeCatalog';
import { MascotCostumeFaceLayer } from './MascotCostumeFaceLayer';
import { MascotCostumeItemLayer } from './MascotCostumeItemLayer';
import { usePerformance } from '../../context/PerformanceContext';

type ParticleKind =
  | 'sparkle'
  | 'heart'
  | 'star'
  | 'note'
  | 'droplet'
  | 'flame'
  | 'bolt'
  | 'moon'
  | 'flower'
  | 'ghost'
  | 'snack'
  | 'alert';

interface ParticleItem {
  id: number;
  kind: ParticleKind;
  x: number;
  y: number;
}

const MascotParticleIcon: React.FC<{ kind: ParticleKind }> = ({ kind }) => {
  switch (kind) {
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#f472b6">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#fbbf24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case 'note':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" fill="#38bdf8" />
          <circle cx="18" cy="16" r="3" fill="#38bdf8" />
        </svg>
      );
    case 'droplet':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#60a5fa">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case 'flame':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#f43f5e">
          <path d="M12 2c.5 4.2 5 6.3 5 11a5 5 0 0 1-10 0c0-2.5 1.3-4.6 3-6.2-.2 1.8.8 3.2 2 3.2 0-2.8-1-5.5 0-8z" />
        </svg>
      );
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#facc15">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#a5b4fc">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#f9a8d4">
          <circle cx="12" cy="7" r="3" />
          <circle cx="17" cy="11" r="3" />
          <circle cx="15" cy="16.5" r="3" />
          <circle cx="9" cy="16.5" r="3" />
          <circle cx="7" cy="11" r="3" />
          <circle cx="12" cy="12" r="2.5" fill="#fde047" />
        </svg>
      );
    case 'ghost':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#c084fc">
          <path d="M12 3a7 7 0 0 0-7 7v9l2.5-2 2.5 2 2-2 2 2 2.5-2 2.5 2V10a7 7 0 0 0-7-7zm-2.5 7.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
        </svg>
      );
    case 'snack':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#fb923c">
          <circle cx="12" cy="12" r="8" />
          <circle cx="9.5" cy="10" r="1.1" fill="#431407" />
          <circle cx="14.5" cy="11" r="1" fill="#431407" />
          <circle cx="11.5" cy="14.5" r="1.2" fill="#431407" />
        </svg>
      );
    case 'alert':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#f87171" strokeWidth="2.8" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="14" />
          <circle cx="12" cy="18.5" r="1.2" fill="#f87171" />
        </svg>
      );
    case 'sparkle':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#38bdf8">
          <path d="M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2z" />
        </svg>
      );
  }
};

export interface TakoMascotProps {
  expression?: MascotExpression;
  outfitId?: MascotOutfitId | string | null;
  size?: number | string;
  className?: string;
  interactive?: boolean;
  animated?: boolean;
  idleFloat?: boolean;
  showSpeechOnTap?: boolean;
  showBubbleOnTap?: boolean;
  speechText?: string;
  soundEnabled?: boolean;
  ignoreGlobalMood?: boolean;
  hideDialogueAndEmojis?: boolean;
  useOutfitExpression?: boolean;
  overrideAction?: 'idle' | 'wave' | 'yawn';
  onClick?: () => void;
  onMoodChange?: (mood: MascotExpression) => void;
}

export const TakoMascot: React.FC<TakoMascotProps> = React.memo(({
  expression,
  outfitId,
  size = 120,
  className = '',
  interactive = false,
  animated,
  idleFloat = true,
  showSpeechOnTap = false,
  showBubbleOnTap = false,
  speechText,
  soundEnabled = true,
  ignoreGlobalMood = false,
  hideDialogueAndEmojis = false,
  useOutfitExpression = true,
  overrideAction,
  onClick,
  onMoodChange,
}) => {
  const globalAnimation = useAppStore((state) => (ignoreGlobalMood ? false : state.mascotAnimationEnabled));
  const reducedMotionToggle = useAppStore((state) => state.reducedMotion);
  const osReducedMotion = useReducedMotion();
  const language = useAppStore((state) => state.language);
  const globalMood = useAppStore((state) => (ignoreGlobalMood ? 'winking' : state.mascotMood));
  const mascotAction = useAppStore((state) => (ignoreGlobalMood ? null : state.mascotAction));
  const incrementPetCount = useAppStore((state) => state.incrementMascotPetCount);
  const storeOutfitId = useGamificationStore((state) => state.profile?.equippedMascotOutfitId);

  const { enableParticles: perfParticles, animationBudget, tier } = usePerformance();
  const isReducedMotion = Boolean(reducedMotionToggle || osReducedMotion);
  const rawAnimated = animated !== undefined ? animated : (ignoreGlobalMood ? false : globalAnimation);
  const isAnimated = Boolean(rawAnimated && !isReducedMotion);
  const enableParticles = Boolean(perfParticles && !isReducedMotion);
  const canShowSpeech = !hideDialogueAndEmojis && !ignoreGlobalMood && (showSpeechOnTap || showBubbleOnTap);
  const resolvedOutfit =
    outfitId === null
      ? null
      : normalizeMascotOutfitToken(outfitId && outfitId !== 'auto' ? outfitId : storeOutfitId);
  const costumeDef = getMascotCostumeDef(resolvedOutfit);
  const showCostumeFace = Boolean(costumeDef && useOutfitExpression);

  // Active expression state (isolated when ignoreGlobalMood is true)
  const [currentExpr, setCurrentExpr] = useState<MascotExpression>(
    expression || (ignoreGlobalMood ? 'winking' : globalMood) || 'happy'
  );
  const [isSquishing, setIsSquishing] = useState(false);
  const [particles, setParticles] = useState<ParticleItem[]>([]);
  const [activeSpeech, setActiveSpeech] = useState<string | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [idlePose, setIdlePose] = useState<'idle' | 'yawn' | 'wave'>('idle');
  const [pupilOffset, setPupilOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isInViewport, setIsInViewport] = useState(true);
  const [isHoveredControl, setIsHoveredControl] = useState(false);
  const effectivePose: 'idle' | 'yawn' | 'wave' = overrideAction || idlePose;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const speechTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const squishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
      if (squishTimerRef.current) clearTimeout(squishTimerRef.current);
    };
  }, []);

  // Off-screen IntersectionObserver pause so scrolled-away mascots consume zero CPU/GPU cycles
  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInViewport(entry.isIntersecting);
      },
      { rootMargin: '80px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const motionActive = Boolean(isAnimated && isInViewport && animationBudget !== 'minimal');

  // Preload mascot textures once so expression swaps have zero decode delay
  useEffect(() => {
    if (typeof Image === 'undefined') return;
    const img1 = new Image();
    img1.decoding = 'async';
    img1.src = './KuroCon.png';
    const img2 = new Image();
    img2.decoding = 'async';
    img2.src = './KuroCon_clean.png';
  }, []);

  // Track user interaction timestamp to only perform idle animations when user is inactive
  const lastInteractionTime = useRef<number>(Date.now());
  const lastQuoteRef = useRef<string | null>(null);
  const markUserInteraction = useCallback(() => {
    lastInteractionTime.current = Date.now();
  }, []);

  // Sync prop expression if passed explicitly and clear any active idle blink frame
  useEffect(() => {
    if (expression) {
      setCurrentExpr(expression);
      setIsBlinking(false);
      if (!ignoreGlobalMood) {
        onMoodChange?.(expression);
      }
    }
  }, [expression, ignoreGlobalMood, onMoodChange]);

  // Comprehensive, natural anime-otaku dialogues with rich variations (avoiding stiff / robotic wording)
  const getMoodQuotes = useCallback((mood: MascotExpression): string[] => {
    if (language === 'id') {
      switch (mood) {
        case 'happy':
          return [
            'Ehehe~ Kuro seneng banget kamu mampir ke sini!',
            'KuroTube saikou! Mau marathon anime apa kita hari ini?',
            'Cuacanya adem nih, pas banget buat nyantai sambil streaming!',
            'Hehehe, liat kamu online Kuro langsung semangat lagi!',
            'Opening anime musim ini candu banget ya, Kuro putar ulang terus!',
            'Halo nakama! Jangan lupa siapin camilan ya biar nontonnya afdol!',
            'Kuro nemu anime hidden gem nih, nanti kita nonton bareng yuk!',
            'Rebahan sambil nonton anime di KuroTube emang paling juara!',
            'Hari yang cerah buat nonton anime favorit! Semangat ya!',
            'Yatta! Kuro seneng nemenin kamu santai hari ini!',
            'Wih nakama dateng! Duduk yang nyaman ya, Kuro temenin!',
            'Ayo pencet play! Kuro udah siapin tempat paling pewe buat kita!',
            'Tiap kali kamu buka KuroTube, mood Kuro langsung naik drastis!',
            'Nonton bareng nakama emang selalu jadi momen paling seru!',
          ];
        case 'sad':
          return [
            'Huhu... Ending anime tadi nyesek banget, Kuro butuh tisu...',
            'Jangan di-skip ya... Temenin Kuro nonton dong, sepi nih hiks',
            'Karakter favorit Kuro kena nerf ceritanya... Sedih banget deh',
            'Kuro lagi galau nih... Boleh minta peluk bentar gak?',
            'Lagunya melow banget, Kuro jadi teringat masa lalu... Hiks',
            'Baterai Kuro rasanya tinggal 1% nih saking sedihnya...',
            'Season duanya lama banget rilisnya, Kuro kangen karakternya...',
            'Elus Kuro dong... Siapa tau rasa sedihnya bisa berkurang dikit...',
            'Hiks... Kenapa karakter baik selalu dapet nasib tragis sih...',
            'Kuro pingin istirahat di pojokan bentar... Huhu',
            'Episode tadi bikin dada sesek... Kuro butuh asupan komedi!',
            'Kenapa sih episode bagus selalu berasa cepet banget selesainya...',
            'Kuro lagi butuh asupan slice of life biar hati adem lagi...',
          ];
        case 'scared':
          return [
            'Hiiiy! Kuro kaget ada jumpscare! Lindungin Kuro dong!',
            'Ada suara mencurigakan di pojokan... Gak berani noleh!',
            'Lampu kamar jangan dimatiin ya! Kuro takut ada monster kraken!',
            'Waaah! Episode horor tadi bikin tentakel Kuro gemeteran!',
            'Kuro sembunyi di balik kamu ya, jangan tinggalin sendirian!',
            'Aduh aduh, musik latarnya tegang banget... Kuro merem dulu!',
            'Kalo ada adegan jumpscare kasih tau Kuro duluan ya! Takut bengeeet!',
            'Glek... Tadi bayangan apa tuh lewat di layar?! Kuro ngeri!',
            'Kuro merinding disko nih... Jangan nakut-nakutin dong!',
            'Ampun! Jangan muncul tiba-tiba gitu, Kuro jantungan tau!',
            'Sumpah serem banget... Kuro tutup mata pake tentakel ya!',
            'Kyaaa! Pintunya kebuka pelan-pelan di anime itu... Kuro merinding!',
            'Kalo gelap gini, Kuro pegangan tangan kamu ya! Jangan dilepas!',
          ];
        case 'angry':
          return [
            'Grrrr! Siapa sih yang berani spoiler ending ke Kuro?! Awas ya!',
            'Lagi seru-serunya nonton malah buffering! Kesel banget deh!',
            'Jangan ganggu Kuro pas sakuga lagi klimaks! Marah nih!',
            'Kuro semprot tinta beneran nih kalo dijailin terus! Hmph!',
            'Bisa-bisanya karakter jahatnya lolos gitu aja?! Kuro geram!',
            'Tentakel Kuro lagi tegang nih, jangan diusil-usil dulu!',
            'Grrr... Kuro gak terima anime favorit Kuro diremehin!',
            'Mode ngambek aktif! Butuh takoyaki 1 porsi biar reda!',
            'Hadeeeh, episode gantung bikin tensi naik aja!',
            'Kuro ngambek berat nih! Jangan deket-deket dulu!',
            'Jangan bikin Kuro emosi ya, nanti Kuro panggil Kraken beneran!',
            'Masa episode terbagusnya dipotong pas lagi seru-serunya?! Kesel!',
            'Jangan pancing Kuro! Tentakel Kuro udah siap mode tempur nih!',
          ];
        case 'jealous':
          return [
            'Hmph! Kamu lebih milih liat karakter lain ya daripada ngobrol sama Kuro?',
            'Gak mau noleh! Tapi kalo dielus dikit yaa... Boleh deh~',
            'Mentang-mentang ada karakter baru, Kuro didiemin... Ckck!',
            'Kuro juga imut tau! Gak kalah sama karakter 2D lainnya!',
            'Liatin apa tuh di layar? Awas ya kalo lebih fokus ke yang lain!',
            'Hmph, Kuro pura-pura gak peduli aja deh... Tapi perhatiin dong!',
            'Kenapa giliran Kuro ngomong gak didengerin? Cemburu tau!',
            'Kuro ngambek 5 detik nih... Satu, dua... Eh gak dibujuk?',
            'Lirikan mata Kuro tajem nih... Siapa tuh yang barusan kamu tonton?',
            'Pokoknya Kuro harus jadi maskot nomor satu di hati kamu! Titik!',
            'Cuek banget sih... Kuro cemburu beneran lho ini!',
            'Oh gitu, sekarang lebih sering muji karakter itu daripada Kuro...',
            'Kuro juga bisa tampil keren kok! Liat ke sini bentar napa~',
          ];
        case 'love':
          return [
            'Kuro sayang bangeeet sama kamu! Kamu nakama paling baik!',
            'Kyuuu~ Hati Kuro langsung berdebar tiap liat kamu senyum!',
            'Kuro kirim 1000 pelukan hangat buat kamu hari ini!',
            'Nonton anime bareng kamu rasanya bahagia banget deh!',
            'Kamu tuh kayak lagu opening anime favorit, gak pernah bosenin!',
            'Tako love beam! Chu~~ Semoga harimu menyenangkan ya!',
            'Makasih ya selalu nemenin Kuro di KuroTube! Love you!',
            'Di antara semua penonton, kamu nomor satu di hati Kuro!',
            'Awww, Kuro ngerasa beruntung banget punya nakama kayak kamu!',
            'Senyum kamu manis banget, Kuro jadi makin sayang!',
            'Duh, tentakel Kuro auto leleh tiap disayang kamu!',
            'Kehadiran kamu tuh bikin KuroTube terasa hangat banget tau!',
            'Kuro simpen semua kenangan nonton kita di hati paling dalem!',
          ];
        case 'excited':
          return [
            'Uwooooh! Sakuganya pecah gila episode ini! Ayo gaskeun tonton!',
            'Hype otaku membara 1000%! Kuro gak sabar nunggu next episode!',
            "Let's gooo! Anime favorit kita akhirnya dapet season baru!",
            'Kuro udah siapin popcorn jumbo! Marathon 12 episode langsung!',
            'Animasi pertarungannya super smooth 60FPS! Keren parah!',
            'Jiwa wibu Kuro bergejolak! Seru banget ya ampun!',
            'Soundtrack-nya bikin merinding! Gas play sekarang!',
            'Hari ini mood Kuro 100% full power! Mau nonton apa kita?!',
            'Gokil abis! Kuro gak bisa diem saking senengnya!',
            'Gas pol! Siap streaming seharian penuh!',
            'Gak ada obat hype-nya! Kuro loncat-loncat kegirangan!',
            'Wihhh! Trailernya aja udah epik banget, gak sabar rilis penuh!',
            'Semangat Kuro lagi on fire! Yuk kejar marathon malam ini!',
          ];
        case 'winking':
          return [
            'Kyuuu~! Rahasia otaku kamu aman kok sama Kuro!',
            'Tetep santai dan streaming anime favoritmu di KuroTube ya!',
            'Kedipan maut dari Kuro buat nakama tersayang! Wink~~',
            'Hehehe, Kuro tau pasti kamu lagi nyari anime yang seru kan?',
            'Kuro kasih jempol dan kedipan spesial hari ini! Semangat ya!',
            'Pssst, jangan lupa save videonya ke playlist tontonanmu!',
            'Kuro selalu stand-by nemenin kamu di sini kok!',
            'Tenang, ada Kuro yang siap nemenin nonton kapan aja!',
            'Wink! Hari ini pasti bakal jadi hari yang seru buat kita!',
            'Ssttt, episode baru udah tayang lho, buruan cek!',
            'Hehe, Kuro udah nyiapin tontonan spesial buat nemenin santai kamu!',
            'Rahasia kecil kita: nonton sambil ngemil emang combo paling top!',
          ];
        case 'thinking':
          return [
            'Hmm... Enaknya sekarang rekomendasiin shounen apa slice of life ya?',
            'Kuro lagi mikirin teori konspirasi di ending anime tadi...',
            'Kira-kira siapa ya karakter terkuat di musim ini? Kuro penasaran!',
            'Lagi mikir... Enaknya nonton sekarang apa lanjut ntar malam ya?',
            'Hmm, apa Kuro bikin list rekomendasi anime tersedih buat kamu?',
            'Tunggu bentar, Kuro lagi inget-inget judul lagu opening tadi...',
            'Kalo Kuro masuk isekai, Kuro dapet cheat skill apa ya kira-kira?',
            'Hmm, plot twist tadi masuk akal gak ya? Kuro mikir keras nih!',
            'Lagi nimbang-nimbang antara tidur cepet atau namatin 1 arc...',
            'Mikirin alur cerita tadi bikin otak Kuro ngebul dikit hehe...',
            'Kuro lagi mikir, karakter mana ya yang paling cocok jadi MC?',
            'Hmm... Ending kayak gitu bakal ada sequel-nya gak ya kira-kira?',
          ];
        case 'sleeping':
          return [
            'Zzz... Hoaaam... Kuro mimpi lagi berenang di lautan takoyaki...',
            'Lima menit lagi ya... Kuro masih ngantuk berat nih... Zzz...',
            'Bantal Kuro empuk banget... Jangan berisik ya, shhh~',
            'Habis marathon 24 episode, Kuro tepar dulu ya... Zzz...',
            'Hoaaam... Bobo bentar biar nanti malem bisa streaming lagi...',
            'Selamat istirahat nakama... Mimpiin anime keren ya...',
            'Zzz... Tentakel Kuro lemes... Waktunya tidur pulas...',
            'Tidur bentar ah, jangan lupa bangunin kalo episode baru rilis ya...',
            'Zzz... Kuro rebahan dulu... Mode hemat daya aktif...',
            'Dunia mimpi Kuro penuh takoyaki anget... Enak banget zzz...',
            'Zzz... Suara hujan di anime tadi bikin Kuro makin ngantuk...',
            'Selimutnya hangat banget... Kuro merem lima detik aja deh... zzz',
          ];
        case 'surprised':
          return [
            'Waaah?! Seriusan ada pengumuman anime baru?! Kaget banget!',
            'Sugoooii! Kuro takjub banget sama scene tadi, keren abis!',
            'Hah?! Ternyata dia villain aslinya?! Plot twist-nya gila!',
            'Kuro bengong saking kerennya efek visual barusan!',
            'Kaget Kuro! Kirain tadi karakter utamanya beneran kalah!',
            'Bisa-bisanya ada scene se-epic itu di episode filler?! Wow!',
            'Mata Kuro sampe melotot liat animasinya! Dahsyat!',
            'Hah beneran?! Kuro kaget setengah mati pas denger kabarnya!',
            'Astaga, gak nyangka ceritanya bakal belok sejauh ini!',
            'Waaah bener-bener plot twist di luar nalar! Kuro shock!',
            'Ehhh?! Soundtrack favorit Kuro muncul pas adegan puncak?! Keren!',
            'Gak nyangka banget ternyata karakter pendiem itu sekuat itu!',
          ];
        case 'thumbs-up':
          return [
            'Mantap jiwa! Selera anime kamu emang gak pernah salah!',
            'Kuro kasih jempol 10/10 buat pilihan tontonanmu!',
            'Sip banget! Tetep konsisten marathon dan dukung kreator ya!',
            'Kerja bagus hari ini! Saatnya reward diri sendiri pake anime!',
            'Pilihan tepat! Episode yang ini emang paling seru di arc-nya!',
            'Dua jempol tentakel buat kamu! Terbaik deh pokoknya!',
            'Siap laksanakan! Kuro dukung keputusanmu 100%!',
            'Gak ada obat! Pilihan kamu emang top markotop!',
            'Gas terus! Kuro selalu dukung dari belakang!',
            'Mantul abis! Gak bakal nyesel nonton yang satu ini!',
            'Keren abis! Playlist kamu beneran kelas sultan wibu!',
            'Mantap! Mood nonton hari ini bener-bener dapet nilai sempurna!',
          ];
        default:
          return [
            'Kyuuu~! Kuro siap nemenin kamu nonton anime seharian!',
            'Mau putar video apa hari ini? Kuro temenin nonton yuk!',
            'Selamat datang di KuroTube! Santai bareng Kuro ya!',
          ];
      }
    } else {
      switch (mood) {
        case 'happy':
          return [
            'Ehehehe~ Kuro is so happy you stopped by!',
            'KuroTube saikou! What anime are we binge-watching today?',
            'The weather is so cozy, perfect for some anime chilling!',
            'Seeing you online instantly recharged Kuro’s mood!',
            'This season’s opening theme is such a bop, Kuro keeps looping it!',
            'Hey nakama! Grab some snacks and get comfy!',
            'Kuro found a hidden gem anime, let’s watch together!',
            'Chilling with anime on KuroTube is always the best!',
            'A bright sunny day for streaming our favorites! Let’s go!',
            'Yatta! Having you here made my day so much brighter!',
            'Hit play already! Kuro saved the coziest seat just for us!',
            'Every time you open KuroTube, my day instantly lights up!',
            'Streaming anime with nakama is always the highlight of my day!',
          ];
        case 'sad':
          return [
            'Huhu... That anime ending hit right in the feels... Need tissues!',
            'Please don’t skip... Stay with Kuro, it feels lonely!',
            'My favorite character just got nerfed... Kuro is heartbroken',
            'Kuro feels a bit gloomy... Can I have a quick hug?',
            'That OST is so emotional, Kuro is tearing up... Hiks',
            'My battery is at 1% from feeling so down...',
            'Waiting for season two feels like forever... Miss them!',
            'A gentle pet would cheer Kuro right up...',
            'Why do all the best wholesome characters get tragic arcs...',
            'Kuro needs a moment to wipe tiny octopus tears...',
            'Why do the best episodes always feel like they end too soon...',
            'Kuro needs a cozy slice-of-life episode to heal my soul...',
          ];
        case 'scared':
          return [
            'Eeeeek! A jumpscare! Please protect Kuro!',
            'What was that spooky noise in the corner?! Don’t look!',
            'Don’t turn off the lights! Kuro is scared of sea monsters!',
            'That horror episode gave my tentacles goosebumps!',
            'Kuro is hiding right behind you, don’t leave me!',
            'The tension music is so intense... Kuro is covering eyes!',
            'Warn Kuro before any spooky scene please! So scary!',
            'Did a creepy shadow just pass by on screen?! Yikes!',
            'Octopus tentacles trembling... Don’t tease Kuro!',
            'Eek! That door creaked open so slowly... Kuro has chills!',
            'It is too dark in this scene! Let me hold onto your sleeve!',
          ];
        case 'angry':
          return [
            'Grrrr! Who spoiled the ending for Kuro?! How dare they!',
            'Buffering right at the best sakuga fight scene?! So mad!',
            'Do not disturb Kuro during the climax! Hmph!',
            'Kuro will squirt ink if you keep teasing me!',
            'How did the villain get away like that?! Kuro is fuming!',
            'My tentacles are all flustered, no poking please!',
            'Grrr... Nobody insults Kuro’s favorite anime!',
            'Pout mode engaged! Needs takoyaki immediately!',
            'That cliffhanger is illegal! Kuro wants answers now!',
            'Really?! Cutting the episode right before the big clash?! Rude!',
            'Do not test Kuro! My tentacles are ready for battle mode!',
          ];
        case 'jealous':
          return [
            'Hmph! You care more about other characters than chatting with Kuro?',
            'Not looking at you! Hmph... well, unless you pet me!',
            'Just because there’s a new character, you forgot Kuro...',
            'Kuro is cute too, you know! Just as cute as any 2D character!',
            'What are you looking at over there? Better not be another mascot!',
            'Hmph, Kuro is pretending not to care... but please notice me!',
            'Hey, listen to Kuro too! Feeling jelly over here!',
            'Kuro is giving you the side-eye right now...',
            'Remember: Kuro is your number one anime companion! Hmph!',
            'Oh sure, hype up that character all day and ignore poor Kuro...',
            'Kuro can look super cool too, you know! Look over here!',
          ];
        case 'love':
          return [
            'Kuro loves you so so much! You are my best nakama!',
            'Kyuuu~ My heart beats so fast whenever you smile!',
            'Sending you a thousand warm hugs today!',
            'Streaming anime together with you is pure happiness!',
            'You are just like my favorite anime OP, never getting old!',
            'Tako love beam! Chu~~ Have an awesome day!',
            'Thanks for always keeping Kuro company on KuroTube!',
            'Out of all the viewers, you are number one in my heart!',
            'Warm squishy tentacle hugs just for you!',
            'Having you around makes KuroTube feel like the warmest home!',
            'Kuro treasures every anime marathon memory we share together!',
          ];
        case 'excited':
          return [
            'Uwooooh! The sakuga animation this episode is insane! Let’s watch!',
            'Otaku hype at 1000%! Kuro cannot wait for the next episode!',
            "Let's gooo! Our favorite anime just got renewed!",
            'Jumbo popcorn ready! Binge-watching 12 episodes straight!',
            'Ultra smooth 60FPS battle choreography! Absolute fire!',
            'Kuro’s otaku spirit is blazing! So exciting!',
            'The battle soundtrack has no business hitting this hard!',
            'Full power energy today! What are we watching first?!',
            'Hype levels through the roof! Kuro can barely sit still!',
            'Whoa! Even the teaser trailer looks legendary, bring it on!',
            'Kuro is completely fired up! Ready for tonight’s marathon!',
          ];
        case 'winking':
          return [
            'Kyuuu~! Your secret otaku watchlist is safe with Kuro!',
            'Stay cool and keep streaming your favorites on KuroTube!',
            'A special wink from Kuro to my favorite viewer! Wink~~',
            'Hehehe, I know you were looking for top-tier anime!',
            'Sending you thumbs up and lucky energy today!',
            'Pssst, make sure to bookmark your favorite anime clips!',
            'Kuro is always on standby whenever you want to stream!',
            'Wink! Today is definitely going to be an awesome day!',
            'Hehe, Kuro lined up some top picks just for your chill session!',
            'Our little secret: snacks plus anime is the ultimate combo!',
          ];
        case 'thinking':
          return [
            'Hmm... Should we watch a hype shounen or cozy slice of life?',
            'Kuro is analyzing that crazy plot twist from the last episode...',
            'Who is truly the strongest character this season? Kuro wonders!',
            'Contemplating... Should we watch now or save it for late night?',
            'Drafting my top anime recommendations for you...',
            'Wait, what was the title of that nostalgic opening again?',
            'If Kuro got isekai’d, what cheat skill would I get?',
            'Debating whether to sleep early or finish one more arc...',
            'Kuro is wondering... who would win in a crossover battle?',
            'Hmm... Does an ending like that mean a sequel is coming?',
          ];
        case 'sleeping':
          return [
            'Zzz... Yaaawn... Kuro was dreaming about floating in takoyaki...',
            'Five more minutes please... Kuro is so sleepy... Zzz...',
            'My pillow is so soft... Keep it quiet please, shhh~',
            'Binge-watched 24 episodes, time to recharge... Zzz...',
            'Yaaawn... A tiny nap before tonight’s anime marathon...',
            'Sleep tight nakama... Sweet anime dreams...',
            'Power-saving mode activated... Zzz...',
            'Wake Kuro up when the new episode drops... Zzz...',
            'Zzz... That cozy rain scene is making Kuro super sleepy...',
            'This blanket is pure heaven... Just resting my eyes... zzz',
          ];
        case 'surprised':
          return [
            'Whaaat?! A brand new anime adaptation announcement?! So shocked!',
            'Sugoi! Kuro was completely blown away by that scene!',
            'Wait, they were the villain all along?! What a twist!',
            'Kuro is speechless, the visual effects were incredible!',
            'Thought the main character was done for, what a comeback!',
            'A scene this epic in a filler episode?! Mind blown!',
            'Eyes wide open! That animation was purely legendary!',
            'No way! That plot twist came completely out of left field!',
            'Wait?! They played the main theme right at the climax?! Chills!',
            'Did NOT see the quiet side character becoming that powerful!',
          ];
        case 'thumbs-up':
          return [
            'Awesome choice! Your anime taste is immaculate!',
            'Kuro gives your watchlist a 10/10 rating!',
            'Great job today! You totally deserve an anime reward!',
            'Spot on! This episode is the absolute highlight of the arc!',
            'Double tentacle thumbs up! You are the absolute best!',
            'Full approval! Kuro backs your watch choices 100%!',
            'Elite taste detected! Keep bingeing nakama!',
            'You picked a winner! Enjoy every single second of it!',
            'Top tier! Your watchlist is seriously hall-of-fame material!',
            'Nailed it! Today’s streaming vibe gets a solid 100/100!',
          ];
        default:
          return [
            'Kyuuu~! Kuro is ready to chill and watch anime with you!',
            'Ready to dive into great videos today? Let’s go!',
            'Welcome to KuroTube! Kick back and relax with Kuro!',
          ];
      }
    }
  }, [language]);

  const pickRandomQuote = useCallback((quotes: string[]): string => {
    if (quotes.length === 0) return '';
    const candidates =
      quotes.length > 1 && lastQuoteRef.current
        ? quotes.filter((q) => q !== lastQuoteRef.current)
        : quotes;
    const pool = candidates.length > 0 ? candidates : quotes;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    lastQuoteRef.current = picked;
    return picked;
  }, []);

  // Dialogue reactions specifically for Elus, Gelitik, Snack across all moods (natural, conversational)
  const getActionQuotes = useCallback(
    (action: 'elus' | 'gelitik' | 'snack', mood: MascotExpression): string => {
      if (language === 'id') {
        if (action === 'elus') {
          switch (mood) {
            case 'angry':
              return 'Hmph! Walaupun Kuro lagi kesel, elusan kamu bikin adem sih...';
            case 'jealous':
              return 'Hmph, akhirnya inget ngelus Kuro! Jangan liat yang lain terus ya!';
            case 'sad':
              return 'Makasih udah meluk & ngelus Kuro... Hiks, Kuro jadi mendingan...';
            case 'scared':
              return 'Huuu... Elusan kamu bikin tentakel Kuro tenang... Gak takut lagi deh!';
            case 'love':
              return 'Aaaaa~ Kuro cinta bangeeet sama kamu! Peluk erat!';
            case 'excited':
              return 'Waaah disayang! Energi otaku Kuro langsung meledak 1000%!';
            case 'thinking':
              return 'Hehehe dielus gini bikin pikiran Kuro langsung plong!';
            default:
              return 'Ehehehe~ makasih elusannya nakama! Rasanya nyaman banget!';
          }
        } else if (action === 'gelitik') {
          switch (mood) {
            case 'angry':
              return 'Heh jangan digelitik! Nanti Kuro beneran semprot tinta nih!';
            case 'jealous':
              return 'Jangan bikin Kuro ketawa! Kuro lagi mode cemberut tau!';
            case 'sad':
              return 'Ehehe... Kuro jadi ketawa padahal tadi lagi sedih banget...';
            case 'scared':
              return 'Kaget! Kirain ada kraken, taunya gelitikan kamu!';
            case 'love':
              return 'Geli tapi seneng! Ehehehe~ Hati Kuro berbunga-bunga!';
            case 'excited':
              return 'Ahahaha! Gelitikannya bikin Kuro makin hyperaktif!';
            default:
              return 'Aahaha geli geli! Ampun ampun, tentakel Kuro geli bangeeet!';
          }
        } else {
          // snack
          switch (mood) {
            case 'angry':
              return 'Hmph! Dikasih snack lezat... Yaudah Kuro maafin dikit!';
            case 'jealous':
              return 'Snack ini buat Kuro semua kan? Gak boleh dibagi ke yang lain ya!';
            case 'sad':
              return 'Makanan manis bikin sedihnya Kuro hilang... Nyam nyam';
            case 'scared':
              return 'Makan popcorn sambil nonton biar gak tegang! Nyam!';
            case 'love':
              return 'Disuapin snack sama kamu, Kuro bahagia banget!';
            case 'excited':
              return 'Snack rasa sakuga 60FPS! Nyam lezat dan berenergi!';
            default:
              return 'Nyam nyam nyam! Enak banget snack KuroTube-nya!';
          }
        }
      } else {
        // English
        if (action === 'elus') {
          switch (mood) {
            case 'angry':
              return 'Hmph! Even though I was mad... your pets feel so calming...';
            case 'jealous':
              return "Hmph, finally petting Kuro! Don't stare at others!";
            case 'sad':
              return 'Thank you for comforting Kuro... I feel much better!';
            case 'scared':
              return 'Phew... your pets make Kuro feel safe and brave again!';
            case 'love':
              return 'Awww~ Kuro loves you so so much! Warm squishy hugs!';
            case 'excited':
              return 'Yay for pets! Kuro’s energy is over 1000%!';
            default:
              return 'Ehehehe~ thank you for the pets! Feels so nice and warm!';
          }
        } else if (action === 'gelitik') {
          switch (mood) {
            case 'angry':
              return "Hey don't tickle me! Or Kuro will ink you!";
            case 'jealous':
              return "Don't make me laugh! I am supposed to be pouting!";
            case 'sad':
              return 'Ehehe... Kuro is giggling now thanks to you!';
            case 'scared':
              return 'Eeeek! Thought that was a monster, just your tickles!';
            case 'love':
              return 'Tickles and giggles! Kuro is so happy!';
            case 'excited':
              return 'Ahahaha! Tickles make Kuro super hyper!';
            default:
              return 'Ahaha that tickles! My tentacles are giggling!';
          }
        } else {
          switch (mood) {
            case 'angry':
              return 'Hmph! Yummy snack... fine, I forgive you a little bit!';
            case 'jealous':
              return "These snacks are all for Kuro, right? Don't share with others!";
            case 'sad':
              return 'Sweet treats make the tears go away... Nom nom!';
            case 'scared':
              return 'Crunchy snacks keep the scary shadows away!';
            case 'love':
              return 'Sharing delicious snacks with you is pure happiness!';
            case 'excited':
              return '60FPS high-speed snacking power! Delicious!';
            default:
              return 'Nom nom nom! Yummy KuroTube popcorn!';
          }
        }
      }
    },
    [language]
  );

  // Play unique audio clip, trigger subtle spring-based transition animation, and pop speech dialogue whenever setMascotMood is called
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (ignoreGlobalMood || isFirstRender.current) {
      if (isFirstRender.current) isFirstRender.current = false;
      return;
    }

    markUserInteraction();

    if (soundEnabled) {
      const soundMap: Partial<Record<MascotExpression, KawaiiSoundType>> = {
        happy: 'happy',
        sad: 'sad',
        scared: 'scared',
        angry: 'angry',
        jealous: 'jealous',
        love: 'love',
        excited: 'excited',
        winking: 'happy',
        thinking: 'pop',
        sleeping: 'squeak',
        surprised: 'scared',
        'thumbs-up': 'happy',
      };
      playKawaiiSound(soundMap[globalMood] || 'happy');
    }

    setCurrentExpr(globalMood);
    onMoodChange?.(globalMood);

    // Trigger subtle GPU squish transition between expressions
    setIsSquishing(true);
    const springTimer = setTimeout(() => {
      setIsSquishing(false);
    }, 420);

    // Pop speech dialogue for this new mood
    const quotes = getMoodQuotes(globalMood);
    const quote = pickRandomQuote(quotes);
    setActiveSpeech(quote);

    const kindMap: Partial<Record<MascotExpression, ParticleKind[]>> = {
      happy: ['flower', 'sparkle', 'star', 'note'],
      sad: ['droplet', 'moon', 'sparkle'],
      scared: ['droplet', 'ghost', 'bolt', 'alert'],
      angry: ['flame', 'bolt', 'alert'],
      jealous: ['bolt', 'alert', 'sparkle'],
      love: ['heart', 'flower', 'sparkle'],
      excited: ['flame', 'sparkle', 'snack', 'bolt'],
      winking: ['sparkle', 'star', 'heart'],
      thinking: ['sparkle', 'star', 'moon'],
      sleeping: ['moon', 'star', 'sparkle'],
      surprised: ['alert', 'sparkle', 'bolt'],
      'thumbs-up': ['star', 'sparkle', 'heart'],
    };
    const kinds = kindMap[globalMood] || ['sparkle'];
    const newParticles: ParticleItem[] = Array.from({ length: 5 }).map((_, i) => ({
      id: Date.now() + i,
      kind: kinds[Math.floor(Math.random() * kinds.length)],
      x: (Math.random() - 0.5) * 60,
      y: (Math.random() - 0.5) * 30,
    }));
    setParticles((prev) => [...prev.slice(-10), ...newParticles]);

    const timer = setTimeout(() => {
      setActiveSpeech(null);
    }, 3200);

    return () => {
      clearTimeout(timer);
      clearTimeout(springTimer);
    };
  }, [globalMood, getMoodQuotes, pickRandomQuote, soundEnabled, markUserInteraction, onMoodChange, ignoreGlobalMood]);

  // React to interactive button clicks: "Elus", "Gelitik", "Snack" across all moods
  const lastActionTimestamp = useRef<number>(0);
  useEffect(() => {
    if (ignoreGlobalMood || !mascotAction || mascotAction.timestamp === lastActionTimestamp.current) {
      return;
    }
    lastActionTimestamp.current = mascotAction.timestamp;
    markUserInteraction();

    if (soundEnabled) {
      if (mascotAction.type === 'elus') {
        playKawaiiSound('love');
      } else if (mascotAction.type === 'gelitik') {
        playKawaiiSound('tickle');
      } else if (mascotAction.type === 'snack') {
        playKawaiiSound('snack');
      }
    }

    setIsSquishing(true);

    // Deliver dialogue tailored to both the action and the current mood
    const quote = getActionQuotes(mascotAction.type, currentExpr);
    setActiveSpeech(quote);

    const actionKinds: Record<'elus' | 'gelitik' | 'snack', ParticleKind[]> = {
      elus: ['heart', 'flower', 'sparkle'],
      gelitik: ['sparkle', 'note', 'star'],
      snack: ['snack', 'sparkle', 'star'],
    };
    const kinds = actionKinds[mascotAction.type] || ['sparkle'];
    const newParticles: ParticleItem[] = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      kind: kinds[Math.floor(Math.random() * kinds.length)],
      x: (Math.random() - 0.5) * 60,
      y: (Math.random() - 0.5) * 30,
    }));
    setParticles((prev) => [...prev.slice(-10), ...newParticles]);

    const timer = setTimeout(() => {
      setActiveSpeech(null);
      setIsSquishing(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, [mascotAction, currentExpr, getActionQuotes, soundEnabled, markUserInteraction, ignoreGlobalMood]);

  // IDLE BLINK: triggers once every ~3.5-6.5s ONLY when user isn't actively interacting
  useEffect(() => {
    if (!motionActive) {
      setIsBlinking(false);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;
    const activeSubTimers: ReturnType<typeof setTimeout>[] = [];

    const runIdleBlink = () => {
      const now = Date.now();
      const inactiveDuration = now - lastInteractionTime.current;
      const isActivelyInteracting = inactiveDuration < 2200 || isSquishing || activeSpeech !== null;

      if (!isActivelyInteracting && currentExpr !== 'sleeping') {
        const isDouble = Math.random() < 0.25;
        if (isDouble) {
          setIsBlinking(true);
          activeSubTimers.push(
            setTimeout(() => setIsBlinking(false), 120),
            setTimeout(() => setIsBlinking(true), 200),
            setTimeout(() => setIsBlinking(false), 320)
          );
        } else {
          setIsBlinking(true);
          activeSubTimers.push(setTimeout(() => setIsBlinking(false), 140));
        }
      }

      const nextDelay = Math.floor(Math.random() * 3200) + 3200;
      timeoutId = setTimeout(runIdleBlink, nextDelay);
    };

    const initialDelay = Math.floor(Math.random() * 2000) + 2200;
    timeoutId = setTimeout(runIdleBlink, initialDelay);

    return () => {
      clearTimeout(timeoutId);
      activeSubTimers.forEach((t) => clearTimeout(t));
    };
  }, [motionActive, isSquishing, activeSpeech, currentExpr]);

  // Pointer-aware eye pupil tracking + subtle key-button hover attention (gated by performance & reduced motion)
  useEffect(() => {
    const canTrackPointer =
      motionActive && !isReducedMotion && animationBudget === 'full' && tier !== 'low';
    if (!canTrackPointer || typeof window === 'undefined') {
      setPupilOffset({ x: 0, y: 0 });
      setIsHoveredControl(false);
      return;
    }

    let rafId: number | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const flush = () => {
      rafId = null;
      const node = rootRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (pendingX - cx) / Math.max(120, window.innerWidth * 0.35);
      const dy = (pendingY - cy) / Math.max(120, window.innerHeight * 0.35);
      const clamp = (v: number) => Math.max(-2.1, Math.min(2.1, Math.round(v * 20) / 10));
      setPupilOffset({ x: clamp(dx), y: clamp(dy) });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
      const target = e.target as HTMLElement | null;
      const nearAction = Boolean(
        target?.closest?.('button, a, [role="button"], [data-sfx]')
      );
      setIsHoveredControl(nearAction);
    };

    const resetGaze = () => {
      setPupilOffset({ x: 0, y: 0 });
      setIsHoveredControl(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', resetGaze);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', resetGaze);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [motionActive, isReducedMotion, animationBudget, tier]);

  // Subtle ambient idle pose cycle (wave / yawn) when user is inactive
  useEffect(() => {
    if (!motionActive || overrideAction || ignoreGlobalMood) {
      setIdlePose('idle');
      return;
    }
    let poseResetTimer: ReturnType<typeof setTimeout> | null = null;
    const interval = window.setInterval(() => {
      const inactiveMs = Date.now() - lastInteractionTime.current;
      if (inactiveMs < 5000 || isSquishing || activeSpeech !== null) return;
      const nextPose: 'wave' | 'yawn' = inactiveMs > 15000 ? 'yawn' : 'wave';
      setIdlePose(nextPose);
      if (poseResetTimer) clearTimeout(poseResetTimer);
      poseResetTimer = setTimeout(() => setIdlePose('idle'), 1900);
    }, 9000);

    return () => {
      window.clearInterval(interval);
      if (poseResetTimer) clearTimeout(poseResetTimer);
    };
  }, [motionActive, overrideAction, ignoreGlobalMood, isSquishing, activeSpeech]);

  // Direct click / tap on mascot body
  const handleInteraction = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();

      if (!interactive) {
        onClick?.();
        return;
      }

      markUserInteraction();

      if (soundEnabled && !hideDialogueAndEmojis) {
        const soundMap: Partial<Record<MascotExpression, KawaiiSoundType>> = {
          happy: 'happy',
          sad: 'sad',
          scared: 'scared',
          angry: 'angry',
          jealous: 'jealous',
          love: 'love',
          excited: 'excited',
          winking: 'happy',
          thinking: 'pop',
          sleeping: 'squeak',
          surprised: 'scared',
          'thumbs-up': 'happy',
        };
        playKawaiiSound(soundMap[currentExpr] || 'happy');
      }

      setIsSquishing(true);
      if (!ignoreGlobalMood) {
        incrementPetCount();
      }

      if (!hideDialogueAndEmojis) {
        const particleMap: Partial<Record<MascotExpression, ParticleKind[]>> = {
          happy: ['flower', 'sparkle', 'star', 'note'],
          sad: ['droplet', 'moon', 'sparkle'],
          scared: ['droplet', 'ghost', 'bolt', 'alert'],
          angry: ['flame', 'bolt', 'alert'],
          jealous: ['bolt', 'alert', 'sparkle'],
          love: ['heart', 'flower', 'sparkle'],
          excited: ['flame', 'sparkle', 'snack', 'bolt'],
          winking: ['sparkle', 'star', 'heart'],
          thinking: ['sparkle', 'star', 'moon'],
          sleeping: ['moon', 'star', 'sparkle'],
          surprised: ['alert', 'sparkle', 'bolt'],
          'thumbs-up': ['star', 'sparkle', 'heart'],
        };

        const kinds = particleMap[currentExpr] || ['sparkle', 'heart'];
        const newParticles: ParticleItem[] = Array.from({ length: 5 }).map((_, i) => ({
          id: Date.now() + i,
          kind: kinds[Math.floor(Math.random() * kinds.length)],
          x: (Math.random() - 0.5) * 60,
          y: (Math.random() - 0.5) * 30,
        }));
        setParticles((prev) => [...prev.slice(-10), ...newParticles]);
      }

      if (!hideDialogueAndEmojis && (canShowSpeech || speechText)) {
        const quotes = getMoodQuotes(currentExpr);
        const quote = speechText || pickRandomQuote(quotes);
        setActiveSpeech(quote);
        if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
        speechTimerRef.current = setTimeout(() => {
          setActiveSpeech(null);
        }, 3200);
      }

      if (squishTimerRef.current) clearTimeout(squishTimerRef.current);
      squishTimerRef.current = setTimeout(() => {
        setIsSquishing(false);
      }, 440);

      onClick?.();
    },
    [canShowSpeech, currentExpr, getMoodQuotes, hideDialogueAndEmojis, ignoreGlobalMood, incrementPetCount, interactive, markUserInteraction, onClick, pickRandomQuote, soundEnabled, speechText]
  );

  // Pure CSS compositor class selection (respects reduced motion)
  const getBodyAnimationClass = () => {
    if (isReducedMotion) return '';
    if (isSquishing) return 'animate-kuro-squish';
    if (!motionActive || !idleFloat) return '';

    switch (currentExpr) {
      case 'excited':
      case 'love':
        return 'animate-kuro-excited';
      case 'sad':
      case 'sleeping':
        return 'animate-kuro-sad';
      case 'scared':
        return 'animate-kuro-scared';
      case 'angry':
        return 'animate-kuro-angry';
      default:
        return 'animate-kuro-idle';
    }
  };

  return (
    <div
      ref={rootRef}
      className={`inline-block relative select-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      onClick={interactive ? handleInteraction : onClick}
    >
      {/* Interactive Speech Dialogue Bubble: Auto-scaled, compact, adaptive so text is never clipped */}
      <AnimatePresence>
        {activeSpeech && !ignoreGlobalMood && !hideDialogueAndEmojis && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: -6 }}
            transition={{ type: 'spring', damping: 18, stiffness: 340 }}
            className={`absolute left-1/2 -translate-x-1/2 z-50 w-max max-w-[min(150px,calc(100vw-52px))] sm:max-w-[175px] whitespace-normal text-center break-words rounded-xl bg-[#141824] border border-[#38bdf8] pointer-events-none -top-7 sm:-top-8 ${
              activeSpeech.length > 55
                ? 'px-2 py-0.5'
                : activeSpeech.length > 28
                ? 'px-2 py-0.5 sm:px-2.5 sm:py-1'
                : 'px-2.5 py-1 sm:px-3 sm:py-1'
            }`}
          >
            <span
              className={`font-bold text-white font-['KuroFont'] flex items-center justify-center text-center ${
                activeSpeech.length > 55
                  ? 'text-[8px] sm:text-[8.5px] leading-tight'
                  : activeSpeech.length > 28
                  ? 'text-[8.5px] sm:text-[9.5px] leading-snug'
                  : 'text-[9.5px] sm:text-[10px] leading-snug'
              }`}
            >
              {activeSpeech}
            </span>
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#141824]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Mood Particles Burst */}
      <AnimatePresence>
        {enableParticles && !hideDialogueAndEmojis && !isReducedMotion && particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 1, scale: 0.4, x: p.x, y: p.y }}
            animate={{
              opacity: 0,
              scale: 1.25,
              y: p.y - 45,
              x: p.x,
              rotate: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' as const }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 pointer-events-none z-30"
          >
            <MascotParticleIcon kind={p.kind} />
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Mascot Image Container */}
      <div className="w-full h-full relative flex items-center justify-center">
        <div
          className={`w-full h-full relative flex items-center justify-center ${getBodyAnimationClass()}`}
        >
          {/* Base Mascot: KuroCon.png for winking without outfit, KuroCon_clean.png whenever an outfit or dynamic expression is shown */}
          <img
            src={!costumeDef && currentExpr === 'winking' && !isBlinking ? './KuroCon.png' : './KuroCon_clean.png'}
            alt="KuroTube Mascot Kuro"
            decoding="sync"
            loading="eager"
            className="w-full h-full object-contain pointer-events-none select-none"
            onError={(e) => {
              const target = e.currentTarget;
              const isDefaultWink = !costumeDef && currentExpr === 'winking' && !isBlinking;
              if (isDefaultWink) {
                if (target.src.indexOf('aistudio') === -1) {
                  target.src = '/KuroCon.png';
                  target.onerror = () => {
                    target.src = '/assets/aistudio/KuroCon_d7671897.png';
                  };
                }
              } else {
                if (target.src.indexOf('aistudio') === -1) {
                  target.src = '/KuroCon_clean.png';
                  target.onerror = () => {
                    target.src = '/assets/aistudio/KuroCon_clean.png';
                  };
                }
              }
            }}
          />

          {/* Dynamic Articulated SVG Expression & Tentacle Overlays with Spring-based Mood Transition */}
          <svg
            viewBox="0 0 100 100"
            overflow="hidden"
            className="absolute inset-0 w-full h-full pointer-events-none z-10 select-none"
          >
            {/* DEFINITIONS FOR GRADIENTS & GLOWS */}
            <defs>
              <linearGradient id="takoSkinPatch" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4bc2fd" />
                <stop offset="100%" stopColor="#42bcfd" />
              </linearGradient>
              <linearGradient id="takoTearGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
              <linearGradient id="takoFireEye" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
            </defs>

            {/* Matched Costume Expression OR Generic Mood Expression */}
            {showCostumeFace && costumeDef ? (
              <MascotCostumeFaceLayer
                face={costumeDef.face}
                palette={costumeDef.palette}
                isBlinking={isBlinking && isAnimated}
              />
            ) : (
              <>
                {/* Dynamic winking face when base image is KuroCon_clean.png (e.g., outfit equipped with useOutfitExpression=false) */}
                {currentExpr === 'winking' && costumeDef && !(isBlinking && motionActive) && (
                  <g id="dynamicFaceWinking">
                    <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
                      <ellipse cx="33" cy="44" rx="4.8" ry="5.5" fill="#111827" />
                      <circle cx="31.5" cy="42" r="2" fill="#ffffff" />
                      <circle cx="35" cy="46.5" r="1" fill="#bae6fd" opacity="0.75" />
                    </g>
                    <path
                      d="M 57 45 Q 63 39 69 45"
                      fill="none"
                      stroke="#111827"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path d="M 67 43 L 70 40.5" stroke="#111827" strokeWidth="1.7" strokeLinecap="round" />
                    <ellipse cx="25" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                    <ellipse cx="69" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                    <path d="M 42 51 Q 46.5 58 51 51 Z" fill="#111827" />
                    <path d="M 43.5 53 Q 46.5 57.5 49.5 53 Z" fill="#f472b6" />
                  </g>
                )}

                {/* Natural idle blinking overlay for default winking expression */}
                {currentExpr === 'winking' && isBlinking && isAnimated && (
                  <g id="idleBlinkWinking">
                    <path
                      d="M 27 45 Q 33 46.5 39 45"
                      fill="none"
                      stroke="#111827"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 57 45 Q 63 46.5 69 45"
                      fill="none"
                      stroke="#111827"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <ellipse cx="25" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                    <ellipse cx="69" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                    <path d="M 42 51 Q 46.5 58 51 51 Z" fill="#111827" />
                    <path d="M 43.5 53 Q 46.5 57.5 49.5 53 Z" fill="#f472b6" />
                  </g>
                )}

                {/* EXPRESSION MODES: Immediate instant expression rendering */}
                {currentExpr !== 'winking' && (
                  <g id="dynamicFaceLayer">

                  {/* IDLE BLINK OVERLAY: When mascot blinks while inactive, both eyes smoothly close into sweet anime arcs */}
                  {isBlinking && currentExpr !== 'sleeping' && isAnimated ? (
                    <g id="idleBlinkActive">
                      <path
                        d="M 27 45 Q 33 46.5 39 45"
                        fill="none"
                        stroke="#111827"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 57 45 Q 63 46.5 69 45"
                        fill="none"
                        stroke="#111827"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      {/* Mouth retained for expression */}
                      {currentExpr === 'happy' || currentExpr === 'excited' ? (
                        <path d="M 42 51 Q 46.5 58 51 51 Z" fill="#111827" />
                      ) : (
                        <path d="M 43 53 Q 46.5 56 50 53" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
                      )}
                    </g>
                  ) : (
                    <>
                      {/* ===== 1. HAPPY (Senang) ===== */}
                      {currentExpr === 'happy' && (
                        <g>
                          <path
                            d="M 27 45 Q 33 39 39 45"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 57 45 Q 63 39 69 45"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <ellipse cx="25" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                          <ellipse cx="69" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                          <path d="M 42 51 Q 46.5 58 51 51 Z" fill="#111827" />
                          <path d="M 43.5 53 Q 46.5 57.5 49.5 53 Z" fill="#f472b6" />
                        </g>
                      )}

                      {/* ===== 2. SAD (Sedih) ===== */}
                      {currentExpr === 'sad' && (
                        <g>
                          <path d="M 27 38.5 Q 32 37.5 37 35" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
                          <path d="M 69 38.5 Q 64 37.5 59 35" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
                          <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
                            <ellipse cx="33" cy="45" rx="5" ry="6" fill="#1e293b" />
                            <ellipse cx="63" cy="45" rx="5" ry="6" fill="#1e293b" />
                            <circle cx="31.5" cy="43" r="2.2" fill="#ffffff" />
                            <circle cx="34.5" cy="47" r="1.1" fill="#bae6fd" />
                            <circle cx="61.5" cy="43" r="2.2" fill="#ffffff" />
                            <circle cx="64.5" cy="47" r="1.1" fill="#bae6fd" />
                          </g>
                          <path
                            d="M 43 54.5 Q 46.5 50 50 54.5"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 28 47 Q 26 53 27 58 Q 28 62 30 60 Q 31 54 28 47 Z"
                            fill="url(#takoTearGrad)"
                            opacity="0.9"
                          />
                          <path
                            d="M 68 47 Q 70 53 69 58 Q 68 62 66 60 Q 65 54 68 47 Z"
                            fill="url(#takoTearGrad)"
                            opacity="0.9"
                          />
                        </g>
                      )}

                      {/* ===== 3. SCARED (Takut) ===== */}
                      {currentExpr === 'scared' && (
                        <g>
                          <circle cx="33" cy="44" r="5.5" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
                          <circle cx="63" cy="44" r="5.5" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
                          <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
                            <circle cx="33" cy="44" r="2" fill="#111827" />
                            <circle cx="63" cy="44" r="2" fill="#111827" />
                          </g>
                          <path
                            d="M 43 53 L 45 55 L 47 52 L 49 55 L 51 53"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M 72 32 Q 74 38 72 41 Q 70 41 70 38 Z"
                            fill="#38bdf8"
                            opacity="0.95"
                          />
                          <path
                            d="M 24 33 Q 22 39 24 42 Q 26 42 26 39 Z"
                            fill="#38bdf8"
                            opacity="0.95"
                          />
                        </g>
                      )}

                      {/* ===== 4. ANGRY (Marah) ===== */}
                      {currentExpr === 'angry' && (
                        <g>
                          <line x1="26" y1="38" x2="38" y2="43" stroke="#b91c1c" strokeWidth="2.8" strokeLinecap="round" />
                          <line x1="70" y1="38" x2="58" y2="43" stroke="#b91c1c" strokeWidth="2.8" strokeLinecap="round" />
                          <circle cx="33" cy="45" r="4.8" fill="url(#takoFireEye)" stroke="#450a0a" strokeWidth="1.5" />
                          <circle cx="63" cy="45" r="4.8" fill="url(#takoFireEye)" stroke="#450a0a" strokeWidth="1.5" />
                          <circle cx="34" cy="44" r="1.5" fill="#fef08a" />
                          <circle cx="62" cy="44" r="1.5" fill="#fef08a" />
                          <ellipse cx="25" cy="52" rx="4.5" ry="2.2" fill="#ef4444" opacity="0.5" />
                          <ellipse cx="69" cy="52" rx="4.5" ry="2.2" fill="#ef4444" opacity="0.5" />
                          <path
                            d="M 42 54 L 51 54 M 43 52 L 43 56 M 46.5 52 L 46.5 56 M 50 52 L 50 56"
                            stroke="#111827"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <g transform="translate(72, 29) scale(0.58)">
                            <path
                              d="M 4 0 Q 8 8 16 4 M 16 4 Q 12 12 16 20 M 16 20 Q 8 16 0 16 M 0 16 Q 4 8 4 0"
                              fill="none"
                              stroke="#ef4444"
                              strokeWidth="3.2"
                              strokeLinecap="round"
                            />
                          </g>
                        </g>
                      )}

                      {/* ===== 5. JEALOUS (Cemburu) ===== */}
                      {currentExpr === 'jealous' && (
                        <g>
                          <path
                            d="M 27 43 L 38 43"
                            stroke="#111827"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <ellipse cx="36" cy="46" rx="2.5" ry="2" fill="#111827" />
                          <path
                            d="M 58 43 L 69 43"
                            stroke="#111827"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <ellipse cx="67" cy="46" rx="2.5" ry="2" fill="#111827" />
                          <ellipse cx="23" cy="51" rx="5" ry="3.5" fill="#f43f5e" opacity="0.75" />
                          <ellipse cx="71" cy="51" rx="5" ry="3.5" fill="#f43f5e" opacity="0.75" />
                          <path
                            d="M 43 53 Q 46 51 47 54 Q 48 51 51 53"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                          <g transform="translate(14, 46) scale(0.65)">
                            <circle cx="2" cy="2" r="3" fill="#cbd5e1" opacity="0.7" />
                            <circle cx="6" cy="0" r="4" fill="#cbd5e1" opacity="0.85" />
                            <circle cx="10" cy="3" r="2.5" fill="#cbd5e1" opacity="0.7" />
                          </g>
                        </g>
                      )}

                      {/* ===== 6. LOVE (Cinta) ===== */}
                      {currentExpr === 'love' && (
                        <g>
                          <path
                            d="M 33 46 C 33 43 28 39 28 44 C 28 47 33 50 33 50 C 33 50 38 47 38 44 C 38 39 33 43 33 46 Z"
                            fill="#f43f5e"
                          />
                          <path
                            d="M 63 46 C 63 43 58 39 58 44 C 58 47 63 50 63 50 C 63 50 68 47 68 44 C 68 39 63 43 63 46 Z"
                            fill="#f43f5e"
                          />
                          <ellipse cx="24" cy="52" rx="5" ry="3" fill="#fb7185" opacity="0.9" />
                          <ellipse cx="70" cy="52" rx="5" ry="3" fill="#fb7185" opacity="0.9" />
                          <path
                            d="M 45 52 Q 48 50 47 54 Q 48 57 45 55"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                        </g>
                      )}

                      {/* ===== 7. EXCITED (Semangat) ===== */}
                      {currentExpr === 'excited' && (
                        <g>
                          <path
                            d="M 33 39 L 34.5 43 L 38 44.5 L 34.5 46 L 33 50 L 31.5 46 L 28 44.5 L 31.5 43 Z"
                            fill="#facc15"
                            stroke="#ca8a04"
                            strokeWidth="0.8"
                          />
                          <circle cx="33" cy="44.5" r="1.2" fill="#ffffff" />
                          <path
                            d="M 63 39 L 64.5 43 L 68 44.5 L 64.5 46 L 63 50 L 61.5 46 L 58 44.5 L 61.5 43 Z"
                            fill="#facc15"
                            stroke="#ca8a04"
                            strokeWidth="0.8"
                          />
                          <circle cx="63" cy="44.5" r="1.2" fill="#ffffff" />
                          <path d="M 42 50 Q 46.5 59 51 50 Z" fill="#111827" />
                          <path d="M 43.5 52 Q 46.5 58 49.5 52 Z" fill="#fb7185" />
                        </g>
                      )}

                      {/* ===== 8. THINKING (Mikir) ===== */}
                      {currentExpr === 'thinking' && (
                        <g>
                          <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
                            <circle cx="33" cy="44" r="5" fill="#111827" />
                            <circle cx="33" cy="42" r="2.2" fill="#ffffff" />
                            <circle cx="63" cy="44" r="5" fill="#111827" />
                            <circle cx="63" cy="42" r="2.2" fill="#ffffff" />
                          </g>
                          <path
                            d="M 43 53 Q 47 55 50 52"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </g>
                      )}

                      {/* ===== 9. SLEEPING (Tidur) ===== */}
                      {currentExpr === 'sleeping' && (
                        <g>
                          <line x1="28" y1="45" x2="38" y2="45" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
                          <line x1="58" y1="45" x2="68" y2="45" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
                          <ellipse cx="46.5" cy="53" rx="2" ry="2.5" fill="#111827" />
                        </g>
                      )}

                      {/* ===== 10. SURPRISED (Kaget / Takjub) ===== */}
                      {currentExpr === 'surprised' && (
                        <g>
                          <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
                            <circle cx="33" cy="43" r="5.5" fill="#111827" />
                            <circle cx="32" cy="41" r="2.2" fill="#ffffff" />
                            <circle cx="63" cy="43" r="5.5" fill="#111827" />
                            <circle cx="62" cy="41" r="2.2" fill="#ffffff" />
                          </g>
                          <ellipse cx="46.5" cy="54" rx="3.5" ry="4.5" fill="#111827" />
                          <ellipse cx="46.5" cy="55" rx="2" ry="2.5" fill="#f472b6" />
                        </g>
                      )}

                      {/* ===== 11. THUMBS-UP (Mantap) ===== */}
                      {currentExpr === 'thumbs-up' && (
                        <g>
                          <path
                            d="M 27 45 Q 33 39 39 45"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <ellipse cx="63" cy="44" rx="4.5" ry="5.5" fill="#111827" />
                          <circle cx="61.5" cy="42" r="2" fill="#ffffff" />
                          <ellipse cx="25" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                          <ellipse cx="69" cy="52" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.85" />
                          <path
                            d="M 43 52 Q 46.5 56 50 52"
                            fill="none"
                            stroke="#111827"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 75 36 L 76.5 39.5 L 80 41 L 76.5 42.5 L 75 46 L 73.5 42.5 L 70 41 L 73.5 39.5 Z"
                            fill="#facc15"
                          />
                        </g>
                      )}
                    </>
                  )}
                </g>
            )}
              </>
            )}

            {/* Dynamic Interactive Tentacle Accents + Eye-tracking / Yawn / Wave cues */}
            <g id="dynamicTentacleAccents" opacity={motionActive && !ignoreGlobalMood ? 0.9 : 0.6}>
              {currentExpr === 'angry' && !ignoreGlobalMood && (
                <path
                  d="M 15 90 Q 25 86 35 90 M 65 90 Q 75 86 85 90"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
              {currentExpr === 'scared' && !ignoreGlobalMood && (
                <path
                  d="M 12 75 L 8 77 M 14 82 L 10 84 M 86 75 L 90 77 M 84 82 L 88 84"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
              {currentExpr === 'happy' && !ignoreGlobalMood && (
                <circle cx="10" cy="74" r="1.5" fill="#38bdf8" opacity="0.8" />
              )}
              {effectivePose === 'wave' && (
                <path
                  d="M 79 65 Q 87 57 84 49"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              )}
              {effectivePose === 'yawn' && (
                <ellipse cx="46.5" cy="54" rx="2.8" ry="3.4" fill="#f472b6" opacity="0.75" />
              )}
              {isHoveredControl && effectivePose === 'idle' && (
                <circle cx="84" cy="30" r="1.8" fill="#38bdf8" opacity="0.85" />
              )}
            </g>

            {/* Equipped Shop Mascot Costume Headgear, Collar & Held Prop */}
            {costumeDef && <MascotCostumeItemLayer costume={costumeDef} />}
          </svg>

          {/* Ambient Mood Aura Glow */}
          {!ignoreGlobalMood && (
            <>
              {currentExpr === 'angry' && (
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.28) 0%, transparent 70%)' }}
                />
              )}
              {currentExpr === 'sad' && (
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)' }}
                />
              )}
              {currentExpr === 'love' && (
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.25) 0%, transparent 70%)' }}
                />
              )}
              {currentExpr === 'excited' && (
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.25) 0%, transparent 70%)' }}
                />
              )}
              {currentExpr === 'scared' && (
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)' }}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
});
TakoMascot.displayName = 'TakoMascot';
