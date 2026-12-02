import React from 'react';

export type AudienceIconKey =
  // Geography
  | 'geo_id'
  | 'geo_us'
  | 'geo_jp'
  | 'geo_in'
  | 'geo_br'
  | 'geo_de'
  | 'geo_other'
  | 'geo_my'
  | 'geo_ph'
  | 'geo_gb'
  | 'geo_kr'
  // Gender
  | 'gender_male'
  | 'gender_female'
  | 'gender_custom'
  // Traffic & Discovery
  | 'source_search'
  | 'source_suggested'
  | 'source_browse'
  | 'source_external'
  | 'source_channel'
  | 'source_playlist'
  | 'source_notifications'
  | 'source_other'
  | 'source_home'
  | 'source_shared'
  // Devices
  | 'device_phone'
  | 'device_laptop'
  | 'device_desktop'
  | 'device_tv'
  | 'device_tablet'
  // Age
  | 'age_13_17'
  | 'age_18_24'
  | 'age_25_34'
  | 'age_35_44'
  | 'age_45_54'
  | 'age_55_64'
  | 'age_65_plus'
  // Subtitle/CC & Languages
  | 'cc_en'
  | 'cc_id'
  | 'cc_jp'
  | 'cc_es'
  | 'cc_pt'
  | 'cc_ko'
  | 'cc_cn'
  | 'cc_th'
  | 'cc_sa'
  | 'cc_other'
  | 'lang_en'
  | 'lang_id'
  | 'lang_jp'
  | 'lang_es'
  | 'lang_pt'
  | 'lang_ko'
  | 'lang_cn'
  | 'lang_th'
  | 'lang_sa'
  | 'lang_other'
  // Subscriber & Viewer Type
  | 'sub_yes'
  | 'sub_no'
  | 'viewer_returning'
  | 'viewer_new'
  // Activity Days & Hours
  | 'day_weekday'
  | 'day_weekend'
  | 'day_peak'
  | 'hour_midnight'
  | 'hour_dawn'
  | 'hour_morning'
  | 'hour_noon'
  | 'hour_evening'
  | 'hour_night'
  // Interests
  | 'interest_gaming'
  | 'interest_tech'
  | 'interest_entertainment'
  | 'interest_animation'
  | 'interest_music'
  | 'interest_education'
  // Operating Systems
  | 'os_android'
  | 'os_windows'
  | 'os_ios'
  | 'os_macos'
  | 'os_linux'
  | 'os_other'
  // Duration & Frequency
  | 'dur_short'
  | 'dur_medium'
  | 'dur_long'
  | 'freq_daily'
  | 'freq_often'
  | 'freq_weekly'
  | 'freq_monthly'
  | 'freq_rarely'
  // Engagement
  | 'eng_likes'
  | 'eng_comments'
  | 'eng_shares'
  | 'eng_saves'
  | 'eng_other'
  // Location Type
  | 'loc_urban'
  | 'loc_suburban'
  | 'loc_rural';

interface AudienceIconProps {
  iconKey: AudienceIconKey;
  color: string;
  label: string;
  size?: number;
}

const CountryCodeBadgeIcon: React.FC<{
  code: string;
  color: string;
  label: string;
  size: number;
  variant?: 'pin' | 'globe' | 'archipelago';
}> = ({ code, color, label, size, variant = 'globe' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    role="img"
    aria-label={label}
    className="shrink-0"
  >
    <rect
      x="2"
      y="3"
      width="20"
      height="18"
      rx="5.5"
      fill={color}
      fillOpacity="0.14"
      stroke={color}
      strokeWidth="1.6"
    />
    {variant === 'pin' && (
      <circle cx="18.2" cy="6.2" r="2.1" fill={color} fillOpacity="0.9" />
    )}
    {variant === 'archipelago' && (
      <path
        d="M5 17.5C8 16.5 11 18 14 17C16.5 16.2 18 16.8 19 17.3"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    )}
    <text
      x="12"
      y="14.2"
      textAnchor="middle"
      fill={color}
      fontSize="7.6"
      fontWeight="800"
      letterSpacing="0.4"
      fontFamily="ui-sans-serif, system-ui, sans-serif"
    >
      {code}
    </text>
  </svg>
);

const ScriptGlyphIcon: React.FC<{
  glyph: string;
  color: string;
  label: string;
  size: number;
  isCaption?: boolean;
}> = ({ glyph, color, label, size, isCaption = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    role="img"
    aria-label={label}
    className="shrink-0"
  >
    {isCaption ? (
      <>
        <rect
          x="2.2"
          y="4"
          width="19.6"
          height="16"
          rx="4"
          fill={color}
          fillOpacity="0.14"
          stroke={color}
          strokeWidth="1.65"
        />
        <path
          d="M6.5 16.8H17.5"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
      </>
    ) : (
      <>
        <path
          d="M4 5.5C4 4.1 5.1 3 6.5 3H17.5C18.9 3 20 4.1 20 5.5V14.5C20 15.9 18.9 17 17.5 17H10.2L6.2 20.5V17H6.5C5.1 17 4 15.9 4 14.5V5.5Z"
          fill={color}
          fillOpacity="0.14"
          stroke={color}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      </>
    )}
    <text
      x="12"
      y={isCaption ? '13.2' : '12.6'}
      textAnchor="middle"
      fill={color}
      fontSize={glyph.length > 2 ? '6.6' : '7.8'}
      fontWeight="800"
      fontFamily="ui-sans-serif, system-ui, sans-serif"
    >
      {glyph}
    </text>
  </svg>
);

export const AudienceIcon: React.FC<AudienceIconProps> = React.memo(
  ({ iconKey, color, label, size = 18 }) => {
    const commonProps = {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      role: 'img',
      'aria-label': label,
      className: 'shrink-0',
    } as const;

    switch (iconKey) {
      // Geography
      case 'geo_id':
        return <CountryCodeBadgeIcon code="ID" color={color} label={label} size={size} variant="archipelago" />;
      case 'geo_us':
        return <CountryCodeBadgeIcon code="US" color={color} label={label} size={size} variant="pin" />;
      case 'geo_jp':
        return <CountryCodeBadgeIcon code="JP" color={color} label={label} size={size} variant="pin" />;
      case 'geo_in':
        return <CountryCodeBadgeIcon code="IN" color={color} label={label} size={size} />;
      case 'geo_br':
        return <CountryCodeBadgeIcon code="BR" color={color} label={label} size={size} />;
      case 'geo_de':
        return <CountryCodeBadgeIcon code="DE" color={color} label={label} size={size} />;
      case 'geo_my':
        return <CountryCodeBadgeIcon code="MY" color={color} label={label} size={size} />;
      case 'geo_ph':
        return <CountryCodeBadgeIcon code="PH" color={color} label={label} size={size} />;
      case 'geo_gb':
        return <CountryCodeBadgeIcon code="UK" color={color} label={label} size={size} />;
      case 'geo_kr':
        return <CountryCodeBadgeIcon code="KR" color={color} label={label} size={size} />;
      case 'geo_other':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="9" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <ellipse cx="12" cy="12" rx="4.2" ry="9" stroke={color} strokeWidth="1.5" />
            <path d="M3.5 9.5H20.5M3.5 14.5H20.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        );

      // Gender
      case 'gender_male':
        return (
          <svg {...commonProps}>
            <circle cx="10.5" cy="13.5" r="5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.85" />
            <path d="M14.2 9.8L19.5 4.5M15.5 4.5H19.5V8.5" stroke={color} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'gender_female':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="9.5" r="5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.85" />
            <path d="M12 14.5V20.5M9 17.8H15" stroke={color} strokeWidth="1.85" strokeLinecap="round" />
          </svg>
        );
      case 'gender_custom':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="8.5" r="3.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" />
            <path d="M5.5 19.5C5.5 16.4 8.4 14.2 12 14.2C15.6 14.2 18.5 16.4 18.5 19.5" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M18.2 4.5L18.7 5.8L20 6.3L18.7 6.8L18.2 8.1L17.7 6.8L16.4 6.3L17.7 5.8L18.2 4.5Z" fill={color} />
          </svg>
        );

      // Traffic & Discovery
      case 'source_search':
        return (
          <svg {...commonProps}>
            <circle cx="10.8" cy="10.8" r="6.3" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.85" />
            <path d="M15.5 15.5L20 20" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'source_suggested':
        return (
          <svg {...commonProps}>
            <rect x="3" y="4.5" width="18" height="15" rx="4" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <path d="M10 9L15.5 12L10 15V9Z" fill={color} />
          </svg>
        );
      case 'source_browse':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="4" width="7.2" height="7.2" rx="2" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.7" />
            <rect x="13.3" y="4" width="7.2" height="7.2" rx="2" stroke={color} strokeWidth="1.7" />
            <rect x="3.5" y="13.5" width="7.2" height="6.8" rx="2" stroke={color} strokeWidth="1.7" />
            <rect x="13.3" y="13.5" width="7.2" height="6.8" rx="2" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.7" />
          </svg>
        );
      case 'source_external':
        return (
          <svg {...commonProps}>
            <path d="M10 14L20 4M14.5 4H20V9.5" stroke={color} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 13.5V18C18 19.1 17.1 20 16 20H6C4.9 20 4 19.1 4 18V8C4 6.9 4.9 6 6 6H10.5" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        );
      case 'source_channel':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="4" width="17" height="16" rx="4" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth="1.65" />
            <path d="M7.8 17C8.6 15.1 10.1 14.3 12 14.3C13.9 14.3 15.4 15.1 16.2 17" stroke={color} strokeWidth="1.65" strokeLinecap="round" />
          </svg>
        );
      case 'source_playlist':
        return (
          <svg {...commonProps}>
            <path d="M4 7H14.5M4 12H14.5M4 17H11" stroke={color} strokeWidth="1.85" strokeLinecap="round" />
            <path d="M16 13.2L20.5 16L16 18.8V13.2Z" fill={color} />
          </svg>
        );
      case 'source_notifications':
        return (
          <svg {...commonProps}>
            <path
              d="M17.5 15.5V10.5C17.5 7.4 15.1 5 12 5C8.9 5 6.5 7.4 6.5 10.5V15.5L4.8 17.5H19.2L17.5 15.5Z"
              fill={color}
              fillOpacity="0.16"
              stroke={color}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path d="M10.2 19.8C10.6 20.5 11.2 21 12 21C12.8 21 13.4 20.5 13.8 19.8" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        );
      case 'source_home':
        return (
          <svg {...commonProps}>
            <path
              d="M4 10.5L12 4L20 10.5V19C20 19.8 19.3 20.5 18.5 20.5H5.5C4.7 20.5 4 19.8 4 19V10.5Z"
              fill={color}
              fillOpacity="0.15"
              stroke={color}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path d="M9.5 20.5V14.5H14.5V20.5" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
        );
      case 'source_shared':
        return (
          <svg {...commonProps}>
            <path d="M10 13.5C11.1 14.6 12.9 14.6 14 13.5L17.5 10C18.6 8.9 18.6 7.1 17.5 6C16.4 4.9 14.6 4.9 13.5 6L12 7.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M14 10.5C12.9 9.4 11.1 9.4 10 10.5L6.5 14C5.4 15.1 5.4 16.9 6.5 18C7.6 19.1 9.4 19.1 10.5 18L12 16.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'source_other':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.7" />
            <circle cx="8.5" cy="12" r="1.2" fill={color} />
            <circle cx="12" cy="12" r="1.2" fill={color} />
            <circle cx="15.5" cy="12" r="1.2" fill={color} />
          </svg>
        );

      // Devices
      case 'device_phone':
        return (
          <svg {...commonProps}>
            <rect x="7" y="2.8" width="10" height="18.4" rx="2.5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.8" />
            <path d="M10.5 18.2H13.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'device_laptop':
        return (
          <svg {...commonProps}>
            <rect x="4.5" y="5" width="15" height="10.5" rx="1.8" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" />
            <path d="M2.5 18.2H21.5L20 15.8H4L2.5 18.2Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        );
      case 'device_desktop':
        return (
          <svg {...commonProps}>
            <rect x="3" y="4" width="18" height="12" rx="2" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" />
            <path d="M12 16V19.5M8 19.5H16" stroke={color} strokeWidth="1.85" strokeLinecap="round" />
          </svg>
        );
      case 'device_tv':
        return (
          <svg {...commonProps}>
            <rect x="2.5" y="5.5" width="19" height="12" rx="2.2" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" />
            <path d="M7.5 19.5H16.5" stroke={color} strokeWidth="1.85" strokeLinecap="round" />
            <path d="M8.5 3.2L12 5.5L15.5 3.2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'device_tablet':
        return (
          <svg {...commonProps}>
            <rect x="5" y="3.2" width="14" height="17.6" rx="2.4" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.8" />
            <circle cx="12" cy="18" r="0.9" fill={color} />
          </svg>
        );

      // Age Profiles (distinct human profile variations)
      case 'age_13_17':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="9.2" r="3.4" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" />
            <path d="M9.5 6.8C10.5 5.4 13.5 5.4 14.5 6.8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M6.8 19.2C7.4 16.3 9.4 14.8 12 14.8C14.6 14.8 16.6 16.3 17.2 19.2" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        );
      case 'age_18_24':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="8.2" r="3.6" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" />
            <path d="M5.5 19.5C6.2 15.8 8.8 14 12 14C15.2 14 17.8 15.8 18.5 19.5" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M17.5 5.5L19.5 7.5M19.5 5.5L17.5 7.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'age_25_34':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="8" r="3.8" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
            <path d="M5 19.5C5.8 15.6 8.6 13.8 12 13.8C15.4 13.8 18.2 15.6 19 19.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M10.2 14.2L12 16.5L13.8 14.2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'age_35_44':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="8" r="3.7" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" />
            <path d="M9.6 8H11.3M12.7 8H14.4" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
            <path d="M5.2 19.5C6 15.8 8.7 14 12 14C15.3 14 18 15.8 18.8 19.5" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        );
      case 'age_45_54':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="8.2" r="3.6" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" />
            <path d="M5.5 19.5C6.2 15.9 8.7 14.2 12 14.2C15.3 14.2 17.8 15.9 18.5 19.5" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M8.5 19.5V16.8M15.5 19.5V16.8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'age_55_64':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="8.2" r="3.5" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <path d="M6 19.5C6.8 16.1 9.1 14.4 12 14.4C14.9 14.4 17.2 16.1 18 19.5" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M9 5.2C10.5 4.2 13.5 4.2 15 5.2" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        );
      case 'age_65_plus':
        return (
          <svg {...commonProps}>
            <circle cx="10.5" cy="8.2" r="3.4" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <path d="M4.8 19.5C5.5 16.2 7.7 14.4 10.5 14.4C13.3 14.4 15.5 16.2 16.2 19.5" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M18.5 11V19.5M16.5 13H20.5" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        );

      // Subtitle / CC Languages
      case 'cc_en':
        return <ScriptGlyphIcon glyph="EN" color={color} label={label} size={size} isCaption />;
      case 'cc_id':
        return <ScriptGlyphIcon glyph="ID" color={color} label={label} size={size} isCaption />;
      case 'cc_jp':
        return <ScriptGlyphIcon glyph="あ" color={color} label={label} size={size} isCaption />;
      case 'cc_es':
        return <ScriptGlyphIcon glyph="ES" color={color} label={label} size={size} isCaption />;
      case 'cc_pt':
        return <ScriptGlyphIcon glyph="PT" color={color} label={label} size={size} isCaption />;
      case 'cc_ko':
        return <ScriptGlyphIcon glyph="한" color={color} label={label} size={size} isCaption />;
      case 'cc_cn':
        return <ScriptGlyphIcon glyph="中" color={color} label={label} size={size} isCaption />;
      case 'cc_th':
        return <ScriptGlyphIcon glyph="ไ" color={color} label={label} size={size} isCaption />;
      case 'cc_sa':
        return <ScriptGlyphIcon glyph="ع" color={color} label={label} size={size} isCaption />;
      case 'cc_other':
        return <ScriptGlyphIcon glyph="CC" color={color} label={label} size={size} isCaption />;

      // Audience Primary Language
      case 'lang_en':
        return <ScriptGlyphIcon glyph="EN" color={color} label={label} size={size} />;
      case 'lang_id':
        return <ScriptGlyphIcon glyph="ID" color={color} label={label} size={size} />;
      case 'lang_jp':
        return <ScriptGlyphIcon glyph="JA" color={color} label={label} size={size} />;
      case 'lang_es':
        return <ScriptGlyphIcon glyph="ES" color={color} label={label} size={size} />;
      case 'lang_pt':
        return <ScriptGlyphIcon glyph="PT" color={color} label={label} size={size} />;
      case 'lang_ko':
        return <ScriptGlyphIcon glyph="KO" color={color} label={label} size={size} />;
      case 'lang_cn':
        return <ScriptGlyphIcon glyph="ZH" color={color} label={label} size={size} />;
      case 'lang_th':
        return <ScriptGlyphIcon glyph="TH" color={color} label={label} size={size} />;
      case 'lang_sa':
        return <ScriptGlyphIcon glyph="AR" color={color} label={label} size={size} />;
      case 'lang_other':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.7" />
            <path d="M4.5 10H19.5M4.5 14H19.5M12 3.5C14.3 6 14.3 18 12 20.5M12 3.5C9.7 6 9.7 18 12 20.5" stroke={color} strokeWidth="1.45" />
          </svg>
        );

      // Subscriber & Viewer Type
      case 'sub_yes':
        return (
          <svg {...commonProps}>
            <circle cx="9.5" cy="8" r="3.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" />
            <path d="M3.5 19C4.2 15.8 6.5 14.2 9.5 14.2C11.4 14.2 13 14.8 14.1 16" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M15 17.5L17 19.5L21 15.2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'sub_no':
        return (
          <svg {...commonProps}>
            <circle cx="9.5" cy="8" r="3.5" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.75" />
            <path d="M3.5 19C4.2 15.8 6.5 14.2 9.5 14.2C11.3 14.2 12.9 14.8 13.9 15.9" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M18 14.5V19.5M15.5 17H20.5" stroke={color} strokeWidth="1.85" strokeLinecap="round" />
          </svg>
        );
      case 'viewer_returning':
        return (
          <svg {...commonProps}>
            <path d="M4.5 12A7.5 7.5 0 1 0 7 6.4L4.5 8.8" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.5 4.8V8.8H8.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="12" r="2.6" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.6" />
          </svg>
        );
      case 'viewer_new':
        return (
          <svg {...commonProps}>
            <path
              d="M12 3.5L14 9L19.5 11L14 13L12 18.5L10 13L4.5 11L10 9L12 3.5Z"
              fill={color}
              fillOpacity="0.2"
              stroke={color}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        );

      // Days & Hours
      case 'day_weekday':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="5" width="17" height="15.5" rx="3" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <path d="M8 3.2V6.5M16 3.2V6.5M3.5 9.5H20.5" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
            <rect x="8.5" y="13" width="7" height="2.2" rx="1" fill={color} />
          </svg>
        );
      case 'day_weekend':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="5" width="17" height="15.5" rx="3" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" />
            <path d="M8 3.2V6.5M16 3.2V6.5M3.5 9.5H20.5" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="12" cy="15" r="2" fill={color} />
          </svg>
        );
      case 'day_peak':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="5" width="17" height="15.5" rx="3" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.75" />
            <path d="M8 3.2V6.5M16 3.2V6.5M3.5 9.5H20.5" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M12 11.8L13 13.8L15.2 14.1L13.6 15.6L14 17.8L12 16.7L10 17.8L10.4 15.6L8.8 14.1L11 13.8L12 11.8Z" fill={color} />
          </svg>
        );
      case 'hour_midnight':
        return (
          <svg {...commonProps}>
            <path d="M15.5 5.2A7.5 7.5 0 1 0 19 15.8A6 6 0 0 1 15.5 5.2Z" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.75" strokeLinejoin="round" />
            <circle cx="17.5" cy="6.5" r="1.1" fill={color} />
          </svg>
        );
      case 'hour_dawn':
        return (
          <svg {...commonProps}>
            <path d="M4 17H20M7 14H17" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
            <path d="M8 14A4 4 0 0 1 16 14" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.75" />
            <path d="M12 6.5V8.5M6.5 8.8L7.9 10.2M17.5 8.8L16.1 10.2" stroke={color} strokeWidth="1.65" strokeLinecap="round" />
          </svg>
        );
      case 'hour_morning':
      case 'hour_noon':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <path d="M12 7.5V12L15 13.8" stroke={color} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'hour_evening':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="4.5" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.75" />
            <path d="M12 3.5V5.5M12 18.5V20.5M3.5 12H5.5M18.5 12H20.5M6 6L7.4 7.4M16.6 16.6L18 18M18 6L16.6 7.4M7.4 16.6L6 18" stroke={color} strokeWidth="1.65" strokeLinecap="round" />
          </svg>
        );
      case 'hour_night':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.8" />
            <path d="M12 7V12.2L15.8 14.5" stroke={color} strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="18.2" cy="5.8" r="2.2" fill={color} />
          </svg>
        );

      // Interests
      case 'interest_gaming':
        return (
          <svg {...commonProps}>
            <path
              d="M6.5 8.5H17.5C19.4 8.5 21 10.1 21 12L20.2 16.2C19.9 17.8 18.3 18.8 16.8 18.1L14.5 16.5H9.5L7.2 18.1C5.7 18.8 4.1 17.8 3.8 16.2L3 12C3 10.1 4.6 8.5 6.5 8.5Z"
              fill={color}
              fillOpacity="0.16"
              stroke={color}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M7.5 11.2V14.2M6 12.7H9" stroke={color} strokeWidth="1.65" strokeLinecap="round" />
            <circle cx="15.8" cy="11.7" r="0.9" fill={color} />
            <circle cx="17.8" cy="13.5" r="0.9" fill={color} />
          </svg>
        );
      case 'interest_tech':
        return (
          <svg {...commonProps}>
            <rect x="6.5" y="6.5" width="11" height="11" rx="2.2" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" />
            <rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1" fill={color} />
            <path d="M9.5 3.5V6.5M14.5 3.5V6.5M9.5 17.5V20.5M14.5 17.5V20.5M3.5 9.5H6.5M3.5 14.5H6.5M17.5 9.5H20.5M17.5 14.5H20.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      case 'interest_entertainment':
        return (
          <svg {...commonProps}>
            <polygon
              points="12 3.2 14.6 8.6 20.5 9.4 16.2 13.5 17.3 19.4 12 16.6 6.7 19.4 7.8 13.5 3.5 9.4 9.4 8.6 12 3.2"
              fill={color}
              fillOpacity="0.18"
              stroke={color}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'interest_animation':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="4.5" width="17" height="15" rx="2.8" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.75" />
            <path d="M7.5 4.5V19.5M16.5 4.5V19.5M3.5 9.5H7.5M3.5 14.5H7.5M16.5 9.5H20.5M16.5 14.5H20.5" stroke={color} strokeWidth="1.45" />
            <path d="M10.5 10L14.5 12L10.5 14V10Z" fill={color} />
          </svg>
        );
      case 'interest_music':
        return (
          <svg {...commonProps}>
            <path d="M9 17.5V6.5L19 4.5V15.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="6.8" cy="17.8" r="2.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.75" />
            <circle cx="16.8" cy="15.8" r="2.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.75" />
          </svg>
        );
      case 'interest_education':
        return (
          <svg {...commonProps}>
            <path d="M3 9L12 4.5L21 9L12 13.5L3 9Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" strokeLinejoin="round" />
            <path d="M6.5 11.2V16.2C6.5 17.6 9 19 12 19C15 19 17.5 17.6 17.5 16.2V11.2" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        );

      // Operating Systems
      case 'os_android':
        return (
          <svg {...commonProps}>
            <path d="M5.5 15.5C5.5 11.6 8.4 8.8 12 8.8C15.6 8.8 18.5 11.6 18.5 15.5V18C18.5 18.6 18 19 17.5 19H6.5C6 19 5.5 18.6 5.5 18V15.5Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" />
            <path d="M8.5 9.2L6.8 6.2M15.5 9.2L17.2 6.2" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="9.6" cy="13" r="1" fill={color} />
            <circle cx="14.4" cy="13" r="1" fill={color} />
          </svg>
        );
      case 'os_windows':
        return (
          <svg {...commonProps}>
            <rect x="4" y="4" width="7" height="7" rx="1.4" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.65" />
            <rect x="13" y="4" width="7" height="7" rx="1.4" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.65" />
            <rect x="4" y="13" width="7" height="7" rx="1.4" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.65" />
            <rect x="13" y="13" width="7" height="7" rx="1.4" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.65" />
          </svg>
        );
      case 'os_ios':
        return (
          <svg {...commonProps}>
            <rect x="6.5" y="3" width="11" height="18" rx="3" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.75" />
            <path d="M10.2 5.4H13.8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="12" cy="12.2" r="2.2" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.5" />
          </svg>
        );
      case 'os_macos':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="4.5" width="17" height="15" rx="3.2" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.75" />
            <path d="M12 4.5V19.5" stroke={color} strokeWidth="1.4" strokeOpacity="0.6" />
            <path d="M8.5 14C9.5 15.3 11 15.8 12.2 15.8C13.6 15.8 14.8 15.2 15.6 14" stroke={color} strokeWidth="1.65" strokeLinecap="round" />
            <circle cx="8.5" cy="10" r="1" fill={color} />
            <circle cx="15.5" cy="10" r="1" fill={color} />
          </svg>
        );
      case 'os_linux':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="4.5" width="17" height="15" rx="3" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.75" />
            <path d="M7.5 9.5L10.8 12L7.5 14.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.5 14.5H16.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'os_other':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="3.2" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.7" />
            <path d="M12 3.8V6M12 18V20.2M3.8 12H6M18 12H20.2M6.2 6.2L7.8 7.8M16.2 16.2L17.8 17.8M17.8 6.2L16.2 7.8M7.8 16.2L6.2 17.8" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        );

      // Duration & Frequency
      case 'dur_short':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="13" r="7.5" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.75" />
            <path d="M10 3.5H14M12 13L15 10" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'dur_medium':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="13" r="7.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" />
            <path d="M10 3.5H14M12 9V13H15.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'dur_long':
        return (
          <svg {...commonProps}>
            <path d="M6.5 4H17.5M6.5 20H17.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M7.5 4C7.5 8.2 12 10.5 12 12C12 13.5 7.5 15.8 7.5 20H16.5C16.5 15.8 12 13.5 12 12C12 10.5 16.5 8.2 16.5 4H7.5Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.65" strokeLinejoin="round" />
          </svg>
        );
      case 'freq_daily':
        return (
          <svg {...commonProps}>
            <rect x="4" y="4.5" width="16" height="15.5" rx="3" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" />
            <path d="M8.5 12.5L11 15L16 9.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'freq_often':
        return (
          <svg {...commonProps}>
            <path d="M4 17L8.5 12.5L12.5 15.5L19.5 7.5" stroke={color} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 7.5H19.5V12" stroke={color} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'freq_weekly':
        return (
          <svg {...commonProps}>
            <rect x="3.5" y="5" width="17" height="15" rx="3" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.75" />
            <path d="M3.5 9.8H20.5" stroke={color} strokeWidth="1.65" />
            <circle cx="8.5" cy="14.5" r="1.3" fill={color} />
            <circle cx="15.5" cy="14.5" r="1.3" fill={color} />
          </svg>
        );
      case 'freq_monthly':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.7" />
            <path d="M12 7.5V12L9 14" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'freq_rarely':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth="1.65" strokeDasharray="3 2.5" />
            <circle cx="12" cy="12" r="2" fill={color} fillOpacity="0.6" />
          </svg>
        );

      // Engagement
      case 'eng_likes':
        return (
          <svg {...commonProps}>
            <path
              d="M12 20C12 20 4.5 14.8 4.5 9.4C4.5 6.8 6.5 4.8 9 4.8C10.5 4.8 11.6 5.6 12 6.6C12.4 5.6 13.5 4.8 15 4.8C17.5 4.8 19.5 6.8 19.5 9.4C19.5 14.8 12 20 12 20Z"
              fill={color}
              fillOpacity="0.22"
              stroke={color}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'eng_comments':
        return (
          <svg {...commonProps}>
            <path
              d="M4.5 6.5C4.5 5.1 5.6 4 7 4H17C18.4 4 19.5 5.1 19.5 6.5V14.5C19.5 15.9 18.4 17 17 17H9.5L5.5 20V17H7C5.6 17 4.5 15.9 4.5 14.5V6.5Z"
              fill={color}
              fillOpacity="0.18"
              stroke={color}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path d="M8.5 9.5H15.5M8.5 12.5H13" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      case 'eng_shares':
        return (
          <svg {...commonProps}>
            <circle cx="17.5" cy="5.5" r="2.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.7" />
            <circle cx="6.5" cy="12" r="2.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.7" />
            <circle cx="17.5" cy="18.5" r="2.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.7" />
            <path d="M8.7 10.8L15.3 6.8M8.7 13.2L15.3 17.2" stroke={color} strokeWidth="1.65" strokeLinecap="round" />
          </svg>
        );
      case 'eng_saves':
        return (
          <svg {...commonProps}>
            <path
              d="M6.5 4.5C6.5 3.7 7.2 3 8 3H16C16.8 3 17.5 3.7 17.5 4.5V20.5L12 16.8L6.5 20.5V4.5Z"
              fill={color}
              fillOpacity="0.2"
              stroke={color}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'eng_other':
        return (
          <svg {...commonProps}>
            <path d="M12 4V7.5M12 16.5V20M4 12H7.5M16.5 12H20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="12" cy="12" r="2.8" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.7" />
          </svg>
        );

      // Location Type
      case 'loc_urban':
        return (
          <svg {...commonProps}>
            <path d="M4 20V8.5L9.5 6V20M9.5 20V4H15.5V20M15.5 20V10.5H20V20M2.5 20H21.5" stroke={color} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M11.5 7.5H13.5M11.5 10.5H13.5M11.5 13.5H13.5M6.5 11H7.5M6.5 14H7.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'loc_suburban':
        return (
          <svg {...commonProps}>
            <path d="M3.5 12L10.5 5.8L17.5 12V19.5H3.5V12Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.75" strokeLinejoin="round" />
            <path d="M8.5 19.5V14.5H12.5V19.5" stroke={color} strokeWidth="1.65" />
            <circle cx="19" cy="12.5" r="2.2" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5" />
            <path d="M19 14.8V19.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'loc_rural':
        return (
          <svg {...commonProps}>
            <path d="M3 18.5L8.5 11.5L13 15.8L16.5 12.2L21 18.5H3Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.75" strokeLinejoin="round" />
            <circle cx="17" cy="6.8" r="2.2" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.55" />
          </svg>
        );
    }
  }
);
AudienceIcon.displayName = 'AudienceIcon';

interface FlagBadgeProps {
  countryCode?: string | null;
  label: string;
  size?: 'sm' | 'md';
}

export const FlagBadge: React.FC<FlagBadgeProps> = React.memo(
  ({ countryCode, label, size = 'md' }) => {
    const [hasError, setHasError] = React.useState(false);

    React.useEffect(() => {
      setHasError(false);
    }, [countryCode]);

    const normalized = countryCode?.trim().toLowerCase() ?? '';
    const dimensionsClass =
      size === 'sm' ? 'w-[22px] h-[15px] rounded-[3px]' : 'w-7 h-5 rounded-[4px]';

    if (!normalized || hasError) {
      return (
        <span
          role="img"
          aria-label={label}
          className={`${dimensionsClass} bg-[#152036] border border-[#2a3b5e] flex items-center justify-center shrink-0`}
        >
          <svg
            width={size === 'sm' ? 11 : 13}
            height={size === 'sm' ? 11 : 13}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8.5" stroke="#64748b" strokeWidth="1.7" />
            <path
              d="M4.5 9.5H19.5M4.5 14.5H19.5M12 3.5C14.2 6 14.2 18 12 20.5M12 3.5C9.8 6 9.8 18 12 20.5"
              stroke="#64748b"
              strokeWidth="1.4"
            />
          </svg>
        </span>
      );
    }

    return (
      <span
        className={`${dimensionsClass} overflow-hidden border border-white/15 bg-[#121c31] flex items-center justify-center shrink-0`}
      >
        <img
          src={`https://flagcdn.com/w40/${normalized}.png`}
          srcSet={`https://flagcdn.com/w80/${normalized}.png 2x`}
          alt={label}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover block"
        />
      </span>
    );
  }
);
FlagBadge.displayName = 'FlagBadge';

