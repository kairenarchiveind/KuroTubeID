import { BadgeRarity, GamificationLevelId, ShopItemDoc } from '../../types';

export type CostumeThemeGroup =
  | 'classic'
  | 'sports'
  | 'professions'
  | 'fantasy'
  | 'scifi'
  | 'matsuri'
  | 'music'
  | 'culinary'
  | 'cozy'
  | 'adventure';

export type CostumeEyeStyle =
  | 'happy_arc'
  | 'determined'
  | 'starry_idol'
  | 'wink_charm'
  | 'focused_squint'
  | 'round_shiny'
  | 'ninja_sharp'
  | 'sleepy_cozy'
  | 'fierce_flame'
  | 'spiral_hypno'
  | 'heart_eyes'
  | 'sparkle_curious'
  | 'calm_zen'
  | 'pixel_optics'
  | 'monocle_witty'
  | 'shocked_wide'
  | 'cat_slit'
  | 'cool_half'
  | 'glowing_cyber'
  | 'dizzy_spiral';

export type CostumeBrowStyle =
  | 'none'
  | 'confident'
  | 'determined'
  | 'curious'
  | 'gentle'
  | 'fierce'
  | 'raised_one'
  | 'sleepy';

export type CostumeMouthStyle =
  | 'open_cheer'
  | 'confident_grin'
  | 'cat_uwu'
  | 'smirk'
  | 'whistle_blow'
  | 'chomp_toast'
  | 'singing_o'
  | 'serene_smile'
  | 'shark_fang'
  | 'tongue_blep'
  | 'straw_sip'
  | 'pout_cute'
  | 'mustache_smile'
  | 'excited_shout'
  | 'zen_line';

export type CostumeCheekStyle =
  | 'soft_blush'
  | 'rosy_glow'
  | 'sports_stripe'
  | 'sweat_drop'
  | 'star_sticker'
  | 'heart_sticker'
  | 'cat_whiskers'
  | 'freckles'
  | 'band_aid'
  | 'music_note'
  | 'cyber_circuit'
  | 'lightning_mark'
  | 'none';

export type CostumeEyewear =
  | 'none'
  | 'cyber_visor'
  | 'cool_shades'
  | 'round_specs'
  | 'swim_goggles'
  | 'aviator_goggles'
  | 'monocle'
  | 'vr_headset'
  | 'racing_visor'
  | 'welding_goggles'
  | 'night_nvg'
  | 'heart_glasses'
  | 'star_glasses'
  | 'ski_goggles'
  | 'sleep_mask';

export type CostumeHeadgear =
  | 'none'
  | 'sailor_cap'
  | 'sakura_bow'
  | 'oni_mask'
  | 'crown_aurora'
  | 'sweat_band'
  | 'keeper_cap'
  | 'basket_band'
  | 'tennis_visor'
  | 'baseball_cap'
  | 'boxing_headgear'
  | 'karate_hachimaki'
  | 'swim_cap'
  | 'cycling_helmet'
  | 'f1_helmet'
  | 'skate_helmet'
  | 'chef_toque'
  | 'detective_deerstalker'
  | 'astro_helmet'
  | 'doctor_mirror'
  | 'fire_helmet'
  | 'police_cap'
  | 'pilot_cap'
  | 'grad_cap'
  | 'artist_beret'
  | 'Hardhat'
  | 'wizard_hat'
  | 'knight_helm'
  | 'elven_circlet'
  | 'viking_horns'
  | 'angel_halo'
  | 'demon_horns'
  | 'witch_hat'
  | 'jester_hat'
  | 'nekomimi_ears'
  | 'usagi_ears'
  | 'fox_ears'
  | 'panda_hood'
  | 'frog_hood'
  | 'dino_hood'
  | 'shiba_hood'
  | 'bear_hood'
  | 'penguin_hood'
  | 'bee_antennae'
  | 'unicorn_horn'
  | 'rgb_headset'
  | 'mecha_crest'
  | 'antenna_bot'
  | 'holo_halo'
  | 'kabuto_crest'
  | 'shinobi_plate'
  | 'kitsune_side'
  | 'straw_kasa'
  | 'taiko_band'
  | 'idol_tiara'
  | 'rock_spiky_clip'
  | 'dj_cans'
  | 'conductor_hat'
  | 'maiko_kanzashi'
  | 'santa_hat'
  | 'pumpkin_stem'
  | 'pirate_tricorne'
  | 'safari_pith'
  | 'cowboy_hat'
  | 'scuba_mask'
  | 'explorer_hood'
  | 'winter_beanie'
  | 'flower_crown'
  | 'leaf_sprout'
  | 'towel_onsen'
  | 'ramen_bowl_hat'
  | 'boba_cap'
  | 'strawberry_beret'
  | 'sushi_band'
  | 'barista_cap'
  | 'pastry_ribbon'
  | 'star_beret';

export type CostumeNeckwear =
  | 'none'
  | 'sailor_kerchief'
  | 'jersey_collar'
  | 'referee_stripes'
  | 'kimono_eri'
  | 'chef_scarf'
  | 'tux_bowtie'
  | 'red_tie'
  | 'stethoscope'
  | 'cape_clasp'
  | 'hero_scarf'
  | 'astro_ring'
  | 'cyber_choker'
  | 'idol_ribbon'
  | 'apron_bib'
  | 'scarf_cozy'
  | 'bell_collar'
  | 'armor_gorget'
  | 'hoodie_strings'
  | 'lei_flowers'
  | 'royal_mantle';

export type CostumeHeldProp =
  | 'none'
  | 'soccer_ball'
  | 'keeper_gloves_ball'
  | 'basketball'
  | 'tennis_racket'
  | 'badminton_racket'
  | 'baseball_bat'
  | 'boxing_glove'
  | 'dumbbell'
  | 'surfboard'
  | 'skateboard'
  | 'bow_arrow'
  | 'fencing_foil'
  | 'trophy_gold'
  | 'whistle_card'
  | 'magnifying_glass'
  | 'frying_pan'
  | 'whisk'
  | 'ramen_chopsticks'
  | 'boba_cup'
  | 'ice_cream_cone'
  | 'sushi_plate'
  | 'pizza_slice'
  | 'baguette'
  | 'coffee_mug'
  | 'matcha_bowl'
  | 'onigiri'
  | 'taiyaki'
  | 'electric_guitar'
  | 'microphone'
  | 'vinyl_disc'
  | 'violin'
  | 'baton_music'
  | 'trumpet'
  | 'drumsticks'
  | 'lightstick'
  | 'magic_wand'
  | 'crystal_orb'
  | 'sword_shield'
  | 'potion_flask'
  | 'spellbook'
  | 'katana'
  | 'shuriken'
  | 'paper_fan'
  | 'lantern_chochin'
  | 'omikuji'
  | 'gamepad'
  | 'laser_blaster'
  | 'holo_tablet'
  | 'wrench'
  | 'paintbrush'
  | 'camera'
  | 'clapperboard'
  | 'syringe'
  | 'fire_hose'
  | 'compass'
  | 'treasure_coin'
  | 'fishing_rod'
  | 'binoculars'
  | 'pillow'
  | 'rubber_duck'
  | 'book_stack'
  | 'yarn_ball'
  | 'honey_jar'
  | 'leaf_umbrella'
  | 'candy_bucket'
  | 'gift_box'
  | 'flower_bouquet'
  | 'checkered_flag'
  | 'gold_medal'
  | 'plunger_toy'
  | 'lasso_rope';

export interface CostumeFaceSpec {
  eyeStyle: CostumeEyeStyle;
  browStyle: CostumeBrowStyle;
  mouthStyle: CostumeMouthStyle;
  cheekStyle: CostumeCheekStyle;
  eyewear?: CostumeEyewear;
}

export interface CostumePalette {
  primary: string;
  secondary: string;
  accent: string;
  eyeColor?: string;
}

export interface MascotCostumeDef {
  id: string;
  previewToken: string;
  themeGroup: CostumeThemeGroup;
  name: string;
  nameId: string;
  description: string;
  descriptionId: string;
  captionEn: string;
  captionId: string;
  rarity: BadgeRarity;
  priceCoins: number;
  minLevel: GamificationLevelId;
  seasonalEventId?: string;
  face: CostumeFaceSpec;
  headgear: CostumeHeadgear;
  neckwear: CostumeNeckwear;
  heldProp: CostumeHeldProp;
  palette: CostumePalette;
  quoteId?: string;
  quoteEn?: string;
}

export const COSTUME_THEME_LABELS: Record<'all' | CostumeThemeGroup, { id: string; en: string }> = {
  all: { id: 'Semua Tema', en: 'All Themes' },
  classic: { id: 'Klasik & Ikonik', en: 'Classic & Iconic' },
  sports: { id: 'Arena Olahraga', en: 'Sports Arena' },
  professions: { id: 'Profesi & Pahlawan', en: 'Professions' },
  fantasy: { id: 'Fantasi & RPG', en: 'Fantasy & RPG' },
  scifi: { id: 'Sci-Fi & Siber', en: 'Sci-Fi & Cyber' },
  matsuri: { id: 'Matsuri Jepang', en: 'Japan Matsuri' },
  music: { id: 'Musik & Idol', en: 'Music & Idol' },
  culinary: { id: 'Kuliner & Kafe', en: 'Culinary & Cafe' },
  cozy: { id: 'Santai & Hewan', en: 'Cozy & Animal' },
  adventure: { id: 'Petualang & Musiman', en: 'Adventure & Seasonal' },
};

type RawCostumeTuple = [
  token: string,
  themeGroup: CostumeThemeGroup,
  name: string,
  nameId: string,
  description: string,
  descriptionId: string,
  rarity: BadgeRarity,
  priceCoins: number,
  minLevel: GamificationLevelId,
  eyeStyle: CostumeEyeStyle,
  browStyle: CostumeBrowStyle,
  mouthStyle: CostumeMouthStyle,
  cheekStyle: CostumeCheekStyle,
  eyewear: CostumeEyewear,
  headgear: CostumeHeadgear,
  neckwear: CostumeNeckwear,
  heldProp: CostumeHeldProp,
  primary: string,
  secondary: string,
  accent: string,
  eyeColor?: string,
  seasonalEventId?: string,
];

const RAW_COSTUMES: RawCostumeTuple[] = [
  // ================= 1. CLASSIC & ICONIC (9 items, incl. preserved 5) =================
  ['sailor_cap', 'classic', 'Harbor Sailor Cap', 'Topi Pelaut Pelabuhan', 'Crisp navy-white sailor cap with joyful sea-breeze expression and kerchief.', 'Topi pelaut biru putih dengan ekspresi ceria angin laut dan syal pelaut.', 'common', 70, 0, 'happy_arc', 'confident', 'open_cheer', 'soft_blush', 'none', 'sailor_cap', 'sailor_kerchief', 'compass', '#f8fafc', '#1d4ed8', '#38bdf8'],
  ['sakura_bow', 'classic', 'Sakura Festival Ribbon', 'Pita Festival Sakura', 'Festive pink ribbon with blushing idol gaze and blossom smile.', 'Pita festival sakura manis dengan tatapan berbinar dan senyum lembut.', 'rare', 110, 1, 'starry_idol', 'gentle', 'cat_uwu', 'rosy_glow', 'none', 'sakura_bow', 'idol_ribbon', 'flower_bouquet', '#f472b6', '#9d174d', '#fbcfe8'],
  ['cyber_visor', 'classic', 'Neon Cyber Visor', 'Visor Siber Neon', 'Futuristic cyan AR visor with pixel-optic stare and cyber smirk.', 'Visor AR sian futuristik dengan tatapan optik siber dan senyum percaya diri.', 'epic', 170, 2, 'glowing_cyber', 'determined', 'smirk', 'cyber_circuit', 'cyber_visor', 'none', 'cyber_choker', 'holo_tablet', '#06b6d4', '#0e7490', '#38bdf8', '#22d3ee'],
  ['oni_mask', 'classic', 'Matsuri Kitsune Mask', 'Topeng Festival Kitsune', 'Limited seasonal festival mask with mischievous grin and lantern prop.', 'Topeng festival terbatas dengan cengiran ceria dan lampion festival.', 'limited', 210, 1, 'wink_charm', 'confident', 'confident_grin', 'rosy_glow', 'none', 'oni_mask', 'kimono_eri', 'lantern_chochin', '#fff1f2', '#e11d48', '#fbbf24', undefined, 'evt_sakura_wave_2026'],
  ['crown_aurora', 'classic', 'Sovereign Aurora Crown', 'Mahkota Aurora Penguasa', 'Golden crystal crown crafted for Ocean Sovereigns with regal serene eyes.', 'Mahkota kristal emas untuk Penguasa Samudra dengan ekspresi berwibawa.', 'legendary', 350, 4, 'starry_idol', 'confident', 'serene_smile', 'star_sticker', 'none', 'crown_aurora', 'royal_mantle', 'trophy_gold', '#fbbf24', '#92400e', '#38bdf8'],
  ['kuro_director', 'classic', 'Kuro Studio Director', 'Sutradara Studio Kuro', 'Studio beret, clapperboard prop, and sharp creative director focus.', 'Baret sutradara, clapperboard, dan tatapan fokus merancang anime!', 'rare', 95, 1, 'focused_squint', 'confident', 'confident_grin', 'soft_blush', 'round_specs', 'artist_beret', 'tux_bowtie', 'clapperboard', '#1e293b', '#f43f5e', '#facc15'],
  ['classic_gent', 'classic', 'Dapper Gentleman Tako', 'Tako Tuan Muda', 'Shiny golden monocle, dapper mustache grin, and bow tie.', 'Monokel emas berkelas, kumis rapi, dan dasi kupu-kupu.', 'rare', 100, 1, 'monocle_witty', 'raised_one', 'mustache_smile', 'none', 'monocle', 'conductor_hat', 'tux_bowtie', 'coffee_mug', '#334155', '#fbbf24', '#f8fafc'],
  ['star_guardian', 'classic', 'Starlight Guardian Kuro', 'Penjaga Bintang Kuro', 'Celestial beret with glowing star glasses and magical wand.', 'Baret bintang, kacamata bintang bercahaya, dan tongkat cahaya.', 'epic', 150, 2, 'sparkle_curious', 'gentle', 'open_cheer', 'star_sticker', 'star_glasses', 'star_beret', 'cape_clasp', 'magic_wand', '#4f46e5', '#facc15', '#38bdf8'],
  ['hero_red_scarf', 'classic', 'Justice Scarf Striker', 'Pahlawan Syal Merah', 'Bold crimson scarf billowing with fiery justice eyes.', 'Syal merah keadilan dengan mata berapi-api penuh tekad pahlawan.', 'common', 65, 0, 'determined', 'fierce', 'excited_shout', 'band_aid', 'none', 'sweat_band', 'hero_scarf', 'gold_medal', '#ef4444', '#991b1b', '#fde047'],

  // ================= 2. SPORTS ARENA (15 items) =================
  ['football_striker', 'sports', 'Striker Ace Footballer', 'Striker Sepak Bola Andalan', 'Fierce striker gaze, sweatband, jersey collar, and soccer ball ready for kickoff!', 'Tatapan tajam striker, ikat kepala, kerah jersey, dan memegang bola sepak!', 'rare', 90, 0, 'determined', 'fierce', 'confident_grin', 'sports_stripe', 'none', 'sweat_band', 'jersey_collar', 'soccer_ball', '#2563eb', '#ffffff', '#facc15'],
  ['football_keeper', 'sports', 'Golden Glove Keeper', 'Kiper Tangan Emas', 'Focused goalkeeper squint, keeper cap, and outstretched ball save.', 'Tatapan sigap penjaga gawang, topi kiper, dan sarung tangan penepis bola.', 'rare', 95, 0, 'focused_squint', 'determined', 'zen_line', 'sweat_drop', 'none', 'keeper_cap', 'jersey_collar', 'keeper_gloves_ball', '#10b981', '#065f46', '#fde047'],
  ['football_referee', 'sports', 'Match Referee Whistle', 'Wasit Lapangan Siaga', 'Strict referee eyes with whistle blown and yellow/red card ready.', 'Tatapan tegas wasit meniup peluit siap mengangkat kartu pertandingan.', 'common', 75, 0, 'monocle_witty', 'fierce', 'whistle_blow', 'none', 'none', 'keeper_cap', 'referee_stripes', 'whistle_card', '#111827', '#f8fafc', '#facc15'],
  ['basketball_mvp', 'sports', 'Slam Dunk MVP', 'Bintang Slam Dunk MVP', 'Hyped buzzer-beater grin with court headband and spinning basketball.', 'Senyum antusias buzzer-beater, bandana basket, dan bola basket.', 'rare', 100, 1, 'fierce_flame', 'confident', 'excited_shout', 'sports_stripe', 'none', 'basket_band', 'jersey_collar', 'basketball', '#f97316', '#1e293b', '#fde047'],
  ['tennis_ace', 'sports', 'Grand Slam Tennis Ace', 'Petenis Grand Slam', 'Cool wink beneath a crisp sun visor while swinging a tennis racket.', 'Kedipan keren di balik visor tenis sambil mengayun raket.', 'common', 80, 0, 'wink_charm', 'confident', 'confident_grin', 'soft_blush', 'none', 'tennis_visor', 'jersey_collar', 'tennis_racket', '#84cc16', '#f8fafc', '#365314'],
  ['badminton_smash', 'sports', 'Shuttlecock Smash Pro', 'Juara Smash Bulutangkis', 'Lightning-fast badminton focus with sweatdrop and feather shuttle racket.', 'Fokus kilat bulutangkis dengan raket dan kok siap melakukan smash.', 'common', 80, 0, 'determined', 'determined', 'open_cheer', 'sweat_drop', 'none', 'sweat_band', 'jersey_collar', 'badminton_racket', '#0ea5e9', '#e0f2fe', '#ef4444'],
  ['baseball_batter', 'sports', 'Home Run Slugger', 'Pemukul Home Run', 'Cheeky slugger wink with batting cap and wooden home-run bat.', 'Kedipan tengil pemukul bisbol bertopi dengan pemukul kayu andalan.', 'common', 85, 0, 'cool_half', 'confident', 'smirk', 'sports_stripe', 'none', 'baseball_cap', 'jersey_collar', 'baseball_bat', '#dc2626', '#f8fafc', '#d97706'],
  ['boxing_champ', 'sports', 'Heavyweight Champ', 'Juara Tinju Kelas Berat', 'Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove.', 'Mata petarung ring, plester tangguh, pelindung kepala, & sarung tinju!', 'epic', 135, 1, 'fierce_flame', 'fierce', 'shark_fang', 'band_aid', 'none', 'boxing_headgear', 'hero_scarf', 'boxing_glove', '#dc2626', '#fbbf24', '#111827'],
  ['karate_blackbelt', 'sports', 'Dojo Blackbelt Master', 'Master Sabuk Hitam Karate', 'Calm martial arts focus, white-red hachimaki, and championship gold medal.', 'Fokus bela diri tenang, ikat kepala dojo, dan medali emas juara.', 'rare', 115, 1, 'calm_zen', 'determined', 'zen_line', 'none', 'none', 'karate_hachimaki', 'kimono_eri', 'gold_medal', '#f8fafc', '#111827', '#ef4444'],
  ['swimmer_splash', 'sports', 'Ocean Butterfly Swimmer', 'Perenang Gaya Kupu', 'Cheerful splash eyes behind tinted swim goggles and swim cap.', 'Mata ceria di balik kacamata renang dan topi renang hidrodinamis.', 'common', 70, 0, 'round_shiny', 'gentle', 'open_cheer', 'soft_blush', 'swim_goggles', 'swim_cap', 'none', 'gold_medal', '#06b6d4', '#1e40af', '#fde047'],
  ['cyclist_aero', 'sports', 'Tour Sprint Cyclist', 'Pembalap Sepeda Sprint', 'Aerodynamic cycling helmet, sleek sport visor, and energetic grin.', 'Helm balap sepeda aerodinamis, visor sporty, dan senyum berenergi.', 'rare', 105, 1, 'determined', 'determined', 'confident_grin', 'lightning_mark', 'ski_goggles', 'cycling_helmet', 'jersey_collar', 'trophy_gold', '#eab308', '#1e293b', '#38bdf8'],
  ['racer_f1', 'sports', 'Apex Formula Racer', 'Pembalap Formula Apex', 'Pro racing helmet with tinted visor and checkered victory flag!', 'Helm balap profesional lengkap dengan bendera finis juara!', 'epic', 165, 2, 'focused_squint', 'fierce', 'smirk', 'none', 'racing_visor', 'f1_helmet', 'hero_scarf', 'checkered_flag', '#ef4444', '#ffffff', '#facc15'],
  ['surfer_wave', 'sports', 'Tidal Wave Surfer', 'Peselancar Ombak Biru', 'Laid-back shades, tropical lei collar, and bright surfboard.', 'Kacamata santai, kalung bunga tropis, dan papan selancar ombak.', 'rare', 95, 0, 'cool_half', 'confident', 'smirk', 'rosy_glow', 'cool_shades', 'none', 'lei_flowers', 'surfboard', '#0ea5e9', '#f472b6', '#fde047'],
  ['skater_street', 'sports', 'Street Kickflip Skater', 'Skater Trik Jalanan', 'Backwards skate cap, toothy grin, hoodie, and street skateboard.', 'Topi skater terbalik, cengiran keren, hoodie, dan papan skateboard.', 'common', 85, 0, 'wink_charm', 'confident', 'shark_fang', 'band_aid', 'none', 'skate_helmet', 'hoodie_strings', 'skateboard', '#8b5cf6', '#1e293b', '#22d3ee'],
  ['archery_ranger', 'sports', 'Precision Bow Archer', 'Pemanah Presisi Target', 'Laser-sharp single-eye aim with quiver collar and wooden bow.', 'Bidik satu mata super fokus dengan busur panah dan anak panah.', 'rare', 110, 1, 'focused_squint', 'determined', 'zen_line', 'none', 'none', 'elven_circlet', 'cape_clasp', 'bow_arrow', '#16a34a', '#78350f', '#facc15'],
  ['gym_lifter', 'sports', 'Iron Tentacle Lifter', 'Atlet Angkat Besi Kuat', 'Sweating determined face lifting a heavy steel dumbbell!', 'Wajah penuh tekad berkeringat mengangkat barbel besi berat!', 'common', 75, 0, 'fierce_flame', 'fierce', 'pout_cute', 'sweat_drop', 'none', 'sweat_band', 'jersey_collar', 'dumbbell', '#475569', '#ef4444', '#facc15'],
  ['fencer_duelist', 'sports', 'Royal Fencing Duelist', 'Atlet Anggar Elegan', 'Aristocratic focused gaze with crisp fencing foil and victory stance.', 'Tatapan elegan penuh konsentrasi memegang pedang anggar.', 'epic', 140, 2, 'monocle_witty', 'confident', 'smirk', 'none', 'none', 'artist_beret', 'tux_bowtie', 'fencing_foil', '#f8fafc', '#38bdf8', '#cbd5e1'],

  // ================= 3. PROFESSIONS & HEROES (13 items) =================
  ['master_chef', 'professions', 'Five-Star Master Chef', 'Koki Bintang Lima', 'Happy rosy smile under a tall white chef toque while whisking up soup.', 'Senyum ceria di bawah topi koki tinggi sambil mengocok adonan lezat.', 'rare', 95, 0, 'happy_arc', 'gentle', 'open_cheer', 'rosy_glow', 'none', 'chef_toque', 'chef_scarf', 'whisk', '#ffffff', '#ef4444', '#fbbf24'],
  ['detective_noir', 'professions', 'Mystery Clue Detective', 'Detektif Pemecah Misteri', 'Inquisitive eyebrow, monocle stare, deerstalker hat, and magnifying glass.', 'Alis penasaran, monokel, topi detektif, dan kaca pembesar petunjuk.', 'rare', 115, 1, 'monocle_witty', 'curious', 'zen_line', 'none', 'monocle', 'detective_deerstalker', 'red_tie', 'magnifying_glass', '#92400e', '#78350f', '#fde047'],
  ['astronaut_cosmos', 'professions', 'Deep Space Astronaut', 'Astronot Penjelajah Kosmos', 'Wide starry eyes inside a gleaming space helmet holding a laser beacon.', 'Mata berbinar takjub di balik helm luar angkasa menatap galaksi.', 'epic', 180, 2, 'sparkle_curious', 'curious', 'singing_o', 'star_sticker', 'none', 'astro_helmet', 'astro_ring', 'holo_tablet', '#f8fafc', '#2563eb', '#f97316'],
  ['doctor_care', 'professions', 'Dr. Tako Medical Hero', 'Dokter Tako Siaga', 'Kind reassuring smile with head-mirror reflector, stethoscope, and care kit.', 'Senyum ramah menenangkan lengkap dengan stetoskop dan cermin medis.', 'rare', 90, 0, 'round_shiny', 'gentle', 'serene_smile', 'soft_blush', 'round_specs', 'doctor_mirror', 'stethoscope', 'syringe', '#f8fafc', '#0ea5e9', '#ef4444'],
  ['firefighter_rescue', 'professions', 'Blaze Rescue Firefighter', 'Pemadam Kebakaran Tangguh', 'Fearless firefighter stare under yellow rescue helmet with water hose.', 'Tatapan berani di balik helm pemadam kuning dengan selang air penyelamat.', 'rare', 100, 1, 'determined', 'fierce', 'confident_grin', 'sweat_drop', 'none', 'fire_helmet', 'hero_scarf', 'fire_hose', '#dc2626', '#facc15', '#38bdf8'],
  ['police_patrol', 'professions', 'Harbor Patrol Officer', 'Petugas Patroli Pelabuhan', 'Sharp patrol eyes behind cool aviators, peaked cap, and whistle.', 'Tatapan tajam di balik kacamata polisi, topi dinas, dan peluit siaga.', 'common', 85, 0, 'focused_squint', 'confident', 'whistle_blow', 'none', 'cool_shades', 'police_cap', 'red_tie', 'whistle_card', '#1e3a8a', '#fbbf24', '#38bdf8'],
  ['pilot_sky', 'professions', 'Sky Captain Aviator', 'Kapten Pilot Langit', 'Dashing aviator goggles on flight cap with golden wing badge and compass.', 'Kacamata penerbang di topi kapten dengan dasi dan kompas penerbangan.', 'rare', 110, 1, 'wink_charm', 'confident', 'confident_grin', 'soft_blush', 'aviator_goggles', 'pilot_cap', 'chef_scarf', 'compass', '#78350f', '#fbbf24', '#38bdf8'],
  ['scholar_grad', 'professions', 'Top Honor Graduate', 'Sarjana Lulusan Terbaik', 'Studious round glasses, mortarboard cap, crimson tie, and stacked books.', 'Kacamata pintar, topi toga wisuda, dasi merah, dan tumpukan buku.', 'common', 75, 0, 'round_shiny', 'curious', 'serene_smile', 'soft_blush', 'round_specs', 'grad_cap', 'red_tie', 'book_stack', '#1e293b', '#facc15', '#38bdf8'],
  ['painter_atelier', 'professions', 'Atelier Canvas Painter', 'Pelukis Kanvas Atelier', 'Dreamy artistic eyes, velvet beret, and colorful paintbrush.', 'Mata imajinatif penuh inspirasi, baret seniman, dan kuas cat warna.', 'common', 80, 0, 'sparkle_curious', 'gentle', 'cat_uwu', 'rosy_glow', 'none', 'artist_beret', 'chef_scarf', 'paintbrush', '#db2777', '#f472b6', '#38bdf8'],
  ['engineer_mech', 'professions', 'Mecha Pit Mechanic', 'Mekanik Bengkel Mecha', 'Oil-smudged grin with welding goggles, safety helmet, and wrench.', 'Cengiran penuh semangat dengan kacamata las, helm kerja, dan kunci pas.', 'common', 85, 0, 'wink_charm', 'determined', 'smirk', 'band_aid', 'welding_goggles', 'Hardhat', 'apron_bib', 'wrench', '#f59e0b', '#334155', '#38bdf8'],
  ['photo_journalist', 'professions', 'Scoop Camera Reporter', 'Fotografer Berita Cepat', 'Alert camera-flash smile with press cap and DSLR camera ready.', 'Senyum siap jepret momen eksklusif dengan kamera DSLR di tentakel.', 'rare', 95, 1, 'round_shiny', 'curious', 'open_cheer', 'star_sticker', 'none', 'baseball_cap', 'red_tie', 'camera', '#334155', '#38bdf8', '#facc15'],
  ['plumber_tako', 'professions', 'Pipe Fixer Craftsman', 'Ahli Pipa Terpercaya', 'Goofy cheerful grin with thick mustache and trusty plunger prop.', 'Senyum jenaka berkumis tebal siap bereskan masalah pipa seketika.', 'common', 60, 0, 'happy_arc', 'confident', 'mustache_smile', 'rosy_glow', 'none', 'baseball_cap', 'apron_bib', 'plunger_toy', '#dc2626', '#2563eb', '#facc15'],

  // ================= 4. FANTASY & RPG (12 items) =================
  ['arcane_wizard', 'fantasy', 'Arcane Star Wizard', 'Penyihir Bintang Arkana', 'Glowing mystical eyes under a starry pointed hat holding an arcane wand.', 'Mata mistis berbinar di bawah topi penyihir berbintang dan tongkat sihir.', 'epic', 155, 2, 'starry_idol', 'curious', 'serene_smile', 'star_sticker', 'none', 'wizard_hat', 'cape_clasp', 'magic_wand', '#4338ca', '#facc15', '#38bdf8'],
  ['paladin_knight', 'fantasy', 'Silver Crest Paladin', 'Ksatria Pelindung Perak', 'Noble determined eyes behind steel helm crest with sword & shield.', 'Tatapan ksatria gagah berzirah lengkap dengan pedang dan perisai suci.', 'epic', 170, 2, 'determined', 'fierce', 'confident_grin', 'none', 'none', 'knight_helm', 'armor_gorget', 'sword_shield', '#cbd5e1', '#2563eb', '#fbbf24'],
  ['viking_raider', 'fantasy', 'Nordic Storm Viking', 'Viking Badai Utara', 'Roaring fang grin beneath curved horned helmet and wooden battle shield.', 'Cengiran gagah bertaring dengan helm tanduk Viking dan syal bulu hangat.', 'rare', 120, 1, 'fierce_flame', 'fierce', 'shark_fang', 'sports_stripe', 'none', 'viking_horns', 'scarf_cozy', 'sword_shield', '#78350f', '#f8fafc', '#fbbf24'],
  ['celestial_angel', 'fantasy', 'Seraphim Halo Angel', 'Malaikat Halo Surgawi', 'Pure blissful eyes beneath a floating golden halo with healing glow.', 'Mata lembut penuh kedamaian di bawah halo emas bercahaya.', 'epic', 165, 2, 'calm_zen', 'gentle', 'serene_smile', 'rosy_glow', 'none', 'angel_halo', 'idol_ribbon', 'crystal_orb', '#fef08a', '#ffffff', '#38bdf8'],
  ['imp_rascal', 'fantasy', 'Crimson Cheeky Imp', 'Iblis Kecil Jahil', 'Playful sharp grin with cute crimson horns and glowing potion flask.', 'Cengiran jahil bertaring kecil dengan tanduk merah dan ramuan misterius.', 'rare', 110, 1, 'cat_slit', 'fierce', 'tongue_blep', 'heart_sticker', 'none', 'demon_horns', 'cape_clasp', 'potion_flask', '#e11d48', '#111827', '#c084fc'],
  ['potion_witch', 'fantasy', 'Midnight Brew Witch', 'Penyihir Ramuan Malam', 'Sly cat-like wink under wide witch hat brewing bubbly elixirs.', 'Kedipan kucing manis dengan topi penyihir ungu dan botol ramuan ajaib.', 'rare', 125, 1, 'wink_charm', 'confident', 'cat_uwu', 'star_sticker', 'none', 'witch_hat', 'idol_ribbon', 'potion_flask', '#7e22ce', '#f472b6', '#34d399'],
  ['alchemist_sage', 'fantasy', 'Grand Tome Alchemist', 'Alkemis Kitab Kuno', 'Curious spectacles scanning an open ancient spellbook of glowing runes.', 'Kacamata cendekia membaca kitab mantra kuno bercahaya.', 'rare', 120, 1, 'sparkle_curious', 'curious', 'smirk', 'freckles', 'round_specs', 'wizard_hat', 'red_tie', 'spellbook', '#0f766e', '#fbbf24', '#38bdf8'],
  ['elven_oracle', 'fantasy', 'Moonlight Elven Oracle', 'Peramal Peri Rembulan', 'Serene cosmic eyes framed by a golden circlet and floating crystal orb.', 'Tatapan tenang penuh kebijaksanaan bermahkota peri dan bola kristal.', 'epic', 160, 2, 'calm_zen', 'gentle', 'serene_smile', 'soft_blush', 'none', 'elven_circlet', 'cape_clasp', 'crystal_orb', '#34d399', '#fbbf24', '#a78bfa'],
  ['royal_jester', 'fantasy', 'Carnival Court Jester', 'Badut Istana Karnaval', 'Silly spiral-dizzy eyes, playful tongue blep, and twin-bell jester hat!', 'Mata spiral kocak menjulurkan lidah dengan topi lonceng karnaval!', 'rare', 100, 1, 'spiral_hypno', 'raised_one', 'tongue_blep', 'star_sticker', 'none', 'jester_hat', 'bell_collar', 'plunger_toy', '#ec4899', '#facc15', '#8b5cf6'],
  ['dragon_tamer', 'fantasy', 'Ember Dragon Tamer', 'Penunggang Naga Bara', 'Blazing dragon-slit eyes with fiery scarf and crystal flame orb.', 'Mata naga menyala dengan syal bara api dan bola kristal naga.', 'legendary', 280, 3, 'fierce_flame', 'fierce', 'shark_fang', 'lightning_mark', 'none', 'dino_hood', 'hero_scarf', 'crystal_orb', '#ef4444', '#f97316', '#fde047'],
  ['unicorn_dreamer', 'fantasy', 'Pastel Unicorn Dreamer', 'Pemimpi Unicorn Pastel', 'Heart-sparkling eyes beneath a pearlescent unicorn horn and flower scarf.', 'Mata penuh cinta bermahkota tanduk unicorn pastel yang berkilau.', 'epic', 155, 2, 'heart_eyes', 'gentle', 'cat_uwu', 'rosy_glow', 'none', 'unicorn_horn', 'lei_flowers', 'magic_wand', '#f9a8d4', '#a78bfa', '#fde047'],
  ['pirate_corsair', 'fantasy', 'Seven Seas Captain', 'Kapten Bajak Laut', 'Daring pirate grin with tricorne hat, gold trim, and shiny treasure coin!', 'Cengiran kapten samudra bertopi bajak laut dan memegang koin harta karun!', 'rare', 115, 1, 'wink_charm', 'fierce', 'confident_grin', 'band_aid', 'none', 'pirate_tricorne', 'cape_clasp', 'treasure_coin', '#1e293b', '#ef4444', '#fbbf24'],

  // ================= 5. SCI-FI & CYBER (11 items) =================
  ['esports_pro', 'scifi', 'Esports Arena Champion', 'Juara Turnamen Esports', 'Hyper-focused gamer eyes with RGB neon headset and wireless pro controller.', 'Fokus pro gamer dengan headset neon RGB dan stick game di tentakel.', 'rare', 110, 0, 'focused_squint', 'determined', 'smirk', 'lightning_mark', 'none', 'rgb_headset', 'hoodie_strings', 'gamepad', '#8b5cf6', '#22d3ee', '#f43f5e'],
  ['mecha_pilot', 'scifi', 'Gundam Frame Mecha Pilot', 'Pilot Mecha Raksasa', 'Zero-G combat gaze wearing a V-fin mecha crest and tactical collar.', 'Tatapan pilot mecha bertanduk V-fin dan kerah kokpit taktis.', 'epic', 175, 2, 'determined', 'fierce', 'zen_line', 'cyber_circuit', 'none', 'mecha_crest', 'astro_ring', 'laser_blaster', '#f8fafc', '#2563eb', '#facc15'],
  ['vr_metaverse', 'scifi', 'VR Metaverse Diver', 'Penjelajah Dunia VR', 'Sleek futuristic VR headset glowing neon pink with amazed open mouth.', 'Kacamata VR masa depan bercahaya neon pink dengan ekspresi takjub!', 'epic', 150, 2, 'pixel_optics', 'curious', 'singing_o', 'cyber_circuit', 'vr_headset', 'none', 'cyber_choker', 'gamepad', '#1e293b', '#ec4899', '#38bdf8'],
  ['android_ai', 'scifi', 'Holo-Core Android Unit', 'Unit Android Holo-Core', 'Digital pixel optics, twin cyber antennae, and floating holo tablet.', 'Mata piksel digital dengan antena robotik dan tablet data hologram.', 'rare', 125, 1, 'pixel_optics', 'none', 'zen_line', 'cyber_circuit', 'none', 'antenna_bot', 'cyber_choker', 'holo_tablet', '#38bdf8', '#0f172a', '#34d399'],
  ['pixel_arcade', 'scifi', 'Retro 8-Bit Arcade Kid', 'Jagoan Arkade 8-Bit', 'Cheeky pixel shades, cap, and retro console controller ready for high score.', 'Kacamata keren ala arkade retro siap cetak skor tertinggi!', 'common', 80, 0, 'cool_half', 'confident', 'confident_grin', 'star_sticker', 'cool_shades', 'baseball_cap', 'hoodie_strings', 'gamepad', '#f59e0b', '#7c3aed', '#22d3ee'],
  ['cyber_hacker', 'scifi', 'Neon Grid Netrunner', 'Peretas Jaringan Neon', 'Mysterious night-vision optics cracking firewalls on holographic deck.', 'Optik malam neon menembus firewall lewat dek hologram siber.', 'epic', 165, 2, 'glowing_cyber', 'raised_one', 'smirk', 'cyber_circuit', 'night_nvg', 'none', 'cyber_choker', 'holo_tablet', '#10b981', '#064e3b', '#34d399'],
  ['galactic_ranger', 'scifi', 'Starfleet Laser Ranger', 'Penjaga Bintang Galaksi', 'Daring cosmic smirk, floating holo-halo, and plasma blaster!', 'Senyum pemberani penjelajah antarbintang dengan pistol laser plasma!', 'epic', 160, 2, 'wink_charm', 'confident', 'confident_grin', 'lightning_mark', 'cyber_visor', 'holo_halo', 'astro_ring', 'laser_blaster', '#3b82f6', '#f43f5e', '#fde047'],
  ['alien_ufo', 'scifi', 'Cosmic UFO Visitor', 'Tamu UFO Antariksa', 'Giant sparkling alien curiosity eyes, glowing antennae, and space orb.', 'Mata bundar penuh rasa ingin tahu dengan antena neon kosmik!', 'rare', 110, 1, 'sparkle_curious', 'curious', 'singing_o', 'none', 'none', 'antenna_bot', 'astro_ring', 'crystal_orb', '#84cc16', '#365314', '#a855f7'],
  ['steampunk_inventor', 'scifi', 'Brass Gear Inventor', 'Penemu Roda Gigi Uap', 'Eccentric monocle-goggle inventor clutching a gleaming brass wrench.', 'Penemu nyentrik berkacamata kuningan memegang kunci mekanik.', 'rare', 130, 1, 'monocle_witty', 'curious', 'mustache_smile', 'freckles', 'welding_goggles', 'conductor_hat', 'tux_bowtie', 'wrench', '#b45309', '#78350f', '#fbbf24'],
  ['cyber_idol_v2', 'scifi', 'Vocaloid Hologram Star', 'Bintang Hologram Siber', 'Twin glowing neon cyber headphones with sparkling star idol gaze.', 'Headset hologram bercahaya dengan tatapan bintang panggung digital.', 'legendary', 260, 3, 'starry_idol', 'gentle', 'singing_o', 'music_note', 'none', 'holo_halo', 'cyber_choker', 'microphone', '#22d3ee', '#ec4899', '#f8fafc'],
  ['time_traveler', 'scifi', 'Chrono Portal Traveler', 'Penjelajah Lintas Waktu', 'Shocked spiral gaze watching time bend through a golden pocket compass.', 'Tatapan terkesima melihat pusaran waktu dengan kompas krono.', 'epic', 170, 2, 'dizzy_spiral', 'curious', 'open_cheer', 'star_sticker', 'aviator_goggles', 'explorer_hood', 'chef_scarf', 'compass', '#0284c7', '#fbbf24', '#c084fc'],

  // ================= 6. MATSURI & JAPAN (11 items) =================
  ['shogun_kabuto', 'matsuri', 'Crimson Kabuto Shogun', 'Shogun Helm Kabuto', 'Commanding samurai gaze under golden crescent kabuto and katana.', 'Tatapan panglima samurai di bawah helm Kabuto berbulan sabit emas.', 'legendary', 270, 3, 'ninja_sharp', 'fierce', 'zen_line', 'none', 'none', 'kabuto_crest', 'armor_gorget', 'katana', '#991b1b', '#fbbf24', '#111827'],
  ['shinobi_shadow', 'matsuri', 'Midnight Shadow Ninja', 'Ninja Bayangan Malam', 'Sharp shinobi eyes beneath metal headband protector and spinning shuriken.', 'Mata tajam ninja dengan pelindung dahi logam dan shuriken siap lempar.', 'epic', 150, 2, 'ninja_sharp', 'determined', 'smirk', 'none', 'none', 'shinobi_plate', 'hero_scarf', 'shuriken', '#1e293b', '#94a3b8', '#38bdf8'],
  ['kitsune_shrine', 'matsuri', 'Inari Shrine Fox', 'Rubah Kuil Inari', 'Sly playful fox-slit eyes with white-red fox ears and lucky omikuji.', 'Mata rubah jahil nan manis bertelinga kitsune dan kertas ramalan kuil.', 'rare', 120, 1, 'cat_slit', 'confident', 'cat_uwu', 'rosy_glow', 'none', 'fox_ears', 'bell_collar', 'omikuji', '#f8fafc', '#ef4444', '#fbbf24'],
  ['ronin_wandering', 'matsuri', 'Wandering Straw Ronin', 'Ronin Topi Jerami', 'Cool half-lidded stoic stare shaded by a wide bamboo kasa hat.', 'Tatapan tenang pendekar pengembara di bawah tudung bambu lebar.', 'rare', 115, 1, 'cool_half', 'confident', 'zen_line', 'none', 'none', 'straw_kasa', 'kimono_eri', 'katana', '#d97706', '#78350f', '#38bdf8'],
  ['taiko_drummer', 'matsuri', 'Matsuri Taiko Beat', 'Penabuh Drum Taiko', 'Bursting festival hype with twisted matsuri headband and twin drumsticks!', 'Semangat festival meledak dengan ikat kepala matsuri dan stik drum taiko!', 'common', 75, 0, 'happy_arc', 'fierce', 'excited_shout', 'rosy_glow', 'none', 'taiko_band', 'kimono_eri', 'drumsticks', '#ef4444', '#ffffff', '#facc15'],
  ['maiko_sakura', 'matsuri', 'Kyoto Kanzashi Dancer', 'Penari Kanzashi Kyoto', 'Graceful kimono collar, floral kanzashi hairpins, and painted folding fan.', 'Hiasan rambut kanzashi anggun dengan kipas lipat sakura elegan.', 'epic', 165, 2, 'calm_zen', 'gentle', 'serene_smile', 'rosy_glow', 'none', 'maiko_kanzashi', 'kimono_eri', 'paper_fan', '#ec4899', '#fce7f3', '#fbbf24'],
  ['onsen_relax', 'matsuri', 'Hot Spring Onsen Towel', 'Tako Santai Onsen', 'Blissful steamed-out sleepy smile with folded white towel on head and matcha.', 'Ekspresi rileks nikmat berendam air panas dengan handuk di kepala & teh hijau!', 'common', 65, 0, 'sleepy_cozy', 'gentle', 'cat_uwu', 'rosy_glow', 'none', 'towel_onsen', 'none', 'matcha_bowl', '#f8fafc', '#bae6fd', '#34d399'],
  ['ramen_yatai', 'matsuri', 'Yatai Ramen Master', 'Master Kedai Ramen', 'Mouthwatering starry gaze wearing an adorable ramen bowl crest & chopsticks!', 'Mata berbinar melihat mangkuk ramen hangat dan sumpit siap santap!', 'rare', 105, 1, 'starry_idol', 'confident', 'open_cheer', 'rosy_glow', 'none', 'ramen_bowl_hat', 'apron_bib', 'ramen_chopsticks', '#ef4444', '#fef08a', '#f97316'],
  ['daruma_luck', 'matsuri', 'Golden Luck Daruma', 'Daruma Keberuntungan', 'Fierce lucky-charm brows bringing good fortune with festival lantern.', 'Alis tebal pembawa keberuntungan penuh semangat tahun baru.', 'rare', 100, 1, 'round_shiny', 'fierce', 'zen_line', 'sports_stripe', 'none', 'karate_hachimaki', 'bell_collar', 'lantern_chochin', '#dc2626', '#fbbf24', '#ffffff'],
  ['tengu_wind', 'matsuri', 'Mountain Tengu Spirit', 'Roh Angin Tengu', 'Mischievous mountain spirit with red oni mask charm and sacred wind fan.', 'Roh penjaga gunung jenaka dengan topeng merah dan kipas angin sakral.', 'epic', 155, 2, 'ninja_sharp', 'raised_one', 'smirk', 'none', 'none', 'oni_mask', 'cape_clasp', 'paper_fan', '#b91c1c', '#111827', '#fbbf24'],
  ['sushi_chef_edo', 'matsuri', 'Edo Sushi Artisan', 'Koki Sushi Tradisional', 'Crisp twisted headband, kimono collar, and fresh salmon sushi platter!', 'Ikat kepala koki Edo sejati memegang sepiring sushi segar menggiurkan!', 'rare', 95, 0, 'wink_charm', 'confident', 'confident_grin', 'soft_blush', 'none', 'sushi_band', 'kimono_eri', 'sushi_plate', '#f8fafc', '#f97316', '#16a34a'],

  // ================= 7. MUSIC & IDOL (10 items) =================
  ['idol_center', 'music', 'Stage Center Star Idol', 'Idol Bintang Panggung', 'Dazzling starlight eyes, sparkling tiara, ribbon, and glowing concert mic!', 'Mata berbinar bintang panggung bermahkota tiara dan mikrofon konser!', 'epic', 165, 2, 'starry_idol', 'gentle', 'open_cheer', 'heart_sticker', 'none', 'idol_tiara', 'idol_ribbon', 'microphone', '#f472b6', '#fde047', '#38bdf8'],
  ['rock_shredder', 'music', 'Electric Rock Shredder', 'Gitaris Rock Elektrik', 'Wild rockstar wink with star shades and blazing crimson electric guitar!', 'Gaya rockstar garang berkacamata bintang dan gitar listrik membara!', 'epic', 155, 1, 'wink_charm', 'fierce', 'shark_fang', 'lightning_mark', 'star_glasses', 'rock_spiky_clip', 'cyber_choker', 'electric_guitar', '#ef4444', '#111827', '#facc15'],
  ['dj_club_spin', 'music', 'Neon Turntable DJ', 'DJ Turntable Neon', 'Groovy beat-dropping smile wearing studio DJ cans and holding vinyl disc.', 'Senyum asyik mengikuti irama musik memakai headphone DJ dan piringan vinyl.', 'rare', 110, 1, 'cool_half', 'confident', 'smirk', 'music_note', 'cool_shades', 'dj_cans', 'hoodie_strings', 'vinyl_disc', '#38bdf8', '#1e293b', '#ec4899'],
  ['symphony_maestro', 'music', 'Grand Orchestra Maestro', 'Konduktor Orkestra Megah', 'Refined musical poise with conductor hat, bow tie, and baton wand.', 'Wibawa konduktor orkestra dengan tongkat dirigen dan dasi kupu-kupu.', 'rare', 120, 1, 'calm_zen', 'raised_one', 'serene_smile', 'music_note', 'monocle', 'conductor_hat', 'tux_bowtie', 'baton_music', '#1e293b', '#fbbf24', '#f8fafc'],
  ['violin_virtuoso', 'music', 'Moonlight Violinist', 'Pemain Biola Rembulan', 'Soulful closed-eye expression playing a polished wooden violin.', 'Penghayatan musik mendalam memainkan biola klasik bernada syahdu.', 'epic', 145, 2, 'calm_zen', 'gentle', 'singing_o', 'music_note', 'none', 'flower_crown', 'tux_bowtie', 'violin', '#92400e', '#f59e0b', '#fbcfe8'],
  ['jazz_trumpeter', 'music', 'Midnight Jazz Brass', 'Pemain Terompet Jazz', 'Smooth soulful groove with dark shades, beret, and golden trumpet!', 'Gaya santai musisi jazz malam berbaret dan meniup terompet emas!', 'rare', 105, 1, 'cool_half', 'confident', 'whistle_blow', 'music_note', 'cool_shades', 'artist_beret', 'red_tie', 'trumpet', '#f59e0b', '#1e293b', '#38bdf8'],
  ['fan_wotagei', 'music', 'Super Fan Lightstick', 'Penggemar Berat Konser', 'Heart-eyes idol supporter cheering loudly with glowing dual-color lightstick!', 'Mata penuh cinta bersorak meriah mengayunkan lightstick konser!', 'common', 65, 0, 'heart_eyes', 'gentle', 'excited_shout', 'rosy_glow', 'none', 'basket_band', 'hoodie_strings', 'lightstick', '#ec4899', '#38bdf8', '#fde047'],
  ['karaoke_diva', 'music', 'Pop Karaoke Superstar', 'Superstar Karaoke Pop', 'Singing heart out with heart-shaped glasses and wireless microphone!', 'Bernyanyi penuh penghayatan berkacamata hati dan mikrofon pop!', 'common', 75, 0, 'happy_arc', 'confident', 'singing_o', 'heart_sticker', 'heart_glasses', 'sakura_bow', 'idol_ribbon', 'microphone', '#f43f5e', '#fbcfe8', '#fde047'],
  ['lofi_chill', 'music', 'Lo-Fi Study Beats', 'Santai Musik Lo-Fi', 'Drowsy peaceful vibe under cozy headphones with steaming coffee mug.', 'Suasana santai belajar ditemani headphone hangat dan secangkir kopi.', 'common', 70, 0, 'sleepy_cozy', 'sleepy', 'serene_smile', 'music_note', 'round_specs', 'dj_cans', 'scarf_cozy', 'coffee_mug', '#a78bfa', '#312e81', '#fbbf24'],
  ['drum_punk', 'music', 'Garage Punk Drummer', 'Drummer Punk Energik', 'Rebellious fang grin, band-aid cheek, spiked clip, and drumsticks.', 'Cengiran energik penabuh drum dengan plester keren dan stik drum!', 'rare', 95, 1, 'fierce_flame', 'fierce', 'tongue_blep', 'band_aid', 'none', 'rock_spiky_clip', 'cyber_choker', 'drumsticks', '#db2777', '#111827', '#22d3ee'],

  // ================= 8. CULINARY & CAFE (10 items) =================
  ['boba_lover', 'culinary', 'Brown Sugar Boba Fan', 'Pecinta Boba Gula Aren', 'Cheeks puffed sipping pearl boba tea beneath an adorable boba cup hat!', 'Menyeruput teh susu boba dengan topi gelas boba yang menggemaskan!', 'common', 60, 0, 'round_shiny', 'gentle', 'straw_sip', 'rosy_glow', 'none', 'boba_cap', 'apron_bib', 'boba_cup', '#d97706', '#fef3c7', '#451a03'],
  ['french_baker', 'culinary', 'Parisian Croissant Baker', 'Pembuat Roti Perancis', 'Warm delighted smile, berry beret, apron, and crispy golden baguette!', 'Senyum hangat pembuat roti Perancis memegang baguette renyah!', 'rare', 90, 0, 'happy_arc', 'gentle', 'serene_smile', 'freckles', 'none', 'strawberry_beret', 'apron_bib', 'baguette', '#f59e0b', '#fef3c7', '#ef4444'],
  ['cafe_barista', 'culinary', 'Latte Art Barista', 'Barista Seni Latte', 'Charming café wink with green barista visor, apron, and latte mug.', 'Kedipan ramah barista kafe meracik kopi latte hangat untukmu.', 'common', 75, 0, 'wink_charm', 'confident', 'confident_grin', 'soft_blush', 'round_specs', 'barista_cap', 'apron_bib', 'coffee_mug', '#15803d', '#78350f', '#fef3c7'],
  ['patissier_sweet', 'culinary', 'Strawberry Cake Patissier', 'Patissier Kue Stroberi', 'Heart-filled eyes decorating sweet pastries with cream ribbon & whisk.', 'Mata berbinar manis menghias kue stroberi dengan pengocok krim.', 'rare', 100, 1, 'heart_eyes', 'gentle', 'cat_uwu', 'heart_sticker', 'none', 'pastry_ribbon', 'chef_scarf', 'whisk', '#fb7185', '#fff1f2', '#fde047'],
  ['icecream_summer', 'culinary', 'Gelato Cone Scooper', 'Penjual Es Krim Musim Panas', 'Refreshed happy blep licking a towering double-scoop ice cream cone!', 'Menjulurkan lidah gembira menikmati es krim dua rasa segar!', 'common', 65, 0, 'happy_arc', 'curious', 'tongue_blep', 'soft_blush', 'star_glasses', 'sailor_cap', 'apron_bib', 'ice_cream_cone', '#38bdf8', '#f472b6', '#fde047'],
  ['pizza_party', 'culinary', 'Cheesy Pizza Night', 'Pesta Pizza Keju', 'Excited cheesy grin holding a hot melted pepperoni pizza slice!', 'Senyum kegirangan memegang potongan pizza keju hangat meleleh!', 'common', 70, 0, 'sparkle_curious', 'confident', 'open_cheer', 'rosy_glow', 'none', 'baseball_cap', 'chef_scarf', 'pizza_slice', '#ef4444', '#facc15', '#16a34a'],
  ['matcha_master', 'culinary', 'Ceremonial Matcha Host', 'Tuan Rumah Teh Matcha', 'Calm traditional hospitality serving frothy Uji matcha tea.', 'Ketulusan tuan rumah upacara teh menyajikan matcha hijau hangat.', 'rare', 105, 1, 'calm_zen', 'gentle', 'serene_smile', 'soft_blush', 'none', 'leaf_sprout', 'kimono_eri', 'matcha_bowl', '#16a34a', '#bbf7d0', '#78350f'],
  ['onigiri_picnic', 'culinary', 'Morning Picnic Onigiri', 'Bekal Piknik Onigiri', 'Rushing morning toast-style cute mouth chomping a seaweed onigiri!', 'Ekspresi buru-buru menggemaskan menggigit onigiri hangat!', 'common', 55, 0, 'shocked_wide', 'curious', 'chomp_toast', 'rosy_glow', 'none', 'leaf_sprout', 'sailor_kerchief', 'onigiri', '#f8fafc', '#1e293b', '#34d399'],
  ['taiyaki_festival', 'culinary', 'Sweet Taiyaki Treat', 'Jajanan Taiyaki Hangat', 'Drooling happy sparkle eyes holding a warm golden fish-shaped taiyaki.', 'Mata berbinar senang memegang kue ikan taiyaki hangat isi kacang merah.', 'common', 65, 0, 'round_shiny', 'gentle', 'cat_uwu', 'rosy_glow', 'none', 'sakura_bow', 'kimono_eri', 'taiyaki', '#d97706', '#f472b6', '#fef08a'],
  ['takoyaki_grill', 'culinary', 'Osaka Takoyaki Flipper', 'Koki Takoyaki Osaka', 'Proud sizzling chef squint with frying pan flipping hot octopus balls!', 'Gaya koki andal membalik takoyaki hangat di atas wajan panas!', 'rare', 110, 1, 'focused_squint', 'fierce', 'confident_grin', 'sports_stripe', 'none', 'sushi_band', 'apron_bib', 'frying_pan', '#ea580c', '#1e293b', '#fde047'],

  // ================= 9. COZY & ANIMAL ONESIES (11 items) =================
  ['neko_black_cat', 'cozy', 'Midnight Neko Ears', 'Kostum Kucing Hitam', 'Mischievous cat-slit eyes, whiskers, bell collar, and yarn ball toy!', 'Mata kucing manis lengkap dengan kumis, kerincingan, dan bola benang!', 'rare', 95, 0, 'cat_slit', 'confident', 'cat_uwu', 'cat_whiskers', 'none', 'nekomimi_ears', 'bell_collar', 'yarn_ball', '#1e293b', '#f472b6', '#fbbf24'],
  ['usagi_bunny', 'cozy', 'Fluffy Pastel Bunny', 'Kostum Kelinci Pastel', 'Adorable floppy bunny ears, shy rosy blush, and strawberry ribbon.', 'Telinga kelinci panjang yang imut dengan pipi merona lembut.', 'rare', 95, 0, 'round_shiny', 'gentle', 'cat_uwu', 'rosy_glow', 'none', 'usagi_ears', 'idol_ribbon', 'flower_bouquet', '#fbcfe8', '#f472b6', '#ffffff'],
  ['panda_bamboo', 'cozy', 'Sleepy Bamboo Panda', 'Kostum Panda Mengantuk', 'Drowsy adorable eyes inside a round panda hoodie hugging a cozy pillow.', 'Mata ngantuk menggemaskan dalam hoodie panda memeluk bantal empuk.', 'common', 80, 0, 'sleepy_cozy', 'sleepy', 'pout_cute', 'soft_blush', 'none', 'panda_hood', 'scarf_cozy', 'pillow', '#f8fafc', '#111827', '#4ade80'],
  ['frog_rainy', 'cozy', 'Rainy Day Froggy', 'Kostum Katak Musim Hujan', 'Cheerful round frog hoodie keeping dry with a giant green leaf umbrella!', 'Hoodie katak hijau ceria berteduh manis di bawah payung daun!', 'common', 75, 0, 'happy_arc', 'curious', 'open_cheer', 'rosy_glow', 'none', 'frog_hood', 'sailor_kerchief', 'leaf_umbrella', '#22c55e', '#15803d', '#fde047'],
  ['shiba_inu', 'cozy', 'Loyal Shiba Inu Hoodie', 'Kostum Anjing Shiba Inu', 'Excited bouncy puppy eyes inside a fluffy golden Shiba hoodie!', 'Mata bersemangat dalam tudung anjing Shiba Inu yang menggemaskan!', 'rare', 90, 0, 'round_shiny', 'curious', 'tongue_blep', 'rosy_glow', 'none', 'shiba_hood', 'bell_collar', 'taiyaki', '#f59e0b', '#fef3c7', '#ef4444'],
  ['bear_honey', 'cozy', 'Warm Honey Teddy Bear', 'Kostum Beruang Madu', 'Sweet teddy-bear hoodie, soft freckles, and a dripping jar of honey!', 'Hoodie beruang cokelat hangat dengan bintik pipi dan stoples madu!', 'common', 80, 0, 'happy_arc', 'gentle', 'cat_uwu', 'freckles', 'none', 'bear_hood', 'scarf_cozy', 'honey_jar', '#92400e', '#fde68a', '#f59e0b'],
  ['penguin_chilly', 'cozy', 'Polar Chilly Penguin', 'Kostum Pinguin Kutub', 'Round cute penguin hood with winter scarf and squeaky yellow rubber duck!', 'Tudung pinguin imut bersyal musim dingin dan bebek karet kuning!', 'common', 75, 0, 'round_shiny', 'gentle', 'singing_o', 'soft_blush', 'none', 'penguin_hood', 'scarf_cozy', 'rubber_duck', '#1e293b', '#f8fafc', '#fb923c'],
  ['dino_chomp', 'cozy', 'Little Chomp Dino', 'Kostum Dinosaurus Kecil', 'Fierce yet cute toothy dino rawr inside a spiked green dinosaur onesie!', 'Auman dinosaurus mungil bertaring imut di dalam kostum dino hijau!', 'rare', 105, 1, 'determined', 'fierce', 'shark_fang', 'sports_stripe', 'none', 'dino_hood', 'hero_scarf', 'onigiri', '#10b981', '#065f46', '#facc15'],
  ['bumble_bee', 'cozy', 'Buzzy Honey Bee', 'Kostum Lebah Madu', 'Glowing curiosity eyes, twin bobble antennae, and sweet golden honey jar.', 'Mata berbinar dengan antena lebah lucu membawa stoples madu segar.', 'common', 70, 0, 'sparkle_curious', 'curious', 'open_cheer', 'rosy_glow', 'none', 'bee_antennae', 'scarf_cozy', 'honey_jar', '#facc15', '#111827', '#f59e0b'],
  ['sleepy_pajama', 'cozy', 'Midnight Star Pajamas', 'Piyama Bintang Malam', 'Cozy half-asleep smile with cloud sleep mask pushed up & fluffy pillow!', 'Senyum mengantuk memakai penutup mata tidur dan bantal awan empuk!', 'common', 60, 0, 'sleepy_cozy', 'sleepy', 'serene_smile', 'soft_blush', 'sleep_mask', 'winter_beanie', 'scarf_cozy', 'pillow', '#6366f1', '#e0e7ff', '#fde047'],
  ['sprout_chill', 'cozy', 'Peaceful Leaf Sprout', 'Tunas Daun Damai', 'Zen serene closed smile with a fresh little green leaf sprout atop head.', 'Senyum zen damai dengan tunas daun segar tumbuh di atas kepala.', 'common', 45, 0, 'calm_zen', 'gentle', 'serene_smile', 'soft_blush', 'none', 'leaf_sprout', 'none', 'matcha_bowl', '#4ade80', '#16a34a', '#bbf7d0'],

  // ================= 10. ADVENTURE & SEASONAL (12 items) =================
  ['arctic_parka', 'adventure', 'Arctic Explorer Parka', 'Penjelajah Kutub Utara', 'Snow goggles on a fur-trimmed explorer hood holding brass binoculars.', 'Kacamata salju di tudung parka hangat sambil meneropong hamparan es.', 'rare', 110, 1, 'focused_squint', 'determined', 'confident_grin', 'rosy_glow', 'ski_goggles', 'explorer_hood', 'scarf_cozy', 'binoculars', '#38bdf8', '#f8fafc', '#0284c7'],
  ['safari_ranger', 'adventure', 'Jungle Safari Scout', 'Pemandu Safari Rimba', 'Curious scouting eyes under pith helmet peeking through binoculars.', 'Mata penuh rasa ingin tahu di balik topi safari dengan teropong.', 'common', 80, 0, 'sparkle_curious', 'curious', 'open_cheer', 'freckles', 'none', 'safari_pith', 'sailor_kerchief', 'binoculars', '#ca8a04', '#713f12', '#4ade80'],
  ['cowboy_sheriff', 'adventure', 'Wild West Sheriff Tako', 'Sheriff Koboi Barat', 'Sly squinting standoff stare with wide cowboy hat and golden star badge!', 'Tatapan koboi penuh percaya diri bertopi koboi dan lencana sheriff!', 'rare', 105, 1, 'cool_half', 'fierce', 'smirk', 'none', 'none', 'cowboy_hat', 'chef_scarf', 'lasso_rope', '#92400e', '#fbbf24', '#ef4444'],
  ['deep_diver', 'adventure', 'Abyssal Scuba Diver', 'Penyelam Laut Dalam', 'Bubbly wide-eyed underwater wonder with scuba mask and treasure coin!', 'Mata kagum melihat terumbu karang berkacamata selam dan koin laut!', 'rare', 100, 1, 'round_shiny', 'curious', 'singing_o', 'none', 'swim_goggles', 'scuba_mask', 'astro_ring', 'treasure_coin', '#0284c7', '#facc15', '#34d399'],
  ['angler_fisher', 'adventure', 'Harbor Dock Angler', 'Pemancing Dermaga Pagi', 'Patient peaceful grin with straw sun hat and fishing rod cast to sea!', 'Senyum sabar nan damai bertopi pancing dan joran menanti tangkapan!', 'common', 70, 0, 'calm_zen', 'gentle', 'serene_smile', 'freckles', 'none', 'straw_kasa', 'apron_bib', 'fishing_rod', '#0d9488', '#d97706', '#38bdf8'],
  ['santa_holiday', 'adventure', 'Winter Santa Kuro', 'Sinterklas Musim Dingin', 'Jolly rosy-cheeked Santa smile with fluffy beard-mustache & gift box!', 'Senyum gembira Sinterklas berkumis putih membawa kotak hadiah natal!', 'limited', 140, 1, 'happy_arc', 'gentle', 'mustache_smile', 'rosy_glow', 'none', 'santa_hat', 'scarf_cozy', 'gift_box', '#dc2626', '#ffffff', '#facc15'],
  ['halloween_pumpkin', 'adventure', 'Spooky Pumpkin Lantern', 'Labu Halloween Ceria', 'Playful spooky-cute jack-o-lantern grin carrying a trick-or-treat bucket!', 'Cengiran labu Halloween jenaka membawa keranjang permen manis!', 'limited', 135, 1, 'cat_slit', 'fierce', 'shark_fang', 'star_sticker', 'none', 'pumpkin_stem', 'cape_clasp', 'candy_bucket', '#f97316', '#7e22ce', '#facc15'],
  ['spring_botanist', 'adventure', 'Spring Meadow Florist', 'Perangkai Bunga Musim Semi', 'Gentle beaming smile under braided flower crown holding fresh bouquet.', 'Senyum secerah musim semi bermahkota bunga dan buket warna-warni.', 'rare', 95, 0, 'happy_arc', 'gentle', 'cat_uwu', 'rosy_glow', 'none', 'flower_crown', 'lei_flowers', 'flower_bouquet', '#f472b6', '#4ade80', '#fde047'],
  ['autumn_cozy', 'adventure', 'Autumn Maple Knit', 'Rajutan Daun Musim Gugur', 'Warm snuggly wink in a knitted beanie clutching a steaming pumpkin latte!', 'Kedipan hangat memakai kupluk rajut sambil memegang kopi musim gugur!', 'common', 75, 0, 'wink_charm', 'gentle', 'serene_smile', 'soft_blush', 'round_specs', 'winter_beanie', 'scarf_cozy', 'coffee_mug', '#ea580c', '#fed7aa', '#78350f'],
  ['mountaineer_peak', 'adventure', 'Summit Peak Climber', 'Pendaki Puncak Gunung', 'Wind-kissed victory grin on high mountain summit with expedition compass.', 'Senyum kemenangan menaklukkan puncak gunung tinggi dengan kompas!', 'epic', 145, 2, 'determined', 'confident', 'excited_shout', 'band_aid', 'ski_goggles', 'winter_beanie', 'hero_scarf', 'compass', '#0284c7', '#ef4444', '#f8fafc'],
  ['campfire_camper', 'adventure', 'Starry Night Camper', 'Kemping Malam Berbintang', 'Awestruck eyes watching fireflies with warm beanie and glowing lantern.', 'Mata kagum menatap kunang-kunang malam berkemah dengan lentera.', 'common', 70, 0, 'sparkle_curious', 'curious', 'singing_o', 'freckles', 'none', 'winter_beanie', 'sailor_kerchief', 'lantern_chochin', '#15803d', '#fbbf24', '#f97316'],
  ['aurora_voyager', 'adventure', 'Aurora Ice Voyager', 'Penjelajah Es Aurora', 'Dazzling prism crown-hood explorer holding a radiant northern crystal orb!', 'Penjelajah kutub utara bermahkota kristal pemantul cahaya aurora!', 'legendary', 310, 3, 'starry_idol', 'confident', 'serene_smile', 'star_sticker', 'none', 'crown_aurora', 'scarf_cozy', 'crystal_orb', '#34d399', '#38bdf8', '#c084fc'],
];

export const MASCOT_COSTUME_CATALOG: MascotCostumeDef[] = RAW_COSTUMES.map(
  ([
    previewToken,
    themeGroup,
    name,
    nameId,
    description,
    descriptionId,
    rarity,
    priceCoins,
    minLevel,
    eyeStyle,
    browStyle,
    mouthStyle,
    cheekStyle,
    eyewear,
    headgear,
    neckwear,
    heldProp,
    primary,
    secondary,
    accent,
    eyeColor,
    seasonalEventId,
  ]) => ({
    id: `outfit_${previewToken}`,
    previewToken,
    themeGroup,
    name,
    nameId,
    description,
    descriptionId,
    captionEn: description,
    captionId: descriptionId,
    rarity,
    priceCoins,
    minLevel,
    seasonalEventId,
    face: {
      eyeStyle,
      browStyle,
      mouthStyle,
      cheekStyle,
      eyewear,
    },
    headgear,
    neckwear,
    heldProp,
    palette: {
      primary,
      secondary,
      accent,
      eyeColor,
    },
  })
);

export const MASCOT_COSTUME_MAP: Record<string, MascotCostumeDef> = MASCOT_COSTUME_CATALOG.reduce(
  (acc, item) => {
    acc[item.previewToken] = item;
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, MascotCostumeDef>
);

export function normalizeMascotOutfitToken(raw?: string | null): string | null {
  if (!raw || raw === 'none' || raw === 'auto') return null;
  const clean = raw.replace(/^outfit_/, '');
  if (MASCOT_COSTUME_MAP[clean]) {
    return MASCOT_COSTUME_MAP[clean].previewToken;
  }
  return null;
}

export function getMascotCostumeDef(raw?: string | null): MascotCostumeDef | null {
  const token = normalizeMascotOutfitToken(raw);
  return token ? MASCOT_COSTUME_MAP[token] || null : null;
}

const CATALOG_ISO = '2026-11-01T00:00:00.000Z';

export const MASCOT_SHOP_ITEMS: ShopItemDoc[] = MASCOT_COSTUME_CATALOG.map((c) => ({
  id: c.id,
  name: c.name,
  nameId: c.nameId,
  description: c.description,
  descriptionId: c.descriptionId,
  category: 'mascot_outfit',
  priceCoins: c.priceCoins,
  rarity: c.rarity,
  previewToken: c.previewToken,
  minLevel: c.minLevel,
  ...(c.seasonalEventId ? { seasonalEventId: c.seasonalEventId } : {}),
  enabled: true,
  createdAt: CATALOG_ISO,
  updatedAt: CATALOG_ISO,
}));
