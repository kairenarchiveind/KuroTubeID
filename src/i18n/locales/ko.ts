import type { en } from './en';

export const ko: typeof en = {
  common: {
    appName: '검정튜브',
    tagline: '현대적인 동영상 스트리밍 플랫폼',
    searchPlaceholder: '검정튜브에서 검색',
    upload: '업로드',
    notifications: '알림',
    profile: '프로필',
    login: '로그인',
    logout: '로그아웃',
    guest: '게스트',
    settings: '설정',
    language: '언어',
    theme: '테마',
    dark: '다크',
    light: '라이트',
    close: '닫기',
    cancel: '취소',
    confirm: '확인',
    retry: '다시 시도',
    loading: '불러오는 중...',
    empty: '아직 콘텐츠가 없습니다',
    errorTitle: '문제가 발생했습니다',
    errorDesc: '죄송합니다. 시스템 오류가 발생했습니다. 나중에 다시 시도해 주세요.',
    backToHome: '홈으로 돌아가기',
    pageNotFound: '페이지를 찾을 수 없습니다',
    pageNotFoundDesc: '검정가 바다 깊은 곳까지 모두 찾아봤지만 이 페이지를 찾을 수 없었어요 :(',
    viewAll: '모두 보기',
  },
  nav: {
    home: '홈',
    shorts: '쇼츠',
    subscriptions: '팔로우',
    profile: '내 페이지',
    history: '기록',
    playlists: '재생목록',
    watchLater: '나중에 볼 동영상',
    likedVideos: '좋아요한 동영상',
    wallet: '가상 코인 지갑',
    rewards: '검정 리워드',
    shop: '검정 상점',
    helpCenter: '도움말 센터',
    styleGuide: '스타일 가이드(개발자용)',
  },
  kuroCoin: {
    title: '검정튜브 가상 코인',
    totalCoins: '가상 코인 잔액',
    coinRate: '가상 전용 • 실제 화폐 가치 없음',
    withdrawal: '검정 상점',
    withdrawableBalance: '누적 획득',
    balanceUnderReview: '누적 사용',
    monthlyDetails: '월별 코인 및 경험치 내역',
    income: '획득',
    expenditure: '사용',
    viewAllMonths: '모든 월 보기',
    noRecords: '이 기간에는 아직 기록된 코인 또는 경험치 활동이 없습니다.',
    buyCoins: '일일 출석 체크 및 미션',
    topUp: '코인 획득',
    exchangeRateNote: '검정코인은 100% 가상입니다. 시청 시간, 댓글, 일일 출석 체크, 미션, 크리에이터 참여를 통해 획득하세요 — 실제 화폐 결제나 현금 인출은 없습니다.',
    withdrawalNotice: '검정 상점에서 가상 코인을 사용해 아바타 프레임, 탄막 스타일, 스티커 팩, 검정 마스코트 의상을 구매하세요.',
  },
  header: {
    searchAria: '검색창',
    uploadTooltip: '새 동영상 업로드',
    notificationsTooltip: '활동 알림',
    mascotTooltip: '안녕하세요! 저는 검정튜브 공식 마스코트 검정예요!',
    mascotAnimationToggle: '마스코트 애니메이션',
    voiceListening: '듣는 중...',
    voiceListeningPlaceholder: '듣는 중... 지금 말씀해 주세요',
    voiceSearchStart: '음성 검색 시작',
    voiceSearchStop: '음성 검색 중지',
    voiceSearchNoMatch: '음성을 인식할 수 없습니다. 다시 시도해 주세요.',
    voiceSearchPermissionDenied: '음성 검색을 사용하려면 마이크 권한이 필요합니다.',
    voiceSearchUnavailable: '이 기기에서는 음성 검색을 사용할 수 없습니다.',
  },
  home: {
    heroTitle: '검정튜브에 오신 것을 환영합니다!',
    heroSubtitle: '무료 동영상 업로드 플랫폼, 최대 240 FPS의 놀라운 화질로 오리지널 동영상을 현대적인 비주얼 테마로 시청하세요.',
    exploreBtn: '콘텐츠 둘러보기',
    featuredTitle: '추천 동영상',
    latestUploads: '최신 업로드',
    categoryAll: '전체',
    categoryAnime: '애니메이션 MV',
    categoryGaming: '게임 및 공략',
    categoryMusic: '커버 및 리믹스',
    categoryTutorial: '애니메이션 튜토리얼',
    categoryVlog: '오타쿠 브이로그',
  },
  stages: {
    stage1: '1단계: 기반 및 디자인 시스템(진행 중)',
    stage2: '2단계: 동영상 플레이어 및 시청 페이지',
    stage3: '3단계: 고급 검색 및 필터링',
    stage4: '4단계: 세로형 60FPS 검정쇼츠',
    stage5: '5단계: 기록, 재생목록 및 컬렉션',
    stage6: '6단계: 팔로우 및 채널',
    stage7: '7단계: 인증 및 사용자 계정',
    stage8: '8단계: 크리에이터 스튜디오 및 동영상 관리',
    stage9: '9단계: 동영상 업로드 및 처리 파이프라인',
    stage10: '10단계: 댓글, 탄막 및 상호작용',
    stage11: '11단계: 자동 AI 스마트 자막',
    stage12: '12단계: 크리에이터 코인 및 후원',
    stage13: '13단계: 오프라인 캐시 및 동기화 모드',
  },
  styleguide: {
    title: '검정튜브 디자인 시스템 및 토큰 쇼케이스',
    subtitle: '디자인 토큰, 타이포그래피, 커스텀 SVG 아이콘 세트, 기본 사용자 인터페이스 컴포넌트를 종합적으로 소개합니다.',
    colorsSection: '1. 색상 팔레트 및 테마 토큰',
    typographySection: '2. 타이포그래피 및 검정글꼴',
    mascotSection: '3. 검정 마스코트(치비 파란 문어) 6가지 표정',
    iconsSection: '4. 커스텀 SVG 아이콘 세트(마이크로 애니메이션이 있는 아이콘 26개)',
    componentsSection: '5. 재사용 가능한 기본 사용자 인터페이스 컴포넌트',
  },
};

export const enNative = {
  appName: "검정튜브",
  mascotLogoDesc: "검정튜브 로고",
  errorLoadTitle: "페이지를 불러오지 못했습니다",
  errorLoadFallback: "검정튜브에서 인터페이스를 불러오는 중 오류가 발생했습니다. 아래 버튼을 눌러 다시 시도해 주세요.",
  actionRetry: "새로고침",
  bootFailedTitle: "검정튜브를 시작하지 못했습니다",
  bootReload: "새로고침",
  shareTitle: "공유",
  voicePermissionDenied: "마이크 권한이 거부되었습니다",
  voiceNoMatch: "음성 일치 항목 없음",
  voiceTimeout: "음성 시간 초과",
  voiceAudioError: "오디오 녹음 오류",
  voiceNetworkError: "네트워크 오류",
  voiceUnknownError: "음성 오류 {error}",
  voiceRecognizerUnavailable: "음성 인식을 사용할 수 없습니다",
  voiceStartFailed: "음성 인식기를 시작하지 못했습니다",
  chooserAll: "파일 선택(동영상, 사진, 오디오, 문서)",
  chooserVideoOrImage: "동영상 또는 이미지 선택",
  chooserVideo: "동영상 선택",
  chooserAudio: "오디오 파일 선택",
  chooserSubtitle: "자막 파일 선택",
  chooserImage: "이미지 / GIF 선택",
  chooserFile: "파일 선택",
  assetMissingError: "에셋에서 번들 index.html을 찾을 수 없습니다.",
  appLoadErrorPrefix: "앱을 불러오지 못했습니다: {detail}",
  appUnresponsiveError: "앱 콘텐츠가 응답하지 않습니다.",
  rendererStoppedError: "WebView 렌더러가 예기치 않게 중지되었습니다.",
} as const;


export interface EnHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface EnHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: EnHelpStepSeed[];
}

export const enVideos = {
  "items": {
    "v1": {
      "title": "빅 벅 버니 4K 60FPS — 블렌더 오픈 무비 쇼케이스 [울트라 HD]",
      "timestamp": "2시간 전"
    },
    "v2": {
      "title": "고속 모션 테스트 240 FPS 네이티브 — 고프레임률 선명도 테스트",
      "timestamp": "5시간 전"
    },
    "v3": {
      "title": "신텔 4K 마스터 — 오픈 판타지 단편 영화 [60FPS]",
      "timestamp": "1일 전"
    },
    "v4": {
      "title": "카미난데스: 야미고스 — 파타고니아 코미디 애니메이션 [1080p]",
      "timestamp": "2일 전"
    },
    "v5": {
      "title": "클래식 오케스트라 심포니 — HD 스튜디오 교향악 콘서트",
      "timestamp": "3일 전"
    },
    "v6": {
      "title": "오션스(Video.js 샘플) — 심해 해양 생물 탐험 HD",
      "timestamp": "4일 전"
    },
    "v7": {
      "title": "스프링 — 산악 판타지 애니메이션 단편 영화 [4K]",
      "timestamp": "5일 전"
    },
    "v8": {
      "title": "ISS 우주정거장 투어 울트라 HD [4K 50FPS NASA]",
      "timestamp": "1주 전"
    },
    "v9": {
      "title": "티어스 오브 스틸 4K — 시네마틱 SF VFX 프로덕션 [60FPS]",
      "timestamp": "1주 전"
    },
    "h1": {
      "title": "신텔 4K 마스터 — 오픈 애니메이션 장편 및 주요 장면",
      "timestamp": "2일 전",
      "description": "공식 오픈소스 판타지 애니메이션 영화를 다국어 자막 지원과 함께 4K로 선보입니다.",
      "likesFormatted": "28.4천"
    },
    "h2": {
      "title": "빅 벅 버니 4K 60FPS — Renderworks 스튜디오 스페셜 에디션",
      "timestamp": "어제",
      "description": "검정튜브 재생 벤치마크용 4K 60FPS 오픈소스 애니메이션 단편 영화.",
      "likesFormatted": "42.1천"
    },
    "h3": {
      "title": "스프링 — 산악 프롤로그 및 볼류메트릭 라이팅",
      "timestamp": "4일 전",
      "description": "안개 낀 산속을 배경으로 시네마틱 볼류메트릭 라이팅을 담은 서정적인 애니메이션 단편.",
      "likesFormatted": "9.8천"
    },
    "h4": {
      "title": "고속 모션 테스트 240 FPS 네이티브 — 고프레임률 쇼케이스",
      "timestamp": "2시간 전",
      "description": "프레임 부드러움과 플레이어 반응성을 확인하기 위한 네이티브 240 FPS 기술 모션 테스트.",
      "likesFormatted": "31.2천"
    },
    "bv1": {
      "title": "검정튜브 스튜디오 오리지널 — 빅 벅 버니 4K 60FPS",
      "timestamp": "22시간 전",
      "description": "오픈소스 4K 60FPS 애니메이션 쇼케이스.",
      "likesFormatted": "24.6천"
    },
    "bv2": {
      "title": "히비키 사운드크래프트 — 스튜디오 마스터 심포니 콘서트 HD",
      "timestamp": "7일 전",
      "description": "맑고 깨끗한 스튜디오 오디오가 담긴 오케스트라 음악 공연.",
      "likesFormatted": "41.0천"
    },
    "bv3": {
      "title": "제작 비하인드: 카미난데스 리깅 및 애니메이션 워크플로",
      "timestamp": "10-28",
      "description": "오픈 3D 캐릭터 리깅, 조명, 합성 분석.",
      "likesFormatted": "8.2천"
    },
    "bv4": {
      "title": "황혼의 분위기 및 어쿠스틱 스튜디오 힐링 세션",
      "timestamp": "10-20",
      "description": "선명한 오디오와 함께 공부와 업무에 어울리는 편안한 어쿠스틱 음악.",
      "likesFormatted": "53.9천"
    },
    "bv5": {
      "title": "티어스 오브 스틸 4K — SF 및 VFX 합성 분석",
      "timestamp": "10-12",
      "description": "4K 해상도로 선보이는 오픈 SF VFX 영화 제작 쇼케이스.",
      "likesFormatted": "14.1천"
    },
    "bv6": {
      "title": "오픈 필름 아카이브: 엘리펀츠 드림 1080p 리마스터",
      "timestamp": "09-30",
      "description": "HD 해상도로 선보이는 클래식 블렌더 재단 오픈소스 영화 프로젝트.",
      "likesFormatted": "4.7천"
    },
    "bv7": {
      "title": "ISS 우주정거장 투어 울트라 HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "지구 궤도에서 촬영한 공식 NASA 4K 50FPS 다큐멘터리 영상.",
      "likesFormatted": "67.3천"
    },
    "bv8": {
      "title": "돌고래와 산호초 — 원양 다큐멘터리",
      "timestamp": "어제",
      "description": "선명한 HD 화질의 해양 야생동물 영상.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "극지 빙하 탐험 및 얼음 풍경",
      "timestamp": "08-20",
      "description": "빙하 풍경과 극지 기후 역학에 관한 다큐멘터리.",
      "likesFormatted": "1.9천"
    },
    "bv10": {
      "title": "오션스 및 황혼의 해안 — 비주얼 힐링 컴필레이션",
      "timestamp": "06-10",
      "description": "HD 해상도로 담은 파도와 고요한 해안 풍경.",
      "likesFormatted": "38.5천"
    },
    "cv1": {
      "title": "오픈 애니메이션 컬렉션 #1 — 빅 벅 버니 4K",
      "timestamp": "1년 전",
      "description": "오픈 라이선스 4K 60FPS 애니메이션 아카이브.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "오픈 애니메이션 컬렉션 #2 — 신텔 4K 판타지",
      "timestamp": "1년 전",
      "description": "신텔 4K 인도네시아어 및 일본어 자막판.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "오픈 애니메이션 컬렉션 #3 — 카미난데스 야미고스",
      "timestamp": "11개월 전",
      "description": "모든 연령이 즐길 수 있는 유쾌한 코미디 애니메이션.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "오픈 애니메이션 컬렉션 #4 — 스프링 산악 프롤로그",
      "timestamp": "9개월 전",
      "description": "안개 낀 산속에서 양치기와 숲의 정령에 관한 이야기.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "세로형 고속 모션 240 FPS 테스트 — 고정밀 프레임",
      "timestamp": "1일 전",
      "description": "세로형 쇼츠 형식의 고프레임률 240 FPS 테스트.",
      "likesFormatted": "5.4천"
    },
    "cs2": {
      "title": "익스트림 액션 120 FPS — 슬로모션 선명도",
      "timestamp": "3일 전",
      "description": "세로형 선명도 테스트용 네이티브 120 FPS 고속 액션 클립.",
      "likesFormatted": "3.9천"
    },
    "cs3": {
      "title": "세로형 파도 — 열대 해변 풍경 HD",
      "timestamp": "6일 전",
      "description": "오픈 라이선스 고해상도 세로형 해안 영상.",
      "likesFormatted": "2.1천"
    }
  },
  "fallback": {
    "feedDescription": "{title} — 검정튜브에서 고화질로 선보입니다. 마지막 재생 위치가 자동으로 저장되어 언제든 이어서 볼 수 있습니다.",
    "feedLikesFormatted": "24.8천",
    "latestReleaseTitle": "최신 검정튜브 동영상 공개 [스튜디오 쇼케이스]",
    "streamTitle": "검정튜브 스트림 — 동영상 #{id}",
    "justNowTimestamp": "방금",
    "defaultDescription": "자동 로컬 저장소 재생 위치 추적 기능이 있는 공식 검정튜브 방송.",
    "defaultLikesFormatted": "12.4천"
  }
};

export const enLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "검정튜브 서비스 약관",
    "subtitle": "검정튜브 스트리밍 플랫폼, 가상 보상, 크리에이터 도구 사용에 적용되는 규칙.",
    "sections": {
      "acceptance": {
        "heading": "1. 동의 및 이용 자격",
        "paragraphs": [
          "검정튜브에 접속하거나 이용함으로써 본 서비스 약관과 적용 가능한 모든 현지 법률을 준수하는 데 동의하게 됩니다.",
          "만 13세 이상(또는 해당 관할권의 최소 디지털 동의 연령 이상)이어야 하며, 그렇지 않은 경우 부모 또는 보호자가 관리하는 감독 대상 키즈 프로필을 사용해야 합니다."
        ]
      },
      "user-content": {
        "heading": "2. 크리에이터 콘텐츠 및 지적 재산",
        "paragraphs": [
          "크리에이터는 검정튜브에 업로드한 오리지널 애니메이션, 커버, 브이로그, 자막, 댓글에 대한 소유권을 유지합니다.",
          "귀하는 검정튜브에 게시한 동영상을 피드와 임베드에서 호스팅, 트랜스코딩, 자막 삽입, 워터마크 적용(귀하가 활성화한 경우), 배포할 수 있는 비독점적 라이선스를 부여합니다.",
          "허가받지 않은 저작권 보호 에피소드, 악성코드, 오해의 소지가 있는 메타데이터를 업로드하지 마세요."
        ]
      },
      "virtual-coins": {
        "heading": "3. 가상 검정코인 및 보상",
        "paragraphs": [
          "검정코인과 시청 시간 경험치는 커뮤니티 참여와 시청 활동을 통해 획득하는 100% 가상 포인트입니다. 실제 화폐 가치는 없으며, 구매, 판매, 외부 이전, 현금 교환이 불가능합니다."
        ]
      },
      "conduct": {
        "heading": "4. 괴롭힘 방지 및 운영",
        "paragraphs": [
          "커뮤니티 가이드라인을 위반하거나 수신자의 괴롭힘 방지 설정을 우회하는 계정은 콘텐츠 삭제, 댓글 제한, 일시 정지, 영구 차단 조치를 받을 수 있으며, 앱 내 이의제기 절차의 적용을 받습니다."
        ]
      },
      "contact": {
        "heading": "5. 법률 및 지원 연락처",
        "paragraphs": [
          "약관 관련 문의나 통지는 support@kurotube.app으로 보내거나 설정 -> 도움말 및 정책 -> 피드백 보내기를 통해 앱 내에서 제출해 주세요."
        ]
      }
    }
  },
  "privacy": {
    "title": "검정튜브 개인정보 처리방침",
    "subtitle": "검정튜브가 계정 프로필, 환경설정, 로컬 저장소, 보안 데이터를 어떻게 처리하는지에 대한 투명한 공개.",
    "sections": {
      "data-collected": {
        "heading": "1. 귀하가 제공하는 정보 및 로컬 우선 저장소",
        "paragraphs": [
          "검정튜브는 계정 프로필(닉네임, 아바타, 성별, 생년월일, 자기소개, UID), 12개 핵심 카테고리 및 고급 탭에 걸친 설정, 시청 기록, 재생목록, 오프라인 다운로드 항목을 IndexedDB와 localStorage를 사용해 귀하의 기기에 로컬로 저장합니다.",
          "기기 종속 설정(SD 카드 선택 및 로컬 캐시 정리 타임스탬프)은 이 기기에만 엄격히 남아 다른 기기를 덮어쓰지 않습니다."
        ]
      },
      "privacy-controls": {
        "heading": "2. 귀하의 개인정보 및 안전 설정",
        "paragraphs": [
          "구독, 좋아요한 동영상, 재생목록의 공개 범위, 시크릿 브라우징 모드, 기록 자동 삭제 기간(7/30/90일), 비공개 보관함 PIN 잠금, DM 스마트 필터, 키워드 차단 목록, 괴롭힘 방지 제한을 직접 관리할 수 있습니다.",
          "계정 보안 알림은 기본적으로 활성화된 상태로 유지되며, 방해 금지 모드 중에도 계속 알려드리므로 무단 활동이 숨겨지지 않습니다."
        ]
      },
      "export-deletion": {
        "heading": "3. 데이터 내보내기, 보관 및 삭제",
        "paragraphs": [
          "설정 -> 고급 -> 데이터 및 저장소에서 언제든 전체 JSON 백업 또는 OPML 구독 파일을 내보내거나, 오프라인 동영상에 영향을 주지 않고 앱 캐시 공간을 비울 수 있습니다.",
          "개인정보 및 데이터 보호 관련 문의는 privacy@kurotube.app으로 보내주세요."
        ]
      }
    }
  },
  "guidelines": {
    "title": "검정튜브 커뮤니티 가이드라인",
    "subtitle": "검정튜브를 애니메이션 팬과 크리에이터에게 환영받고, 스포일러로부터 안전하며, 서로 존중하는 공간으로 유지합니다.",
    "sections": {
      "respect": {
        "heading": "1. 서로 존중하고 괴롭힘 제로",
        "paragraphs": [
          "혐오 발언, 개인 정보 공개, 표적 괴롭힘, 원치 않는 노골적인 DM은 금지됩니다. 크리에이터는 팔로우한 계정으로 댓글, 의견, 쪽지를 제한하거나 악성 사용자를 차단할 수 있습니다."
        ]
      },
      "spoilers": {
        "heading": "2. 애니메이션 및 만화 스포일러 표시",
        "paragraphs": [
          "최근 에피소드의 반전이 포함된 댓글, 탄막, 커뮤니티 게시물에는 항상 스포일러 태그를 켜서 스포일러 가드가 다른 팬들을 보호할 수 있게 해 주세요."
        ]
      },
      "safety-reporting": {
        "heading": "3. 신고 및 이의제기",
        "paragraphs": [
          "모든 동영상, 댓글, 채팅에서 직접 위반 사항을 신고하거나 safety@kurotube.app으로 연락해 주세요. 집행 경고 및 삭제 조치는 크리에이터 스튜디오 내에서 깔끔하게 이의제기할 수 있습니다."
        ]
      }
    }
  }
};

export const enZones = {
  "zones": {
    "anime": {
      "name": "애니메이션",
      "description": "시즌 애니메이션 시리즈, AMV, 작화 분석, 최신 에피소드 리뷰.",
      "tagline": "작화, AMV 및 시즌 작품",
      "subCategories": {
        "seasonal-series": "시즌 시리즈",
        "anime-mv": "애니메이션 MV / AMV",
        "sakuga": "작화 및 분석",
        "anime-recommendations": "추천"
      }
    },
    "animation": {
      "name": "애니메이션 제작",
      "description": "오리지널 2D/3D 애니메이션, CGI, 캐릭터 리깅, 독립 애니메이터 쇼케이스.",
      "tagline": "2D, 3D CGI 및 인디",
      "subCategories": {
        "animation-2d": "2D 애니메이션",
        "animation-3d": "3D 및 CGI",
        "motion-graphics": "모션 그래픽",
        "indie-short": "인디 단편"
      }
    },
    "music": {
      "name": "음악",
      "description": "제이팝 커버, 오케스트라 사운드트랙, 잔잔한 로파이, 어쿠스틱 기타, 오리지널 편곡.",
      "tagline": "OST, 로파이 및 커버",
      "subCategories": {
        "cover-acoustic": "커버 및 어쿠스틱",
        "ost-orchestra": "OST 및 오케스트라",
        "lofi-chill": "로파이 및 힐링",
        "synth-electronic": "신스 및 일렉트로닉"
      }
    },
    "dance": {
      "name": "댄스",
      "description": "아이돌 댄스 커버, 전통 누산타라 댄스, 현대 스트리트 프리스타일.",
      "tagline": "안무 및 무대",
      "subCategories": {
        "dance-cover": "댄스 커버",
        "traditional-dance": "전통 댄스",
        "freestyle": "프리스타일 및 스트리트"
      }
    },
    "games": {
      "name": "게임",
      "description": "흥미진진한 게임플레이, 보스전 공략, 세계관 심층 분석, e스포츠 하이라이트.",
      "tagline": "e스포츠, 세계관 및 플레이",
      "subCategories": {
        "walkthrough": "게임플레이 및 공략",
        "esports": "e스포츠",
        "game-reviews": "리뷰",
        "lore-secrets": "세계관 및 비밀"
      }
    },
    "knowledge": {
      "name": "지식",
      "description": "대중 과학, 천문학, 문화사, 일본어, 논리.",
      "tagline": "과학, 역사 및 언어",
      "subCategories": {
        "science-space": "과학 및 우주",
        "history-culture": "역사 및 문화",
        "language": "언어 학습"
      }
    },
    "technology": {
      "name": "테크",
      "description": "웹 및 안드로이드 코딩, 창작 튜토리얼, 기기 리뷰, 실용적인 AI.",
      "tagline": "코딩, 기기 및 AI",
      "subCategories": {
        "coding-ai": "코딩 및 AI",
        "gadget-reviews": "기기 리뷰",
        "uiux-creative": "디자인 및 창작"
      }
    },
    "lifestyle": {
      "name": "라이프스타일",
      "description": "일상 브이로그, 감성 책상 셋업, 생산성 루틴, 여행.",
      "tagline": "브이로그, 셋업 및 여행",
      "subCategories": {
        "daily-vlog": "일상 브이로그",
        "productivity": "생산성",
        "travel": "여행"
      }
    },
    "food": {
      "name": "음식",
      "description": "집에서 만드는 라멘 레시피, 길거리 음식, 일본 디저트, 말차 공예.",
      "tagline": "라멘, 레시피 및 카페",
      "subCategories": {
        "home-recipes": "집밥 레시피",
        "japanese-asian-food": "일본 및 아시아 음식",
        "cafe-drinks": "카페 및 음료"
      }
    },
    "animals": {
      "name": "동물",
      "description": "귀여운 고양이 순간, 바다 및 문어 수족관, 야생동물 교육.",
      "tagline": "반려동물, 해양 및 야생동물",
      "subCategories": {
        "cats-dogs": "반려동물",
        "marine-life": "해양 생물",
        "wildlife-education": "야생동물"
      }
    },
    "sports": {
      "name": "스포츠",
      "description": "피트니스 운동, 배드민턴, 아침 달리기, 경기 분석.",
      "tagline": "경기장, 라켓 및 피트니스",
      "subCategories": {
        "workout": "운동",
        "badminton-football": "배드민턴 및 축구"
      }
    },
    "film": {
      "name": "영화",
      "description": "인디 단편 영화, 촬영 기법 분석, 영화 색보정.",
      "tagline": "영화관, 스튜디오 및 인디",
      "subCategories": {
        "short-film": "단편 영화",
        "cinematography": "촬영 기법"
      }
    }
  },
  "homeCategoryChips": {
    "all": "전체",
    "anime": "애니메이션",
    "animation": "애니메이션 제작",
    "music": "음악",
    "games": "게임",
    "knowledge": "과학",
    "technology": "테크",
    "food": "음식",
    "film": "영화",
    "new_creators": "신규 크리에이터"
  }
};

export const enSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "계정 프로필",
    "time-management": "시간 관리",
    "notification": "알림",
    "message-settings": "메시지 설정",
    "other-settings": "기타 설정",
    "quality": "화질",
    "playback": "재생",
    "data-saving": "데이터 절약",
    "downloads": "다운로드",
    "livestream": "라이브 스트림",
    "accessibility": "접근성",
    "help-and-policy": "도움말 및 정책"
  },
  "checklist": {
    "S01-01": {
      "label": "아바타",
      "description": "프로필 이미지를 업로드, 정사각형으로 자르기, 삭제합니다(최대 5MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "닉네임",
      "description": "2~24자, 욕설 필터 적용, 변경 간 7일 쿨다운."
    },
    "S01-03": {
      "label": "성별",
      "description": "남성, 여성, 논바이너리, 밝히고 싶지 않음 중 선택."
    },
    "S01-04": {
      "label": "생년월일",
      "description": "접근 가능한 날짜 선택기, 미래 날짜 불가, 변경 시 확인 요청."
    },
    "S01-05": {
      "label": "자기소개",
      "description": "실시간 카운터가 있는 최대 120자 여러 줄 자기소개."
    },
    "S01-06": {
      "label": "UID(고유 식별자)",
      "description": "원터치 복사 버튼이 있는 읽기 전용 계정 식별자."
    },
    "S01-07": {
      "label": "QR 코드 프로필",
      "description": "저장, 공유, 링크 복사가 가능한 오프라인 지원 프로필 QR 코드."
    },
    "S02-01": {
      "label": "그래프 통계",
      "description": "카테고리별 분할 및 접근 가능한 데이터 표가 있는 일간, 주간, 월간 시청 시간 차트."
    },
    "S02-02": {
      "label": "취침 시간 알림",
      "description": "수면 시간 중 부드러운 휴식 유도 알림, 10분 다시 알림 및 닫기 기능."
    },
    "S02-03": {
      "label": "휴식 알림",
      "description": "선택한 간격(15~90분)마다 활성 재생을 일시 정지하고 다시 시작 또는 닫기를 제공합니다."
    },
    "S02-04": {
      "label": "쇼츠 피드 제한",
      "description": "일일 쇼츠 시청 시간이 제한에 도달하면 타코 중지 카드를 표시합니다."
    },
    "S03-01": {
      "label": "마스터 스위치",
      "description": "기기 OS 또는 브라우저 알림 권한 설정을 엽니다."
    },
    "S03-02": {
      "label": "방해 금지",
      "description": "계정 보안 알림은 활성 상태로 유지하면서 중요하지 않은 알림을 음소거합니다."
    },
    "S03-03": {
      "label": "상호작용 알림 [좋아요, 댓글, @]",
      "description": "사용자가 내 콘텐츠에 좋아요, 댓글, @멘션을 남기면 알림을 받습니다."
    },
    "S03-04": {
      "label": "예약 다이제스트",
      "description": "업데이트를 예약된 알림 다이제스트로 묶습니다."
    },
    "S03-05": {
      "label": "구독",
      "description": "구독한 크리에이터가 새 동영상이나 프리미어를 업로드하면 알립니다."
    },
    "S03-06": {
      "label": "애니메이션/드라마 업데이트 알림",
      "description": "팔로우 중인 애니메이션 또는 드라마 신작이 나오면 알립니다."
    },
    "S03-07": {
      "label": "시리즈 업데이트 알림",
      "description": "팔로우 중인 시리즈의 새 에피소드나 시즌이 나오면 알립니다."
    },
    "S03-08": {
      "label": "검색 콘텐츠 업데이트 알림",
      "description": "저장한 검색 주제 및 새로 일치하는 업로드에 대한 알림."
    },
    "S03-09": {
      "label": "기타 구독/예약 알림",
      "description": "팔로우 중인 채널과 프리미어의 추가 알림."
    },
    "S03-10": {
      "label": "추천 동영상",
      "description": "관심사에 맞는 선별된 추천 동영상."
    },
    "S03-11": {
      "label": "추천 창작 방법",
      "description": "크리에이터 영감, 인기 템플릿, 리믹스 챌린지."
    },
    "S03-12": {
      "label": "내 채널 활동",
      "description": "구독자 마일스톤, 커뮤니티 참여, 채널 멘션."
    },
    "S03-13": {
      "label": "내 댓글 활동",
      "description": "내가 게시한 댓글에 대한 답글, 크리에이터 하트, 좋아요."
    },
    "S03-14": {
      "label": "프로모션 콘텐츠 및 혜택",
      "description": "시즌 이벤트 및 주요 캠페인에 대한 선택적 안내만 제공합니다."
    },
    "S03-15": {
      "label": "멘션",
      "description": "다른 크리에이터나 사용자가 내 핸들을 @멘션하면 알립니다."
    },
    "S03-16": {
      "label": "제품 업데이트",
      "description": "기능 출시, 개선 사항, 플랫폼 공지."
    },
    "S03-17": {
      "label": "티비에서 시청",
      "description": "스마트 티비 기기와 캐스팅 또는 페어링 시 알림."
    },
    "S03-18": {
      "label": "소리 및 진동 끄기",
      "description": "알림 소리나 햅틱 진동 없이 조용한 알림을 표시합니다."
    },
    "S03-19": {
      "label": "현재 재생 중",
      "description": "백그라운드 재생 중 지속적인 미디어 제어 알림을 표시합니다."
    },
    "S03-20": {
      "label": "내 콘텐츠를 재사용하는 경우",
      "description": "시청자가 내 동영상으로 클립, 반응, 듀엣을 만들면 알립니다."
    },
    "S03-21": {
      "label": "업로드 서비스 알림",
      "description": "업로드 완료, 인코딩 준비, 사전 품질 검사 결과에 대한 알림."
    },
    "S03-22": {
      "label": "부가 서비스 알림",
      "description": "크리에이터 배지, 시즌 미션 보상, 가상 코인 업데이트."
    },
    "S03-23": {
      "label": "계정 보안 알림",
      "description": "새 기기 로그인, 비밀번호/PIN 변경, MFA에 대한 중요 알림."
    },
    "S03-24": {
      "label": "앱 내 상단 배너 알림",
      "description": "검정튜브를 둘러보는 동안 차단하지 않는 상단 알림 배너를 표시합니다."
    },
    "S04-01": {
      "label": "알림",
      "description": "다이렉트 메시지 및 채팅방 알림을 활성화하거나 음소거합니다."
    },
    "S04-02": {
      "label": "다이렉트 메시지 스마트 필터",
      "description": "스팸, 의심스러운 링크, 알 수 없는 발신자의 대량 메시지를 자동으로 필터링합니다."
    },
    "S04-03": {
      "label": "기본 메시지 차단 키워드 관리",
      "description": "일치하는 메시지를 자동으로 숨기는 키워드를 추가, 켜기/끄기, 삭제, 초기화합니다."
    },
    "S04-04": {
      "label": "답글 및 @",
      "description": "답글과 @멘션으로 나에게 연락하거나 알릴 수 있는 사람을 선택합니다."
    },
    "S04-05": {
      "label": "좋아요",
      "description": "내 동영상과 댓글에 대한 누구의 좋아요가 알림을 발생시킬지 선택합니다."
    },
    "S04-06": {
      "label": "새 팔로워",
      "description": "새 팔로워에 대한 최근 알림, 안 함, 요약 알림 중 선택."
    },
    "S04-07": {
      "label": "멘션된 사용자 메시지 접기",
      "description": "여러 번 멘션된 스레드 메시지를 펼칠 수 있는 간결한 미리보기로 접습니다."
    },
    "S04-08": {
      "label": "차단 목록 관리",
      "description": "차단한 사용자를 보고 차단 해제합니다. 개인정보 차단 사용자와 직접 동기화됩니다."
    },
    "S04-09": {
      "label": "괴롭힘 방지 알림",
      "description": "댓글, 의견 게시, 쪽지 전송이 가능한 사람을 별도로 제한합니다."
    },
    "S05-01": {
      "label": "저장 공간 비우기",
      "description": "다운로드나 계정을 삭제하지 않고 캐시된 썸네일과 임시 데이터를 회수합니다."
    },
    "S05-02": {
      "label": "이미지 워터마크 설정",
      "description": "내보내기/공유 이미지의 워터마크를 비활성화, 이미지 중앙, 오른쪽 하단 중 선택합니다."
    },
    "S05-03": {
      "label": "Wi-Fi에서 설치 패키지 자동 준비",
      "description": "요금이 부과되지 않는 Wi-Fi에 연결된 경우에만 앱 셸 업데이트를 미리 준비합니다."
    },
    "S05-04": {
      "label": "클립보드 자동 이동",
      "description": "검정튜브 링크가 있는 상태로 붙여넣거나 포커스할 때 명시적인 배너 알림을 제공합니다."
    },
    "S05-05": {
      "label": "스크린샷 빠른 공유",
      "description": "플레이어 프레임 캡처 후 빠른 공유 버튼(보관함/시크릿 규칙 준수)."
    },
    "S05-06": {
      "label": "타이머",
      "description": "비활성화, 15, 30, 60, 120분 또는 사용자 지정 시간 후 재생을 자동 일시 정지합니다."
    },
    "S06-01": {
      "label": "모바일 네트워크 동영상 화질",
      "description": "셀룰러 데이터에서 자동(권장), 더 높은 화질, 데이터 절약 중 선택."
    },
    "S06-02": {
      "label": "Wi-Fi 동영상 화질",
      "description": "하위 메뉴 라디오: 자동(권장), 더 높은 화질, 데이터 절약."
    },
    "S06-03": {
      "label": "오디오 화질",
      "description": "더 높은 오디오 화질 또는 일반 오디오 스트림 환경설정을 선택합니다."
    },
    "S07-01": {
      "label": "다음 동영상 자동 재생",
      "description": "재생이 끝나면 다음 동영상이나 에피소드로 자동 이동합니다."
    },
    "S07-02": {
      "label": "두 번 눌러 탐색",
      "description": "5~60초 간격(5초 단위)으로 탐색하며, 두 번 누르기 및 방향 키에 사용됩니다."
    },
    "S07-03": {
      "label": "화면에 맞게 확대",
      "description": "기본 동영상 화면 비율 모드가 검은 레터박스 바 없이 뷰포트를 채웁니다."
    },
    "S07-04": {
      "label": "화면 속 화면(PiP)",
      "description": "브라우저/기기가 지원하는 경우 떠 있는 화면 속 화면 재생을 허용합니다."
    },
    "S08-01": {
      "label": "데이터 절약 모드",
      "description": "스트리밍과 다운로드 전반에 데이터 절약 상한을 적용하는 마스터 스위치."
    },
    "S08-02": {
      "label": "스마트 다운로드 화질 낮추기",
      "description": "권장 백그라운드 스마트 다운로드를 360p로 제한합니다."
    },
    "S08-03": {
      "label": "다운로드 화질 낮추기",
      "description": "오프라인 다운로드를 자동으로 480p 이하로 제한합니다."
    },
    "S08-04": {
      "label": "Wi-Fi 또는 무제한 데이터에서만 다운로드",
      "description": "명시적으로 재정의하지 않는 한 요금이 부과되는 셀룰러 네트워크에서 다운로드를 일시 정지합니다."
    },
    "S08-05": {
      "label": "Wi-Fi에서만 업로드",
      "description": "Wi-Fi를 사용할 수 있을 때까지 셀룰러 네트워크에서 크리에이터 동영상 업로드를 대기열에 넣습니다."
    },
    "S08-06": {
      "label": "Wi-Fi에서만 피드 음소거 재생",
      "description": "모바일 데이터에서 애니메이션 호버/인라인 미리보기를 비활성화하고 Wi-Fi에서만 불러옵니다."
    },
    "S08-07": {
      "label": "모든 동영상마다 화질 선택",
      "description": "셀룰러 재생 시 기본 자동 설정 대신 화질 선택을 묻습니다."
    },
    "S08-08": {
      "label": "모바일 데이터 사용량 알림",
      "description": "고비트레이트 스트리밍이 상당한 셀룰러 데이터를 사용할 때 알립니다."
    },
    "S08-09": {
      "label": "동영상 화질 낮추기",
      "description": "대역폭을 절약하기 위해 재생 비트레이트/해상도를 동적으로 제한합니다."
    },
    "S09-01": {
      "label": "다운로드 화질",
      "description": "기본 오프라인 해상도: 144p, 240p, 360p, 480p, 720p, 1080p 또는 1440p."
    },
    "S09-02": {
      "label": "Wi-Fi에서만 다운로드",
      "description": "새 동영상 다운로드를 시작하기 전에 Wi-Fi 연결을 요구합니다."
    },
    "S09-03": {
      "label": "추천 다운로드",
      "description": "검정튜브가 Wi-Fi에서 스마트 오프라인 추천을 제안하거나 대기열에 넣도록 허용합니다."
    },
    "S09-04": {
      "label": "SD 카드 사용",
      "description": "안드로이드에서 사용 가능한 경우 오프라인 동영상을 이동식 SD 저장소에 저장합니다."
    },
    "S09-05": {
      "label": "모든 다운로드 삭제",
      "description": "개수와 확보되는 용량을 보여주는 확인 알림과 함께 모든 오프라인 동영상을 삭제합니다."
    },
    "S09-06": {
      "label": "사용 가능한 저장 공간",
      "description": "실제 저장소 할당량을 사용한 내부 저장소(및 SD 카드가 있는 경우) 시각적 표시줄."
    },
    "S10-01": {
      "label": "검토 보류",
      "description": "플래그가 지정되거나 부적절할 가능성이 있는 라이브 채팅 메시지를 자동으로 보류합니다."
    },
    "S10-02": {
      "label": "인기 팬(리더보드)",
      "description": "라이브 스트림 및 채널 프리미어 중 인기 팬 리더보드를 표시합니다."
    },
    "S10-03": {
      "label": "시청 시간 XP",
      "description": "시즌 배지를 위한 라이브 시청 시간 경험치를 획득하고 부여합니다."
    },
    "S10-04": {
      "label": "슈퍼챗 및 스티커 축하",
      "description": "라이브 채팅에서 가상 슈퍼챗 스티커에 대한 축하 애니메이션을 표시합니다."
    },
    "S11-01": {
      "label": "접근성 플레이어",
      "description": "건너뛰기/자막 컨트롤에 명확히 포커스할 수 있도록 플레이어 컨트롤을 더 오래 표시합니다."
    },
    "S12-01": {
      "label": "도움말",
      "description": "즉시 검색 및 주제 가이드가 있는 도움말 센터 자주 묻는 질문를 엽니다."
    },
    "S12-02": {
      "label": "검정튜브 개인정보 처리방침",
      "description": "검정튜브가 계정, 로컬 데이터, 개인정보 설정을 어떻게 보호하는지 읽어보세요.",
      "submenuGroupLabel": "정보 센터"
    },
    "S12-03": {
      "label": "검정튜브 서비스 약관",
      "description": "이용 규칙, 크리에이터 소유권, 가상 코인 가이드라인을 검토하세요.",
      "submenuGroupLabel": "정보 센터"
    },
    "S12-04": {
      "label": "피드백 보내기",
      "description": "버그 신고나 제안을 관리자 검토를 위해 데이터베이스로 직접 보냅니다.",
      "submenuGroupLabel": "정보 센터"
    },
    "S12-05": {
      "label": "검정튜브 정보",
      "description": "앱 버전, 빌드 해시, 오픈소스 라이선스, PWA 설치, 커뮤니티 가이드라인.",
      "submenuGroupLabel": "정보 센터"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "계정",
      "description": "하위 프로필, 연결된 신원, 삭제 상태"
    },
    "adv-appearance": {
      "title": "화면",
      "description": "다크, 라이트, 아몰레드, 고대비, 테마 스튜디오 및 모션"
    },
    "adv-language-region": {
      "title": "언어",
      "description": "앱 언어 및 AI 게시물 번역"
    },
    "adv-player": {
      "title": "플레이어",
      "description": "속도, 반복, 다시 할당 가능한 키보드 단축키, 제스처"
    },
    "adv-audio": {
      "title": "오디오",
      "description": "효과음, 이퀄라이저 프리셋, 볼륨 정규화, 오디오 트랙"
    },
    "adv-subtitles": {
      "title": "자막",
      "description": "자막 크기, 배경 투명도, 이중 언어, SDH, AD 및 수어"
    },
    "adv-danmaku": {
      "title": "탄막",
      "description": "탄막 밀도, 투명도, 속도, 스포일러 가드 링크"
    },
    "adv-background-playback": {
      "title": "백그라운드 재생",
      "description": "오디오 전용 모드 및 백그라운드 재생 컨트롤"
    },
    "adv-data-storage": {
      "title": "데이터 및 저장소",
      "description": "기록 자동 삭제, 캐시 비우기, 성능 등급, 내보내기/가져오기"
    },
    "adv-notifications": {
      "title": "알림",
      "description": "조용한 시간, 시간대, 빈도 상한, 스마트 다이제스트"
    },
    "adv-privacy": {
      "title": "개인정보",
      "description": "시크릿, 비공개 보관함, 구독, 좋아요, 차단 목록"
    },
    "adv-security": {
      "title": "보안",
      "description": "비밀번호, 2FA/TOTP, 패스키, 앱 잠금 PIN, 활성 세션 및 감사 로그"
    },
    "adv-parental-controls": {
      "title": "자녀 보호",
      "description": "키즈 모드, 주간 키즈 보고서, 쇼츠/시간 PIN 잠금"
    },
    "adv-about": {
      "title": "정보",
      "description": "약관, 개인정보 처리방침, 커뮤니티 가이드라인, 피드백, 라이선스"
    }
  },
  "validation": {
    "nicknameLength": "닉네임은 2~24자여야 합니다",
    "nicknameProhibited": "닉네임에 예약어 또는 금지 단어가 포함되어 있습니다",
    "payloadObject": "설정 페이로드는 객체여야 합니다",
    "invalidGender": "잘못된 성별 선택입니다",
    "futureDob": "생년월일은 미래 날짜일 수 없습니다",
    "signatureMax": "자기소개 최대 길이는 120자입니다",
    "invalidCertification": "잘못된 인증 상태입니다",
    "breakIntervalRange": "휴식 간격은 5~240분 사이여야 합니다",
    "shortsLimitRange": "쇼츠 제한은 5~360분 사이여야 합니다",
    "invalidRepliesAudience": "잘못된 답글 및 @ 대상 옵션입니다",
    "invalidLikesAudience": "잘못된 좋아요 대상 옵션입니다",
    "invalidFollowersOption": "잘못된 새 팔로워 옵션입니다",
    "invalidFieldAudience": "잘못된 {field} 대상 값입니다",
    "invalidBlocklistArray": "잘못된 차단 키워드 배열입니다",
    "invalidWatermark": "잘못된 워터마크 위치입니다",
    "invalidDefaultImageQuality": "잘못된 기본 이미지 화질입니다",
    "invalidTimerOption": "잘못된 타이머 옵션입니다",
    "customTimerRange": "사용자 지정 타이머는 1~600분 사이여야 합니다",
    "invalidSleepReminder": "잘못된 취침 알림 옵션입니다",
    "invalidMobileQuality": "잘못된 모바일 네트워크 화질입니다",
    "invalidWifiQuality": "잘못된 Wi-Fi 화질입니다",
    "invalidAudioQuality": "잘못된 오디오 화질입니다",
    "doubleTapRange": "두 번 눌러 탐색은 5~60초(5초 단위)여야 합니다",
    "invalidSingleColAutoplay": "잘못된 단일 열 자동 재생 옵션입니다",
    "invalidHomepageAutoplay": "잘못된 홈페이지 자동 재생 옵션입니다",
    "invalidPipSize": "잘못된 PiP 크기 옵션입니다",
    "invalidAudioDynamic": "잘못된 오디오 다이나믹 모드입니다",
    "invalidColorFilter": "잘못된 색상 필터 모드입니다",
    "invalidDownloadRes": "잘못된 다운로드 해상도입니다",
    "invalidHideControlsDelay": "잘못된 플레이어 컨트롤 숨기기 지연 시간입니다",
    "invalidThemeMode": "잘못된 테마 모드입니다",
    "invalidMotionMode": "잘못된 모션 모드입니다",
    "invalidLanguage": "잘못된 언어 선택입니다",
    "invalidAiTranslation": "잘못된 AI 번역 설정입니다",
    "fontScaleRange": "글꼴 크기는 85%~200% 사이여야 합니다",
    "unknownGroup": "알 수 없는 설정 그룹: {groupId}"
  }
};

export const enHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-akun-1": {
    "title": "검정튜브에서 새 계정 등록 및 인증 방법",
    "summary": "검정튜브는 신규 시청자를 위한 유연한 온보딩을 제공합니다. 인증된 Google 로그인 연동을 이용해 공식 계정을 등록하거나, 등록 없이 게스트 모드로 바로 콘텐츠를 둘러볼 수 있습니다.",
    "prerequisites": "활성 인터넷 연결과, 기기 간 데이터를 동기화하려면 활성 Google 계정이 필요합니다.",
    "notes": "게스트 모드 사용자의 모든 데이터는 기기에 로컬로 저장됩니다. 계정 설정에서 언제든 공식 Google 계정을 연결할 수 있으며, 로컬 시청 기록을 잃지 않습니다.",
    "steps": [
      {
        "title": "사용자 탐색 메뉴 열기",
        "description": "검정튜브 홈 페이지에서 오른쪽 상단의 사용자 프로필 아이콘을 누르거나 왼쪽 가장자리에서 스와이프해 탐색 드로어를 엽니다.",
        "keywords": [
          "사용자 프로필",
          "드로어 메뉴",
          "검정튜브"
        ]
      },
      {
        "title": "인증 방법 선택",
        "description": "Google 크리덴셜 매니저를 통한 자동 동기화를 위해 Google로 로그인하기를 누르거나, 자격 증명 없이 바로 동영상을 시청하려면 게스트로 둘러보기를 누르세요.",
        "keywords": [
          "Google로 로그인",
          "크리덴셜 매니저",
          "게스트 모드"
        ]
      },
      {
        "title": "동의 및 계정 권한 확인",
        "description": "원탭 로그인 권한 요청에 따라 진행하세요. 인증이 완료되면 기록과 재생목록에 접근할 수 있는 프로필이 활성화됩니다.",
        "keywords": [
          "원탭 로그인",
          "계정 권한",
          "사용자 프로필"
        ]
      }
    ]
  },
  "art-akun-2": {
    "title": "표시 이름, 사용자 핸들, 채널 아바타 사진 업데이트 안내",
    "summary": "검정튜브의 모든 크리에이터와 애니메이션 팬은 채널 정체성을 맞춤 설정해 커뮤니티에서 뚜렷하고 알아보기 쉬운 존재감을 만들 수 있습니다.",
    "prerequisites": "로그인한 사용자 계정과 1:1 비율의 JPG, PNG 또는 WebP 아바타 이미지가 필요합니다.",
    "notes": "채널 핸들 변경은 채널 링크 일관성을 위해 14일마다 최대 2회로 제한됩니다.",
    "steps": [
      {
        "title": "내 채널 페이지 열기",
        "description": "하단 탐색 모음에서 프로필 탭을 누른 뒤 내 채널을 선택하세요.",
        "keywords": [
          "프로필",
          "내 채널",
          "정체성"
        ]
      },
      {
        "title": "정체성 편집 양식 열기",
        "description": "채널 이름 카드 아래의 프로필 편집을 눌러 프로필 편집기를 엽니다.",
        "keywords": [
          "프로필 편집",
          "양식"
        ]
      },
      {
        "title": "세부 정보 업데이트 및 새 아바타 업로드",
        "description": "새 표시 이름과 고유한 채널 핸들(@username 형식)을 입력하세요. 프로필 사진의 카메라 아이콘을 눌러 기기에서 새 아바타를 선택하세요.",
        "keywords": [
          "표시 이름",
          "채널 핸들",
          "아바타"
        ]
      },
      {
        "title": "변경 사항 저장",
        "description": "자기소개 텍스트와 선택한 사진을 검토한 뒤 변경 사항 저장을 누르세요. 업데이트는 검정튜브 전체에 즉시 적용됩니다.",
        "keywords": [
          "변경 사항 저장",
          "검정튜브 네트워크"
        ]
      }
    ]
  },
  "art-akun-3": {
    "title": "비밀번호 복구 절차 및 잠긴 계정 처리",
    "summary": "비밀번호를 잊어버리거나 계정이 안전상의 이유로 일시 잠긴 경우, 검정튜브는 암호화된 이메일 기반 셀프 복구를 제공합니다.",
    "prerequisites": "검정튜브 계정에 등록된 이메일 주소의 받은 편지함에 접근할 수 있어야 합니다.",
    "notes": "복구 이메일이 기본 받은 편지함에 없으면 스팸 또는 프로모션 폴더를 확인하세요.",
    "steps": [
      {
        "title": "계정 복구 열기",
        "description": "로그인 대화상자에서 입력 필드 아래의 비밀번호를 잊으셨나요? 링크를 누르세요.",
        "keywords": [
          "비밀번호를 잊으셨나요?",
          "계정 복구"
        ]
      },
      {
        "title": "재설정 링크 요청 보내기",
        "description": "등록된 이메일 주소를 입력하고 복구 링크 보내기를 누르세요.",
        "keywords": [
          "등록된 이메일",
          "복구 링크 보내기"
        ]
      },
      {
        "title": "보안 링크로 인증",
        "description": "이메일 앱을 열고 검정팀 보안에서 보낸 공식 메시지를 찾아 15분 유효 기간 안에 인증 링크를 클릭하세요.",
        "keywords": [
          "검정팀 보안",
          "인증 링크",
          "15분 만료"
        ]
      },
      {
        "title": "강력한 새 비밀번호 만들기",
        "description": "대문자, 숫자, 특수 문자를 조합한 8자 이상의 새 비밀번호를 선택하세요.",
        "keywords": [
          "강력한 비밀번호",
          "8자",
          "특수 문자"
        ]
      }
    ]
  },
  "art-akun-4": {
    "title": "여러 계정 관리 및 크리에이터 채널 프로필 전환",
    "summary": "여러 애니메이션 채널(예: 음악 큐레이션 채널과 게임 채널)을 관리하는 사용자는 반복해서 로그아웃하고 다시 로그인하지 않고도 프로필을 원활하게 전환할 수 있습니다.",
    "notes": "알림 환경설정은 각 채널 프로필마다 독립적으로 관리됩니다.",
    "steps": [
      {
        "title": "계정 전환기 열기",
        "description": "탐색 드로어를 열고 기본 프로필 이름 옆의 작은 화살표를 누르세요.",
        "keywords": [
          "드로어",
          "계정 전환기",
          "기본 프로필"
        ]
      },
      {
        "title": "계정을 선택하거나 새로 추가",
        "description": "목록에서 다른 저장된 채널 프로필을 누르거나, 계정 추가를 눌러 추가 계정을 연결하세요.",
        "keywords": [
          "계정 추가",
          "채널 목록"
        ]
      },
      {
        "title": "세션 전환 확인",
        "description": "검정튜브가 선택한 채널의 설정, 기록, 권한을 즉시 불러옵니다.",
        "keywords": [
          "세션 전환",
          "권한"
        ]
      }
    ]
  },
  "art-akun-5": {
    "title": "등록 후 새 이메일 주소 인증 방법",
    "summary": "이메일을 인증하면 계정을 복구하고, 보안 알림을 받고, 검정튜브의 전체 업로드 및 댓글 기능을 잠금 해제할 수 있습니다.",
    "notes": "인증 링크는 24시간 동안 유효하며 계정 설정에서 다시 보낼 수 있습니다.",
    "steps": [
      {
        "title": "등록된 이메일 받은 편지함 확인",
        "description": "등록된 이메일의 받은 편지함을 열고 공식 검정튜브 이메일 확인 메시지를 찾으세요.",
        "keywords": [
          "이메일 인증",
          "받은 편지함"
        ]
      },
      {
        "title": "확인 클릭 또는 코드 입력",
        "description": "이메일 안의 지금 인증을 누르거나 앱 인증 대화상자에 6자리 확인 코드를 입력하세요.",
        "keywords": [
          "확인 코드",
          "지금 인증"
        ]
      }
    ]
  },
  "art-akun-6": {
    "title": "고유한 @username 핸들 및 맞춤 채널 링크 선택 규칙",
    "summary": "채널 핸들을 사용하면 시청자가 @ 접두사로 채널을 바로 찾을 수 있으며, 깔끔한 맞춤 단축 URL을 얻을 수 있습니다.",
    "notes": "이전에 사용한 핸들은 14일 쿨다운 기간 후에 해제됩니다.",
    "steps": [
      {
        "title": "프로필 편집에서 핸들 설정 열기",
        "description": "프로필 > 프로필 편집으로 이동해 채널 핸들 필드를 찾으세요.",
        "keywords": [
          "채널 핸들",
          "단축 URL"
        ]
      },
      {
        "title": "시스템 허용 문자 사용",
        "description": "공백 없이 소문자, 숫자, 점, 밑줄, 하이픈을 사용해 3~30자를 입력하세요.",
        "keywords": [
          "허용 문자",
          "고유 사용자 이름"
        ]
      }
    ]
  },
  "art-akun-7": {
    "title": "크리에이터 채널 헤더 배너 업로드 및 맞춤 설정",
    "summary": "채널 배너는 휴대폰과 태블릿에서 채널 페이지 상단에 넓은 시각적 브랜딩을 제공합니다.",
    "prerequisites": "중요한 텍스트가 안전 영역 중앙에 오도록 최소 2048x1152픽셀 이미지를 준비하세요.",
    "steps": [
      {
        "title": "채널 관리 열기",
        "description": "내 채널로 이동해 프로필 편집 또는 배너 영역의 연필 아이콘을 누르세요.",
        "keywords": [
          "채널 배너",
          "프로필 편집"
        ]
      },
      {
        "title": "배너 이미지 선택 및 자르기",
        "description": "갤러리에서 이미지를 선택하고, 핵심 작품이 모바일 뷰포트에 맞도록 자른 뒤 저장을 누르세요.",
        "keywords": [
          "배너 자르기",
          "안전 영역"
        ]
      }
    ]
  },
  "art-akun-8": {
    "title": "자기소개, 공개 일정, 소셜 미디어 링크 추가",
    "summary": "소개 섹션을 채우면 신규 시청자가 애니메이션 콘텐츠 방향성을 이해하고 공식 커뮤니티 링크를 찾을 수 있습니다.",
    "steps": [
      {
        "title": "프로필 편집에서 소개 필드 열기",
        "description": "프로필 > 프로필 편집으로 이동해 채널 설명까지 스크롤하세요.",
        "keywords": [
          "채널 자기소개",
          "채널 소개"
        ]
      },
      {
        "title": "공식 링크 추가 및 저장",
        "description": "채널 요약을 작성하고 X, Discord, 크리에이터 사이트 등 최대 5개의 인증된 외부 링크를 추가하세요.",
        "keywords": [
          "소셜 링크",
          "공개 일정"
        ]
      }
    ]
  },
  "art-akun-9": {
    "title": "채널 인증 배지 자격 및 신청",
    "summary": "인증 체크 표시는 공식 스튜디오, 버튜버, 애니송 뮤지션, 인기 크리에이터의 진위 여부를 검정튜브에서 확인해 줍니다.",
    "prerequisites": "활성 구독자 최소 10,000명, 완성된 프로필, 꾸준한 오리지널 업로드가 필요합니다.",
    "steps": [
      {
        "title": "크리에이터 스튜디오에서 자격 확인",
        "description": "프로필 > 크리에이터 스튜디오 > 인증 상태를 열어 자동 자격 기준을 확인하세요.",
        "keywords": [
          "인증 배지",
          "인증 상태"
        ]
      },
      {
        "title": "진위 확인 검토 양식 제출",
        "description": "브랜드 정체성 증빙 또는 공식 포트폴리오 링크를 첨부하고 검정팀 검토를 5~7영업일 기다리세요.",
        "keywords": [
          "진위 확인 검토",
          "검정팀"
        ]
      }
    ]
  },
  "art-akun-10": {
    "title": "게스트 모드와 등록 계정의 기능 차이",
    "summary": "게스트로 둘러보는 것과 공식 계정으로 로그인하는 것의 차이를 이해해 필요에 맞는 방식을 선택하세요.",
    "steps": [
      {
        "title": "게스트 모드 기능 확인",
        "description": "게스트 모드에서는 60FPS 동영상을 자유롭게 시청하고, 콘텐츠를 검색하고, 하나의 기기에 로컬 기록을 유지할 수 있습니다.",
        "keywords": [
          "게스트 모드",
          "로컬 기록"
        ]
      },
      {
        "title": "로그인으로 전체 기능 잠금 해제",
        "description": "로그인하면 채널 구독, 탄막 게시, 검정코인 사용, 재생목록 클라우드 동기화가 가능합니다.",
        "keywords": [
          "공식 계정",
          "클라우드 동기화"
        ]
      }
    ]
  },
  "art-akun-11": {
    "title": "게스트 모드 기록 및 저장 목록을 새 계정으로 이전",
    "summary": "게스트 모드에서 공식 계정으로 업그레이드하면 최근 로컬 시청 기록과 저장 목록이 깔끔하게 병합됩니다.",
    "steps": [
      {
        "title": "활성 게스트 세션에서 로그인",
        "description": "게스트 세션 중 드로어 또는 프로필을 열고 로그인 또는 등록을 누르세요.",
        "keywords": [
          "데이터 이전",
          "게스트 세션"
        ]
      },
      {
        "title": "로컬 데이터 병합 승인",
        "description": "메시지가 표시되면 로컬 기록 병합을 선택해 나중에 볼 동영상과 기기 기록을 계정으로 이전하세요.",
        "keywords": [
          "기록 병합",
          "나중에 볼 동영상"
        ]
      }
    ]
  },
  "art-akun-12": {
    "title": "인도네시아어와 영어 간 앱 인터페이스 언어 전환",
    "summary": "검정튜브는 앱을 다시 시작하지 않고도 인터페이스 언어를 즉시 실시간으로 전환할 수 있습니다.",
    "steps": [
      {
        "title": "디스플레이 설정 열기",
        "description": "사이드바 또는 프로필 메뉴에서 설정을 열고 디스플레이 및 앱을 선택하세요.",
        "keywords": [
          "언어 설정",
          "디스플레이 및 앱"
        ]
      },
      {
        "title": "원하는 언어 선택",
        "description": "언어 선택기에서 영어 또는 Bahasa Indonesia를 선택하세요. 모든 탐색 라벨과 메뉴가 즉시 업데이트됩니다.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-akun-13": {
    "title": "계정 영구 삭제 요청 방법 및 14일 유예 기간",
    "summary": "사용자는 실수로 삭제하는 경우를 막아주는 14일 유예 기간과 함께 계정과 개인정보를 영구 삭제할 수 있습니다.",
    "notes": "14일 유예 기간 중에는 언제든 다시 로그인해 삭제를 취소할 수 있습니다.",
    "steps": [
      {
        "title": "설정에서 삭제 옵션 접근",
        "description": "설정 > 계정 및 보안으로 이동해 하단의 위험 영역까지 스크롤하세요.",
        "keywords": [
          "계정 삭제",
          "위험 영역"
        ]
      },
      {
        "title": "삭제 일정 확인",
        "description": "계정 삭제 요청을 누르고 인증을 완료하세요. 계정은 영구 삭제 전 14일 보류 상태에 들어갑니다.",
        "keywords": [
          "14일 유예 기간",
          "영구 삭제"
        ]
      }
    ]
  },
  "art-akun-14": {
    "title": "기한 전 계정 삭제 요청 취소",
    "summary": "계정 폐쇄를 예약한 뒤 마음이 바뀌었다면 한 번의 탭으로 계정을 복원할 수 있습니다.",
    "steps": [
      {
        "title": "예약된 계정으로 다시 로그인",
        "description": "예약된 삭제 날짜 전에 이메일과 비밀번호로 로그인하세요.",
        "keywords": [
          "계정 삭제 취소",
          "재활성화"
        ]
      },
      {
        "title": "삭제 취소 누르기",
        "description": "설정 > 계정 및 보안으로 이동해 계정 삭제 취소를 눌러 전체 서비스를 복원하세요.",
        "keywords": [
          "계정 복구",
          "재활성화"
        ]
      }
    ]
  },
  "art-akun-15": {
    "title": "개인 데이터 및 활동 아카이브 사본 다운로드",
    "summary": "데이터 내보내기를 사용하면 시청 기록, 댓글, 동영상 메타데이터를 JSON 또는 CSV 형식으로 백업할 수 있습니다.",
    "steps": [
      {
        "title": "개인정보 및 데이터 설정 열기",
        "description": "설정 > 개인정보 및 데이터로 이동해 내 데이터 내보내기를 선택하세요.",
        "keywords": [
          "데이터 내보내기",
          "개인 아카이브"
        ]
      },
      {
        "title": "카테고리 선택 및 파일 다운로드",
        "description": "포함할 데이터 카테고리를 체크하고 아카이브 만들기를 누르세요. 인증된 이메일로 다운로드 링크가 전송됩니다.",
        "keywords": [
          "JSON",
          "CSV",
          "아카이브 다운로드"
        ]
      }
    ]
  },
  "art-akun-16": {
    "title": "검정튜브 기본 이메일 주소 연결 및 변경",
    "summary": "기본 이메일을 업데이트하면 기존 받은 편지함을 더 이상 사용하지 않더라도 보안 알림과 공지가 계속 도착합니다.",
    "steps": [
      {
        "title": "계정 및 보안 설정으로 이동",
        "description": "설정을 열고 계정 및 보안 탭 상단의 등록된 이메일을 선택하세요.",
        "keywords": [
          "이메일 변경",
          "기본 이메일"
        ]
      },
      {
        "title": "기존 및 새 이메일 소유권 인증",
        "description": "기존 이메일로 전송된 OTP로 확인한 뒤 새 받은 편지함의 활성화 링크를 클릭하세요.",
        "keywords": [
          "새 이메일 인증",
          "OTP"
        ]
      }
    ]
  },
  "art-akun-17": {
    "title": "프로필 온라인 상태 및 커뮤니티 공개 범위 관리",
    "summary": "아바타에 표시되는 초록색 온라인 표시 점이 크리에이터와 친구에게 보이는지 여부를 관리할 수 있습니다.",
    "steps": [
      {
        "title": "프로필 개인정보 설정 열기",
        "description": "프로필 > 설정 > 개인정보 및 데이터로 이동하세요.",
        "keywords": [
          "온라인 상태",
          "프로필 개인정보"
        ]
      },
      {
        "title": "온라인 표시 켜기 또는 끄기",
        "description": "개인정보 환경설정에 따라 온라인 상태 표시를 켜거나 끄세요.",
        "keywords": [
          "초록색 점",
          "개인정보"
        ]
      }
    ]
  },
  "art-akun-18": {
    "title": "휴대폰과 태블릿 간 프로필 및 환경설정 동기화",
    "summary": "다른 기기에서 로그인하면 재생목록, 재생 진행 상황, 디스플레이 환경설정이 자동으로 동기화됩니다.",
    "steps": [
      {
        "title": "동일한 Google 또는 이메일 계정 사용",
        "description": "두 기기 모두 동일한 검정튜브 계정 ID로 로그인했는지 확인하세요.",
        "keywords": [
          "동기화",
          "다중 기기"
        ]
      },
      {
        "title": "아래로 당겨 데이터 새로고침",
        "description": "프로필 또는 홈에서 아래로 당겨 새로고침하면 최신 시청 진행 상황을 바로 불러올 수 있습니다.",
        "keywords": [
          "당겨서 새로고침",
          "시청 진행 상황"
        ]
      }
    ]
  },
  "art-akun-19": {
    "title": "보안 설정에서 계정 비밀번호 정기 변경",
    "summary": "비밀번호를 정기적으로 업데이트하면 타사 서비스의 자격 증명 유출로부터 크리에이터 계정을 보호하는 데 도움이 됩니다.",
    "steps": [
      {
        "title": "비밀번호 변경 양식 열기",
        "description": "설정 > 계정 및 보안으로 이동해 비밀번호 변경 패널을 찾으세요.",
        "keywords": [
          "비밀번호 변경",
          "계정 보안"
        ]
      },
      {
        "title": "현재 비밀번호와 새 비밀번호 입력",
        "description": "현재 비밀번호를 입력하고, 8자 이상의 새 비밀번호를 입력한 뒤 확인한 후 저장을 탭하세요.",
        "keywords": [
          "현재 비밀번호",
          "새 비밀번호"
        ]
      }
    ]
  },
  "art-akun-20": {
    "title": "채널 페이지에 공개 프로필 카드 구성하기",
    "summary": "공개 프로필 카드에는 구독자 수, 전체 동영상 수, 방문자에게 보이는 짧은 소개가 표시됩니다.",
    "steps": [
      {
        "title": "공개 채널 미리 보기",
        "description": "프로필을 열고 채널 보기를 탭하여 방문자에게 채널이 어떻게 보이는지 확인하세요.",
        "keywords": [
          "채널 보기",
          "프로필 카드"
        ]
      },
      {
        "title": "레이아웃 및 공개 범위 조정",
        "description": "공개 설정 토글을 사용해 구독 목록과 좋아요 표시한 동영상이 공개 탭에 표시될지 결정하세요.",
        "keywords": [
          "공개 탭",
          "공개 범위"
        ]
      }
    ]
  },
  "art-akun-21": {
    "title": "긴급 복구용 백업 전화번호 추가하기",
    "summary": "활성화된 휴대폰 번호는 기본 이메일 받은편지함에 접근할 수 없을 때 빠른 대체 수단이 됩니다.",
    "steps": [
      {
        "title": "계정 보안 설정 열기",
        "description": "설정 > 계정 및 보안으로 이동해 복구 전화번호를 선택하세요.",
        "keywords": [
          "전화번호",
          "긴급 복구"
        ]
      },
      {
        "title": "6자리 SMS 코드 확인",
        "description": "국가 코드(예: +62)와 함께 전화번호를 입력하고 6자리 SMS 코드를 제출하세요.",
        "keywords": [
          "SMS 코드",
          "국가 코드"
        ]
      }
    ]
  },
  "art-akun-22": {
    "title": "임시 계정 정지 알림 처리하기",
    "summary": "임시 정지 사유를 이해하고, 제한이 잘못 적용된 경우 공식 이의제기를 제출하는 방법을 알아보세요.",
    "steps": [
      {
        "title": "알림 사유 읽기",
        "description": "등록된 이메일로 전송된 제한 세부정보나 로그인 배너에 표시된 내용을 확인하세요.",
        "keywords": [
          "계정 정지",
          "정책 위반"
        ]
      },
      {
        "title": "지원 양식을 통해 이의제기 제출",
        "description": "이의제기 제출을 탭하고 맥락을 명확히 설명해 관리자가 계정 상태를 검토할 수 있도록 하세요.",
        "keywords": [
          "이의제기 제출",
          "관리자"
        ]
      }
    ]
  },
  "art-akun-23": {
    "title": "시간대 환경설정 및 프리미어 날짜 형식 설정하기",
    "summary": "시간대 설정을 하면 애니메이션 프리미어 카운트다운과 새 에피소드 공개 일정이 현지 시간에 정확히 반영됩니다.",
    "steps": [
      {
        "title": "디스플레이 및 앱 설정 열기",
        "description": "설정 > 디스플레이 및 앱으로 이동해 시간대를 찾으세요.",
        "keywords": [
          "시간대",
          "현지 시간"
        ]
      },
      {
        "title": "자동 기기 감지 활성화",
        "description": "시스템 시간대 따르기를 선택하거나 Asia/Jakarta(GMT+7)와 같은 시간대를 수동으로 선택하세요.",
        "keywords": [
          "GMT+7",
          "프리미어 일정"
        ]
      }
    ]
  },
  "art-akun-24": {
    "title": "비즈니스, 버튜버 에이전시, 음악 레이블 브랜드 계정 관리하기",
    "summary": "브랜드 계정을 사용하면 기본 소유자 비밀번호를 공유하지 않고도 여러 관리자가 공식 채널을 운영할 수 있습니다.",
    "steps": [
      {
        "title": "스튜디오에서 브랜드 채널로 전환",
        "description": "크리에이터 스튜디오 > 채널 설정 > 팀 권한을 여세요.",
        "keywords": [
          "브랜드 계정",
          "버튜버 에이전시"
        ]
      },
      {
        "title": "신뢰할 수 있는 관리자 또는 편집자 초대",
        "description": "팀원의 이메일을 입력하고 관리자, 편집자 또는 분석 뷰어 역할을 할당하세요.",
        "keywords": [
          "팀 역할",
          "채널 편집자"
        ]
      }
    ]
  },
  "art-akun-25": {
    "title": "안드로이드에서 Google 원탭 로그인 실패 문제 해결하기",
    "summary": "Google 로그인 프롬프트가 표시되지 않거나 계정을 불러오지 못하면 다음 자격 증명 관리자 문제 해결 단계를 따르세요.",
    "steps": [
      {
        "title": "구글 플레이 서비스가 설치되어 활성화되어 있는지 확인",
        "description": "안드로이드 기기에서 구글 플레이 서비스 업데이트를 확인하고 Google 계정이 하나 이상 로그인되어 있는지 확인하세요.",
        "keywords": [
          "구글 플레이 서비스",
          "원탭"
        ]
      },
      {
        "title": "대체 이메일 로그인 사용",
        "description": "GMS가 없는 기기에서 문제가 계속되면 로그인 화면에서 이메일 및 비밀번호로 로그인을 사용하세요.",
        "keywords": [
          "대체 로그인",
          "이메일 비밀번호"
        ]
      }
    ]
  },
  "art-akun-26": {
    "title": "공용 기기에서 안전하게 로그아웃하기",
    "summary": "빌린 휴대폰이나 태블릿을 사용한 뒤에는 항상 로그아웃해 시청 기록과 검정코인 잔액이 보호되도록 하세요.",
    "steps": [
      {
        "title": "오른쪽 상단에서 계정 메뉴 열기",
        "description": "헤더에서 프로필 아바타를 탭하거나 하단 탐색 모음에서 프로필 탭을 여세요.",
        "keywords": [
          "로그아웃",
          "공용 기기"
        ]
      },
      {
        "title": "로그아웃 선택 및 세션 캐시 지우기",
        "description": "로그아웃을 탭하세요. 앱이 활성 세션 토큰을 지우고 안전하게 게스트 모드로 돌아갑니다.",
        "keywords": [
          "로그아웃",
          "세션 토큰"
        ]
      }
    ]
  },
  "art-nonton-1": {
    "title": "60FPS 울트라 HD 애니메이션 시청 및 해상도 설정 가이드",
    "summary": "검정튜브는 애니메이션과 액션 애니메이션을 기본 60FPS 고프레임으로 재생하도록 설계되어 일반 플레이어보다 훨씬 부드러운 격투 안무와 시각 효과를 제공합니다.",
    "prerequisites": "1080p 60FPS는 최소 인터넷 속도 10 Mbps, 4K UHD는 25 Mbps가 필요합니다.",
    "notes": "인터넷 속도가 변동하면 검정튜브가 적응형 비트레이트 스트리밍을 지능적으로 활성화해 재생을 부드럽게 유지합니다.",
    "steps": [
      {
        "title": "동영상 플레이어 설정 열기",
        "description": "동영상이 재생되는 동안 화면을 탭해 플레이어 컨트롤을 표시한 뒤 오른쪽 상단의 톱니바퀴(설정) 아이콘을 탭하세요.",
        "keywords": [
          "플레이어 컨트롤",
          "톱니바퀴 아이콘",
          "설정"
        ]
      },
      {
        "title": "동영상 화질 메뉴 선택",
        "description": "팝업 메뉴에서 동영상 화질을 선택하세요. 60FPS로 표시된 사용 가능한 해상도 목록이 표시됩니다.",
        "keywords": [
          "동영상 화질",
          "60FPS 해상도",
          "1080p60"
        ]
      },
      {
        "title": "선호하는 해상도 적용",
        "description": "1080p 60FPS 또는 4K 60FPS를 선택하세요. 플레이어가 오디오 재생을 중단하지 않고 원활하게 전환합니다.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "원활한 버퍼링"
        ]
      }
    ]
  },
  "art-nonton-2": {
    "title": "화면 속 화면(PiP) 및 미니 플레이어 사용 방법",
    "summary": "화면 속 화면(PiP)을 사용하면 다른 앱을 사용하거나 검정튜브를 둘러보는 동안 떠 있는 미니 창에서 애니메이션 에피소드를 시청할 수 있습니다.",
    "prerequisites": "안드로이드 기기 시스템 설정에서 화면 속 화면(PiP) 권한이 활성화되어 있습니다.",
    "notes": "PiP 창을 닫으려면 화면 하단의 닫기 X 위로 드래그하세요.",
    "steps": [
      {
        "title": "표준 또는 전체 화면 보기로 동영상 재생",
        "description": "선택한 애니메이션 동영상을 재생한 뒤 화면을 탭해 플레이어 컨트롤 바를 표시하세요.",
        "keywords": [
          "컨트롤 바",
          "애니메이션 동영상"
        ]
      },
      {
        "title": "화면 속 화면 아이콘 탭",
        "description": "하단 플레이어 컨트롤에서 PiP(듀얼 화면) 버튼을 탭하거나 재생 중에 안드로이드 홈 버튼/제스처를 누르세요.",
        "keywords": [
          "PiP 아이콘",
          "듀얼 화면",
          "홈 버튼"
        ]
      },
      {
        "title": "미니 창 이동 및 크기 조정",
        "description": "떠 있는 창을 화면 모서리로 드래그하거나 두 손가락 핀치 투 줌 제스처로 크기를 조정하세요.",
        "keywords": [
          "떠 있는 창",
          "핀치 투 줌"
        ]
      }
    ]
  },
  "art-nonton-3": {
    "title": "극장 모드 및 화면 자동 회전 설정",
    "summary": "극장 모드는 댓글과 설명을 가리지 않으면서 플레이어를 뷰포트 전체로 넓혀 영화 같은 시청 프레임을 제공합니다.",
    "notes": "빠른 플레이어 메뉴의 회전 잠금 토글을 사용해 화면 방향을 고정하면 실수로 회전하는 것을 방지할 수 있습니다.",
    "steps": [
      {
        "title": "동영상 표시 컨트롤 열기",
        "description": "재생 중인 동영상 화면을 탭하고 컨트롤 바 오른쪽에 있는 극장 모드 아이콘을 찾으세요.",
        "keywords": [
          "극장 모드",
          "동영상 컨트롤"
        ]
      },
      {
        "title": "영화 같은 전체 화면 방향으로 전환",
        "description": "전체 화면 버튼을 탭하거나 시스템 자동 회전이 활성화되어 있으면 휴대폰을 가로 방향으로 회전하세요.",
        "keywords": [
          "전체 화면",
          "자동 회전",
          "가로"
        ]
      }
    ]
  },
  "art-nonton-4": {
    "title": "자막, 타이밍 동기화 및 텍스트 스타일 구성하기",
    "summary": "검정튜브는 스마트폰 화면에 맞게 선명하고 맞춤 설정 가능한 타이포그래피를 갖춘 공식 및 커뮤니티 다국어 자막을 지원합니다.",
    "notes": "자막이 캐릭터 대사보다 몇 밀리초 늦으면 고급 메뉴의 자막 동기화 슬라이더를 사용하세요.",
    "steps": [
      {
        "title": "자막 켜기",
        "description": "플레이어 바의 CC 아이콘을 탭해 자막을 즉시 활성화하세요.",
        "keywords": [
          "CC 아이콘",
          "자막",
          "자막"
        ]
      },
      {
        "title": "사용 가능한 언어 선택",
        "description": "자막 언어 목록에서 Bahasa Indonesia 또는 English와 같은 선호하는 언어를 선택하세요.",
        "keywords": [
          "인도네시아어",
          "영어",
          "공식 자막"
        ]
      },
      {
        "title": "텍스트 크기 및 배경 대비 조정",
        "description": "플레이어 설정 > 자막 스타일로 이동해 글꼴 크기(작게, 보통, 크게)와 그림자 대비를 조정하세요.",
        "keywords": [
          "자막 스타일",
          "글꼴 크기",
          "그림자"
        ]
      }
    ]
  },
  "art-nonton-5": {
    "title": "이중 오디오 트랙 선택하기(원작 성우 대 인도네시아어 더빙)",
    "summary": "검정튜브의 일부 애니메이션 타이틀은 멀티트랙 오디오를 포함해 원작 일본어 성우 연기와 공식 인도네시아어 더빙 사이를 전환할 수 있습니다.",
    "notes": "이중 오디오 이용 가능 여부는 각 애니메이션 배급사의 라이선스 조건에 따라 다릅니다.",
    "steps": [
      {
        "title": "오디오 트랙 메뉴 열기",
        "description": "플레이어 컨트롤에서 톱니바퀴 아이콘을 탭하고 오디오 트랙을 선택하세요.",
        "keywords": [
          "톱니바퀴 아이콘",
          "오디오 트랙"
        ]
      },
      {
        "title": "캐릭터 목소리 언어 선택",
        "description": "일본어(원작) 또는 인도네시아어(더빙)를 선택하세요. 처음부터 다시 재생하지 않고도 오디오가 즉시 전환됩니다.",
        "keywords": [
          "일본어 오디오",
          "더빙",
          "원작 성우"
        ]
      }
    ]
  },
  "art-nonton-6": {
    "title": "모바일 데이터 절약 및 네트워크 사용 최적화",
    "summary": "여행 중이거나 종량제 네트워크를 사용할 때 모바일 데이터 사용량을 줄이려면 검정튜브의 스마트 데이터 절약 모드를 사용하세요.",
    "notes": "기기가 Wi-Fi에 다시 연결되면 동영상 화질이 자동으로 가장 높은 환경설정으로 돌아갑니다.",
    "steps": [
      {
        "title": "앱 설정 열기",
        "description": "탐색 사이드바나 프로필 아이콘에서 설정을 여세요.",
        "keywords": [
          "설정",
          "데이터 절약"
        ]
      },
      {
        "title": "데이터 절약 모드 활성화",
        "description": "데이터 절약 토글을 켜세요. 셀룰러 네트워크가 감지될 때마다 스트리밍 해상도가 자동으로 480p로 제한됩니다.",
        "keywords": [
          "데이터 절약",
          "480p 제한",
          "셀룰러 네트워크"
        ]
      }
    ]
  },
  "art-nonton-7": {
    "title": "동영상 다운로드 및 오프라인 시청 방법",
    "summary": "애니메이션 동영상을 로컬 앱 저장소에 저장해 비행 중이나 모바일 수신이 안 되는 지역에서도 언제든지 시청할 수 있습니다.",
    "prerequisites": "기기에 최소 500 MB의 여유 내부 저장 공간이 필요합니다.",
    "notes": "다운로드한 동영상은 시스템 암호화되어 검정튜브 내부 앱 디렉터리 안에 안전하게 저장됩니다.",
    "steps": [
      {
        "title": "다운로드할 동영상 선택",
        "description": "로컬에 저장하려는 애니메이션 동영상의 시청 페이지를 여세요.",
        "keywords": [
          "로컬 저장소",
          "동영상 다운로드"
        ]
      },
      {
        "title": "다운로드 버튼 탭",
        "description": "동영상 제목 아래 작업 표시줄에서 다운로드(오프라인)를 탭하세요. 원하는 다운로드 화질(표준 480p 또는 HD 720p)을 선택하세요.",
        "keywords": [
          "다운로드",
          "오프라인 저장",
          "다운로드 화질"
        ]
      },
      {
        "title": "오프라인 라이브러리에서 저장된 동영상 접근",
        "description": "저장이 완료되면 프로필 탭의 오프라인 다운로드에서 모바일 데이터 없이 언제든지 동영상을 재생할 수 있습니다.",
        "keywords": [
          "오프라인 다운로드",
          "데이터 사용 없음"
        ]
      }
    ]
  },
  "art-nonton-8": {
    "title": "동영상 재생 속도를 0.25배에서 2.0배로 변경하기",
    "summary": "재생 속도를 조정해 사쿠가 애니메이션 프레임을 슬로모션으로 분석하거나 에피소드 요약을 빠르게 넘기세요.",
    "steps": [
      {
        "title": "재생 속도 메뉴 열기",
        "description": "플레이어에서 톱니바퀴 아이콘을 탭하고 재생 속도를 선택하세요.",
        "keywords": [
          "재생 속도",
          "슬로모션"
        ]
      },
      {
        "title": "원하는 속도 배율 선택",
        "description": "0.25배, 0.5배, 1.0배(보통), 1.25배, 1.5배 또는 2.0배를 선택하세요. 오디오 음정이 자동으로 유지되어 목소리가 자연스럽게 들립니다.",
        "keywords": [
          "2.0배",
          "음정 보정"
        ]
      }
    ]
  },
  "art-nonton-9": {
    "title": "더블 탭 제스처로 빨리 감기 및 되감기 사용하기",
    "summary": "진행 표시줄을 수동으로 드래그하지 않고도 장면을 건너뛰거나 핵심 대사를 즉시 다시 재생하세요.",
    "steps": [
      {
        "title": "오른쪽 또는 왼쪽을 더블 탭",
        "description": "플레이어 오른쪽을 더블 탭해 10초 앞으로 건너뛰거나 왼쪽을 더블 탭해 10초 되감으세요.",
        "keywords": [
          "더블 탭",
          "10초 이동"
        ]
      },
      {
        "title": "이동 단계 시간 사용자 지정",
        "description": "플레이어 설정에서 점프 간격(5초, 10초, 15초 또는 30초)을 사용자 지정할 수 있습니다.",
        "keywords": [
          "이동 간격",
          "플레이어 제스처"
        ]
      }
    ]
  },
  "art-nonton-10": {
    "title": "스와이프 제스처로 화면 밝기 및 볼륨 조정하기",
    "summary": "전체 화면 모드에서 양쪽을 수직으로 스와이프하면 시스템 패널을 열지 않고도 밝기와 오디오 볼륨을 조정할 수 있습니다.",
    "steps": [
      {
        "title": "왼쪽을 스와이프해 밝기 조정",
        "description": "전체 화면 모드에서 화면 왼쪽 절반을 위아래로 스와이프해 디스플레이 밝기를 조정하세요.",
        "keywords": [
          "화면 밝기",
          "스와이프 제스처"
        ]
      },
      {
        "title": "오른쪽을 스와이프해 미디어 볼륨 조정",
        "description": "화면 오른쪽 절반을 위아래로 스와이프해 안드로이드 미디어 볼륨을 부드럽게 높이거나 낮추세요.",
        "keywords": [
          "미디어 볼륨",
          "오디오 동기화"
        ]
      }
    ]
  },
  "art-nonton-11": {
    "title": "인트로 건너뛰기 및 아웃트로 건너뛰기 버튼 활성화",
    "summary": "여러 에피소드를 연속 시청하는 동안 자동 인트로 건너뛰기 버튼이 본편으로 바로 이동시켜 줍니다.",
    "steps": [
      {
        "title": "플레이어 설정에서 인트로 마커 활성화",
        "description": "설정 > 재생으로 이동해 인트로 및 아웃트로 건너뛰기 버튼 표시를 활성화하세요.",
        "keywords": [
          "인트로 건너뛰기",
          "아웃트로",
          "몰아보기"
        ]
      },
      {
        "title": "오프닝 테마가 시작될 때 건너뛰기 탭",
        "description": "오프닝 시퀀스 시작 시 8초 동안 떠 있는 인트로 건너뛰기 버튼이 표시됩니다.",
        "keywords": [
          "건너뛰기 버튼",
          "오프닝 시퀀스"
        ]
      }
    ]
  },
  "art-nonton-12": {
    "title": "동영상 챕터 및 구간 타임스탬프 탐색하기",
    "summary": "애니메이션 리뷰나 OST 모음 같은 긴 동영상에는 챕터 마커가 있어 특정 구간으로 바로 이동할 수 있습니다.",
    "steps": [
      {
        "title": "진행 표시줄에서 구간 보기",
        "description": "플레이어 아래 진행 표시줄을 따라 챕터 사이의 경계를 표시하는 구분 눈금에 주목하세요.",
        "keywords": [
          "동영상 챕터",
          "진행 구간"
        ]
      },
      {
        "title": "전체 챕터 목록 열기",
        "description": "타이머 옆의 챕터 라벨을 탭해 미리 보기 썸네일이 포함된 전체 챕터 목록을 보세요.",
        "keywords": [
          "챕터 목록",
          "타임스탬프"
        ]
      }
    ]
  },
  "art-nonton-13": {
    "title": "뮤직비디오용 자동 반복 모드 활성화",
    "summary": "반복 모드를 활성화해 좋아하는 애니메이션 오프닝, OST 또는 리믹스를 계속 반복해서 들으세요.",
    "steps": [
      {
        "title": "플레이어 추가 옵션 열기",
        "description": "뮤직비디오나 클립을 재생하는 동안 톱니바퀴 아이콘을 탭하세요.",
        "keywords": [
          "동영상 반복",
          "반복 재생"
        ]
      },
      {
        "title": "반복 토글 켜기",
        "description": "반복을 켜세요. 동영상이 끝나면 0:00부터 원활하게 다시 시작됩니다.",
        "keywords": [
          "애니메이션 음악",
          "반복"
        ]
      }
    ]
  },
  "art-nonton-14": {
    "title": "다음 에피소드 자동 재생 구성하기",
    "summary": "자동 재생은 끝에서 5초 카운트다운 후 다음 에피소드나 관련 동영상을 자동으로 대기열에 추가해 재생합니다.",
    "steps": [
      {
        "title": "플레이어 위에서 자동 재생 토글 찾기",
        "description": "상단 플레이어 오버레이나 다음 동영상 목록 위에서 자동 재생 토글 스위치를 찾으세요.",
        "keywords": [
          "자동 재생",
          "다음 에피소드"
        ]
      },
      {
        "title": "원하는 대로 켜거나 끄기",
        "description": "연속 재생을 원하면 켜고, 동영상 하나만 재생한 뒤 멈추길 원하면 끄세요.",
        "keywords": [
          "자동 재생 스위치",
          "자동 정지"
        ]
      }
    ]
  },
  "art-nonton-15": {
    "title": "화면 잠금으로 실수 터치 방지하기",
    "summary": "터치 잠금은 휴대폰을 편안하게 들고 있는 동안 모든 플레이어 버튼과 제스처를 비활성화합니다.",
    "steps": [
      {
        "title": "전체 화면에서 잠금 아이콘 탭",
        "description": "전체 화면 모드로 들어가 하단 컨트롤 바의 자물쇠(화면 잠금) 아이콘을 탭하세요.",
        "keywords": [
          "화면 잠금",
          "터치 잠금"
        ]
      },
      {
        "title": "탭하고 길게 눌러 잠금 해제",
        "description": "플레이어 컨트롤을 복원하려면 화면을 한 번 탭하고 잠금 해제 버튼을 1초간 길게 누르세요.",
        "keywords": [
          "잠금 해제",
          "실수 터치 방지"
        ]
      }
    ]
  },
  "art-nonton-16": {
    "title": "화면 꺼진 상태에서 동영상 오디오를 백그라운드로 재생하기",
    "summary": "앱을 전환하거나 화면을 잠가도 오타쿠 팟캐스트, 애니송 트랙, 애니메이션 토론을 백그라운드에서 계속 들을 수 있습니다.",
    "steps": [
      {
        "title": "백그라운드 재생 활성화",
        "description": "설정 > 재생으로 이동해 백그라운드에서 오디오 재생을 활성화하세요.",
        "keywords": [
          "백그라운드 재생",
          "화면 꺼짐"
        ]
      },
      {
        "title": "안드로이드 미디어 알림으로 제어",
        "description": "앱이 최소화되면 안드로이드 미디어 알림 창에서 바로 트랙을 일시 중지하거나 건너뛰세요.",
        "keywords": [
          "미디어 알림",
          "애니송 오디오"
        ]
      }
    ]
  },
  "art-nonton-17": {
    "title": "재생을 방해하지 않고 다음 동영상 대기열 관리하기",
    "summary": "현재 동영상이 계속 원활하게 재생되는 동안 시청 세션을 위한 동영상 대기열을 순차적으로 만드세요.",
    "steps": [
      {
        "title": "추천 동영상의 점 3개 메뉴 탭",
        "description": "플레이어 아래 추천 동영상을 둘러보는 동안 아무 동영상 카드에서나 점 3개 메뉴를 탭하세요.",
        "keywords": [
          "재생 대기열",
          "다음 동영상"
        ]
      },
      {
        "title": "대기열에 추가 선택",
        "description": "끝에 추가하려면 대기열에 추가를, 바로 다음에 배치하려면 다음에 재생을 선택하세요.",
        "keywords": [
          "다음에 재생",
          "대기열 관리"
        ]
      }
    ]
  },
  "art-nonton-18": {
    "title": "동영상을 휴대폰 화면 전체로 확대하기(확대 채우기)",
    "summary": "바깥쪽 핀치 제스처로 세로로 긴 스마트폰 디스플레이(20:9 또는 21:9)의 검은 필러박스 바를 제거하세요.",
    "steps": [
      {
        "title": "전체 가로 모드로 들어가기",
        "description": "먼저 전체 화면 모드로 들어가 전체 디스플레이 캔버스를 활성화하세요.",
        "keywords": [
          "확대 채우기",
          "20:9 화면 비율"
        ]
      },
      {
        "title": "두 손가락으로 바깥쪽 핀치 수행",
        "description": "동영상 위에서 두 손가락을 벌려 베젤 가장자리까지 확대하고, 안쪽으로 오므려 기본 16:9로 되돌리세요.",
        "keywords": [
          "핀치 줌",
          "원본 비율"
        ]
      }
    ]
  },
  "art-nonton-19": {
    "title": "HDR 동영상 시청 및 고명암비 설정",
    "summary": "최신 올레드 화면에서는 HDR 태그가 있는 동영상이 애니메이션 전투 효과 중에 더 풍부한 색상과 빛나는 대비를 제공합니다.",
    "prerequisites": "기기에 HDR10 지원 또는 올레드 디스플레이 패널이 있습니다.",
    "steps": [
      {
        "title": "화질 메뉴에서 HDR 배지 확인",
        "description": "톱니바퀴 아이콘 > 동영상 화질을 탭하고 HDR 배지가 표시되는 해상도를 선택하세요(예: 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "올레드 디스플레이"
        ]
      },
      {
        "title": "자동 피크 밝기 허용",
        "description": "플레이어가 일시적인 피크 밝기를 자동으로 높여 어두운 장면의 세부 사항이 선명하게 유지되도록 합니다.",
        "keywords": [
          "피크 밝기",
          "대비"
        ]
      }
    ]
  },
  "art-nonton-20": {
    "title": "Chromecast 및 Cast로 검정튜브 동영상을 티비로 전송하기",
    "summary": "같은 Wi-Fi 네트워크를 통한 무선 전송으로 가족과 함께 스마트 티비에서 애니메이션을 즐기세요.",
    "prerequisites": "휴대폰과 스마트 티비가 모두 같은 Wi-Fi 네트워크에 연결되어 있습니다.",
    "steps": [
      {
        "title": "플레이어 모서리의 캐스트 아이콘 탭",
        "description": "동영상 플레이어를 탭하고 상단의 화면과 Wi-Fi(캐스트) 아이콘을 누르세요.",
        "keywords": [
          "Chromecast",
          "스마트 티비"
        ]
      },
      {
        "title": "대상 기기 선택",
        "description": "목록에서 스마트 티비나 Chromecast를 선택하세요. 그러면 휴대폰이 재생 리모컨 역할을 합니다.",
        "keywords": [
          "리모컨",
          "무선 전송"
        ]
      }
    ]
  },
  "art-nonton-21": {
    "title": "기술 플레이어 진단 표시하기(너드를 위한 통계)",
    "summary": "활성 해상도, 드롭된 프레임, 동영상 코덱, 네트워크 버퍼 상태와 같은 실시간 텔레메트리를 모니터링하세요.",
    "steps": [
      {
        "title": "설정에서 진단 활성화",
        "description": "설정 > 재생 > 너드를 위한 통계로 이동해 토글을 켜세요.",
        "keywords": [
          "너드를 위한 통계",
          "드롭된 프레임"
        ]
      },
      {
        "title": "재생 중 통계 오버레이 열기",
        "description": "플레이어의 점 3개 메뉴를 탭하고 너드를 위한 통계 표시를 선택해 비트레이트와 네트워크 상태를 모니터링하세요.",
        "keywords": [
          "AV1 코덱",
          "네트워크 비트레이트"
        ]
      }
    ]
  },
  "art-nonton-22": {
    "title": "플레이어 주변의 영화 같은 앰비언트 모드 활성화",
    "summary": "앰비언트 모드는 애니메이션 장면의 색상 팔레트에 동적으로 맞춰 동영상 프레임 아래에 은은한 빛을 비춥니다.",
    "steps": [
      {
        "title": "플레이어 표시 설정 열기",
        "description": "표준 세로 보기에서 시청하는 동안 플레이어 컨트롤의 톱니바퀴 아이콘을 탭하세요.",
        "keywords": [
          "앰비언트 모드",
          "색상 팔레트"
        ]
      },
      {
        "title": "앰비언트 모드 켜기",
        "description": "앰비언트 모드를 활성화해 동영상 프레임과 어두운 올레드 배경 사이의 전환을 부드럽게 하세요.",
        "keywords": [
          "어두운 배경",
          "영화 같은 빛"
        ]
      }
    ]
  },
  "art-nonton-23": {
    "title": "타임라인을 스크러빙할 때 썸네일 미리 보기 사용하기",
    "summary": "타임라인을 드래그하는 동안 손가락 바로 위에서 실시간 프레임 썸네일을 보며 원하는 장면을 정확히 찾으세요.",
    "steps": [
      {
        "title": "스크러버 썸을 길게 터치",
        "description": "재생 스크러버 점에 손가락을 대고 좌우로 부드럽게 미세요.",
        "keywords": [
          "타임라인 스크러빙",
          "장면 미리 보기"
        ]
      },
      {
        "title": "위로 밀어 정밀 탐색하기",
        "description": "스크러빙하는 동안 손가락을 약간 위로 드래그해 1초 단위 탐색 정밀도로 확대하세요.",
        "keywords": [
          "정밀 탐색",
          "스토리보드"
        ]
      }
    ]
  },
  "art-nonton-24": {
    "title": "콘서트 및 뮤직비디오용 고해상도 오디오 재생하기",
    "summary": "음악 / MV 태그가 있는 동영상은 악기 선명도와 보컬 뉘앙스를 보존하기 위해 고비트레이트 오디오 스트림을 제공합니다.",
    "steps": [
      {
        "title": "HD 동영상 화질 이상 선택",
        "description": "데이터 절약 모드나 낮은 240p 해상도가 활성화되어 있지 않은지 확인하세요.",
        "keywords": [
          "고해상도 오디오",
          "애니메이션 MV"
        ]
      },
      {
        "title": "설정에서 고품질 오디오 우선 활성화",
        "description": "설정 > 재생에서 전체 비트레이트 Opus/AAC 스트리밍을 위해 고품질 오디오 우선순위를 활성화하세요.",
        "keywords": [
          "Opus 코덱",
          "AAC 비트레이트"
        ]
      }
    ]
  },
  "art-nonton-25": {
    "title": "갑작스러운 음량 급증을 방지하는 안정적인 볼륨 활성화",
    "summary": "조용한 대화 장면과 폭발적인 액션 장면 사이의 볼륨 수준을 균형 있게 맞춰 이어폰 청취가 편안해집니다.",
    "steps": [
      {
        "title": "동영상 플레이어 설정 열기",
        "description": "재생 중인 동영상에서 톱니바퀴 아이콘을 탭하고 추가 설정을 찾으세요.",
        "keywords": [
          "안정적인 볼륨",
          "오디오 정규화"
        ]
      },
      {
        "title": "안정적인 볼륨 켜기",
        "description": "안정적인 볼륨을 켜면 다이내믹 레인지 차이가 실시간으로 자동으로 평탄해집니다.",
        "keywords": [
          "다이내믹 레인지",
          "이어폰"
        ]
      }
    ]
  },
  "art-nonton-26": {
    "title": "늦은 밤 시청을 위한 취침 타이머 설정하기",
    "summary": "자동 재생 일시 중지 일정을 설정해 잠들어도 동영상이 밤새 계속 재생되지 않도록 하세요.",
    "steps": [
      {
        "title": "취침 타이머 메뉴 열기",
        "description": "플레이어에서 톱니바퀴 아이콘을 탭하고 취침 타이머를 선택하세요.",
        "keywords": [
          "취침 타이머",
          "자동 일시 중지"
        ]
      },
      {
        "title": "카운트다운 시간 선택",
        "description": "15분, 30분, 60분 또는 동영상 종료를 선택하세요. 타이머가 만료되면 재생이 자동으로 일시 중지됩니다.",
        "keywords": [
          "카운트다운",
          "동영상 종료"
        ]
      }
    ]
  },
  "art-nonton-27": {
    "title": "자동 홈 피드 동영상 미리 보기(인라인 미리 보기) 구성하기",
    "summary": "홈 피드를 스크롤하는 동안 카드가 자막과 함께 움직이는 미리 보기를 조용히 재생해 열기 전에 콘텐츠를 미리 볼 수 있습니다.",
    "steps": [
      {
        "title": "홈 피드 재생 설정 열기",
        "description": "설정 > 모양 및 앱 > 피드에서 재생으로 이동하세요.",
        "keywords": [
          "인라인 미리 보기",
          "홈 피드"
        ]
      },
      {
        "title": "미리 보기 활성화 모드 선택",
        "description": "항상 켜기, 모바일 데이터를 절약하는 Wi-Fi 전용 또는 끄기를 선택하세요.",
        "keywords": [
          "Wi-Fi 전용",
          "데이터 절약"
        ]
      }
    ]
  },
  "art-nonton-28": {
    "title": "실시간으로 예정된 프리미어에 참여하기",
    "summary": "프리미어를 통해 팬들이 크리에이터와 함께 정확히 같은 초에 새 에피소드나 뮤직비디오를 함께 시청할 수 있습니다.",
    "steps": [
      {
        "title": "프리미어 카드에서 알림 받기 탭",
        "description": "카운트다운 프리미어 카드에서 알림 받기를 탭해 방송 시작 5분 전에 알림을 받으세요.",
        "keywords": [
          "프리미어",
          "알림 받기"
        ]
      },
      {
        "title": "대기실에 참여해 실시간 채팅하기",
        "description": "카운트다운이 끝나기 전에 시청 페이지를 열어 다른 팬 및 크리에이터와 실시간으로 채팅하세요.",
        "keywords": [
          "대기실",
          "실시간 채팅"
        ]
      }
    ]
  },
  "art-nonton-29": {
    "title": "언어가 없을 때 AI 자동 번역 자막 활성화하기",
    "summary": "스마트 AI 자막 번역을 사용해 일본어 또는 영어 자막을 원하는 언어로 실시간 변환하세요.",
    "steps": [
      {
        "title": "먼저 자막 켜기",
        "description": "CC 아이콘을 탭하고 플레이어 설정 > 자막을 여세요.",
        "keywords": [
          "자동 번역",
          "AI 자막"
        ]
      },
      {
        "title": "자동 번역을 원하는 언어로 선택",
        "description": "자동 번역을 탭하고 목록에서 원하는 대상 언어를 선택하세요.",
        "keywords": [
          "대상 언어",
          "AI 번역"
        ]
      }
    ]
  },
  "art-nonton-30": {
    "title": "Wi-Fi와 모바일 데이터에 대한 별도 기본 동영상 화질 설정하기",
    "summary": "자동 화질 프로필을 구성해 플레이어가 Wi-Fi에서는 1080p60을, 셀룰러 네트워크에서는 데이터를 절약하는 해상도를 기본으로 사용하도록 하세요.",
    "steps": [
      {
        "title": "동영상 화질 환경설정 열기",
        "description": "설정 > 재생 > 화질 환경설정으로 이동하세요.",
        "keywords": [
          "화질 환경설정",
          "Wi-Fi 대 셀룰러"
        ]
      },
      {
        "title": "각 네트워크 유형에 프로필 할당",
        "description": "Wi-Fi는 더 높은 화질을, 모바일 네트워크는 데이터 절약을 선택하세요.",
        "keywords": [
          "네트워크 프로필",
          "자동"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "검정쇼츠에서 60FPS 세로 피드 탐색 방법",
    "summary": "검정쇼츠는 위아래로 부드럽게 스와이프해 볼 수 있는 빠르고 생생한 60FPS 세로 클립을 제공합니다.",
    "steps": [
      {
        "title": "탐색에서 쇼츠 탭 열기",
        "description": "휴대폰의 하단 탐색 모음이나 태블릿의 왼쪽 사이드바에서 검정쇼츠 아이콘을 탭하세요.",
        "keywords": [
          "쇼츠 탭",
          "세로 탐색"
        ]
      },
      {
        "title": "클립 사이를 세로로 스와이프",
        "description": "위로 스와이프해 다음 클립으로 이동하거나 아래로 스와이프해 이전 클립으로 돌아가세요.",
        "keywords": [
          "세로 스와이프",
          "60FPS 클립"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "다른 검정쇼츠의 인기 오디오 및 음악 재사용하기",
    "summary": "기존 쇼츠의 인기 애니송 트랙이나 사운드 클립을 자신의 세로 제작물에 직접 샘플링하세요.",
    "steps": [
      {
        "title": "오른쪽 하단의 회전하는 오디오 디스크 탭",
        "description": "쇼츠를 시청하는 동안 오른쪽 하단 모서리의 회전하는 음악 디스크 아이콘을 탭하세요.",
        "keywords": [
          "오디오 디스크",
          "인기 사운드"
        ]
      },
      {
        "title": "이 사운드 사용 선택",
        "description": "사운드 세부정보 페이지에서 이 사운드 사용을 탭해 트랙이 미리 로드된 쇼츠 카메라를 여세요.",
        "keywords": [
          "이 사운드 사용",
          "쇼츠 카메라"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "검정쇼츠 편집기에서 시간별 텍스트 오버레이 추가하기",
    "summary": "쇼츠의 정확한 순간에 나타나고 사라지는 대화 자막이나 반전 오버레이를 추가하세요.",
    "steps": [
      {
        "title": "쇼츠 편집 화면 열기",
        "description": "세로 클립을 선택하거나 녹화한 뒤 텍스트(Aa) 도구를 탭하세요.",
        "keywords": [
          "시간별 텍스트",
          "쇼츠 편집기"
        ]
      },
      {
        "title": "텍스트 표시 시간 조정",
        "description": "텍스트를 입력하고 텍스트 말풍선을 탭한 뒤 타이밍을 선택해 타임라인을 따라 시작점과 종료점을 드래그하세요.",
        "keywords": [
          "타임라인",
          "텍스트 타이밍"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "검정쇼츠 안에 긴 관련 동영상 연결하기",
    "summary": "클릭 가능한 관련 동영상 링크를 사용해 쇼츠 시청자를 전체 에피소드나 긴 애니메이션 MV로 바로 보내세요.",
    "steps": [
      {
        "title": "쇼츠 업로드 세부정보 열기",
        "description": "쇼츠를 게시하기 전 업로드 세부정보 화면에서 관련 동영상을 탭하세요.",
        "keywords": [
          "관련 동영상",
          "쇼츠 링크"
        ]
      },
      {
        "title": "채널에서 전체 동영상 선택",
        "description": "관련 있는 전체 길이의 동영상을 선택하세요. 쇼츠 제목 바로 위에 클릭 가능한 링크 칩이 표시됩니다.",
        "keywords": [
          "쇼츠 링크",
          "동영상 홍보"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "쇼츠 녹화기에서 색상 필터 및 애니메이션 효과 적용하기",
    "summary": "사이버펑크 네온, 사쿠라 파스텔, 영화 같은 애니메이션 대비 같은 색상 보정 프리셋으로 영상을 향상시키세요.",
    "steps": [
      {
        "title": "쇼츠 카메라에서 필터 패널 열기",
        "description": "쇼츠 카메라 인터페이스의 오른쪽 도구 모음에서 필터 아이콘을 탭하세요.",
        "keywords": [
          "애니메이션 필터",
          "네온 사이버펑크"
        ]
      },
      {
        "title": "프리셋 미리 보기 및 선택",
        "description": "프리셋을 실시간으로 스와이프해 보고 녹화 전에 마음에 드는 모습을 탭하세요.",
        "keywords": [
          "사쿠라 파스텔",
          "색상 보정"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "사용자 지정 애니메이션 배경과 함께 그린 스크린 사용하기",
    "summary": "애니메이션 반응을 촬영하는 동안 실제 배경을 갤러리의 사진이나 클립으로 바꾸세요.",
    "steps": [
      {
        "title": "쇼츠 카메라에서 그린 스크린 선택",
        "description": "쇼츠 카메라의 측면 도구 모음에서 그린 스크린 아이콘을 탭하세요.",
        "keywords": [
          "그린 스크린",
          "배경"
        ]
      },
      {
        "title": "배경 미디어 선택 및 위치 조정",
        "description": "기기에서 배경을 선택한 뒤 핀치 및 드래그로 자신의 크기를 조정하거나 위치를 바꾸세요.",
        "keywords": [
          "애니메이션 반응",
          "배경"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "쇼츠에서 원본 오디오와 배경 음악 볼륨 균형 맞추기",
    "summary": "활기찬 애니송 배경 트랙 위에서도 해설 목소리가 선명하고 알아듣기 쉽게 유지되도록 하세요.",
    "steps": [
      {
        "title": "쇼츠 편집기에서 볼륨 믹서 열기",
        "description": "클립을 편집하는 동안 오디오 믹서 슬라이더 아이콘을 탭하세요.",
        "keywords": [
          "오디오 믹서",
          "내레이션 볼륨"
        ]
      },
      {
        "title": "원본 사운드와 음악 트랙 슬라이더 균형 맞추기",
        "description": "원본 사운드를 85–100%로 설정하고 음악 트랙 볼륨을 약 20–35%로 낮추세요.",
        "keywords": [
          "음악 트랙",
          "원본 사운드"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "긴 검정튜브 동영상을 쇼츠 클립으로 리믹스하기",
    "summary": "원작자에게 자동 귀속이 표시된 채로 상징적인 긴 동영상 순간을 검정쇼츠 클립으로 바꾸세요.",
    "steps": [
      {
        "title": "원본 동영상 아래의 리믹스 탭",
        "description": "리믹스가 가능한 동영상을 시청할 때 리믹스를 탭하고 쇼츠로 자르기를 선택하세요.",
        "keywords": [
          "쇼츠 리믹스",
          "자동 귀속"
        ]
      },
      {
        "title": "최대 60초 구간 선택",
        "description": "선택 상자를 드래그해 최대 60초까지 캡처한 뒤 편집기로 이동하세요.",
        "keywords": [
          "클립 다듬기",
          "60초"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "검정쇼츠용 사용자 지정 표지 프레임 선택하기",
    "summary": "채널 그리드와 검색에서 자신을 대표할 세로 동영상의 가장 선명한 프레임을 선택하세요.",
    "steps": [
      {
        "title": "표지 미리 보기에서 연필 아이콘 탭",
        "description": "쇼츠 업로드 세부정보 화면에서 표지 썸네일 미리 보기 위의 연필 아이콘을 탭하세요.",
        "keywords": [
          "표지 프레임",
          "쇼츠 썸네일"
        ]
      },
      {
        "title": "이상적인 프레임까지 스크럽하고 확인",
        "description": "스크러버를 가장 선명한 프레임까지 밀고 완료를 탭하세요.",
        "keywords": [
          "프레임 선택기",
          "채널 프로필"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "쇼츠 플레이어에서 일시 중지, 스크러빙 및 댓글 보기",
    "summary": "댓글 답글 읽기와 특정 순간으로 스크러빙을 포함해 세로 쇼츠 플레이어의 빠른 컨트롤을 알아보세요.",
    "steps": [
      {
        "title": "한 번 탭해 일시 중지 및 다시 재생",
        "description": "화면 중앙을 탭해 재생을 일시 중지하고 하단 타임라인 스크러버를 표시하세요.",
        "keywords": [
          "쇼츠 일시 중지",
          "탐색 표시줄"
        ]
      },
      {
        "title": "오른쪽 작업 열에서 댓글 탭",
        "description": "재생이 계속되는 동안 댓글 시트를 열려면 오른쪽의 댓글 말풍선을 탭하세요.",
        "keywords": [
          "쇼츠 댓글",
          "댓글 시트"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "다가오는 쇼츠 프로젝트를 위해 좋아하는 사운드 저장하기",
    "summary": "인기 음악이나 대화 클립을 개인 컬렉션에 북마크해 촬영할 때마다 바로 사용할 수 있도록 하세요.",
    "steps": [
      {
        "title": "쇼츠 오디오 세부정보 페이지 열기",
        "description": "쇼츠 플레이어 하단의 노래 제목이나 사운드 이름을 탭하세요.",
        "keywords": [
          "사운드 저장",
          "음악 컬렉션"
        ]
      },
      {
        "title": "즐겨찾기에 추가 탭",
        "description": "북마크 아이콘을 탭해 사운드 선택기의 저장됨 탭 아래에 트랙을 저장하세요.",
        "keywords": [
          "오디오 북마크",
          "저장됨 탭"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "핸즈프리 카운트다운 녹화 타이머 사용하기",
    "summary": "3초 또는 10초 카운트다운 타이머를 사용하면 코스플레이어와 댄스 커버 제작자가 핸즈프리로 자리를 잡을 수 있습니다.",
    "steps": [
      {
        "title": "쇼츠 카메라에서 스톱워치 아이콘 탭",
        "description": "오른쪽 카메라 도구 모음에서 촬영을 시작하기 전에 타이머를 탭하세요.",
        "keywords": [
          "카메라 타이머",
          "코스플레이 커버"
        ]
      },
      {
        "title": "카운트다운 지연 및 정지 지점 선택",
        "description": "3초 또는 10초 지연을 선택하고 마커를 드래그해 녹화가 자동으로 멈추는 지점을 설정하세요.",
        "keywords": [
          "카운트다운",
          "자동 정지"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "다중 구간 쇼츠 녹화 및 마지막 클립 실행 취소하기",
    "summary": "여러 테이크를 하나의 쇼츠로 촬영하고 마지막 테이크만 실행 취소해 이전 클립을 잃지 않으세요.",
    "steps": [
      {
        "title": "각 구간마다 녹화를 탭하거나 길게 누르기",
        "description": "첫 번째 구간을 녹화하고 일시 중지한 뒤 카메라 각도를 바꾸고 다음 구간을 녹화하세요.",
        "keywords": [
          "다중 구간",
          "클립 전환"
        ]
      },
      {
        "title": "테이크가 잘못되면 실행 취소 사용",
        "description": "녹화 버튼 옆의 구부러진 실행 취소 화살표를 탭해 가장 최근 구간만 삭제하세요.",
        "keywords": [
          "클립 실행 취소",
          "이전 클립"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "원활한 코스플레이 전환을 위한 정렬 도구 사용하기",
    "summary": "정렬 오버레이는 이전 클립의 마지막 프레임의 희미한 잔상을 표시해 의상 교체가 원활하게 맞아떨어지도록 합니다.",
    "steps": [
      {
        "title": "먼저 오프닝 테이크 녹화",
        "description": "자세에 맞춰 초기 테이크를 촬영한 뒤 녹화를 일시 중지하세요.",
        "keywords": [
          "정렬 도구",
          "코스플레이 전환"
        ]
      },
      {
        "title": "정렬 고스트 오버레이 켜기",
        "description": "카메라 도구 모음에서 정렬 아이콘을 탭해 자신의 자세를 이전 프레임에 맞추세요.",
        "keywords": [
          "고스트 오버레이",
          "자세"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "쇼츠 클립을 편집한 뒤 보이스오버 추가하기",
    "summary": "시각적 타임라인이 조립된 뒤 사쿠가 컷 위에 해설이나 내레이션을 녹음하세요.",
    "steps": [
      {
        "title": "촬영 후 편집 화면 열기",
        "description": "카메라 화면에서 촬영을 확인하고 하단의 마이크(보이스오버) 아이콘을 탭하세요.",
        "keywords": [
          "보이스오버",
          "내레이션"
        ]
      },
      {
        "title": "타임라인을 따라 보이스오버 녹음",
        "description": "말하고 싶은 위치로 재생 헤드를 이동하고 마이크 버튼을 길게 눌러 녹음하세요.",
        "keywords": [
          "타임라인",
          "음성 녹음"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "검정쇼츠의 성과 및 유지율 분석 읽기",
    "summary": "스튜디오에서 시청 대 스와이프 이탈 지표를 추적해 처음 3초가 시청자를 얼마나 효과적으로 사로잡는지 측정하세요.",
    "steps": [
      {
        "title": "크리에이터 스튜디오에서 쇼츠 콘텐츠 탭 열기",
        "description": "크리에이터 스튜디오 > 콘텐츠 > 쇼츠로 이동해 클립을 선택하세요.",
        "keywords": [
          "쇼츠 분석",
          "시청 대 스와이프"
        ]
      },
      {
        "title": "유지율 및 반복율 평가",
        "description": "쇼츠를 끝까지 보는 시청자의 비율과 평균 반복 재생 횟수를 확인하세요.",
        "keywords": [
          "시청자 유지율",
          "반복율"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "쇼츠 추천이 관심사에 맞지 않을 때 피드백 제공하기",
    "summary": "검정쇼츠 피드가 주제에서 벗어난 클립을 걸러내 추천이 좋아하는 애니메이션 장르에 집중되도록 도와주세요.",
    "steps": [
      {
        "title": "쇼츠에서 점 3개 열기",
        "description": "쇼츠를 시청하는 동안 점 3개 메뉴 아이콘을 탭하세요.",
        "keywords": [
          "관심 없음",
          "쇼츠 개인화"
        ]
      },
      {
        "title": "관심 없음 또는 채널 추천 안 함 선택",
        "description": "플레이어가 클립을 건너뛰고 쇼츠 취향 프로필을 즉시 조정합니다.",
        "keywords": [
          "추천 안 함",
          "피드 알고리즘"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "검정쇼츠 재생을 위한 자동 자막 켜기",
    "summary": "공공장소에서 음소거로 시청하는 동안에도 자동 자막으로 말하는 쇼츠를 따라가세요.",
    "steps": [
      {
        "title": "쇼츠 화면에서 점 3개 탭",
        "description": "쇼츠 플레이어 안에서 점 3개를 탭하고 자막을 선택하세요.",
        "keywords": [
          "쇼츠 자막",
          "음소거 모드"
        ]
      },
      {
        "title": "사용 가능한 자막 언어 선택",
        "description": "영어나 인도네시아어를 선택해 제목 영역 위에 동기화된 자막을 표시하세요.",
        "keywords": [
          "전사",
          "접근성"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "검정쇼츠 안에 상호작용 투표 스티커 추가하기",
    "summary": "상호작용 쇼츠 투표 스티커를 통해 시청자에게 좋아하는 캐릭터나 다음 에피소드 아이디어에 투표하도록 직접 물어보세요.",
    "steps": [
      {
        "title": "편집기에서 투표 또는 Q&A 스티커 선택",
        "description": "녹화 후 쇼츠 편집 화면에서 스티커 아이콘을 탭하세요.",
        "keywords": [
          "투표 스티커",
          "시청자 상호작용"
        ]
      },
      {
        "title": "질문과 답변 선택지 입력",
        "description": "2~4개의 선택지가 있는 짧은 질문을 입력하고 안전한 화면 영역 안에 배치하세요.",
        "keywords": [
          "빠른 투표",
          "안전 영역"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "검정쇼츠 클립을 메시징 앱이나 소셜 미디어에 공유하기",
    "summary": "채널 워터마크가 있는 직접 링크나 세로 클립을 내보내 크로스 플랫폼 홍보를 하세요.",
    "steps": [
      {
        "title": "쇼츠 화면에서 공유 화살표 탭",
        "description": "오른쪽 작업 열에 있는 공유 화살표를 탭하세요.",
        "keywords": [
          "쇼츠 공유",
          "링크 복사"
        ]
      },
      {
        "title": "대상 앱 선택 또는 쇼츠 링크 복사",
        "description": "설치된 소셜 앱을 선택하거나 링크 복사를 탭하세요.",
        "keywords": [
          "쇼츠 URL",
          "크로스 홍보"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "클립 컷을 음악 비트에 자동으로 동기화하기",
    "summary": "자동 비트 싱크는 선택한 트랙의 템포에 맞춰 사진이나 애니메이션 컷 시퀀스를 자동으로 다듬습니다.",
    "steps": [
      {
        "title": "쇼츠용 여러 갤러리 클립 선택",
        "description": "쇼츠 카메라에서 갤러리를 탭하고 3~10개의 클립이나 사진을 선택하세요.",
        "keywords": [
          "자동 비트 싱크",
          "AMV 쇼츠"
        ]
      },
      {
        "title": "자동 비트 싱크 활성화",
        "description": "먼저 음악 트랙을 선택한 뒤 비트에 동기화를 켜면 컷이 리듬에 깔끔하게 맞춰집니다.",
        "keywords": [
          "노래 비트",
          "자동 전환"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "업로드 후 흐릿한 검정쇼츠 화질 수정하기",
    "summary": "과도한 재압축을 피하고 서버 측 HD/60FPS 인코딩이 깔끔하게 완료될 때까지 기다리세요.",
    "steps": [
      {
        "title": "충분한 비트레이트로 1080x1920 내보내기",
        "description": "쇼츠에 업로드하기 전에 60FPS, MP4 H.264로 12–18 Mbps로 내보내세요.",
        "keywords": [
          "흐릿한 동영상",
          "18 Mbps 비트레이트"
        ]
      },
      {
        "title": "게시하기 전에 HD 처리 완료까지 기다리기",
        "description": "공개로 전환하기 전에 HD 60FPS 트랜스코딩이 완료될 때까지 업로드를 5–10분간 비공개로 유지하세요.",
        "keywords": [
          "HD 처리",
          "공개 표시"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "검정튜브 스튜디오에서 지원하는 동영상 파일 형식 및 사양 표준",
    "summary": "검정튜브 스튜디오는 커뮤니티에 최상의 시각 품질을 제공하기 위해 높은 압축 효율을 가진 다양한 최신 동영상 파일 형식을 지원합니다.",
    "notes": "검정크리에이터 스튜디오를 통해 업로드하는 동영상당 최대 파일 크기는 동영상당 10 GB입니다.",
    "steps": [
      {
        "title": "호환 가능한 컨테이너 형식 확인",
        "description": "시스템은 MP4, WebM, MKV 파일 컨테이너를 지원합니다. 최대 스트리밍 효율을 위해 H.264, H.265(HEVC) 또는 AV1 동영상 코덱 사용을 강력히 권장합니다.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 코덱",
          "H.264"
        ]
      },
      {
        "title": "화면 비율 및 해상도 확인",
        "description": "표준 동영상에는 16:9(가로) 화면 비율을 사용하고, 최소 해상도 1280x720(720p)에서 최대 3840x2160(4K)까지 지원합니다.",
        "keywords": [
          "16:9 비율",
          "1080p 해상도",
          "4K 해상도"
        ]
      },
      {
        "title": "프레임 속도 및 오디오 설정 조정",
        "description": "검정튜브는 최대 60 FPS의 고정 프레임 속도를 지원합니다. 오디오 트랙에는 최소 비트레이트 192 kbps의 AAC 스테레오 또는 Opus 코덱을 사용하세요.",
        "keywords": [
          "고정 60 FPS",
          "AAC 스테레오",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "세로형 검정쇼츠 동영상 제작 및 업로드 가이드",
    "summary": "검정쇼츠는 제작자가 세로 형식으로 최대 60초 길이의 애니메이션 사쿠가 클립, 밈 모음, 음악 스니펫을 공유할 수 있는 강력한 방법입니다.",
    "notes": "검정쇼츠는 끊김 없는 음악 동기화와 함께 원활한 반복 재생을 자동으로 지원합니다.",
    "steps": [
      {
        "title": "세로 동영상 준비",
        "description": "동영상의 화면 비율이 9:16 세로(1080x1920 해상도)이고 길이가 60초를 초과하지 않는지 확인하세요.",
        "keywords": [
          "9:16 세로 형식",
          "1080x1920",
          "60초 제한"
        ]
      },
      {
        "title": "쇼츠 만들기 메뉴로 업로드",
        "description": "주 탐색 모음의 추가(+) 버튼을 탭한 뒤 검정쇼츠 만들기를 선택하세요.",
        "keywords": [
          "추가(+) 버튼",
          "검정쇼츠"
        ]
      },
      {
        "title": "관련 해시태그 포함",
        "description": "설명에 #검정쇼츠 해시태그와 애니메이션 카테고리를 포함해 동영상이 시청자의 쇼츠 피드에 추천되도록 하세요.",
        "keywords": [
          "#검정쇼츠",
          "쇼츠 피드",
          "애니메이션 카테고리"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "눈에 띄는 애니메이션 썸네일 제작 및 설정 가이드",
    "summary": "썸네일은 잠재적 시청자가 홈 피드에서 처음 보는 요소입니다. 고품질 썸네일은 동영상의 클릭률(CTR)을 높이는 것으로 입증되었습니다.",
    "notes": "스마트폰 화면에서 썸네일이 선명하고 읽기 쉽게 유지되도록 저해상도 이미지나 지나치게 작은 텍스트를 피하세요.",
    "steps": [
      {
        "title": "고품질 이미지 파일 준비",
        "description": "5 MB 미만의 PNG 또는 WebP 형식으로 1280x720 픽셀 이미지(16:9 화면 비율)를 만드세요.",
        "keywords": [
          "1280x720",
          "16:9 비율",
          "PNG 형식"
        ]
      },
      {
        "title": "스튜디오 양식에서 이미지 업로드",
        "description": "동영상 업로드 세부정보 단계에서 사용자 지정 썸네일 업로드 영역을 탭하고 기기 저장소에서 이미지를 선택하세요.",
        "keywords": [
          "사용자 지정 썸네일",
          "스튜디오 양식"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "애니메이션 동영상 제목, 카테고리 태그 및 설명 최적화 전략",
    "summary": "제목과 태그에 정확한 애니메이션 키워드를 사용하면 검정튜브 알고리즘이 적합한 시청자에게 작품을 추천하는 데 도움이 됩니다.",
    "notes": "설명에 제작자 소셜 링크, 배경 음악 크레딧, 챕터 타임스탬프를 나열하세요.",
    "steps": [
      {
        "title": "정보가 풍부한 제목 쓰기",
        "description": "애니메이션 제목, 에피소드 번호 또는 동영상 주제, [60FPS] 또는 [애니메이션 MV]와 같은 시각 품질 태그를 포함하세요.",
        "keywords": [
          "정보가 풍부한 제목",
          "[60FPS]",
          "[애니메이션 MV]"
        ]
      },
      {
        "title": "관련 카테고리 선택",
        "description": "카테고리 드롭다운 메뉴에서 적절한 기본 카테고리(음악, 애니메이션 MV, 게임, 튜토리얼 또는 탐색)를 선택하세요.",
        "keywords": [
          "기본 카테고리",
          "애니메이션 MV",
          "음악"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "애니메이션 저작권 규칙, 배경 음악 라이선싱 및 ContentID 시스템",
    "summary": "검정튜브는 전 세계 애니메이션 스튜디오 라이선서와 음악 작곡가의 지적 재산권 보호를 지킵니다.",
    "notes": "권리 보유자가 특정 삭제 요청을 제출하지 않는 한 ContentID 저작권 클레임은 동영상 재생을 제한하지 않습니다.",
    "steps": [
      {
        "title": "공정 이용 정책 이해하기",
        "description": "AMV(애니메이션 뮤직비디오), 리뷰, 시각 분석은 창의적 변형이 포함되고 허가 없이 전체 애니메이션 에피소드를 재업로드하지 않는 한 허용됩니다.",
        "keywords": [
          "공정 이용",
          "창의적 변형",
          "저작권"
        ]
      },
      {
        "title": "자동 ContentID 검사",
        "description": "동영상이 업로드되면 검정튜브의 ContentID 스캐너가 오디오를 당사의 라이선싱 데이터베이스와 대조합니다. 공식 라이선스 음악이 감지되면 자동 저작권 클레임이 권리 보유자와 공유됩니다.",
        "keywords": [
          "ContentID",
          "저작권 클레임",
          "음악 라이선스"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "동영상 게시 날짜 및 시간 자동 예약",
    "summary": "주말에 여러 동영상을 업로드하고 자동 공개 일정을 설정해 채널을 매일 꾸준히 유지하세요.",
    "steps": [
      {
        "title": "업로드 중 공개 범위 단계 열기",
        "description": "스튜디오 동영상 업로드 양식에서 마지막 공개 범위 단계로 이동하세요.",
        "keywords": [
          "게시 일정",
          "공개 범위"
        ]
      },
      {
        "title": "날짜, 시간, 시간대 설정",
        "description": "일정 예약 옵션을 선택하고 날짜와 시청자에게 최적의 공개 시간을 설정한 뒤 일정 저장을 탭하세요.",
        "keywords": [
          "자동 게시",
          "스튜디오 캘린더"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "뮤직비디오 공개나 특별 에피소드를 위한 프리미어 설정",
    "summary": "프리미어는 새 동영상 공개를 실시간 채팅과 영화 같은 카운트다운과 결합해, 공개를 커뮤니티와 함께하는 공유 극장 이벤트로 만듭니다.",
    "steps": [
      {
        "title": "동영상 예약 및 프리미어로 설정 체크",
        "description": "업로드 공개 범위 메뉴에서 예약을 선택하고 프리미어로 설정 상자를 체크하세요.",
        "keywords": [
          "프리미어 설정",
          "카운트다운"
        ]
      },
      {
        "title": "카운트다운 테마 선택 및 링크 공유",
        "description": "2분짜리 시각적 카운트다운 테마를 선택하고 이벤트 시작 전에 시청 페이지 링크를 공유하세요.",
        "keywords": [
          "카운트다운 테마",
          "시청 페이지"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "SRT, VTT 또는 ASS 형식의 다국어 자막 파일 업로드",
    "summary": "다양한 언어로 번역된 자막 파일을 여러 개 첨부해 해외 시청자를 지원하세요.",
    "steps": [
      {
        "title": "스튜디오 동영상 세부정보에서 자막 메뉴 열기",
        "description": "크리에이터 스튜디오 > 콘텐츠로 이동해 원하는 동영상을 선택하고 자막 탭을 탭하세요.",
        "keywords": [
          "SRT 업로드",
          "ASS 자막",
          "VTT"
        ]
      },
      {
        "title": "언어 추가 및 텍스트 파일 업로드",
        "description": "언어 추가를 탭하고 대상 언어를 선택한 뒤 시간 동기화된 .srt 또는 .vtt 파일을 업로드하세요.",
        "keywords": [
          "다국어",
          "시간 동기화"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "쉬운 탐색을 위해 설명에 동영상 챕터(타임스탬프) 추가",
    "summary": "동영상 설명에 순차적 타임스탬프를 추가하면 플레이어 스크럽 바가 자동으로 깔끔한 챕터 구간으로 나뉩니다.",
    "steps": [
      {
        "title": "타임스탬프 목록을 00:00부터 시작",
        "description": "스튜디오 동영상 설명란에서 첫 줄을 00:00으로 시작하고 그 뒤에 오프닝 챕터 제목을 입력하세요.",
        "keywords": [
          "00:00",
          "동영상 챕터"
        ]
      },
      {
        "title": "최소 세 개 이상의 순차적 타임스탬프 포함",
        "description": "각 챕터는 최소 10초 이상이어야 하며 시간 순서대로 오름차순으로 나열하세요(예: 00:00, 01:25, 04:10).",
        "keywords": [
          "챕터 순서",
          "동영상 설명"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "다음 동영상을 추천하는 종료 화면 구성",
    "summary": "동영상 마지막 5~20초를 사용해 구독 버튼과 다른 재생목록 또는 동영상 링크를 표시하세요.",
    "steps": [
      {
        "title": "스튜디오에서 종료 화면 편집기 열기",
        "description": "크리에이터 스튜디오에서 최소 25초 이상인 동영상을 선택한 뒤 편집기 > 종료 화면을 여세요.",
        "keywords": [
          "종료 화면",
          "아웃트로 카드"
        ]
      },
      {
        "title": "동영상, 재생목록 또는 구독 요소 추가",
        "description": "사용 가능한 템플릿 레이아웃을 선택하고 카드 위치를 조정한 뒤 저장을 탭하세요.",
        "keywords": [
          "구독 요소",
          "카드 템플릿"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "신규 방문자를 위한 채널 예고편 설정",
    "summary": "채널 페이지 맨 위에 소개 동영상이나 최고의 작품을 자동으로 소개하세요.",
    "steps": [
      {
        "title": "스튜디오에서 채널 맞춤설정 열기",
        "description": "크리에이터 스튜디오 > 맞춤설정 > 레이아웃으로 이동하세요.",
        "keywords": [
          "채널 예고편",
          "채널 레이아웃"
        ]
      },
      {
        "title": "구독자용 예고편 및 추천 동영상 선택",
        "description": "구독하지 않은 방문자용 동영상 하나와 재방문 구독자용 최신 하이라이트 동영상 하나를 지정하세요.",
        "keywords": [
          "신규 방문자",
          "재방문 구독자"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "보류 중이거나 미완성된 동영상 업로드 초안 관리",
    "summary": "아직 업로드 중이거나 필수 메타데이터가 누락된 동영상은 게시할 준비가 될 때까지 자동으로 초안으로 저장됩니다.",
    "steps": [
      {
        "title": "콘텐츠에서 초안 필터 열기",
        "description": "크리에이터 스튜디오 > 콘텐츠를 열고 공개 범위 상태를 초안으로 필터링하세요.",
        "keywords": [
          "업로드 초안",
          "콘텐츠 상태"
        ]
      },
      {
        "title": "초안 편집 이어하기 또는 삭제",
        "description": "초안 제목을 탭해 설명, 썸네일, 게시 일정을 마저 입력하세요.",
        "keywords": [
          "메타데이터 완성",
          "초안 삭제"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "게시 후 제목, 설명, 썸네일 업데이트",
    "summary": "게시된 동영상의 클릭률이 더 높아질 여지가 있을 때 메타데이터를 최적화하거나 업데이트된 썸네일을 테스트하세요.",
    "steps": [
      {
        "title": "스튜디오 콘텐츠 목록에서 동영상 선택",
        "description": "크리에이터 스튜디오 > 콘텐츠를 열고 대상 동영상에서 수정(연필) 아이콘을 탭하세요.",
        "keywords": [
          "동영상 수정",
          "CTR 최적화"
        ]
      },
      {
        "title": "메타데이터 업데이트 및 저장 탭",
        "description": "썸네일 이미지를 교체하거나 제목을 다듬은 뒤 오른쪽 상단의 저장을 탭하세요. 조회수는 초기화되지 않고 변경 사항이 적용됩니다.",
        "keywords": [
          "썸네일 변경",
          "변경 사항 저장"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "스튜디오 편집기를 통해 동영상 시작, 중간, 끝 구간 다듬기",
    "summary": "너무 긴 대기 화면이나 라이브 이후의 실수를 동영상을 삭제하고 다시 업로드하지 않고 제거하세요.",
    "steps": [
      {
        "title": "스튜디오에서 다듬기 및 자르기 도구 열기",
        "description": "동영상 세부정보로 이동해 크리에이터 스튜디오에서 편집기 > 다듬기 및 자르기를 선택하세요.",
        "keywords": [
          "다듬기 및 자르기",
          "동영상 편집기"
        ]
      },
      {
        "title": "제거할 구간 표시 및 처리",
        "description": "파란색 다듬기 핸들을 드래그하거나 중간 분할을 만들고, 결과를 미리 본 뒤 저장을 클릭해 서버에서 다시 처리하세요.",
        "keywords": [
          "중간 자르기",
          "서버 처리"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "연령 제한(18+) 및 시청자 라벨 적용",
    "summary": "성숙한 주제의 애니메이션, 강렬한 호러, 그래픽 액션 장면이 커뮤니티 규정에 맞게 정확히 라벨링되도록 하세요.",
    "steps": [
      {
        "title": "업로드 세부정보에서 시청자 섹션 열기",
        "description": "스튜디오 업로드/수정 양식에서 아래로 스크롤해 시청자 및 연령 제한 섹션으로 이동하세요.",
        "keywords": [
          "연령 제한",
          "18+ 콘텐츠"
        ]
      },
      {
        "title": "성인 시청자 전용 선택",
        "description": "적절한 경우 동영상을 18세 이상 시청자로 제한하는 옵션을 활성화하세요.",
        "keywords": [
          "커뮤니티 규정 준수",
          "연령 필터"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "유료 프로모션 및 스폰서십 공개 라벨 추가",
    "summary": "동영상에 유료 제품 리뷰, 게임 스폰서십, 협찬이 포함된 경우 시청자 투명성이 필요합니다.",
    "steps": [
      {
        "title": "동영상 세부정보에서 고급 옵션 열기",
        "description": "스튜디오에서 동영상 수정 페이지를 열고 더보기 표시를 탭하세요.",
        "keywords": [
          "유료 프로모션",
          "스폰서십"
        ]
      },
      {
        "title": "내 동영상에 유료 프로모션이 포함됨 체크",
        "description": "공개 체크박스를 활성화하면 재생 시작 시 간단한 안내 배너가 표시됩니다.",
        "keywords": [
          "스폰서 공개",
          "투명성"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "조회수, 시청 시간, 구독자 증가 분석 대시보드 이해",
    "summary": "크리에이터 스튜디오 대시보드에서 주요 지표 차트를 통해 채널 성장을 실시간으로 추적하세요.",
    "steps": [
      {
        "title": "크리에이터 스튜디오에서 분석 탭 열기",
        "description": "채널에서 분석 메뉴를 탭해 28일 실적 개요를 확인하세요.",
        "keywords": [
          "채널 분석",
          "시청 시간"
        ]
      },
      {
        "title": "7일, 28일 또는 90일 범위 비교",
        "description": "오른쪽 상단의 날짜 범위 선택기를 사용해 각 업로드가 구독자 급증에 어떤 영향을 주는지 평가하세요.",
        "keywords": [
          "주요 지표",
          "구독자 증가"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "시청자 유지 그래프와 이탈 지점 읽기",
    "summary": "유지 곡선은 시청자가 앞으로 건너뛰거나 다시 보거나 동영상을 떠나는 정확한 초를 보여줍니다.",
    "steps": [
      {
        "title": "분석에서 특정 동영상 선택",
        "description": "분석 > 콘텐츠를 열고 전체 길이 동영상을 선택해 유지 세부정보를 확인하세요.",
        "keywords": [
          "유지 그래프",
          "이탈"
        ]
      },
      {
        "title": "차트에서 피크와 저점 파악",
        "description": "급증 지점을 탭해 가장 많이 다시 본 장면을 확인하고 시청자가 흔히 이탈하는 구간을 개선하세요.",
        "keywords": [
          "피크 순간",
          "콘텐츠 검토"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "시청자 인구 통계 및 활성 시청자 시간 분석",
    "summary": "연령대, 지역, 구독자가 검정튜브에서 가장 활발한 피크 시간을 알아보세요.",
    "steps": [
      {
        "title": "분석에서 시청자 하위 탭 열기",
        "description": "크리에이터 스튜디오 분석 페이지에서 상단 탭을 시청자로 전환하세요.",
        "keywords": [
          "시청자 인구 통계",
          "활성 시간"
        ]
      },
      {
        "title": "시청자 활성 시간 히트맵 검토",
        "description": "\"검정튜브에서 시청자가 온라인인 시간\" 차트에서 가장 진한 보라색 막대를 보고 최적의 업로드 시간을 선택하세요.",
        "keywords": [
          "히트맵",
          "최적의 업로드 일정"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "채널 분석 보고서를 CSV 및 스프레드시트로 내보내기",
    "summary": "스폰서 제안서나 제작팀 아카이브용으로 완전한 동영상 실적 표를 다운로드하세요.",
    "steps": [
      {
        "title": "스튜디오 분석 고급 모드 들어가기",
        "description": "크리에이터 스튜디오에서 분석을 열고 더보기 / 고급 모드를 선택하세요.",
        "keywords": [
          "CSV 내보내기",
          "스폰서 보고서"
        ]
      },
      {
        "title": "오른쪽 상단의 내보내기 아이콘 탭",
        "description": "선택한 날짜 범위에 대한 동영상별 지표 분석을 다운로드하려면 CSV(.csv) 형식을 선택하세요.",
        "keywords": [
          "동영상 지표",
          "보고서 다운로드"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "게임플레이 또는 드로잉 세션을 위한 라이브 스트림 시작",
    "summary": "애니메이션 팬 커뮤니티와 최대 1080p 60FPS로 실시간 소통하세요.",
    "prerequisites": "지난 90일 동안 활성 가이드라인 위반이 없는 인증된 계정.",
    "steps": [
      {
        "title": "만들기(+) 버튼에서 라이브 시작 열기",
        "description": "추가(+) 버튼을 탭하고 라이브 시작을 선택하거나 스튜디오 대시보드에서 스트림 키를 설정하세요.",
        "keywords": [
          "라이브 스트리밍",
          "스트림 키"
        ]
      },
      {
        "title": "제목, 카테고리, 실시간 메시지 프로토콜 소프트웨어 구성",
        "description": "서버 URL과 스트림 키를 오픈 브로드캐스터 소프트웨어 스튜디오에 복사하거나 모바일 카메라를 선택해 즉시 라이브를 시작하세요.",
        "keywords": [
          "오픈 브로드캐스터 소프트웨어 스튜디오",
          "실시간 메시지 프로토콜",
          "60FPS 라이브"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "라이브 스트리밍을 위한 초저지연 구성",
    "summary": "마이크 오디오와 시청자 반응 사이의 지연을 라이브 채팅에서 2초 미만으로 줄이세요.",
    "steps": [
      {
        "title": "스튜디오에서 라이브 제어실 열기",
        "description": "라이브 시작을 누르기 전에 라이브 제어실에서 스트림 설정까지 스크롤하세요.",
        "keywords": [
          "초저지연",
          "라이브 제어실"
        ]
      },
      {
        "title": "초저지연 옵션 선택",
        "description": "실시간 채팅 상호작용을 빠르게 하려면 초저지연을, 4K 화질 선명도를 우선하려면 일반 지연을 선택하세요.",
        "keywords": [
          "빠른 반응",
          "라이브 채팅"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "라이브 스트림 종료 후 자동 VOD 아카이브 관리",
    "summary": "라이브 스트림 녹화본을 VOD 동영상으로 저장해 방송을 놓친 시청자도 주문형으로 시청할 수 있게 하세요.",
    "steps": [
      {
        "title": "방송 후 아카이브를 공개 또는 미등록으로 설정",
        "description": "라이브 제어실에서 방송 후 공개 범위를 미등록으로 설정하세요. 인트로를 다듬은 뒤 공개로 전환할 계획이라면 유용합니다.",
        "keywords": [
          "VOD 아카이브",
          "방송 후"
        ]
      },
      {
        "title": "채팅 재생 처리 기다리기",
        "description": "라이브 채팅 로그는 방송 종료 후 몇 분 안에 VOD 재생과 자동으로 동기화됩니다.",
        "keywords": [
          "채팅 재생",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "잘못된 ContentID 저작권 클레임에 이의 제기",
    "summary": "동영상이 로열티 프리 또는 정식 라이선스 오디오를 사용하는데 부정확한 클레임을 받았다면 스튜디오에서 직접 이의를 제기하세요.",
    "steps": [
      {
        "title": "해당 동영상에서 클레임 세부정보 열기",
        "description": "크리에이터 스튜디오 > 콘텐츠에서 제한 사항 열의 저작권 클레임 배지를 탭하고 세부정보 보기를 선택하세요.",
        "keywords": [
          "ContentID 이의 제기",
          "클레임 항소"
        ]
      },
      {
        "title": "이의 제기 사유 선택 및 라이선스 첨부",
        "description": "\"공식 라이선스를 보유하고 있음\" 또는 \"원본 작품\"을 선택하고 라이선스 증빙 코드를 첨부한 뒤 제출하세요.",
        "keywords": [
          "라이선스 증빙",
          "로열티 프리"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "저작권 경고와 일반 클레임의 차이 이해",
    "summary": "채널이 정식 저작권 삭제 경고(스트라이크)를 받을 경우의 법적 영향과 복구 단계를 이해하세요.",
    "steps": [
      {
        "title": "스튜디오 대시보드에서 경고 패널 확인",
        "description": "크리에이터 스튜디오 대시보드를 열어 활성 경고와 만료일을 확인하세요.",
        "keywords": [
          "저작권 경고",
          "활성 경고"
        ]
      },
      {
        "title": "저작권 학교 이수 또는 철회 요청",
        "description": "경고는 90일 동안 지속되며, 클레임 제공자가 통지를 철회하거나 항소가 받아들여지면 더 빨리 해제될 수 있습니다.",
        "keywords": [
          "90일",
          "클레임 철회"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "검정튜브 로열티 프리 오디오 라이브러리(검정오디오 라이브러리) 사용",
    "summary": "저작권 클레임 걱정 없이 수백 개의 무료 로파이 인스트루멘털, 애니메이션 오케스트라 트랙, 효과음을 다운로드하세요.",
    "steps": [
      {
        "title": "크리에이터 스튜디오에서 오디오 라이브러리 열기",
        "description": "크리에이터 스튜디오를 열고 탐색 메뉴에서 음악 음표 아이콘(오디오 라이브러리)을 선택하세요.",
        "keywords": [
          "검정오디오 라이브러리",
          "로열티 프리"
        ]
      },
      {
        "title": "분위기별 필터링 및 트랙 다운로드",
        "description": "장르, 템포, 분위기로 필터링하고 트랙을 미리 들은 뒤 고품질 WAV 또는 MP3 오디오 파일을 다운로드하세요.",
        "keywords": [
          "애니메이션 로파이",
          "효과음"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "기본 설명 템플릿을 사용해 업로드 속도 높이기",
    "summary": "후원 링크, 장비 크레딧, 표준 해시태그 등 기본 텍스트를 설정해 모든 새 동영상 업로드에 미리 채워지도록 하세요.",
    "steps": [
      {
        "title": "스튜디오 설정 > 업로드 기본값으로 이동",
        "description": "크리에이터 스튜디오 > 설정(톱니바퀴 아이콘)을 열고 업로드 기본값 탭을 선택하세요.",
        "keywords": [
          "업로드 기본값",
          "설명 템플릿"
        ]
      },
      {
        "title": "기본 설명 및 공개 범위 저장",
        "description": "설명 상용구를 입력하고 기본 카테고리와 언어를 선택한 뒤 저장을 탭하세요.",
        "keywords": [
          "기본 해시태그",
          "자동화"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "동영상 재생 중 정보 카드 추가",
    "summary": "이전 에피소드나 관련 재생목록을 언급할 때마다 동영상 오른쪽 상단에 은은하게 떠 있는 링크를 표시하세요.",
    "steps": [
      {
        "title": "스튜디오 동영상 편집기에서 카드 선택",
        "description": "동영상 세부정보 > 편집기 > 정보 카드를 여세요.",
        "keywords": [
          "정보 카드",
          "플로팅 링크"
        ]
      },
      {
        "title": "표시 타임스탬프 및 연결된 콘텐츠 설정",
        "description": "언급하는 정확한 순간으로 재생 헤드를 이동하고 동영상 또는 재생목록을 선택한 뒤 저장하세요.",
        "keywords": [
          "트리거 타임스탬프",
          "동영상 참조"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "채널 홈을 정리하는 채널 섹션 만들기",
    "summary": "애니메이션 MV, 검정쇼츠, 인기 시리즈, 최신 업로드 전용 선반으로 채널 홈페이지를 깔끔하게 정리하세요.",
    "steps": [
      {
        "title": "스튜디오에서 레이아웃 맞춤설정 열기",
        "description": "크리에이터 스튜디오 > 맞춤설정 > 레이아웃 > 추천 섹션으로 이동하세요.",
        "keywords": [
          "섹션",
          "채널 홈"
        ]
      },
      {
        "title": "콘텐츠 선반 추가 및 순서 변경",
        "description": "섹션 추가를 탭하고 카테고리나 재생목록을 선택한 뒤 핸들을 드래그해 행 순서를 변경하세요.",
        "keywords": [
          "행 순서 변경",
          "추천 재생목록"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "동영상 공개 범위 관리: 공개, 미등록, 비공개",
    "summary": "링크 전용 미리보기에 미등록을, 내부 채널 아카이브에 비공개를 언제 사용해야 하는지 알아보세요.",
    "steps": [
      {
        "title": "업로드 또는 수정 시 공개 범위 상태 선택",
        "description": "크리에이터 스튜디오 내부 동영상 세부정보 페이지에서 공개 범위 드롭다운을 여세요.",
        "keywords": [
          "공개",
          "미등록",
          "비공개"
        ]
      },
      {
        "title": "필요에 맞는 공개 범위 적용",
        "description": "검색 노출에는 공개를, 링크 공유 클라이언트 미리보기에는 미등록을, 본인 계정만 볼 수 있게 하려면 비공개를 선택하세요.",
        "keywords": [
          "미등록",
          "클라이언트 미리보기"
        ]
      }
    ]
  },
  "art-komentar-1": {
    "title": "탄막(실시간 플로팅 화면 댓글) 사용 가이드",
    "summary": "탄막를 사용하면 시청자 댓글이 정확한 타임스탬프에 맞춰 동영상 프레임 위로 바로 흘러가 짜릿한 공유 시청 파티 분위기를 만듭니다.",
    "notes": "탄막 댓글은 욕설이나 스팸이 동영상을 가리지 않도록 자동으로 검토됩니다.",
    "steps": [
      {
        "title": "탄막 화면 오버레이 켜기",
        "description": "하단 플레이어 바에서 탄막 말풍선 아이콘을 탭해 플로팅 댓글을 표시하거나 숨기세요.",
        "keywords": [
          "탄막 토글",
          "플로팅 댓글",
          "플레이어 바"
        ]
      },
      {
        "title": "탄막 댓글 보내기",
        "description": "동영상 아래 탄막 입력란에 메시지나 반응을 입력하고 보내기를 탭하세요. 댓글이 해당 타임스탬프에 맞춰 화면을 가로질러 흘러갑니다.",
        "keywords": [
          "탄막 입력",
          "실시간 반응",
          "동영상 타임스탬프"
        ]
      },
      {
        "title": "탄막 밀도 및 속도 맞춤설정",
        "description": "설정 > 탄막 설정으로 이동해 텍스트 불투명도, 스크롤 속도, 최대 표시 행 수를 구성하세요.",
        "keywords": [
          "텍스트 불투명도",
          "스크롤 속도",
          "최대 행 수"
        ]
      }
    ]
  },
  "art-komentar-2": {
    "title": "댓글 검토, 스포일러 태그, 욕설 필터링",
    "summary": "크리에이터는 댓글 섹션을 깨끗하고 환영받는 분위기로 유지하고 원치 않는 애니메이션 스포일러가 없도록 완전히 제어할 수 있습니다.",
    "notes": "시청자는 프로필 설정에서 스포일러 방지 보호를 활성화해 [SPOILER] 태그가 붙은 댓글을 숨길 수도 있습니다.",
    "steps": [
      {
        "title": "크리에이터 커뮤니티 설정 열기",
        "description": "검정크리에이터 스튜디오 > 설정 > 커뮤니티 필터로 이동하세요.",
        "keywords": [
          "검정크리에이터 스튜디오",
          "커뮤니티 필터"
        ]
      },
      {
        "title": "차단 단어 추가",
        "description": "캐릭터 스포일러 키워드나 부적절한 용어를 자동 차단 목록에 추가하세요.",
        "keywords": [
          "차단 단어",
          "스포일러 필터",
          "차단 목록"
        ]
      }
    ]
  },
  "art-komentar-3": {
    "title": "부정적인 댓글, 혐오 발언, 스팸 신고",
    "summary": "검정튜브는 상호 존중을 바탕으로 만들어졌습니다. 사용자는 괴롭힘, 사기, 혐오 발언을 신고해 신속한 검토를 받을 수 있습니다.",
    "notes": "신고자 신원은 엄격히 비공개로 유지되며 신고된 계정에 절대 공개되지 않습니다.",
    "steps": [
      {
        "title": "대상 댓글에서 메뉴 열기",
        "description": "신고하려는 댓글 옆의 세로 세 점 아이콘을 탭하세요.",
        "keywords": [
          "세 점",
          "댓글 메뉴"
        ]
      },
      {
        "title": "신고 사유 선택",
        "description": "침해 카테고리를 선택하세요: 스팸 또는 사기, 혐오 발언, 표시되지 않은 스포일러, 괴롭힘.",
        "keywords": [
          "신고 사유",
          "스팸",
          "혐오 발언"
        ]
      },
      {
        "title": "검토자에게 신고 제출",
        "description": "신고 제출을 탭하세요. 검정튜브 검토자가 24시간 이내에 검토하고 조치합니다.",
        "keywords": [
          "신고 제출",
          "검정팀 검토"
        ]
      }
    ]
  },
  "art-komentar-4": {
    "title": "채널 동영상에 상단 댓글 고정",
    "summary": "크리에이터는 수정 사항, 크레딧 링크, 공지 사항을 위해 중요한 댓글을 스레드 맨 위에 고정할 수 있습니다.",
    "steps": [
      {
        "title": "고정할 댓글 찾기",
        "description": "채널 동영상에서 댓글 스레드를 열고 댓글 옆의 세 점 아이콘을 탭하세요.",
        "keywords": [
          "댓글 고정",
          "상단 댓글"
        ]
      },
      {
        "title": "고정 선택",
        "description": "고정을 확인하세요. 동영상당 한 번에 하나의 댓글만 고정할 수 있습니다.",
        "keywords": [
          "상단 댓글",
          "확인"
        ]
      }
    ]
  },
  "art-komentar-5": {
    "title": "크리에이터 하트 주기 및 시청자에게 답글 달기",
    "summary": "채널 아바타가 포함된 크리에이터 하트 배지를 사용해 훌륭한 시청자 댓글을 강조하세요.",
    "steps": [
      {
        "title": "시청자 댓글 아래 하트 아이콘 탭",
        "description": "채널 소유자로 로그인한 상태에서 좋아요 버튼 옆의 하트 아이콘을 탭하세요.",
        "keywords": [
          "크리에이터 하트",
          "감사 표시"
        ]
      },
      {
        "title": "시청자에게 자동 알림",
        "description": "댓글 작성자는 자신의 댓글이 크리에이터에게 하트를 받았다는 알림을 받습니다.",
        "keywords": [
          "하트 알림",
          "상호작용"
        ]
      }
    ]
  },
  "art-komentar-6": {
    "title": "채널 커뮤니티 탭에서 텍스트, 이미지, GIF 게시물 만들기",
    "summary": "전체 동영상을 업로드하지 않고도 비하인드 스토리 업데이트, 아트워크 스케치, 밈을 구독자와 공유하세요.",
    "steps": [
      {
        "title": "채널에서 커뮤니티 탭 열기",
        "description": "채널을 열고 커뮤니티 탭으로 전환한 뒤 게시물 만들기를 탭하세요.",
        "keywords": [
          "커뮤니티 탭",
          "GIF 게시물"
        ]
      },
      {
        "title": "이미지 또는 GIF 첨부 및 게시",
        "description": "업데이트를 작성하고 최대 5장의 이미지나 애니메이션 GIF를 첨부한 뒤 게시를 탭하세요.",
        "keywords": [
          "커뮤니티 이미지",
          "채널 업데이트"
        ]
      }
    ]
  },
  "art-komentar-7": {
    "title": "커뮤니티 탭에서 텍스트 및 이미지 투표 실행",
    "summary": "다음에 어떤 애니메이션 타이틀을 리뷰해야 할지 실시간 투표로 시청자에게 물어보세요.",
    "steps": [
      {
        "title": "커뮤니티 작성기에서 투표 모드 선택",
        "description": "채널 커뮤니티 탭에서 하단 도구 모음의 투표 아이콘을 탭하세요.",
        "keywords": [
          "커뮤니티 투표",
          "투표"
        ]
      },
      {
        "title": "2~5개 옵션 추가 및 게시",
        "description": "질문과 최대 5개의 선택지(선택 이미지 포함)를 입력한 뒤 게시를 탭하세요.",
        "keywords": [
          "이미지 투표",
          "답변 선택지"
        ]
      }
    ]
  },
  "art-komentar-8": {
    "title": "라이브 채팅에서 슬로우 모드 활성화",
    "summary": "수천 명의 시청자가 동시에 대화할 때 메시지 사이에 쿨다운을 추가해 채팅 도배를 방지하세요.",
    "steps": [
      {
        "title": "라이브 제어실에서 채팅 설정 열기",
        "description": "라이브 스트리밍 또는 프리미어 제어에서 라이브 채팅 패널 안의 톱니바퀴 아이콘을 탭하세요.",
        "keywords": [
          "슬로우 모드",
          "라이브 채팅"
        ]
      },
      {
        "title": "초 단위 쿨다운 간격 선택",
        "description": "슬로우 모드를 켜고 메시지 간격을 5초, 15초, 30초 또는 60초 중에서 선택하세요.",
        "keywords": [
          "메시지 간격",
          "라이브 검토"
        ]
      }
    ]
  },
  "art-komentar-9": {
    "title": "구독자 전용 라이브 채팅 활성화",
    "summary": "채팅을 채널 구독자로 제한해 라이브 대화를 집중되고 스팸 봇으로부터 보호하세요.",
    "steps": [
      {
        "title": "라이브 채팅 참가자 설정 열기",
        "description": "스트림 중 라이브 채팅 상단에서 세 점 메뉴를 탭하세요.",
        "keywords": [
          "구독자 전용",
          "봇 방지"
        ]
      },
      {
        "title": "구독자 전용 모드 및 최소 기간 켜기",
        "description": "구독자 전용을 선택하고 최소 구독 기간(예: 10분 또는 1일)을 설정하세요.",
        "keywords": [
          "구독 요건",
          "관리 채팅"
        ]
      }
    ]
  },
  "art-komentar-10": {
    "title": "라이브 채팅을 감독할 커뮤니티 중재자 지정",
    "summary": "신뢰할 수 있는 커뮤니티 구성원에게 규칙 위반 메시지를 삭제하거나 스패머를 타임아웃할 권한을 부여하세요.",
    "steps": [
      {
        "title": "중재자 목록에 사용자 핸들 추가",
        "description": "크리에이터 스튜디오 > 설정 > 커뮤니티 > 중재자로 이동하세요.",
        "keywords": [
          "채팅 중재자",
          "렌치 아이콘"
        ]
      },
      {
        "title": "일반 또는 관리 중재자 선택",
        "description": "해당 채널 URL이나 @핸들을 붙여넣으세요. 중재자는 라이브 채팅에서 이름 옆에 특별한 파란색 배지를 표시합니다.",
        "keywords": [
          "중재자 배지",
          "타임아웃"
        ]
      }
    ]
  },
  "art-komentar-11": {
    "title": "[SPOILER] 태그 및 에피소드 토론 예절 사용",
    "summary": "최신 에피소드를 아직 보지 못한 시청자를 위해 줄거리 세부정보를 스포일러 태그로 표시해 보호하세요.",
    "steps": [
      {
        "title": "댓글을 [SPOILER] 태그로 시작",
        "description": "최근 애니메이션 또는 만화 줄거리를 작성하기 전에 댓글 시작 부분에 [SPOILER]를 입력하세요.",
        "keywords": [
          "스포일러 태그",
          "커뮤니티 예절"
        ]
      },
      {
        "title": "탭할 때까지 텍스트가 자동으로 흐려짐",
        "description": "댓글이 탭해서 공개하는 오버레이 뒤에 렌더링되어 시청자가 실수로 스포일러를 보지 않게 됩니다.",
        "keywords": [
          "흐림 오버레이",
          "탭해서 공개"
        ]
      }
    ]
  },
  "art-komentar-12": {
    "title": "댓글 및 탄막에서 개인 스포일러 방지 보호 활성화",
    "summary": "진행 중인 애니메이션 시리즈를 따라잡는 동안 스포일러 태그가 있는 댓글과 차단된 키워드를 자동으로 숨기세요.",
    "steps": [
      {
        "title": "개인정보 및 커뮤니티 설정 열기",
        "description": "설정 > 개인정보 및 데이터 > 스포일러 방지 필터로 이동하세요.",
        "keywords": [
          "스포일러 방지",
          "시청자 보호"
        ]
      },
      {
        "title": "스포일러 없는 모드 켜기",
        "description": "스포일러 댓글 숨기기를 켜면 직접 공개하기로 선택하지 않는 한 위험한 댓글이 접힌 상태로 유지됩니다.",
        "keywords": [
          "스포일러 숨기기",
          "접힌 댓글"
        ]
      }
    ]
  },
  "art-komentar-13": {
    "title": "댓글 안에 인터랙티브 타임스탬프 추가",
    "summary": "댓글에 정확한 장면 시간을 링크해 독자가 한 번의 탭으로 해당 순간으로 바로 이동할 수 있게 하세요.",
    "steps": [
      {
        "title": "댓글에 MM:SS 시간 형식 입력",
        "description": "댓글 텍스트 안에 03:45 또는 12:08 같은 타임스탬프를 작성하세요.",
        "keywords": [
          "댓글 타임스탬프",
          "형식 03:45"
        ]
      },
      {
        "title": "게시하면 클릭 가능한 파란색 링크로 변환",
        "description": "검정튜브는 타임스탬프를 동영상 플레이어용 클릭 가능한 파란색 탐색 링크로 변환합니다.",
        "keywords": [
          "파란색 링크",
          "장면으로 이동"
        ]
      }
    ]
  },
  "art-komentar-14": {
    "title": "댓글에서 굵게, 기울임, 취소선 텍스트 서식 지정",
    "summary": "간단한 텍스트 서식 구문을 사용해 애니메이션 리뷰나 대사 인용의 핵심 포인트를 강조하세요.",
    "steps": [
      {
        "title": "서식 기호로 단어 감싸기",
        "description": "텍스트를 별표(*굵게*), 밑줄(_기울임_), 하이픈(-취소선-)으로 감싸세요.",
        "keywords": [
          "텍스트 서식",
          "굵게 기울임"
        ]
      },
      {
        "title": "게시 및 렌더링된 스타일 확인",
        "description": "게시하면 댓글이 적용된 서식과 함께 표시됩니다.",
        "keywords": [
          "댓글 스타일",
          "검토"
        ]
      }
    ]
  },
  "art-komentar-15": {
    "title": "채널에서 사용자 타임아웃 및 숨기기",
    "summary": "방해가 되는 사용자를 숨겨 해당 사용자의 댓글이 더 이상 동영상에 표시되지 않게 함으로써 토론을 평화롭게 유지하세요.",
    "steps": [
      {
        "title": "방해가 되는 댓글에서 세 점 탭",
        "description": "스팸이나 모욕을 보내는 사용자 옆의 옵션을 여세요.",
        "keywords": [
          "사용자 차단",
          "사용자 숨기기"
        ]
      },
      {
        "title": "채널에서 사용자 숨기기 선택",
        "description": "채널에서 사용자 숨기기를 선택하세요. 해당 사용자의 향후 댓글은 동영상에서 다른 시청자에게 보이지 않습니다.",
        "keywords": [
          "채널 숨기기",
          "커뮤니티 안전"
        ]
      }
    ]
  },
  "art-komentar-16": {
    "title": "라이브 채팅 및 댓글에서 타코 마스코트 표정 스티커 보내기",
    "summary": "귀여운 파란색 마스코트 타코의 공식 애니메이션 스티커 12가지 표정을 사용해 열정을 표현하세요.",
    "steps": [
      {
        "title": "메시지 입력란에서 스티커 아이콘 탭",
        "description": "댓글 또는 라이브 채팅 바 안에서 오른쪽의 스티커 아이콘을 탭하세요.",
        "keywords": [
          "타코 스티커",
          "마스코트 표정"
        ]
      },
      {
        "title": "타코 스티커 선택 및 보내기",
        "description": "사랑해요, 신나요, 좋아요, 놀랐어요 같은 표정을 선택해 채팅에 보내세요.",
        "keywords": [
          "타코 치비",
          "라이브 채팅"
        ]
      }
    ]
  },
  "art-komentar-17": {
    "title": "@핸들 태그로 크리에이터나 사용자 멘션",
    "summary": "토론에서 친구나 크리에이터를 태그해 직접 답글 알림을 받게 하세요.",
    "steps": [
      {
        "title": "@ 뒤에 핸들 이름 입력",
        "description": "댓글 또는 답글을 작성하는 동안 @ 뒤에 사용자 이름의 첫 글자들을 입력하세요.",
        "keywords": [
          "멘션",
          "@핸들"
        ]
      },
      {
        "title": "자동완성에서 계정 선택",
        "description": "팝업 목록에서 일치하는 계정을 탭해 멘션 알림이 제대로 연결되게 하세요.",
        "keywords": [
          "자동완성",
          "태그 알림"
        ]
      }
    ]
  },
  "art-komentar-18": {
    "title": "탄막 색상 및 화면 위치(상단/하단) 맞춤설정",
    "summary": "탄막 메시지를 번역 노트나 특별 반응용 고정 상단/하단 자막처럼 스타일링하세요.",
    "steps": [
      {
        "title": "탄막 입력 옆 팔레트 아이콘 탭",
        "description": "플레이어 아래에 탄막 댓글을 입력할 때 색상 팔레트 아이콘을 탭하세요.",
        "keywords": [
          "탄막 색상",
          "텍스트 위치"
        ]
      },
      {
        "title": "색상 및 표시 모드 선택",
        "description": "텍스트 색상(흰색, 청록색, 벚꽃색, 금색)을 선택하고 스크롤, 고정 상단, 고정 하단 모드 중 하나를 선택하세요.",
        "keywords": [
          "청록색",
          "벚꽃색",
          "표시 모드"
        ]
      }
    ]
  },
  "art-komentar-19": {
    "title": "크리에이터 스튜디오에서 검토 대기 중인 댓글 확인",
    "summary": "의심스러운 링크나 민감한 용어가 포함된 댓글은 승인하거나 삭제할 때까지 보류됩니다.",
    "steps": [
      {
        "title": "크리에이터 스튜디오에서 댓글 열기",
        "description": "크리에이터 스튜디오 > 커뮤니티 > 검토 대기 탭으로 이동하세요.",
        "keywords": [
          "검토 대기",
          "검토 대기열"
        ]
      },
      {
        "title": "승인, 삭제 또는 스팸으로 표시",
        "description": "체크 표시를 탭해 댓글을 게시하거나 휴지통 아이콘을 탭해 영구적으로 삭제하세요.",
        "keywords": [
          "댓글 승인",
          "스팸 삭제"
        ]
      }
    ]
  },
  "art-komentar-20": {
    "title": "특정 동영상에서 댓글 활성화 또는 비활성화",
    "summary": "크리에이터는 개별 동영상에서 댓글을 일시 정지하거나 게시 전 승인을 요구할 수 있습니다.",
    "steps": [
      {
        "title": "스튜디오에서 동영상 세부정보 열기",
        "description": "크리에이터 스튜디오 > 콘텐츠에서 대상 동영상을 선택하고 댓글 및 평점을 여세요.",
        "keywords": [
          "댓글 비활성화",
          "엄격한 검토"
        ]
      },
      {
        "title": "댓글 공개 범위 정책 선택",
        "description": "모두 허용, 잠재적으로 부적절한 댓글 보류, 모두 보류, 댓글 비활성화 중에서 선택하세요.",
        "keywords": [
          "모두 보류",
          "동영상 설정"
        ]
      }
    ]
  },
  "art-komentar-21": {
    "title": "댓글을 인기순 또는 최신순으로 정렬",
    "summary": "댓글 정렬을 전환해 인기 토론을 읽거나 최신 실시간 반응을 시간순으로 모니터링하세요.",
    "steps": [
      {
        "title": "댓글 헤더에서 정렬 기준 탭",
        "description": "동영상 플레이어 아래에서 댓글 제목 옆의 정렬 아이콘을 탭하세요.",
        "keywords": [
          "댓글 정렬",
          "인기순 대 최신순"
        ]
      },
      {
        "title": "인기 댓글 또는 최신순 선택",
        "description": "최신순을 선택하면 들어오는 댓글을 역시간순으로 볼 수 있습니다.",
        "keywords": [
          "시간순",
          "인기 토론"
        ]
      }
    ]
  },
  "art-komentar-22": {
    "title": "5~60초 동영상 클립 만들기 및 공유",
    "summary": "재미있는 순간이나 웅장한 애니메이션 장면을 반복 재생 가능한 5~60초 공유 클립으로 만드세요.",
    "steps": [
      {
        "title": "플레이어 아래 가위(클립) 버튼 탭",
        "description": "동영상을 시청하는 동안 제목 아래 작업 행을 스크롤하고 클립 만들기를 탭하세요.",
        "keywords": [
          "클립 만들기",
          "웅장한 순간"
        ]
      },
      {
        "title": "시간 범위 선택, 제목 추가, 공유",
        "description": "5~60초 사이의 길이를 설정하고 클립 제목을 정한 뒤 클립 공유를 탭하세요.",
        "keywords": [
          "클립 링크",
          "60초 범위"
        ]
      }
    ]
  },
  "art-komentar-23": {
    "title": "좋아요와 싫어요가 추천에 미치는 영향",
    "summary": "좋아요와 싫어요 신호는 홈 추천을 조정하는 동시에 크리에이터에게 비공개 피드백을 제공합니다.",
    "steps": [
      {
        "title": "좋아요를 눌러 좋아요 표시한 동영상에 저장",
        "description": "좋아요를 누른 동영상은 라이브러리의 좋아요 표시한 동영상 재생목록에 자동으로 저장됩니다.",
        "keywords": [
          "좋아요 표시한 동영상",
          "좋아요 버튼"
        ]
      },
      {
        "title": "싫어요 수는 비공개로 유지",
        "description": "싫어요 수는 스튜디오에서 크리에이터 평가용으로 비공개로 유지되며 공개적으로는 숨겨집니다.",
        "keywords": [
          "비공개 피드백",
          "싫어요"
        ]
      }
    ]
  },
  "art-komentar-24": {
    "title": "댓글 답글 및 커뮤니티 활동 알림 관리",
    "summary": "구독한 채널의 답글, 멘션, 커뮤니티 투표에 대한 알림을 받을지 선택하세요.",
    "steps": [
      {
        "title": "앱 알림 설정 열기",
        "description": "종 아이콘을 탭한 뒤 알림 페이지에서 톱니바퀴 아이콘을 탭하세요.",
        "keywords": [
          "답글 알림",
          "알림 종"
        ]
      },
      {
        "title": "알림 카테고리 토글",
        "description": "내 댓글에 대한 답글, 멘션, 커뮤니티 게시물을 원하는 대로 켜거나 끄세요.",
        "keywords": [
          "멘션",
          "커뮤니티 게시물"
        ]
      }
    ]
  },
  "art-komentar-25": {
    "title": "라이브 채팅 검토를 위한 사용자 지정 차단 단어 추가",
    "summary": "채널 전체 차단 목록을 사용해 외부 링크, 도박 스팸, 욕설을 자동으로 필터링하세요.",
    "steps": [
      {
        "title": "커뮤니티 설정에서 차단 단어 열기",
        "description": "크리에이터 스튜디오 > 설정 > 커뮤니티 > 자동 필터로 이동하세요.",
        "keywords": [
          "차단 단어",
          "자동 필터"
        ]
      },
      {
        "title": "쉼표로 키워드 구분 및 링크 차단 활성화",
        "description": "쉼표로 구분된 차단 용어를 입력하고 새 댓글에서 URL 차단을 활성화하세요.",
        "keywords": [
          "URL 차단",
          "스팸 방지"
        ]
      }
    ]
  },
  "art-komentar-26": {
    "title": "댓글이 실수로 삭제된 경우 검토 요청",
    "summary": "예의 바른 애니메이션 댓글이 오탐 키워드 매칭으로 인해 보류되었다면 검토를 요청할 수 있습니다.",
    "steps": [
      {
        "title": "댓글 삭제 알림 확인",
        "description": "보류되거나 삭제된 댓글에 대한 시스템 알림을 열고 표시된 부분을 검토하세요.",
        "keywords": [
          "댓글 검토",
          "AI 필터"
        ]
      },
      {
        "title": "커뮤니티 지원에 텍스트 항소 제출",
        "description": "댓글 및 탄막 아래 도움말 센터 문의 양식을 사용해 메시지 일부를 첨부하세요.",
        "keywords": [
          "댓글 항소",
          "도움말 센터"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "내 검정코인 디지털 통화 및 환율 이해",
    "summary": "검정코인은 검정튜브의 공식 디지털 통화이며, 크리에이터 후원 거래 기준으로 1 검정코인 = Rp 1,000(또는 $0.10)로 고정되어 있습니다.",
    "steps": [
      {
        "title": "내 검정코인 지갑 열기",
        "description": "탐색 서랍 또는 사이드바를 열고 내 검정코인을 선택하세요.",
        "keywords": [
          "내 검정코인",
          "환율"
        ]
      },
      {
        "title": "활성 잔액 및 월별 내역 모니터링",
        "description": "지갑 대시보드에서 총 검정코인, 출금 가능 잔액, 검토 중 잔액을 확인하세요.",
        "keywords": [
          "총 검정코인",
          "출금 가능 잔액"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "지갑 페이지에서 검정코인 번들 충전 방법",
    "summary": "선물 보내기와 VIP 채널 구독에 사용할 수 있는 보너스 코인이 포함된 단계별 번들로 검정코인 잔액을 충전하세요.",
    "steps": [
      {
        "title": "지갑에서 코인 구매 탭",
        "description": "내 검정코인 페이지를 열고 코인 구매 버튼을 탭하세요.",
        "keywords": [
          "충전",
          "코인 구매"
        ]
      },
      {
        "title": "코인 번들 및 결제 방법 선택",
        "description": "원하는 번들을 선택하고 QRIS 또는 전자지갑 결제 방법을 선택한 뒤 확인하세요.",
        "keywords": [
          "코인 번들",
          "보너스 검정코인"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "동적 QRIS 코드를 사용한 충전 결제 가이드",
    "summary": "검정튜브의 동적 QRIS 시스템은 인도네시아 은행 앱과 전자지갑과 호환되는 거래별 고유 QR 코드를 생성합니다.",
    "steps": [
      {
        "title": "결제 시 QRIS 선택",
        "description": "충전 결제 모달에서 QRIS를 선택해 정확한 결제 금액이 포함된 동적 QR 코드를 생성하세요.",
        "keywords": [
          "동적 QRIS",
          "QR 스캔"
        ]
      },
      {
        "title": "만료 전에 QR 이미지 스캔 또는 저장",
        "description": "표시된 결제 카운트다운 안에 모바일 뱅킹 또는 전자지갑 앱으로 QR 코드를 스캔하세요.",
        "keywords": [
          "모바일 뱅킹",
          "결제 창"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "GoPay 디지털 지갑을 사용한 충전 방법",
    "summary": "안드로이드 휴대폰에 연결된 GoPay 계정을 사용해 검정코인 충전을 빠르게 완료하세요.",
    "steps": [
      {
        "title": "결제 방법에서 GoPay 선택",
        "description": "검정코인 결제 화면에서 GoPay를 선택하고 결제 계속을 탭하세요.",
        "keywords": [
          "GoPay",
          "즉시 결제"
        ]
      },
      {
        "title": "Gojek PIN으로 승인",
        "description": "청구 내역을 확인하고 거래 상태가 완료됨으로 업데이트될 때까지 GoPay PIN을 입력하세요.",
        "keywords": [
          "GoPay PIN",
          "청구 확인"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "DANA 디지털 지갑을 사용한 충전 방법",
    "summary": "DANA 잔액이나 DANA에 연결된 은행 카드를 사용해 숨겨진 수수료 없이 검정코인 번들을 구매하세요.",
    "steps": [
      {
        "title": "DANA 결제 방법 선택",
        "description": "내 검정코인 결제 선택기에서 DANA를 탭하세요.",
        "keywords": [
          "DANA",
          "결제"
        ]
      },
      {
        "title": "전화번호 및 DANA PIN 확인",
        "description": "DANA 결제 페이지로 안전하게 리디렉션되는 안내를 따라 PIN을 확인하면 즉시 코인을 받을 수 있습니다.",
        "keywords": [
          "DANA PIN",
          "즉시 코인"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "OVO 디지털 지갑을 사용한 충전 방법",
    "summary": "OVO에 등록된 전화번호를 통해 OVO 푸시 알림 승인으로 검정코인 번들을 결제하세요.",
    "steps": [
      {
        "title": "OVO 선택 및 등록된 전화번호 입력",
        "description": "결제 화면에서 OVO를 선택하고 OVO 계정에 연결된 휴대폰 번호를 입력하세요.",
        "keywords": [
          "OVO",
          "푸시 알림"
        ]
      },
      {
        "title": "60초 이내에 OVO 앱에서 결제 승인",
        "description": "휴대폰으로 들어오는 OVO 푸시 알림을 열고 60초 타이머가 만료되기 전에 결제를 탭하세요.",
        "keywords": [
          "OVO 확인",
          "60초"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "ShopeePay 및 LinkAja를 사용한 충전 방법",
    "summary": "지갑에서 바로 ShopeePay 또는 LinkAja 잔액을 사용해 좋아하는 애니메이션 크리에이터를 원활하게 후원하세요.",
    "steps": [
      {
        "title": "ShopeePay 또는 LinkAja 로고 선택",
        "description": "검정코인 충전 양식에서 ShopeePay 또는 LinkAja를 탭하고 지금 결제를 누르세요.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "연결된 지갑 앱에서 결제 완료",
        "description": "전자지갑 보안 PIN을 입력하고 검정튜브로 돌아가 업데이트된 잔액을 확인하세요.",
        "keywords": [
          "보안 PIN",
          "잔액 업데이트"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "라이브 스트림 중 애니메이션 선물 및 후원 스티커 보내기",
    "summary": "라이브 방송 중 애니메이션 크리에이터에게 애니메이션 검정코인 선물로 직접 감사를 표현하세요.",
    "steps": [
      {
        "title": "라이브 채팅에서 선물 상자 아이콘 탭",
        "description": "라이브 스트림이나 프리미어를 시청하는 동안 라이브 채팅 입력란 옆의 선물 아이콘을 탭하세요.",
        "keywords": [
          "애니메이션 선물",
          "라이브 채팅"
        ]
      },
      {
        "title": "선물 선택 및 보내기 확인",
        "description": "검정코인 단위의 선물 등급을 선택하고 보내기를 탭하세요. 시청 중인 모든 사람에게 특별한 애니메이션이 화면에 재생됩니다.",
        "keywords": [
          "선물 보내기",
          "크리에이터 후원"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "동영상 및 라이브에서 강조된 슈퍼 탄막 메시지 보내기",
    "summary": "슈퍼 탄막는 질문이나 응원 메시지를 생생한 강조 배경과 함께 채팅 맨 위에 고정합니다.",
    "steps": [
      {
        "title": "후원 메뉴에서 강조 메시지 선택",
        "description": "라이브 채팅 바에서 검정코인 아이콘을 탭하고 슈퍼 탄막 / 강조 메시지를 선택하세요.",
        "keywords": [
          "슈퍼 탄막",
          "강조 메시지"
        ]
      },
      {
        "title": "메시지 작성, 색상 등급 선택 및 보내기",
        "description": "검정코인 등급이 높을수록 강조 메시지가 채팅 맨 위에 더 오래 고정됩니다.",
        "keywords": [
          "색상 등급",
          "메시지 고정"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "VIP 채널 멤버십 구독",
    "summary": "월간 멤버십을 통해 멤버 전용 동영상, 이름 옆 충성도 배지, 독점 크리에이터 스티커 팩을 잠금 해제하세요.",
    "steps": [
      {
        "title": "채널 페이지에서 가입 버튼 탭",
        "description": "좋아하는 크리에이터의 채널을 방문하고 구독 버튼 옆의 가입을 탭하세요.",
        "keywords": [
          "VIP 멤버십",
          "가입 버튼"
        ]
      },
      {
        "title": "VIP 등급 선택 및 검정코인으로 확인",
        "description": "각 등급의 혜택을 검토하고 검정코인 잔액으로 월간 결제를 확인하세요.",
        "keywords": [
          "VIP 등급",
          "멤버 전용 동영상"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "검정튜브 크리에이터 수익 창출 자격 요건",
    "summary": "검정코인 수익 창출을 활성화하는 데 필요한 구독자 임계값, 시청 시간 목표, 정책 요건을 알아보세요.",
    "steps": [
      {
        "title": "1,000명 구독자 및 시청 시간 임계값 충족",
        "description": "90일 안에 최소 1,000명의 구독자와 4,000시간의 일반 시청 시간 또는 300만 회의 검정쇼츠 조회수를 달성하세요.",
        "keywords": [
          "수익 창출 요건",
          "4,000 시청 시간"
        ]
      },
      {
        "title": "스튜디오 수익 탭에서 검토 신청",
        "description": "2FA를 활성화하고 활성 정책 위반이 없는 상태를 유지한 뒤 스튜디오 수익 창출 탭에서 지금 신청을 탭하세요.",
        "keywords": [
          "수익 창출 검토",
          "크리에이터 스튜디오"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "출금 가능 잔액과 검토 중 잔액 설명",
    "summary": "새로 받은 선물이나 로열티가 출금 가능 잔액으로 이동하기 전에 왜 일시적으로 검토 중으로 표시되는지 이해하세요.",
    "steps": [
      {
        "title": "내 검정코인에서 잔액 내역 확인",
        "description": "두 가지 주요 잔액 카드를 확인하세요: 출금 가능 검정코인과 검토 중 검정코인.",
        "keywords": [
          "검토 중",
          "보안 심사"
        ]
      },
      {
        "title": "72시간 보안 심사 기간 기다리기",
        "description": "새 크리에이터 수익은 출금 가능 잔액으로 정산되기 전에 1~3영업일 동안 부정행위 방지 검증을 거칩니다.",
        "keywords": [
          "로열티 검증",
          "출금 준비 완료"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "검정코인 잔액을 현지 은행 계좌로 출금",
    "summary": "검정코인 크리에이터 수익을 1영업일 이내에 은행 계좌로 직접 현금화하세요.",
    "prerequisites": "출금 가능 잔액은 최소 지급 임계값을 충족하고 KYC 본인 확인이 완료되었습니다.",
    "steps": [
      {
        "title": "내 검정코인에서 출금 탭",
        "description": "내 검정코인을 열고 출금 버튼을 탭하세요.",
        "keywords": [
          "출금",
          "현금화"
        ]
      },
      {
        "title": "코인 금액 및 수취 은행 계좌 입력",
        "description": "은행(BCA, Mandiri, BRI, BNI 등)을 선택하고 본인 명의로 등록된 계좌를 입력한 뒤 확인하세요.",
        "keywords": [
          "은행 계좌",
          "지급 정산"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "검정코인 잔액을 인증된 전자지갑으로 출금",
    "summary": "은행 송금 외에도 크리에이터는 수익을 GoPay, DANA, OVO로 직접 현금화할 수 있습니다.",
    "steps": [
      {
        "title": "출금 양식에서 전자지갑 선택",
        "description": "내 검정코인 출금 화면에서 지급 방법을 전자지갑으로 전환하세요.",
        "keywords": [
          "전자지갑 지급",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "계정 소유자 전화번호 확인",
        "description": "전자지갑 계정이 완전히 인증/업그레이드되었는지 확인해 지급 한도가 거부되지 않도록 하세요.",
        "keywords": [
          "인증된 지갑",
          "전화번호"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "첫 지급 전 크리에이터 본인 확인(KYC)",
    "summary": "본인 확인은 승인되지 않은 출금으로부터 크리에이터 수익을 보호하고 금융 규정을 준수합니다.",
    "steps": [
      {
        "title": "지갑 설정에서 KYC 양식 열기",
        "description": "내 검정코인 > 크리에이터 본인 확인으로 이동하세요.",
        "keywords": [
          "크리에이터 KYC",
          "자금 보안"
        ]
      },
      {
        "title": "명확한 정부 발급 신분증 업로드",
        "description": "밝은 조명에서 신분증이나 여권을 촬영하고 빠른 셀카 확인을 함께 진행하세요. 검토는 24시간 이내에 완료됩니다.",
        "keywords": [
          "신분증 확인",
          "셀카 확인"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "월별 거래 내역 및 공식 영수증 보기",
    "summary": "월별로 들어오고 나가는 모든 검정코인 활동을 추적하고 주문 번호가 포함된 디지털 영수증을 여세요.",
    "steps": [
      {
        "title": "월별 검정코인 요약에서 월 선택",
        "description": "내 검정코인 페이지에서 월 선택기나 모든 월 보기를 탭해 전체 장부를 확인하세요.",
        "keywords": [
          "월별 내역",
          "수입 필터"
        ]
      },
      {
        "title": "거래 행을 눌러 송장 보기",
        "description": "거래 행을 누르면 주문 ID와 상태가 모두 포함된 공식 거래 송장 모달이 열립니다.",
        "keywords": [
          "공식 송장",
          "주문 번호"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "보류 중인 검정코인 구매 또는 누락된 잔액 해결하기",
    "summary": "은행이나 전자지갑에서 출금되었는데 검정코인 잔액이 아직 업데이트되지 않았다면, 다음 동기화 확인을 따라 하세요.",
    "steps": [
      {
        "title": "5분 기다린 뒤 지갑 페이지 새로고침",
        "description": "내 검정코인을 다시 열고 거래 내역에 주문 번호가 나타나는지 확인하세요.",
        "keywords": [
          "누락된 잔액",
          "보류 중인 주문"
        ]
      },
      {
        "title": "결제 영수증과 함께 지원팀에 문의",
        "description": "15분이 지나도 코인이 도착하지 않으면 도움말 센터를 통해 주문 번호와 결제 스크린샷을 제출하세요.",
        "keywords": [
          "결제 영수증",
          "결제 지원"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "환불 정책 및 무단 거래 분쟁",
    "summary": "어떤 코인 구매가 환불 대상인지, 무단 계정 청구를 신고하는 방법을 알아보세요.",
    "steps": [
      {
        "title": "코인이 사용되지 않았는지 확인",
        "description": "코인 잔액이 그대로 유지된 경우 구매 후 48시간 이내에 환불 요청을 제출할 수 있습니다.",
        "keywords": [
          "검정코인 환불",
          "48시간"
        ]
      },
      {
        "title": "도움말 센터에서 환불 티켓 제출",
        "description": "거래 ID와 사유를 포함해 주시면 결제팀에서 환불 가능 여부를 검토합니다.",
        "keywords": [
          "거래 ID",
          "결제팀"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "최소 출금 금액, 정산 수수료, 출금 세금 이해하기",
    "summary": "출금을 시작하기 전에 최소 출금 금액과 투명한 정산 또는 은행 수수료 내역을 확인하세요.",
    "steps": [
      {
        "title": "출금 확인 전 요약 확인",
        "description": "출금 양식은 확인 전에 총액, 정산 수수료, 순수령액을 명확히 구분해 보여줍니다.",
        "keywords": [
          "최소 출금 금액",
          "정산 수수료"
        ]
      },
      {
        "title": "50 검정코인 최소 기준 충족",
        "description": "출금 확인을 활성화하려면 출금 가능 잔액이 최소 50 검정코인(Rp 50,000 / $5.00) 이상이어야 합니다.",
        "keywords": [
          "50 검정코인",
          "순수령액"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "내 검정코인 전용 거래 보안 PIN 활성화",
    "summary": "고액 선물 전송, 코인 구매, 크리에이터 출금 전에 6자리 PIN 입력을 요구하도록 추가하세요.",
    "steps": [
      {
        "title": "지갑 보안 설정 열기",
        "description": "내 검정코인에서 톱니바퀴 아이콘을 누르고 지갑 PIN 설정을 선택하세요.",
        "keywords": [
          "지갑 PIN",
          "거래 보안"
        ]
      },
      {
        "title": "고유한 6자리 PIN 설정",
        "description": "생일처럼 쉽게 추측할 수 없는 6자리 조합을 선택해 잔액을 보호하세요.",
        "keywords": [
          "6자리 PIN",
          "잔액 보호"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "광고 수익 배분 및 팬 후원 분배 이해하기",
    "summary": "검정튜브는 동영상 광고, VIP 멤버십, 검정코인 선물 전반에 걸쳐 크리에이터에게 경쟁력 있는 수익 배분을 제공합니다.",
    "steps": [
      {
        "title": "스튜디오에서 수익 배분 비율 확인",
        "description": "크리에이터 스튜디오 > 수익을 열어 각 수익화 방식의 정확한 순수익 배분 비율을 확인하세요.",
        "keywords": [
          "수익 배분",
          "광고 로열티"
        ]
      },
      {
        "title": "일일 수익 추정치 모니터링",
        "description": "예상 로열티는 24시간마다 업데이트되며 매월 말에 깔끔하게 정산됩니다.",
        "keywords": [
          "월별 정산",
          "순수익"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "커뮤니티 스토어에서 독점 애니메이션 스티커 팩 구매 및 전송",
    "summary": "검정코인을 사용해 한정판 애니메이션 스티커 번들을 잠금 해제하고 검정튜브 댓글과 실시간 채팅에서 사용하세요.",
    "steps": [
      {
        "title": "스티커 선택기에서 스티커 카탈로그 열기",
        "description": "댓글에서 스티커 아이콘을 누르고 장바구니(+) 버튼을 눌러 프리미엄 팩을 둘러보세요.",
        "keywords": [
          "독점 스티커",
          "커뮤니티 스토어"
        ]
      },
      {
        "title": "검정코인으로 교환하고 팩 다운로드",
        "description": "좋아하는 스티커 팩을 선택하고 검정코인 구매를 확인한 뒤 영구적으로 사용을 시작하세요.",
        "keywords": [
          "스티커 번들",
          "코인 교환"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "활성 VIP 멤버십 관리 및 자동 갱신 취소",
    "summary": "모든 활성 채널 멤버십을 검토하고 다음 달 자동 갱신을 언제든지 위약금 없이 끌 수 있습니다.",
    "steps": [
      {
        "title": "지갑에서 VIP 멤버십 열기",
        "description": "내 검정코인 > 활성 멤버십으로 이동하거나 프로필의 멤버십 탭을 여세요.",
        "keywords": [
          "멤버십 관리",
          "자동 갱신"
        ]
      },
      {
        "title": "갱신 취소 선택",
        "description": "채널을 누르고 자동 갱신 비활성화를 선택하세요. VIP 혜택은 현재 결제 주기가 끝날 때까지 유지됩니다.",
        "keywords": [
          "VIP 취소",
          "결제 주기"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "지갑 표시 통화 IDR와 USD 간 전환",
    "summary": "예상 검정코인 법정화폐 환산액은 앱 언어와 통화 설정에 따라 자동으로 조정됩니다.",
    "steps": [
      {
        "title": "내 검정코인에서 환율 정보 확인",
        "description": "내 검정코인 헤더의 정보(i) 아이콘을 눌러 코인당 Rp 1,000 및 $0.10의 고정 환산액을 확인하세요.",
        "keywords": [
          "IDR USD 환산",
          "고정 환율"
        ]
      },
      {
        "title": "설정에서 언어 또는 통화 설정 변경",
        "description": "설정 > 표시 및 언어에서 영어와 인도네시아어 간에 전환해 기본 표시 통화를 업데이트하세요.",
        "keywords": [
          "통화 형식",
          "지역 설정"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "시즌 이벤트 보상 및 검정코인 보너스 바우처 받기",
    "summary": "검정콘 커뮤니티 이벤트나 크리에이터 경품의 공식 프로모션 코드를 교환해 보너스 검정코인을 받으세요.",
    "steps": [
      {
        "title": "내 검정코인에서 코드 교환 열기",
        "description": "내 검정코인을 아래로 스크롤하고 바우처 코드 교환을 누르세요.",
        "keywords": [
          "바우처 코드",
          "이벤트 보너스"
        ]
      },
      {
        "title": "공식 프로모션 코드 입력 및 받기",
        "description": "시즌 이벤트 기간이 끝나기 전에 대문자 프로모션 코드를 정확히 입력하세요.",
        "keywords": [
          "검정콘",
          "보너스 받기"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "무료 검정코인 생성기 사기 및 피싱 링크 식별하기",
    "summary": "무료 검정코인을 약속하는 타사 사이트에 비밀번호나 OTP 코드를 절대 입력하지 않아 계정을 보호하세요.",
    "steps": [
      {
        "title": "생성기 사이트와 의심스러운 DM 주의",
        "description": "검정팀은 로그인 정보나 인증 보증금을 요구하는 외부 웹사이트를 통해 검정코인을 배포하지 않습니다.",
        "keywords": [
          "피싱 방지",
          "코인 사기"
        ]
      },
      {
        "title": "사기 계정을 보안팀에 신고",
        "description": "코인 생성기를 홍보하는 스팸 댓글을 즉시 신고하고, 의심스러운 링크를 열었다면 비밀번호를 변경하세요.",
        "keywords": [
          "피싱 신고",
          "지갑 보안"
        ]
      }
    ]
  },
  "art-koleksi-1": {
    "title": "새 애니메이션 재생목록 만들기 및 동영상 추가 방법",
    "summary": "오프닝 테마, 좋아하는 에피소드, 애니메이션 튜토리얼을 깔끔한 테마별 재생목록으로 정리하세요.",
    "steps": [
      {
        "title": "플레이어나 동영상 카드에서 저장 누르기",
        "description": "플레이어 아래 또는 동영상 카드의 점 세 개 메뉴 안에 있는 저장 / 재생목록에 추가 아이콘을 선택하세요.",
        "keywords": [
          "재생목록 만들기",
          "동영상 저장"
        ]
      },
      {
        "title": "+ 새 재생목록을 누르고 제목 입력",
        "description": "재생목록 이름을 입력하고 공개 범위(공개, 미등록, 비공개)를 선택한 뒤 만들기를 누르세요.",
        "keywords": [
          "새 재생목록",
          "재생목록 공개 범위"
        ]
      }
    ]
  },
  "art-koleksi-2": {
    "title": "재생목록 동영상 순서 변경 및 맞춤 커버 썸네일 설정",
    "summary": "에피소드를 순서대로 정렬하거나 가장 좋은 동영상 프레임을 재생목록 커버 썸네일로 설정하세요.",
    "steps": [
      {
        "title": "라이브러리에서 재생목록 세부정보 열기",
        "description": "사이드바에서 재생목록으로 이동해 편집할 재생목록을 여세요.",
        "keywords": [
          "동영상 순서",
          "재생목록 세부정보"
        ]
      },
      {
        "title": "동영상 옆 핸들을 드래그해 순서 변경",
        "description": "항목 옆의 두 줄 핸들을 길게 눌러 드래그해 순서를 변경하거나, 점 세 개 메뉴에서 재생목록 썸네일로 설정을 선택하세요.",
        "keywords": [
          "드래그 앤 드롭",
          "재생목록 썸네일"
        ]
      }
    ]
  },
  "art-koleksi-3": {
    "title": "친구를 초대해 협업 재생목록 함께 관리하기",
    "summary": "협업 재생목록을 사용하면 여러 사용자가 같은 공유 목록에 뮤직비디오나 애니메이션 추천을 추가할 수 있습니다.",
    "steps": [
      {
        "title": "재생목록 편집 설정을 열고 협업 활성화",
        "description": "재생목록의 연필 아이콘을 누르고 공동 작업자를 여세요.",
        "keywords": [
          "협업 재생목록",
          "친구 초대"
        ]
      },
      {
        "title": "공동 작업자 초대 링크 공유",
        "description": "공동 작업자가 동영상을 추가할 수 있음 옵션을 켜고 초대 링크를 복사해 친구에게 보내세요.",
        "keywords": [
          "초대 링크",
          "공동 작업자"
        ]
      }
    ]
  },
  "art-koleksi-4": {
    "title": "나중에 볼 동영상을 보관용으로 저장하기",
    "summary": "홈에서 흥미로운 동영상을 나중에 볼 목록에 빠르게 북마크해 바쁠 때 놓치지 마세요.",
    "steps": [
      {
        "title": "시계 아이콘 또는 점 세 개 메뉴 누르기",
        "description": "동영상 카드의 점 세 개 메뉴를 열고 나중에 볼 동영상에 저장을 선택하세요.",
        "keywords": [
          "나중에 볼 동영상",
          "저장 대기열"
        ]
      },
      {
        "title": "시청한 동영상 지우기",
        "description": "나중에 볼 동영상을 열고 시청한 동영상 제거를 선택해 대기열을 깔끔하게 유지하세요.",
        "keywords": [
          "시청한 동영상 제거",
          "시청 대기열"
        ]
      }
    ]
  },
  "art-koleksi-5": {
    "title": "중단한 지점부터 자동으로 재생 이어보기",
    "summary": "검정튜브는 마지막 재생 타임스탬프를 기억해 다시 열면 중단한 지점부터 바로 이어서 재생합니다.",
    "steps": [
      {
        "title": "동영상 썸네일의 진행 표시줄 확인",
        "description": "일부 시청한 동영상은 썸네일 하단 가장자리에 청록색 진행 표시줄이 표시됩니다.",
        "keywords": [
          "재생 이어보기",
          "마지막 위치"
        ]
      },
      {
        "title": "동영상을 눌러 자동으로 이어보기",
        "description": "홈이나 기록에서 동영상을 다시 열어 저장된 타임스탬프부터 즉시 이어서 보세요.",
        "keywords": [
          "진행 표시줄",
          "이어보기"
        ]
      }
    ]
  },
  "art-koleksi-6": {
    "title": "좋아요 표시한 동영상 목록 관리 및 카테고리별 필터링",
    "summary": "좋아요를 누른 모든 애니메이션 MV, OST, 리뷰를 하나의 정리된 라이브러리 페이지에서 다시 보세요.",
    "steps": [
      {
        "title": "라이브러리에서 좋아요 표시한 동영상 열기",
        "description": "사이드바나 내비게이션 드로어에서 좋아요 표시한 동영상을 누르세요.",
        "keywords": [
          "좋아요 표시한 동영상",
          "라이브러리"
        ]
      },
      {
        "title": "순서대로 모두 재생 또는 셔플",
        "description": "모두 재생 또는 셔플을 눌러 즐겨찾기를 연속으로 재생하세요.",
        "keywords": [
          "모두 재생",
          "셔플"
        ]
      }
    ]
  },
  "art-koleksi-7": {
    "title": "긴 여행을 위해 재생목록 전체를 오프라인으로 다운로드",
    "summary": "비행기나 기차를 타기 전에 한 번의 탭으로 에피소드 재생목록 전체를 다운로드해 시간을 절약하세요.",
    "steps": [
      {
        "title": "다운로드할 재생목록 열기",
        "description": "오프라인으로 저장할 수 있는 동영상이 포함된 재생목록 세부 페이지를 여세요.",
        "keywords": [
          "재생목록 다운로드",
          "여행"
        ]
      },
      {
        "title": "재생목록 헤더에서 다운로드 누르기",
        "description": "재생목록 상단의 아래쪽 화살표 아이콘을 누르고 원하는 화질을 선택하세요.",
        "keywords": [
          "오프라인 화질",
          "일괄 다운로드"
        ]
      }
    ]
  },
  "art-koleksi-8": {
    "title": "오프라인 다운로드를 Wi-Fi 전용으로 제한",
    "summary": "다운로드를 Wi-Fi 네트워크로만 제한해 큰 에피소드 다운로드가 셀룰러 데이터를 소진하지 않도록 하세요.",
    "steps": [
      {
        "title": "앱 다운로드 설정 열기",
        "description": "프로필 > 다운로드로 이동해 오른쪽 상단의 톱니바퀴 아이콘을 누르세요.",
        "keywords": [
          "Wi-Fi 전용",
          "다운로드 설정"
        ]
      },
      {
        "title": "Wi-Fi 전용 다운로드 활성화",
        "description": "Wi-Fi 전용 다운로드를 켜면 셀룰러 데이터 사용 시 대기열이 자동으로 일시 중지됩니다.",
        "keywords": [
          "자동 일시 중지",
          "데이터 절약"
        ]
      }
    ]
  },
  "art-koleksi-9": {
    "title": "취향에 맞춘 스마트 다운로드 사용",
    "summary": "스마트 다운로드는 Wi-Fi로 충전 중일 때 다음 에피소드나 맞춤 추천을 자동으로 저장합니다.",
    "steps": [
      {
        "title": "다운로드에서 스마트 다운로드 활성화",
        "description": "다운로드 > 설정을 열고 스마트 다운로드를 켜세요.",
        "keywords": [
          "스마트 다운로드",
          "자동"
        ]
      },
      {
        "title": "최대 저장 공간 한도 설정",
        "description": "저장 공간 한도(예: 2GB 또는 5GB)를 설정해 기기 저장 공간이 예기치 않게 가득 차지 않도록 하세요.",
        "keywords": [
          "저장 공간 한도",
          "기기 저장 공간"
        ]
      }
    ]
  },
  "art-koleksi-10": {
    "title": "30일 후 오프라인 동영상 라이선스 갱신",
    "summary": "오프라인으로 저장한 동영상은 라이선스 유효성을 확인하기 위해 30일마다 짧은 인터넷 확인이 필요합니다.",
    "steps": [
      {
        "title": "활성 인터넷 연결에 연결",
        "description": "휴대폰을 Wi-Fi나 모바일 데이터에 몇 초간 연결하고 검정튜브를 실행하세요.",
        "keywords": [
          "오프라인 라이선스",
          "30일"
        ]
      },
      {
        "title": "자동 갱신을 위해 다운로드 열기",
        "description": "다운로드 목록이 오프라인 재생 인증서를 자동으로 새로 고쳐 30일을 더 연장합니다.",
        "keywords": [
          "인증서 갱신",
          "다운로드"
        ]
      }
    ]
  },
  "art-koleksi-11": {
    "title": "특정 다운로드 동영상 삭제 또는 오프라인 저장 공간 확보",
    "summary": "이미 다 본 다운로드 동영상을 제거해 안드로이드 저장 공간을 확보하세요.",
    "steps": [
      {
        "title": "다운로드 페이지 열기",
        "description": "프로필 > 다운로드로 이동해 저장된 각 동영상의 파일 크기를 확인하세요.",
        "keywords": [
          "다운로드 삭제",
          "저장 공간 확보"
        ]
      },
      {
        "title": "점 세 개를 누르고 다운로드에서 제거 선택",
        "description": "다운로드 설정에서 모든 다운로드 삭제를 눌러 저장된 파일을 한 번에 모두 지울 수도 있습니다.",
        "keywords": [
          "파일 크기",
          "모두 삭제"
        ]
      }
    ]
  },
  "art-koleksi-12": {
    "title": "오프라인 다운로드용 표준 화질과 HD 화질 선택",
    "summary": "동영상을 오프라인으로 저장하기 전에 다운로드 파일 크기와 사용 가능한 기기 저장 공간의 균형을 맞추세요.",
    "steps": [
      {
        "title": "다운로드 화질 설정 열기",
        "description": "다운로드 > 설정 > 다운로드 화질로 이동하세요.",
        "keywords": [
          "다운로드 화질",
          "480p 대 720p"
        ]
      },
      {
        "title": "매번 묻기 또는 기본 화질 설정 선택",
        "description": "작은 파일에는 480p(에피소드당 약 120MB)를, 선명한 HD 재생에는 720p/1080p를 선택하세요.",
        "keywords": [
          "작은 크기",
          "매번 묻기"
        ]
      }
    ]
  },
  "art-koleksi-13": {
    "title": "구독 채널 및 출시 알림 종 관리",
    "summary": "팔로우하는 애니메이션 채널을 관리하고 새 업로드 시 즉시 종 알림을 보낼 채널을 선택하세요.",
    "steps": [
      {
        "title": "구독을 열고 모두 누르기",
        "description": "구독을 열고 채널 행 오른쪽 상단의 모두 또는 관리를 누르세요.",
        "keywords": [
          "구독",
          "종 알림"
        ]
      },
      {
        "title": "종 아이콘에서 모두, 맞춤, 없음 중 선택",
        "description": "각 채널 옆의 종 아이콘을 눌러 즉시 업로드 알림을 맞춤 설정하세요.",
        "keywords": [
          "모든 알림",
          "채널 관리"
        ]
      }
    ]
  },
  "art-koleksi-14": {
    "title": "구독 피드를 긴 동영상, 쇼츠, 라이브로 필터링",
    "summary": "구독의 필터 칩을 사용해 짧은 클립과 섞이지 않고 전체 에피소드에 집중하세요.",
    "steps": [
      {
        "title": "구독 페이지 열기",
        "description": "메인 내비게이션에서 구독을 누르세요.",
        "keywords": [
          "구독 필터",
          "긴 동영상"
        ]
      },
      {
        "title": "동영상 피드 위의 필터 칩 누르기",
        "description": "오늘, 이어보기, 시청하지 않음, 라이브, 게시물 중 선택하세요.",
        "keywords": [
          "시청하지 않음",
          "필터 칩"
        ]
      }
    ]
  },
  "art-koleksi-15": {
    "title": "전체 삭제 없이 시청 기록에서 동영상 하나만 제거",
    "summary": "실수로 클릭한 동영상을 제거해 홈의 애니메이션 추천에 영향을 주지 않도록 하세요.",
    "steps": [
      {
        "title": "시청 기록 열기",
        "description": "프로필이나 사이드바를 열고 기록을 선택하세요.",
        "keywords": [
          "기록 제거",
          "단일 항목"
        ]
      },
      {
        "title": "점 세 개를 누르고 시청 기록에서 제거 선택",
        "description": "동영상이 기록에서 즉시 제거되고 향후 추천에서도 제외됩니다.",
        "keywords": [
          "깔끔한 추천",
          "점 세 개 메뉴"
        ]
      }
    ]
  },
  "art-koleksi-16": {
    "title": "시청 휴식 알림 활성화",
    "summary": "심야 애니메이션 마라톤 중 선택한 간격마다 자동으로 휴식 알림을 받아 눈을 보호하세요.",
    "steps": [
      {
        "title": "프로필에서 시청 시간 설정 열기",
        "description": "설정 > 표시 및 앱 > 휴식 알림으로 이동하세요.",
        "keywords": [
          "시청 휴식",
          "눈 건강"
        ]
      },
      {
        "title": "휴식 알림 빈도 설정",
        "description": "30분, 60분, 90분 중 선택하세요. 재생이 부드럽게 일시 중지되며 휴식 알림이 표시됩니다.",
        "keywords": [
          "휴식 간격",
          "건강한 마라톤"
        ]
      }
    ]
  },
  "art-koleksi-17": {
    "title": "취침 시간 알림 예약",
    "summary": "취침 시작 및 종료 시간을 설정해 검정튜브가 늦은 밤 시청을 마무리하도록 알려주게 하세요.",
    "steps": [
      {
        "title": "취침 시간 알림 설정 열기",
        "description": "설정 > 표시 및 앱 > 취침 시간 알림으로 이동하세요.",
        "keywords": [
          "취침 시간 알림",
          "수면 일정"
        ]
      },
      {
        "title": "시작 시간 설정 및 동영상이 끝날 때까지 대기",
        "description": "수면 시간을 입력하고 알림을 표시하기 전에 동영상이 끝날 때까지 대기를 활성화하세요.",
        "keywords": [
          "끝날 때까지 대기",
          "취침 시간"
        ]
      }
    ]
  },
  "art-koleksi-18": {
    "title": "동영상 하나를 여러 재생목록에 한 번에 추가",
    "summary": "하나의 대화상자에서 동영상 하나를 좋아하는 음악과 애니메이션 참조 목록에 동시에 지정하세요.",
    "steps": [
      {
        "title": "재생목록에 저장 대화상자 열기",
        "description": "플레이어 아래의 저장 또는 동영상 카드 메뉴에서 저장을 누르세요.",
        "keywords": [
          "다중 재생목록",
          "체크박스"
        ]
      },
      {
        "title": "모든 대상 재생목록 체크",
        "description": "원하는 모든 재생목록 옆의 체크박스를 선택한 뒤 모달을 닫으세요.",
        "keywords": [
          "재생목록 선택",
          "빠른 저장"
        ]
      }
    ]
  },
  "art-koleksi-19": {
    "title": "긴 시청 기록 안에서 특정 동영상 검색",
    "summary": "수백 개의 항목을 직접 스크롤하지 않고 몇 주 전에 본 동영상을 찾으세요.",
    "steps": [
      {
        "title": "기록을 열고 시청 기록 검색 표시줄 누르기",
        "description": "기록으로 이동해 상단의 시청 기록 검색을 누르세요.",
        "keywords": [
          "기록 검색",
          "날짜 필터"
        ]
      },
      {
        "title": "애니메이션 제목 또는 크리에이터 키워드 입력",
        "description": "목록이 동적으로 필터링되어 일치하는 이전 동영상을 보여줍니다.",
        "keywords": [
          "기록 키워드",
          "동영상 찾기"
        ]
      }
    ]
  },
  "art-koleksi-20": {
    "title": "공개 재생목록을 커뮤니티 및 소셜 미디어에 공유",
    "summary": "엄선한 최고의 애니메이션 오프닝 테마 목록을 하나의 깔끔한 재생목록 링크로 친구와 공유하세요.",
    "steps": [
      {
        "title": "재생목록 공개 범위를 공개 또는 미등록으로 설정",
        "description": "재생목록을 열고 비공개로 설정되어 있지 않은지 확인해 다른 사람이 볼 수 있게 하세요.",
        "keywords": [
          "재생목록 공유",
          "공개"
        ]
      },
      {
        "title": "재생목록 헤더에서 공유 누르기",
        "description": "공유 아이콘을 누르고 링크를 복사하거나 메시지 앱으로 직접 보내세요.",
        "keywords": [
          "링크 복사",
          "애니메이션 큐레이션"
        ]
      }
    ]
  },
  "art-koleksi-21": {
    "title": "다른 크리에이터의 재생목록을 내 라이브러리에 저장",
    "summary": "다른 채널의 엄선 재생목록을 팔로우하면 새 에피소드가 자동으로 라이브러리에 나타납니다.",
    "steps": [
      {
        "title": "크리에이터 채널에서 재생목록 열기",
        "description": "채널 페이지에서 재생목록 탭을 선택하고 원하는 재생목록을 여세요.",
        "keywords": [
          "외부 재생목록 저장",
          "라이브러리"
        ]
      },
      {
        "title": "추가(+) 라이브러리에 저장 누르기",
        "description": "재생목록 저장을 눌러 라이브러리 메뉴에서 계속 접근할 수 있게 하세요.",
        "keywords": [
          "라이브러리",
          "자동 업데이트"
        ]
      }
    ]
  },
  "art-koleksi-22": {
    "title": "0%에서 멈추거나 일시 중지된 오프라인 다운로드 수정",
    "summary": "연결이 활성 상태인데도 다운로드 대기열이 멈추면 대기열을 새로 고치고 기기 저장 공간과 Wi-Fi 설정을 확인하세요.",
    "steps": [
      {
        "title": "Wi-Fi 전용 설정 및 여유 저장 공간 확인",
        "description": "Wi-Fi 전용 옵션이 셀룰러 다운로드를 차단하고 있지 않은지 확인하고 최소 500MB의 여유 공간이 있는지 확인하세요.",
        "keywords": [
          "멈춘 대기열",
          "다운로드 0%"
        ]
      },
      {
        "title": "다운로드 대기열 일시 중지 및 다시 시작",
        "description": "다운로드에서 멈춘 항목을 누르고 일시 중지 후 다시 시작을 선택하거나, 제거한 뒤 다시 다운로드하세요.",
        "keywords": [
          "일시 중지 및 다시 시작",
          "다시 다운로드"
        ]
      }
    ]
  },
  "art-koleksi-23": {
    "title": "시청 시간 카드를 사용해 시청 활동 추적",
    "summary": "프로필 메뉴에서 바로 일일 및 주간 총 시청 시간 지표를 확인하세요.",
    "steps": [
      {
        "title": "프로필 탭에서 시청 시간 열기",
        "description": "프로필 탭을 열고 시청 시간을 선택하세요.",
        "keywords": [
          "시청 시간",
          "일일 통계"
        ]
      },
      {
        "title": "최근 7일 차트 검토",
        "description": "일일 평균 시청 분을 확인하고 같은 화면에서 휴식 알림을 조정하세요.",
        "keywords": [
          "주간 차트",
          "시간 관리"
        ]
      }
    ]
  },
  "art-koleksi-24": {
    "title": "완전히 오프라인일 때 로컬 다운로드에 빠르게 접근",
    "summary": "기기에 네트워크 연결이 전혀 없어도 빠른 바로가기를 사용해 다운로드 페이지에 도달하세요.",
    "steps": [
      {
        "title": "오프라인 상태에서 검정튜브 열기",
        "description": "연결이 끊기면 앱에 오프라인 배너와 다운로드로 바로 이동하는 바로가기 버튼이 표시됩니다.",
        "keywords": [
          "비행기 모드",
          "오프라인 바로가기"
        ]
      },
      {
        "title": "다운로드 열기 누르기",
        "description": "저장된 동영상을 선택해 HD 화질과 로컬 자막으로 즉시 재생하세요.",
        "keywords": [
          "오프라인 재생",
          "로컬 자막"
        ]
      }
    ]
  },
  "art-keamanan-1": {
    "title": "OTP를 이용한 2단계 인증(2FA) 활성화 방법",
    "summary": "2단계 인증은 새 기기에서 로그인할 때마다 OTP 코드를 요구해 무단 접근으로부터 검정튜브 계정을 보호합니다.",
    "prerequisites": "인증 앱(구글 인증기 / 마이크로소프트 인증기) 또는 활성화된 휴대폰 번호.",
    "notes": "기기에 접근할 수 없게 될 경우를 대비해 비상 백업 코드를 안전한 곳에 보관하세요.",
    "steps": [
      {
        "title": "개인정보 보호 및 보안 메뉴 열기",
        "description": "설정 > 계정 보안 > 2단계 인증으로 이동하세요.",
        "keywords": [
          "설정",
          "계정 보안",
          "2단계 인증"
        ]
      },
      {
        "title": "인증 앱 연결",
        "description": "비밀 QR 코드를 스캔하거나 설정 키를 인증 앱에 입력하세요.",
        "keywords": [
          "비밀 QR 코드",
          "구글 인증기"
        ]
      },
      {
        "title": "첫 6자리 코드 확인",
        "description": "인증 앱에 표시된 6자리 코드를 입력해 계정 보호 활성화를 확인하세요.",
        "keywords": [
          "6자리 OTP",
          "활성화 확인"
        ]
      }
    ]
  },
  "art-keamanan-2": {
    "title": "시청 기록, 검색 기록, 재생목록 공개 범위 관리",
    "summary": "검정튜브는 개인 애니메이션 시청 활동을 비공개로 유지할 수 있도록 탐색 기록 데이터를 완전히 제어할 수 있게 합니다.",
    "notes": "시청 기록을 지우면 홈 피드의 맞춤 동영상 추천이 초기화됩니다.",
    "steps": [
      {
        "title": "기록 설정 열기",
        "description": "프로필에서 시청 기록을 열고 오른쪽 상단의 옵션 버튼을 누르세요.",
        "keywords": [
          "시청 기록",
          "옵션"
        ]
      },
      {
        "title": "기록 일시 중지 또는 지우기",
        "description": "기록 없이 시청하려면 시청 기록 일시 중지를, 시청 로그를 지우려면 모든 기록 지우기를 선택하세요.",
        "keywords": [
          "기록 일시 중지",
          "모든 기록 지우기"
        ]
      }
    ]
  },
  "art-keamanan-3": {
    "title": "안드로이드 기기 권한 관리(카메라, 마이크, 저장 공간)",
    "summary": "검정튜브는 최소 권한 원칙을 준수하며, 특정 사용자 기능에 엄격히 필요한 권한만 요청합니다.",
    "notes": "선택 권한은 언제든지 취소할 수 있으며, 검정튜브의 핵심 애니메이션 동영상 재생에는 영향을 주지 않습니다.",
    "steps": [
      {
        "title": "앱 권한 설정 열기",
        "description": "검정튜브 안의 설정 > 앱 권한으로 이동하거나, 안드로이드 시스템 설정 > 앱 > 검정튜브 > 권한을 여세요.",
        "keywords": [
          "앱 권한",
          "시스템 설정"
        ]
      },
      {
        "title": "카메라 및 마이크 접근 관리",
        "description": "카메라와 마이크 권한은 크리에이터 스튜디오에서 업로드 녹화, 프로필 사진 촬영, 음성 검색을 사용할 때만 필요합니다.",
        "keywords": [
          "카메라 권한",
          "마이크 권한",
          "크리에이터 스튜디오"
        ]
      },
      {
        "title": "미디어 및 저장 공간 접근 관리",
        "description": "저장 공간 접근은 오프라인 다운로드를 저장하고 사용자가 요청한 캡처를 내보낼 때만 사용됩니다.",
        "keywords": [
          "저장 공간 권한",
          "오프라인 다운로드"
        ]
      }
    ]
  },
  "art-keamanan-4": {
    "title": "다른 기기의 활성 로그인 세션 모니터링 및 종료",
    "summary": "현재 계정에 로그인된 모든 휴대폰, 태블릿, 브라우저를 확인하고 낯선 기기는 즉시 취소하세요.",
    "steps": [
      {
        "title": "설정에서 활성 세션 목록 열기",
        "description": "설정 > 계정 및 보안으로 이동해 기기 및 활성 세션 패널까지 스크롤하세요.",
        "keywords": [
          "활성 세션",
          "낯선 기기"
        ]
      },
      {
        "title": "인식할 수 없는 기기에서 로그아웃 누르기",
        "description": "의심스러운 기기 옆의 로그아웃/제거 아이콘을 누른 뒤 계정 비밀번호를 즉시 업데이트하세요.",
        "keywords": [
          "세션 종료",
          "비밀번호 변경"
        ]
      }
    ]
  },
  "art-keamanan-5": {
    "title": "휴대폰을 분실했을 때 2FA 백업 코드 사용",
    "summary": "인증 기기가 분실되거나 고장나도 일회용 8자리 백업 복구 코드를 입력해 계정에 로그인하세요.",
    "steps": [
      {
        "title": "OTP 화면에서 다른 방법 시도 선택",
        "description": "6자리 2FA 코드 입력이 요청되면 비상 백업 코드 사용 링크를 누르세요.",
        "keywords": [
          "백업 코드",
          "분실한 OTP"
        ]
      },
      {
        "title": "저장한 백업 코드 중 하나 입력",
        "description": "사용하지 않은 백업 코드를 입력한 뒤 보안 설정 안에서 즉시 새 코드 세트를 생성하세요.",
        "keywords": [
          "비상 코드",
          "새 코드 생성"
        ]
      }
    ]
  },
  "art-keamanan-6": {
    "title": "시청 중 시크릿 모드 켜기",
    "summary": "시청 기록, 검색 기록, 추천 프로필에 흔적을 남기지 않고 동영상을 탐색하고 시청하세요.",
    "steps": [
      {
        "title": "계정 메뉴 또는 프로필 탭 열기",
        "description": "프로필 아바타를 누르고 시크릿 모드 켜기를 선택하세요.",
        "keywords": [
          "시크릿 모드",
          "비공개 탐색"
        ]
      },
      {
        "title": "완료되면 시크릿 모드 끄기",
        "description": "활성 상태인 동안에는 상단 표시줄에 시크릿 모자 아이콘이 계속 표시됩니다. 언제든지 눌러 비공개 세션을 종료하세요.",
        "keywords": [
          "기록 흔적 없음",
          "비공개 세션"
        ]
      }
    ]
  },
  "art-keamanan-7": {
    "title": "구독, 좋아요 표시한 동영상, 저장한 재생목록 공개 범위 설정",
    "summary": "구독 채널과 좋아하는 재생목록을 숨겨 나만 볼 수 있게 하세요.",
    "steps": [
      {
        "title": "설정에서 개인정보 보호 및 데이터 열기",
        "description": "설정 > 개인정보 보호 및 데이터로 이동해 공개 표시 토글을 찾으세요.",
        "keywords": [
          "구독 공개 범위",
          "비공개 재생목록"
        ]
      },
      {
        "title": "내 목록 비공개 유지 토글 활성화",
        "description": "모든 구독 비공개 유지, 좋아요 표시한 동영상 비공개 유지, 저장한 재생목록 비공개 유지를 켜세요.",
        "keywords": [
          "개인정보 보호 토글",
          "목록 숨기기"
        ]
      }
    ]
  },
  "art-keamanan-8": {
    "title": "가족 시청을 위한 제한 모드 활성화",
    "summary": "자녀나 가족과 기기를 공유할 때 성숙한 주제, 강렬한 폭력, 민감한 댓글을 필터링하세요.",
    "steps": [
      {
        "title": "설정 > 개인정보 보호 및 데이터로 이동",
        "description": "설정을 열고 제한 모드 옵션을 찾으세요.",
        "keywords": [
          "제한 모드",
          "가족 안전"
        ]
      },
      {
        "title": "제한 모드를 켜고 PIN으로 잠그기",
        "description": "제한 모드 스위치를 켜세요. 기기에 이 설정을 잠가 가볍게 비활성화할 수 없게 할 수도 있습니다.",
        "keywords": [
          "콘텐츠 필터",
          "PIN 잠금"
        ]
      }
    ]
  },
  "art-keamanan-9": {
    "title": "음성 검색 전용 마이크 권한 관리",
    "summary": "검정튜브는 음성 검색 마이크 버튼을 누를 때만 마이크를 활성화하며 백그라운드에서 오디오를 절대 녹음하지 않습니다.",
    "steps": [
      {
        "title": "요청 시 마이크 권한 허용",
        "description": "검색창의 마이크 아이콘을 처음 누르면 안드로이드 권한 프롬프트에서 \"앱을 사용하는 동안\"을 선택하세요.",
        "keywords": [
          "마이크 권한",
          "음성 검색"
        ]
      },
      {
        "title": "언제든지 권한 검토 또는 취소",
        "description": "이전에 거부했다면 프롬프트에서 앱 설정 열기를 누르거나 설정 > 개인정보 보호를 통해 이동하세요.",
        "keywords": [
          "권한 취소",
          "안드로이드 권한"
        ]
      }
    ]
  },
  "art-keamanan-10": {
    "title": "광범위한 저장 공간 권한 없이 안드로이드 사진 선택기 사용",
    "summary": "프로필 아바타나 스크린샷 첨부 파일을 선택할 때 검정튜브는 안드로이드 내장 사진 선택기를 사용하므로 앱은 선택한 이미지에만 접근합니다.",
    "steps": [
      {
        "title": "프로필 또는 도움말 센터에서 이미지 업로드 누르기",
        "description": "편집 중 프로필 아바타를 누르거나 지원 티켓의 스크린샷 업로드 상자를 누르세요.",
        "keywords": [
          "사진 선택기",
          "미디어 개인정보 보호"
        ]
      },
      {
        "title": "안드로이드 시스템 선택기에서 이미지 선택",
        "description": "전체 갤러리에 대한 접근 권한을 부여하지 않고 선택한 사진만 앱과 공유됩니다.",
        "keywords": [
          "최소 권한",
          "갤러리 보안"
        ]
      }
    ]
  },
  "art-keamanan-11": {
    "title": "알 수 없는 위치나 기기에서의 로그인 알림 처리",
    "summary": "인식할 수 없는 기기에서의 로그인에 대한 보안 알림을 받으면 즉시 취해야 할 비상 조치입니다.",
    "steps": [
      {
        "title": "보안 알림 이메일에서 본인이 아님 클릭",
        "description": "검정팀 보안 알림 이메일을 열고 내 계정 보안을 누르세요.",
        "keywords": [
          "의심스러운 로그인",
          "계정 보안"
        ]
      },
      {
        "title": "모든 세션을 취소하고 비밀번호 변경 후 2FA 확인",
        "description": "새 비밀번호를 설정하고 설정에서 모든 활성 기기 세션을 종료한 뒤 인증 앱 설정을 검토하세요.",
        "keywords": [
          "세션 취소",
          "2FA 확인"
        ]
      }
    ]
  },
  "art-keamanan-12": {
    "title": "채널 사칭 또는 크리에이터 신원 도용 신고",
    "summary": "시청자를 속이기 위해 채널 이름, 아바타, 업로드를 사용하는 것처럼 가장하는 가짜 계정을 신고하세요.",
    "steps": [
      {
        "title": "사칭 채널을 열고 점 세 개 누르기",
        "description": "사칭자의 채널 프로필로 이동해 사용자 신고를 선택하세요.",
        "keywords": [
          "사칭",
          "가짜 계정"
        ]
      },
      {
        "title": "사칭 선택 및 원본 채널 URL 포함",
        "description": "공식 채널 URL을 포함해 주시면 운영자가 소유권을 확인하고 가짜 계정에 조치할 수 있습니다.",
        "keywords": [
          "소유권 확인",
          "사칭 신고"
        ]
      }
    ]
  },
  "art-keamanan-13": {
    "title": "개인정보 침해 또는 신상 공개에 대한 동영상 삭제 요청",
    "summary": "누군가의 동영상이 동의 없이 민감한 개인 정보(집 주소, 전화번호, 얼굴)를 노출하면 개인정보 삭제 요청을 제출하세요.",
    "steps": [
      {
        "title": "동영상 URL과 위반 타임스탬프 기록",
        "description": "동영상 링크와 개인정보가 나타나는 정확한 타임스탬프 범위를 복사하세요.",
        "keywords": [
          "신상 공개 방지",
          "개인정보 침해"
        ]
      },
      {
        "title": "도움말 센터를 통해 개인정보 신고 제출",
        "description": "문의하기 양식에서 보안 및 개인정보 보호를 선택하고 블러 처리하거나 삭제해야 할 구간을 지정하세요.",
        "keywords": [
          "개인정보 제거",
          "개인정보 신고"
        ]
      }
    ]
  },
  "art-keamanan-14": {
    "title": "검정팀 보안에서 보낸 진짜 공식 이메일 확인",
    "summary": "링크를 클릭하기 전에 비밀번호 재설정 메시지나 계정 알림이 정말 검정튜브 공식 도메인에서 온 것인지 확인하세요.",
    "steps": [
      {
        "title": "전체 발신자 주소와 SPF/DKIM 인증 확인",
        "description": "공식 검정튜브 이메일은 항상 인증된 도메인에서 발송되며 비밀번호를 절대 묻지 않습니다.",
        "keywords": [
          "이메일 진위",
          "공식 도메인"
        ]
      },
      {
        "title": "확실하지 않을 때 인앱 보안 센터 확인",
        "description": "의심스러운 링크를 클릭하지 말고 앱 안에서 직접 설정을 열어 계정 상태를 확인하세요.",
        "keywords": [
          "피싱 방지",
          "계정 상태"
        ]
      }
    ]
  },
  "art-keamanan-15": {
    "title": "선택적 지역 위치 설정 관리",
    "summary": "위치 권한은 엄격히 선택 사항이며, 지역 트렌드 탐색과 현지 결제 수단을 활성화한 경우에만 사용됩니다.",
    "steps": [
      {
        "title": "권한 설정에서 위치 요청 검토",
        "description": "설정 > 개인정보 보호 및 데이터 > 앱 권한으로 이동해 위치 상태를 확인하세요.",
        "keywords": [
          "위치 권한",
          "지역 트렌드"
        ]
      },
      {
        "title": "GPS 없이 콘텐츠 지역을 수동으로 선택",
        "description": "기기의 GPS 접근 권한을 부여하지 않고도 설정에서 콘텐츠 지역을 언제든지 수동으로 선택할 수 있습니다.",
        "keywords": [
          "수동 지역",
          "GPS 불필요"
        ]
      }
    ]
  },
  "art-keamanan-16": {
    "title": "로컬 기기 저장 공간 관리(LocalStorage 및 IndexedDB)",
    "summary": "기기에 로컬로 저장되는 데이터가 무엇인지, 완전한 개인정보 보호를 위해 언제든지 지우는 방법을 알아보세요.",
    "steps": [
      {
        "title": "로컬에 저장되는 데이터 이해",
        "description": "로컬 저장 공간에는 테마 설정, 재생 이어보기 타임스탬프, 프로필 캐시가 있어 앱이 오프라인에서도 빠르게 열립니다.",
        "keywords": [
          "IndexedDB",
          "로컬 데이터"
        ]
      },
      {
        "title": "설정에서 로컬 탐색 데이터 지우기",
        "description": "설정 > 저장 공간 및 데이터를 열고 로컬 데이터 지우기를 선택해 WebView/브라우저 세션 저장 공간을 초기화하세요.",
        "keywords": [
          "데이터 지우기",
          "WebView"
        ]
      }
    ]
  },
  "art-keamanan-17": {
    "title": "자녀 보호 기능으로 아이 보호",
    "summary": "제한 모드, 기록 일시 중지, PIN 잠금을 결합해 아이 친화적인 애니메이션 시청을 안전하게 유지하세요.",
    "steps": [
      {
        "title": "제한 모드 및 기기 잠금 활성화",
        "description": "설정 > 개인정보 보호 및 데이터로 이동해 제한 모드를 활성화하고 기기 인증으로 잠그세요.",
        "keywords": [
          "자녀 보호",
          "아이 친화적"
        ]
      },
      {
        "title": "자동 재생 비활성화 및 일일 화면 시간 제한 설정",
        "description": "자동 재생을 끄고 30분마다 휴식 알림을 설정해 일일 화면 시간을 관리하세요.",
        "keywords": [
          "화면 시간",
          "일일 제한"
        ]
      }
    ]
  },
  "art-keamanan-18": {
    "title": "시청 기록 기반 맞춤 광고 비활성화",
    "summary": "홍보 추천이 개인 검색 또는 시청 기록에 의존하지 않도록 개인정보 보호 설정을 구성하세요.",
    "steps": [
      {
        "title": "설정 > 개인정보 보호 및 데이터 열기",
        "description": "개인정보 보호 및 데이터 페이지에서 맞춤 설정 및 분석 섹션까지 스크롤하세요.",
        "keywords": [
          "광고 맞춤 설정",
          "데이터 개인정보 보호"
        ]
      },
      {
        "title": "홍보 맞춤 설정 끄기",
        "description": "스위치를 꺼서 관심사 추적 없이 일반적인 홍보만 받으세요.",
        "keywords": [
          "추적 비활성화",
          "개인정보 보호"
        ]
      }
    ]
  },
  "art-keamanan-19": {
    "title": "크리에이터 동영상 설명의 외부 링크 안전성 평가",
    "summary": "설명이나 댓글에서 잠재적으로 위험한 외부 링크를 누르면 검정튜브가 중간 경고 화면을 보여줍니다.",
    "steps": [
      {
        "title": "링크 확인 화면에서 대상 도메인 검사",
        "description": "외부 URL을 누르면 검정튜브 리디렉션 프롬프트에 표시된 전체 대상 도메인을 확인하세요.",
        "keywords": [
          "외부 링크",
          "경고 대화상자"
        ]
      },
      {
        "title": "도메인이 낯설거나 공식 사이트를 모방하면 취소",
        "description": "대상 도메인이 유사한 철자나 의심스러운 도메인 확장자를 사용하면 검정튜브로 돌아가기를 누르세요.",
        "keywords": [
          "멀웨어 예방",
          "스푸핑 URL"
        ]
      }
    ]
  },
  "art-keamanan-20": {
    "title": "최근 30일 계정 보안 활동 로그 검토",
    "summary": "지난 한 달간의 비밀번호 변경, 이메일 링크 업데이트, 민감한 로그인 이벤트를 감사하세요.",
    "steps": [
      {
        "title": "설정 > 계정 및 보안으로 이동",
        "description": "계정 및 보안 탭 아래의 최근 보안 활동을 여세요.",
        "keywords": [
          "보안 로그",
          "계정 감사"
        ]
      },
      {
        "title": "타임스탬프, 기기 유형, 작업 확인",
        "description": "기록된 모든 보안 이벤트가 본인의 작업과 일치하는지 확인하세요.",
        "keywords": [
          "보안 이벤트",
          "로그인 기록"
        ]
      }
    ]
  },
  "art-keamanan-21": {
    "title": "공식 저작권 삭제 통지(DMCA 삭제 요청) 제출",
    "summary": "권리자는 원본 동영상 작품이 무단으로 전체 재업로드된 경우 공식 삭제 통지를 제출할 수 있습니다.",
    "steps": [
      {
        "title": "원본 소유권 증빙 준비",
        "description": "원본 동영상 URL, 침해 재업로드 URL, 저작권 증빙 문서를 기록하세요.",
        "keywords": [
          "DMCA 삭제 요청",
          "저작권"
        ]
      },
      {
        "title": "저작권 침해 양식 제출",
        "description": "동영상에서 신고 > 내 권리 침해 > 저작권 문제를 사용해 법무팀이 검토할 수 있게 하세요.",
        "keywords": [
          "법무팀",
          "재업로드"
        ]
      }
    ]
  },
  "art-keamanan-22": {
    "title": "크리에이터 계정을 탈취로부터 보호",
    "summary": "구독자가 많고 활성 검정코인 잔액이 있는 채널을 위한 고급 보안 체크리스트를 따르세요.",
    "steps": [
      {
        "title": "SMS 대신 앱 기반 2FA 요구",
        "description": "인증 앱은 SIM 교체 공격에 SMS OTP보다 훨씬 강합니다.",
        "keywords": [
          "탈취 방지",
          "인증 앱"
        ]
      },
      {
        "title": "스튜디오 관리용 전용 이메일 별도 사용",
        "description": "채널 페이지의 공개 비즈니스 문의 이메일로 기본 로그인 이메일을 절대 기재하지 마세요.",
        "keywords": [
          "비즈니스 이메일",
          "크리에이터 보안"
        ]
      }
    ]
  },
  "art-keamanan-23": {
    "title": "검색 기록 자동 및 수동 지우기",
    "summary": "검정튜브 검색창에 입력했던 이전 키워드 제안을 제거하세요.",
    "steps": [
      {
        "title": "검색창을 눌러 최근 쿼리 보기",
        "description": "화면 상단의 검색 상자를 누르고 최근 키워드를 길게 눌러 개별적으로 제거하세요.",
        "keywords": [
          "검색 기록",
          "키워드 제거"
        ]
      },
      {
        "title": "설정에서 모든 검색 기록 지우기",
        "description": "설정 > 개인정보 보호 및 데이터로 이동해 검색 기록 지우기를 눌러 전체 로그를 즉시 지우세요.",
        "keywords": [
          "검색 지우기",
          "검색 로그"
        ]
      }
    ]
  },
  "art-keamanan-24": {
    "title": "검정튜브의 데이터 암호화 및 연결 보안 이해",
    "summary": "모든 인증 트래픽, 검정코인 거래, 지원 메시지는 최신 TLS 프로토콜로 암호화됩니다.",
    "steps": [
      {
        "title": "암호화된 로그인 및 결제 세션",
        "description": "비밀번호 자격 증명은 평문으로 절대 저장되지 않으며 모든 토큰 교환은 암호화된 채널에서 이루어집니다.",
        "keywords": [
          "TLS 암호화",
          "비밀번호 해싱"
        ]
      },
      {
        "title": "앱 버전을 최신 상태로 유지",
        "description": "최신 보안 인증서 갱신과 시스템 패치를 받으려면 검정튜브를 최신 상태로 유지하세요.",
        "keywords": [
          "보안 패치",
          "최신 버전"
        ]
      }
    ]
  },
  "art-keamanan-25": {
    "title": "안드로이드 앱 알림 및 시스템 알림 채널 관리",
    "summary": "안드로이드 13 이상에서 POST_NOTIFICATIONS를 구성해 나에게 중요한 알림 채널만 받으세요.",
    "steps": [
      {
        "title": "검정튜브용 안드로이드 알림 설정 열기",
        "description": "기기 설정 > 앱 > 검정튜브 > 알림을 여세요.",
        "keywords": [
          "안드로이드 알림",
          "알림 채널"
        ]
      },
      {
        "title": "불필요한 채널 끄기",
        "description": "구독 업로드, 댓글 답글, 보안 알림 같은 채널을 개별적으로 전환하세요.",
        "keywords": [
          "알림 카테고리",
          "안드로이드 13 이상"
        ]
      }
    ]
  },
  "art-keamanan-26": {
    "title": "기술적 보안 취약점 신고(책임 있는 공개)",
    "summary": "개인정보 허점이나 보안 버그를 발견한 보안 연구원이나 사용자는 검정팀에 책임 있게 신고할 수 있습니다.",
    "steps": [
      {
        "title": "재현 단계를 안전하게 문서화",
        "description": "다른 사용자의 데이터에 접근하거나 변경하지 않고, 과도한 부하 테스트를 실행하지 않고 기술적 조사 결과를 기록하세요.",
        "keywords": [
          "버그 바운티",
          "보안 취약점"
        ]
      },
      {
        "title": "보안 및 개인정보 보호 아래에서 신고 제출",
        "description": "도움말 센터 > 문의하기를 통해 전체 세부 정보를 보내 보안팀이 신속히 조사할 수 있게 하세요.",
        "keywords": [
          "보안팀",
          "책임 있는 공개"
        ]
      }
    ]
  },
  "art-cari-1": {
    "title": "특정 키워드로 애니메이션 제목, OST, 크리에이터 찾기 팁",
    "summary": "검정튜브 스마트 검색창을 사용해 노래 제목, 캐릭터 이름, 성우, 크리에이터 채널로 동영상을 찾으세요.",
    "steps": [
      {
        "title": "상단 헤더에서 돋보기 누르기",
        "description": "검정튜브 검색창에 애니메이션 제목이나 크리에이터 이름을 입력하고 즉시 제안에서 선택하세요.",
        "keywords": [
          "검정튜브 검색",
          "키워드"
        ]
      },
      {
        "title": "정확한 구문 일치를 위해 따옴표 사용",
        "description": "구문을 큰따옴표로 감싸면(예: \"오프닝 60FPS\") 정확한 단어 순서를 찾을 수 있습니다.",
        "keywords": [
          "정확한 구문",
          "검색 연산자"
        ]
      }
    ]
  },
  "art-cari-2": {
    "title": "영어와 인도네시아어로 음성 검색 사용",
    "summary": "내장 안드로이드 음성 인식을 통해 제목을 말해 좋아하는 애니메이션 동영상을 핸즈프리로 찾으세요.",
    "prerequisites": "마이크 권한이 허용되고 Google 음성 인식이 활성화됨.",
    "steps": [
      {
        "title": "검색창 옆 마이크 아이콘 누르기",
        "description": "마이크 아이콘을 눌러 타코의 청취 표시기를 실행하세요.",
        "keywords": [
          "음성 검색",
          "마이크 아이콘"
        ]
      },
      {
        "title": "키워드를 명확하게 말하기",
        "description": "애니메이션 제목이나 크리에이터 이름을 소리 내어 말하세요. 실시간 전사가 검색 결과를 자동으로 채웁니다.",
        "keywords": [
          "음성 전사",
          "실시간"
        ]
      }
    ]
  },
  "art-cari-3": {
    "title": "검색 결과를 카테고리, 길이, 60FPS 화질로 필터링",
    "summary": "검색 결과를 전체 길이 동영상, 쇼츠 클립, 인증된 60FPS 및 4K 업로드로 좁히세요.",
    "steps": [
      {
        "title": "검색 결과에서 필터 패널 열기",
        "description": "검색을 실행한 뒤 검색창 아래의 필터를 누르세요.",
        "keywords": [
          "검색 필터",
          "60FPS"
        ]
      },
      {
        "title": "결합 기준 적용",
        "description": "업로드 날짜(이번 주/이번 달), 유형(동영상/채널/재생목록), HD/60FPS 배지를 선택하세요.",
        "keywords": [
          "업로드 날짜",
          "필터 기준"
        ]
      }
    ]
  },
  "art-cari-4": {
    "title": "@핸들 검색으로 채널 직접 찾기",
    "summary": "@ 뒤에 크리에이터 핸들을 입력하면 공식 채널 카드가 맨 위에 바로 표시됩니다.",
    "steps": [
      {
        "title": "@로 검색 시작",
        "description": "검색창에 예를 들어 @kuroteam 또는 @creator_name을 입력하세요.",
        "keywords": [
          "@핸들 검색",
          "공식 채널"
        ]
      },
      {
        "title": "맨 위의 채널 카드 누르기",
        "description": "구독자 수와 구독 버튼이 있는 일치하는 채널 카드가 맨 먼저 나타납니다.",
        "keywords": [
          "채널 카드",
          "상위 결과"
        ]
      }
    ]
  },
  "art-cari-5": {
    "title": "커뮤니티 인기 #해시태그로 콘텐츠 탐색",
    "summary": "제목 위나 설명 안의 파란 해시태그를 눌러 일치하는 애니메이션 주제의 큐레이션 피드를 둘러보세요.",
    "steps": [
      {
        "title": "시청 또는 검색 페이지에서 해시태그 누르기",
        "description": "동영상 플레이어 아래의 #애니메이션MV, #Sakuga, #검정쇼츠 같은 태그를 누르세요.",
        "keywords": [
          "#태그",
          "해시태그"
        ]
      },
      {
        "title": "큐레이션된 해시태그 페이지 탐색",
        "description": "해시태그 페이지에서는 해당 태그를 사용한 가장 인기 있고 최신 업로드를 보여줍니다.",
        "keywords": [
          "태그 큐레이션",
          "인기"
        ]
      }
    ]
  },
  "art-cari-6": {
    "title": "앱 메뉴에서 인터랙티브 마스코트 타코 만나기",
    "summary": "귀여운 치비 파란 문어 타코는 12가지 애니메이션 표정과 사운드 효과를 갖춘 검정튜브의 공식 마스코트입니다.",
    "steps": [
      {
        "title": "헤더나 내비게이션 드로어에서 타코 누르기",
        "description": "상단 표시줄이나 내비게이션 드로어 안의 마스코트 스테이지에서 타코를 누르세요.",
        "keywords": [
          "타코 마스코트",
          "12가지 표정"
        ]
      },
      {
        "title": "표정과 재미있는 사운드 효과 순환",
        "description": "누를 때마다 기쁨, 윙크, 사랑, 신남 같은 애니메이션 반응이 순환됩니다.",
        "keywords": [
          "타코 애니메이션",
          "마스코트 효과음"
        ]
      }
    ]
  },
  "art-cari-7": {
    "title": "배터리 절약을 위해 타코 마스코트 애니메이션 토글",
    "summary": "메뉴에 마스코트 움직임이 없는 정적인 인터페이스를 선호한다면 한 번의 탭으로 타코 애니메이션을 끌 수 있습니다.",
    "steps": [
      {
        "title": "설정 > 표시 및 앱 열기",
        "description": "설정을 열고 표시 및 앱으로 이동하세요.",
        "keywords": [
          "마스코트 애니메이션",
          "배터리 절약"
        ]
      },
      {
        "title": "마스코트 애니메이션 켜기/끄기",
        "description": "시각적 취향에 따라 마스코트 애니메이션을 언제든 켜거나 끌 수 있습니다.",
        "keywords": [
          "애니메이션 켜기/끄기",
          "디스플레이 기본 설정"
        ]
      }
    ]
  },
  "art-cari-8": {
    "title": "홈 카테고리 칩으로 주제를 빠르게 전환하기",
    "summary": "홈 상단의 카테고리 바를 사용하면 피드를 애니메이션 MV, 게임, 음악 커버, 브이로그로 즉시 필터링할 수 있습니다.",
    "steps": [
      {
        "title": "홈 상단의 카테고리 바 스크롤하기",
        "description": "홈에서 전체, 애니메이션 MV, 게임, 음악 커버, 튜토리얼 같은 칩을 가로로 스와이프하세요.",
        "keywords": [
          "카테고리 칩",
          "홈 피드"
        ]
      },
      {
        "title": "원하는 카테고리 탭하기",
        "description": "동영상 피드가 바로 업데이트됩니다. 전체를 탭하면 혼합된 홈 피드로 돌아갑니다.",
        "keywords": [
          "홈 필터",
          "애니메이션 MV"
        ]
      }
    ]
  },
  "art-cari-9": {
    "title": "관심 없음으로 원하지 않는 동영상 숨기기",
    "summary": "추천 주제가 마음에 들지 않으면 홈 추천에 알려 향후 추천을 더 정확하게 만드세요.",
    "steps": [
      {
        "title": "홈 동영상 카드에서 점 세 개 탭하기",
        "description": "홈에서 제거하려는 동영상 카드에서 점 세 개 메뉴를 여세요.",
        "keywords": [
          "관심 없음",
          "홈 피드"
        ]
      },
      {
        "title": "관심 없음 및 선택적 이유 선택하기",
        "description": "동영상이 즉시 사라지고 이미 시청함 또는 내 관심사가 아님 같은 피드백을 제공할 수 있습니다.",
        "keywords": [
          "추천 이유",
          "피드 조정"
        ]
      }
    ]
  },
  "art-cari-10": {
    "title": "특정 채널의 추천 중단하기",
    "summary": "팔로우하지 않은 채널이 추천에 계속 나타나면 해당 채널의 추천을 쉽게 끄세요.",
    "steps": [
      {
        "title": "해당 채널의 동영상에서 점 세 개 메뉴 열기",
        "description": "홈이나 다음 동영상에서 카드의 점 세 개 아이콘을 탭하세요.",
        "keywords": [
          "추천하지 않음",
          "채널 음소거"
        ]
      },
      {
        "title": "이 채널 추천 안 함 선택하기",
        "description": "해당 채널의 동영상은 직접 검색하지 않는 한 홈 추천에 더 이상 나타나지 않습니다.",
        "keywords": [
          "깔끔한 피드",
          "기본 설정"
        ]
      }
    ]
  },
  "art-cari-11": {
    "title": "검정튜브 홈 추천의 작동 방식과 재설정 방법",
    "summary": "홈 피드를 형성하는 신호가 무엇인지, 추천 프로필을 처음부터 다시 설정하는 방법을 알아보세요.",
    "steps": [
      {
        "title": "주요 추천 신호 이해하기",
        "description": "추천은 시청 기록, 구독한 채널, 시청 완료율, 좋아요한 동영상을 반영합니다.",
        "keywords": [
          "홈 알고리즘",
          "관심 신호"
        ]
      },
      {
        "title": "기록을 지워 추천 재설정하기",
        "description": "설정 > 개인정보 및 데이터를 열고 시청 및 검색 기록을 지워 새로 시작하세요.",
        "keywords": [
          "알고리즘 재설정",
          "피드 새로고침"
        ]
      }
    ]
  },
  "art-cari-12": {
    "title": "올레드 다크 테마(#00040C) 활성화 및 사용자 지정하기",
    "summary": "검정튜브는 편안한 야간 시청과 아몰레드 절전을 위한 청록색 강조(#2596be)가 적용된 짙은 올레드 다크 테마를 제공합니다.",
    "steps": [
      {
        "title": "디스플레이 설정에서 테마 열기",
        "description": "설정 > 디스플레이 및 앱 > 앱 테마로 이동하세요.",
        "keywords": [
          "올레드 다크 테마",
          "아몰레드"
        ]
      },
      {
        "title": "다크, 라이트 또는 시스템 따르기 중 선택하기",
        "description": "호환 화면에서 초깊은 #00040C 올레드 대비를 위해 다크 모드를 선택하세요.",
        "keywords": [
          "다크 모드",
          "편안한 대비"
        ]
      }
    ]
  },
  "art-cari-13": {
    "title": "안드로이드 토크백 화면 읽기 프로그램과 함께 검정튜브 사용하기",
    "summary": "모든 탐색 항목, 작업 아이콘, 동영상 카드에는 안드로이드 화면 읽기 프로그램 사용자를 위한 설명 라벨이 포함되어 있습니다.",
    "steps": [
      {
        "title": "안드로이드 접근성 설정에서 토크백 활성화하기",
        "description": "기기 시스템 접근성 설정에서 안드로이드 화면 읽기 프로그램을 켜세요.",
        "keywords": [
          "토크백",
          "접근성"
        ]
      },
      {
        "title": "상호작용 컨트롤을 탐색하려면 왼쪽이나 오른쪽으로 스와이프하기",
        "description": "토크백은 동영상 제목, 재생 시간, 채널 이름, 플레이어 제어 기능을 알려줍니다.",
        "keywords": [
          "화면 읽기 프로그램",
          "음성 탐색"
        ]
      }
    ]
  },
  "art-cari-14": {
    "title": "더 편한 읽기를 위해 시스템 및 인앱 글꼴 크기 조정하기",
    "summary": "검정튜브는 시스템 글꼴 크기 조정을 존중하고 손쉬운 가독성을 위해 전용 자막 크기를 제공합니다.",
    "steps": [
      {
        "title": "기기 디스플레이 설정에서 글꼴 크기 조정하기",
        "description": "안드로이드 설정 > 디스플레이 > 글꼴 크기 및 스타일을 열어 사용자 인터페이스 텍스트를 조정하세요.",
        "keywords": [
          "글꼴 크기",
          "가독성"
        ]
      },
      {
        "title": "플레이어 자막을 독립적으로 조정하기",
        "description": "플레이어 안에서 톱니 > 자막 > 글꼴 크기를 탭해 자막을 따로 크기를 조정하세요.",
        "keywords": [
          "자막 크기",
          "큰 텍스트"
        ]
      }
    ]
  },
  "art-cari-15": {
    "title": "음악 모드로 커버곡 및 애니메이션 OST 재생하기",
    "summary": "음악 & 커버 동영상에는 음표 배지가 표시되며 연속 재생 목록과 백그라운드 듣기를 지원합니다.",
    "steps": [
      {
        "title": "홈에서 음악 / 커버 & 리믹스 선택하기",
        "description": "홈 상단의 커버 & 리믹스 칩을 탭하거나 좋아하는 애니송을 검색하세요.",
        "keywords": [
          "음악 모드",
          "커버 & 리믹스"
        ]
      },
      {
        "title": "백그라운드 재생 또는 반복 활성화하기",
        "description": "음악 동영상을 순서대로 대기열에 추가하거나 백그라운드 오디오를 켜서 다른 앱을 사용하는 동안 들으세요.",
        "keywords": [
          "애니송",
          "음악 재생 목록"
        ]
      }
    ]
  },
  "art-cari-16": {
    "title": "추천 및 인기에서 새 애니메이션 발매물 발견하기",
    "summary": "신선한 사쿠가 컷, 주간 상위 AMV, 커뮤니티의 인기 토론을 계속 확인하세요.",
    "steps": [
      {
        "title": "홈 상단의 추천 동영상 확인하기",
        "description": "홈을 열어 시각적 품질과 상승 중인 참여도를 기준으로 선별된 추천 동영상을 둘러보세요.",
        "keywords": [
          "추천 동영상",
          "인기 애니메이션"
        ]
      },
      {
        "title": "카테고리 트렌드 탐색하기",
        "description": "카테고리 칩을 사용해 음악, 게임, 애니메이션 MV의 인기 추천을 확인하세요.",
        "keywords": [
          "인기 차트",
          "둘러보기"
        ]
      }
    ]
  },
  "art-cari-17": {
    "title": "태블릿 및 폴더블에서 적응형 탐색 레이아웃 사용하기",
    "summary": "넓은 화면, 태블릿, 폴더블에서는 검정튜브가 하단 탐색을 측면 탐색 레일로 자동 전환합니다.",
    "steps": [
      {
        "title": "태블릿을 회전하거나 폴더블 기기를 펼치기",
        "description": "화면 너비가 태블릿 중단점을 넘으면 기본 탐색이 왼쪽 가장자리로 깔끔하게 이동합니다.",
        "keywords": [
          "태블릿 레이아웃",
          "폴더블"
        ]
      },
      {
        "title": "사이드바 접기 또는 펼치기",
        "description": "왼쪽 위 메뉴 아이콘을 탭해 사이드바 라벨을 펼치거나 아이콘으로 작게 만드세요.",
        "keywords": [
          "컴팩트 사이드바",
          "큰 화면"
        ]
      }
    ]
  },
  "art-cari-18": {
    "title": "콘텐츠 언어 및 지역 추천 환경설정 구성하기",
    "summary": "인도네시아, 일본 또는 글로벌 크리에이터에 맞춘 인기 피드를 원하면 콘텐츠 지역을 조정하세요.",
    "steps": [
      {
        "title": "설정 > 디스플레이 및 앱 열기",
        "description": "디스플레이 및 앱 설정 안의 위치 및 콘텐츠 언어까지 스크롤하세요.",
        "keywords": [
          "콘텐츠 지역",
          "일본 크리에이터"
        ]
      },
      {
        "title": "선호하는 인기 지역 선택하기",
        "description": "홈 피드가 선택한 지역을 반영하도록 인도네시아, 일본 또는 글로벌 중 선택하세요.",
        "keywords": [
          "인도네시아",
          "전역"
        ]
      }
    ]
  },
  "art-cari-19": {
    "title": "빠른 검색 추천 및 인기 키워드 사용하기",
    "summary": "단어 한두 개만 입력해도 자동완성이 일치하는 애니메이션 시리즈와 인기 주제를 추천합니다.",
    "steps": [
      {
        "title": "검정튜브 검색창에 입력 시작하기",
        "description": "검색을 누르기 전에 애니메이션 제목의 처음 몇 글자를 입력하세요.",
        "keywords": [
          "검색 추천",
          "자동 완성"
        ]
      },
      {
        "title": "추천을 탭하거나 다듬기 화살표 사용하기",
        "description": "추천을 탭하면 바로 검색되고, 화살표 아이콘을 탭하면 더 다듬을 수 있습니다.",
        "keywords": [
          "검색어 다듬기",
          "빠른 검색"
        ]
      }
    ]
  },
  "art-cari-20": {
    "title": "과거 기록 기반 검색 추천 사용 중지하기",
    "summary": "과거 키워드 기록 저장을 일시 중지해 공유 화면에서 검색창을 깨끗하게 유지하세요.",
    "steps": [
      {
        "title": "설정 > 개인정보 및 데이터로 이동하기",
        "description": "개인정보 및 데이터를 열고 검색 기록 설정까지 스크롤하세요.",
        "keywords": [
          "검색 기록 일시 중지",
          "깔끔한 검색창"
        ]
      },
      {
        "title": "검색 기록 일시 중지 활성화하기",
        "description": "검색 기록 일시 중지를 켜면 이후 검색어가 추천으로 저장되지 않습니다.",
        "keywords": [
          "검색 개인정보",
          "일시 정지"
        ]
      }
    ]
  },
  "art-cari-21": {
    "title": "시청 페이지에서 방해 없는 집중 모드 활성화하기",
    "summary": "드라마틱한 에피소드에 몰입하는 동안 측면 추천과 댓글을 일시적으로 숨기세요.",
    "steps": [
      {
        "title": "플레이어에서 극장 모드 또는 전체 화면 선택하기",
        "description": "극장 모드를 탭해 넓은 동영상 뷰포트를 강조하세요.",
        "keywords": [
          "집중 모드",
          "방해 요소 없음"
        ]
      },
      {
        "title": "필요하면 탄막 일시적으로 끄기 토글하기",
        "description": "탄막 토글을 탭해 핵심 감정 장면에서 떠다니는 텍스트를 지우세요.",
        "keywords": [
          "탄막 숨기기",
          "시네마틱 모드"
        ]
      }
    ]
  },
  "art-cari-22": {
    "title": "동영상 카드의 인증 배지 및 음악 라벨 이해하기",
    "summary": "동영상 카드에 표시되는 인증 체크 표시, 음표 배지, 60FPS/라이브 태그의 의미를 알아보세요.",
    "steps": [
      {
        "title": "파란색 체크 표시와 음표 배지 식별하기",
        "description": "파란색 체크 표시는 공식 인증 채널을, 음표 표시는 공식 아티스트 발매물을 나타냅니다.",
        "keywords": [
          "인증 배지",
          "음악 라벨"
        ]
      },
      {
        "title": "썸네일의 해상도 및 재생 시간 배지 확인하기",
        "description": "오른쪽 아래 썸네일 모서리에는 전체 재생 시간이 표시되고, 라이브 스트리밍 중에는 빨간색 라이브가 표시됩니다.",
        "keywords": [
          "라이브 배지",
          "동영상 길이"
        ]
      }
    ]
  },
  "art-cari-23": {
    "title": "동영상 카드에서 길게 누르기 빠른 작업 사용하기",
    "summary": "홈에서 동영상 카드를 길게 누르면 나중에 볼 동영상에 더 빨리 저장하거나 링크를 복사할 수 있습니다.",
    "steps": [
      {
        "title": "동영상 카드를 1초간 길게 누르기",
        "description": "홈 또는 검색 피드에서 제목이나 썸네일을 길게 누르세요.",
        "keywords": [
          "길게 누르기",
          "컨텍스트 메뉴"
        ]
      },
      {
        "title": "메뉴에서 빠른 작업 선택하기",
        "description": "나중에 볼 동영상에 저장, 대기열에 추가, 재생 목록에 저장, 공유 중 선택하세요.",
        "keywords": [
          "빠른 작업",
          "대기열"
        ]
      }
    ]
  },
  "art-cari-24": {
    "title": "부적절한 검색 결과 또는 자동완성 예측 신고하기",
    "summary": "오해를 불러일으키거나 정책을 위반하는 자동완성 예측을 신고해 검색을 깨끗하게 유지하세요.",
    "steps": [
      {
        "title": "문제가 있는 검색 추천 길게 누르기",
        "description": "자동완성 추천 안에서 부적절한 예측 행을 길게 누르세요.",
        "keywords": [
          "예측 신고하기",
          "자동 완성"
        ]
      },
      {
        "title": "검색 예측 신고 선택하기",
        "description": "신고 사유를 선택해 제출하면 검색 품질 팀이 검토하고 필터링합니다.",
        "keywords": [
          "검색 품질",
          "필터 추천"
        ]
      }
    ]
  },
  "art-teknis-1": {
    "title": "동영상 버퍼링, 끊김, 느린 재생 문제 해결하기",
    "summary": "끊김이나 버퍼링은 보통 변동하는 네트워크 대역폭, 쌓인 앱 캐시, 연결 속도보다 높은 동영상 해상도 때문에 발생합니다.",
    "notes": "모든 동영상에서 버퍼링이 계속되면 기기의 배터리 절약 모드가 GPU 성능을 제한하고 있는지 확인하세요.",
    "steps": [
      {
        "title": "네트워크 신호 안정성 확인하기",
        "description": "Wi-Fi 또는 4G/5G 신호가 안정적인지 확인하세요. 다른 페이지를 열어 데이터가 활성화되어 있는지 테스트할 수 있습니다.",
        "keywords": [
          "네트워크 안정성",
          "Wi-Fi",
          "4G/5G 신호"
        ]
      },
      {
        "title": "동영상 해상도 일시적으로 낮추기",
        "description": "플레이어에서 톱니 아이콘을 탭하고 해상도를 1080p 60FPS에서 720p나 480p로 낮춰 데이터 로드를 가볍게 하세요.",
        "keywords": [
          "톱니 아이콘",
          "720p 해상도",
          "480p 해상도"
        ]
      },
      {
        "title": "플레이어 세션 다시 로드하기",
        "description": "화면을 아래로 당겨 페이지를 새로 고치거나 플레이어를 닫고 동영상을 다시 여세요.",
        "keywords": [
          "페이지 새로 고침",
          "다시 로드"
        ]
      }
    ]
  },
  "art-teknis-2": {
    "title": "소리가 없거나 오디오와 동영상이 맞지 않는 경우 수정하기",
    "summary": "소리 없는 재생이나 캐릭터 입 모양보다 몇 초 늦는 오디오는 몇 가지 빠른 오디오 보정 단계로 해결할 수 있습니다.",
    "notes": "검정튜브의 오프닝 시퀀스는 기기 오디오 하드웨어와 직접 통합된 고화질 스테레오 오디오를 사용합니다.",
    "steps": [
      {
        "title": "물리적 미디어 볼륨 수준 확인하기",
        "description": "휴대폰의 물리적 볼륨 위 버튼을 누르세요. 미디어 슬라이더가 50% 이상이고 음소거되거나 방해 금지로 조용해지지 않았는지 확인하세요.",
        "keywords": [
          "볼륨 위로",
          "미디어 슬라이더",
          "무음 모드"
        ]
      },
      {
        "title": "블루투스 오디오 기기 연결 확인하기",
        "description": "무선 이어버드나 스피커를 사용하는 경우 블루투스 오디오 지연을 최소화하기 위해 저지연 코덱(AAC/aptX)이 활성화되어 있는지 확인하세요.",
        "keywords": [
          "블루투스 이어폰",
          "저지연",
          "AAC 코덱"
        ]
      },
      {
        "title": "동영상 플레이어 다시 동기화하기",
        "description": "화면 왼쪽을 두 번 탭해 5초 되감고 오디오와 비디오 디코더를 다시 맞추세요.",
        "keywords": [
          "5초 되감기",
          "오디오 디코더"
        ]
      }
    ]
  },
  "art-teknis-3": {
    "title": "앱 캐시를 지우고 검정튜브 버전을 업데이트하는 방법",
    "summary": "임시 캐시 파일을 주기적으로 지우면 검정튜브가 가볍고 빠르며 인터페이스 결함이 없어집니다.",
    "notes": "캐시를 지워도 계정이나 나중에 볼 동영상이 삭제되지 않습니다.",
    "steps": [
      {
        "title": "검정튜브 설정 열기",
        "description": "앱 탐색 사이드바에서 설정을 여세요.",
        "keywords": [
          "설정",
          "앱 캐시"
        ]
      },
      {
        "title": "캐시 지우기 옵션 선택하기",
        "description": "저장공간 및 데이터까지 스크롤해 앱 캐시 지우기를 탭하세요. 오프라인 다운로드가 삭제되지 않고 임시 파일과 썸네일이 제거됩니다.",
        "keywords": [
          "캐시 지우기",
          "저장공간 및 데이터",
          "임시 파일"
        ]
      },
      {
        "title": "최신 버전 업데이트 확인하기",
        "description": "검정튜브 정보 아래에서 업데이트 확인을 탭해 최신 버그 수정 및 60FPS 안정성 개선이 적용되고 있는지 확인하세요.",
        "keywords": [
          "검정튜브 정보",
          "업데이트 확인",
          "60FPS 안정성"
        ]
      }
    ]
  },
  "art-teknis-4": {
    "title": "소리는 계속 나오는데 동영상 화면이 검은 경우 수정하기",
    "summary": "소리는 나오는데 화면이 검게 나오는 경우는 보통 하드웨어 비디오 디코더 초기화 문제나 PiP 창 전환 때문에 발생합니다.",
    "steps": [
      {
        "title": "디코더를 재설정하려면 해상도를 한 단계 전환하기",
        "description": "톱니 아이콘 > 동영상 화질을 탭하고 다른 해상도(예: 1080p에서 720p)를 선택한 뒤 다시 전환하세요.",
        "keywords": [
          "검은 화면",
          "디코더 재설정"
        ]
      },
      {
        "title": "안드로이드 시스템 WebView 업데이트 및 앱 다시 시작하기",
        "description": "안드로이드 시스템 WebView가 최신인지 확인한 뒤, 최근 앱에서 검정튜브를 닫고 다시 실행하세요.",
        "keywords": [
          "시스템 WebView",
          "앱 다시 시작"
        ]
      }
    ]
  },
  "art-teknis-5": {
    "title": "예상치 못한 앱 충돌(강제 종료) 처리하기",
    "summary": "백그라운드 RAM을 확보하고 손상된 WebView 캐시 파일을 지워 갑작스러운 충돌을 방지하세요.",
    "steps": [
      {
        "title": "무거운 백그라운드 앱 닫기",
        "description": "4K 60FPS 스트림을 재생하기 전에 충분한 여유 RAM과 최소 1GB의 여유 내부 저장공간을 확보하세요.",
        "keywords": [
          "강제 종료",
          "기기 RAM"
        ]
      },
      {
        "title": "안드로이드 설정에서 앱 캐시 지우기",
        "description": "기기 설정 > 앱 > 검정튜브 > 저장공간 > 캐시 지우기로 이동하세요(오프라인 다운로드가 있으면 데이터 지우기는 피하세요).",
        "keywords": [
          "안드로이드 캐시 지우기",
          "안정성"
        ]
      }
    ]
  },
  "art-teknis-6": {
    "title": "전체 화면이 자동으로 가로로 회전하지 않는 경우 수정하기",
    "summary": "전체 화면을 누르거나 휴대폰을 기울여도 방향이 바뀌지 않으면 안드로이드 시스템 회전 잠금을 확인하세요.",
    "steps": [
      {
        "title": "안드로이드 빠른 설정에서 자동 회전 토글 확인하기",
        "description": "상태 표시줄을 아래로 스와이프해 자동 회전이 켜져 있는지 확인하세요.",
        "keywords": [
          "자동 회전",
          "전체 화면"
        ]
      },
      {
        "title": "전체 화면 프레임 아이콘을 수동으로 탭하기",
        "description": "플레이어 오른쪽 아래 모서리의 모서리 괄호 전체 화면 아이콘을 탭해 자이로스코프에 의존하지 않고 가로를 강제하세요.",
        "keywords": [
          "가로 방향",
          "자이로스코프 센서"
        ]
      }
    ]
  },
  "art-teknis-7": {
    "title": "휴대폰 물리적 볼륨 버튼과 검정튜브 플레이어 슬라이더 동기화하기",
    "summary": "검정튜브는 하드웨어 AudioManager 이벤트를 통합하므로 휴대폰 측면 볼륨 키를 눌러도 인플레이어 볼륨 표시줄과 동기화가 유지됩니다.",
    "steps": [
      {
        "title": "볼륨 키가 미디어 스트림을 제어하는지 확인하기",
        "description": "검정튜브 플레이어 안에서 볼륨 위/아래 키는 안드로이드 미디어 오디오 스트림을 자동으로 제어합니다.",
        "keywords": [
          "물리적 볼륨",
          "미디어 스트림"
        ]
      },
      {
        "title": "방해 금지 또는 안전 볼륨 제한 확인하기",
        "description": "볼륨이 70%를 넘어 올라가지 않으면 안드로이드 안전 헤드폰 볼륨 제한 경고 알림이 있는지 확인하세요.",
        "keywords": [
          "볼륨 제한",
          "동기화"
        ]
      }
    ]
  },
  "art-teknis-8": {
    "title": "멈추거나 느린 앱 오프닝 인트로 애니메이션 처리하기",
    "summary": "KuropeningH/KuropeningV 실행 인트로는 7.5초 안전 시간 제한과 함께 화면 방향에 자동으로 적응합니다.",
    "steps": [
      {
        "title": "홈으로 자동 전환될 때까지 기다리기",
        "description": "시작 시 CPU 부하가 높으면 앱이 몇 초 후 인트로를 자동으로 건너뛰고 홈으로 이동합니다.",
        "keywords": [
          "앱 인트로",
          "홈 전환"
        ]
      },
      {
        "title": "처음 3초 동안 기기 방향을 안정적으로 유지하기",
        "description": "네이티브 플레이어가 자산을 다시 로드하지 않도록 오프닝 애니메이션 중 기기를 반복해서 회전하지 마세요.",
        "keywords": [
          "초기 방향",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-teknis-9": {
    "title": "특정 백분율에서 멈춘 동영상 업로드 해결하기",
    "summary": "네트워크 전환이나 기기 절전 모드로 중단된 대용량 동영상 업로드를 재개하세요.",
    "steps": [
      {
        "title": "업로드 중 화면 켜짐 유지 / 배터리 제한 해제 일시 적용하기",
        "description": "1GB가 넘는 파일을 업로드할 때는 화면을 켜 두거나 검정튜브를 백그라운드 배터리 제한에서 제외하세요.",
        "keywords": [
          "업로드 멈춤",
          "배터리"
        ]
      },
      {
        "title": "크리에이터 스튜디오 임시 저장본에서 재개하기",
        "description": "스튜디오에서 같은 동영상 파일을 다시 선택하세요. 지원되는 경우 업로드가 마지막으로 완료된 청크부터 자동으로 재개됩니다.",
        "keywords": [
          "업로드 재개",
          "스튜디오 초안"
        ]
      }
    ]
  },
  "art-teknis-10": {
    "title": "홈에서 썸네일과 채널 아바타가 로드되지 않는 경우 수정하기",
    "summary": "DNS 필터를 확인하고 이미지 캐시를 새로 고쳐 회색 자리 표시자 상자나 깨진 이미지 아이콘을 수정하세요.",
    "steps": [
      {
        "title": "프라이빗 DNS나 광고 차단기가 자산을 차단하는지 확인하기",
        "description": "엄격한 DNS 규칙이 외부 이미지 CDN을 차단할 수 있습니다. 사용자 지정 프라이빗 DNS를 일시적으로 꺼 보세요.",
        "keywords": [
          "누락된 썸네일",
          "프라이빗 DNS"
        ]
      },
      {
        "title": "홈 화면을 아래로 당겨 새로 고침하기",
        "description": "당겨서 새로 고치거나 설정 > 저장공간 및 데이터에서 이미지 캐시를 지우세요.",
        "keywords": [
          "당겨서 새로 고침",
          "이미지 캐시"
        ]
      }
    ]
  },
  "art-teknis-11": {
    "title": "60FPS 애니메이션 시청 중 배터리 소모 줄이기",
    "summary": "60FPS와 4K 디코딩은 더 높은 GPU 처리량을 요구합니다. 장시간 시청 중 배터리를 절약하려면 다음 팁을 따르세요.",
    "steps": [
      {
        "title": "배터리 25% 미만일 때 720p 또는 표준 1080p 사용하기",
        "description": "4K에서 1080p나 720p로 낮추면 하드웨어 비디오 디코딩 전력 사용량이 크게 줄어듭니다.",
        "keywords": [
          "배터리 절약",
          "60FPS"
        ]
      },
      {
        "title": "올레드 다크 테마 사용 및 적당한 밝기 유지하기",
        "description": "#00040C 다크 테마는 검은색 올레드 픽셀을 끄고 휴대폰을 더 시원하게 유지합니다.",
        "keywords": [
          "올레드 디스플레이",
          "기기 온도"
        ]
      }
    ]
  },
  "art-teknis-12": {
    "title": "라이브 스트림 또는 4K 재생 중 휴대폰 과열 방지하기",
    "summary": "장시간 시청 중 기기 발열로 인한 열 스로틀링과 프레임 드롭을 방지하세요.",
    "steps": [
      {
        "title": "두꺼운 케이스를 제거하고 시청 중 고속 충전을 피하기",
        "description": "60FPS 스트리밍과 동시에 고속 충전하면 배터리 발열이 크게 증가합니다.",
        "keywords": [
          "과열",
          "열 스로틀링"
        ]
      },
      {
        "title": "앰비언트 모드 끄고 720p60으로 낮추기",
        "description": "휴대폰을 5분간 식히거나 추가 시각 셰이더를 꺼서 GPU 부하를 줄이세요.",
        "keywords": [
          "GPU 부하 줄이기",
          "720p60"
        ]
      }
    ]
  },
  "art-teknis-13": {
    "title": "TWS 이어버드 및 헤드폰의 블루투스 오디오 지연 수정하기",
    "summary": "무선 헤드폰에서 오디오가 동영상보다 아주 조금 늦으면 오디오 기기에서 저지연 모드를 활성화하세요.",
    "steps": [
      {
        "title": "이어버드 앱에서 게임 / 저지연 모드 켜기",
        "description": "대부분의 최신 TWS 이어버드에는 블루투스 지연을 약 250ms에서 60ms 미만으로 낮추는 게임 모드가 있습니다.",
        "keywords": [
          "블루투스 TWS",
          "게임 모드"
        ]
      },
      {
        "title": "필요하면 안드로이드 설정에서 오디오 코덱 전환하기",
        "description": "지원되는 경우 AAC 또는 aptX 어댑티브 코덱을 사용하고 2.4GHz 무선 간섭을 줄이세요.",
        "keywords": [
          "AAC 코덱",
          "aptX"
        ]
      }
    ]
  },
  "art-teknis-14": {
    "title": "노치, 펀치홀 및 엣지 투 엣지 화면에 맞게 디스플레이 맞춤 조정하기",
    "summary": "검정튜브는 안드로이드 엣지 투 엣지 인셋을 완전히 지원하므로 상태 표시줄과 탐색 제스처가 상호작용 컨트롤을 가리지 않습니다.",
    "steps": [
      {
        "title": "카메라 컷아웃이 자막을 가리면 네이티브 16:9 맞춤 사용하기",
        "description": "전체 화면 재생 중 안쪽으로 오므리면 동영상이 전면 카메라 컷아웃에서 벗어난 안전 여백 안으로 돌아갑니다.",
        "keywords": [
          "카메라 컷아웃",
          "엣지 투 엣지"
        ]
      },
      {
        "title": "안드로이드 전체 화면 앱 컷아웃 설정 확인하기",
        "description": "안드로이드 설정 > 디스플레이 > 카메라 컷아웃 / 전체 화면 앱에서 검정튜브가 자동으로 설정되어 있는지 확인하세요.",
        "keywords": [
          "펀치홀",
          "상태 표시줄"
        ]
      }
    ]
  },
  "art-teknis-15": {
    "title": "분할 화면 및 멀티 윈도우 모드에서 검정튜브 사용하기",
    "summary": "안드로이드에서 화면 상반부에서 애니메이션을 보면서 하반부에서 메모를 하거나 메시지에 답장하세요.",
    "steps": [
      {
        "title": "최근 앱을 열고 검정튜브 앱 아이콘 탭하기",
        "description": "안드로이드 최근 앱 전환기에서 미리보기 카드 위의 검정튜브 아이콘을 탭하세요.",
        "keywords": [
          "분할 화면",
          "멀티 윈도우"
        ]
      },
      {
        "title": "분할 화면을 선택하고 두 번째 앱 선택하기",
        "description": "검정튜브의 반응형 사용자 인터페이스는 좁은 컨테이너 치수에 자동으로 적응합니다.",
        "keywords": [
          "반응형 레이아웃",
          "멀티태스킹"
        ]
      }
    ]
  },
  "art-teknis-16": {
    "title": "가상 키보드가 댓글 또는 탄막 입력란을 가리는 경우 수정하기",
    "summary": "입력 중 화면 키보드가 댓글 입력란을 가리면 스크롤 초점을 조정하거나 방향을 일시적으로 전환하세요.",
    "steps": [
      {
        "title": "입력하기 전에 댓글 서랍을 살짝 위로 스크롤하기",
        "description": "댓글 입력란을 탭하면 뷰포트가 입력을 소프트 키보드 위로 깔끔하게 스크롤합니다.",
        "keywords": [
          "소프트 키보드",
          "댓글 입력란"
        ]
      },
      {
        "title": "긴 댓글에는 세로 모드 사용하기",
        "description": "긴 답글을 작성할 때는 키보드 위 읽기 공간을 최대한 확보하기 위해 휴대폰을 세로로 드세요.",
        "keywords": [
          "세로 모드",
          "입력"
        ]
      }
    ]
  },
  "art-teknis-17": {
    "title": "플레이어 오류 메시지 또는 지원되지 않는 형식 경고 문제 해결하기",
    "summary": "만료된 미디어 스트림 토큰이나 갑작스러운 연결 끊김으로 인한 재생 오류를 해결하세요.",
    "steps": [
      {
        "title": "플레이어 오류 오버레이에서 다시 시도 탭하기",
        "description": "플레이어 가운데의 다시 로드를 탭해 새롭고 유효한 스트림 URL을 요청하세요.",
        "keywords": [
          "플레이어 오류",
          "다시 로드"
        ]
      },
      {
        "title": "안드로이드 시스템 날짜 및 시간 확인하기",
        "description": "기기 시계가 맞지 않으면 HTTPS 스트리밍 인증서 확인에 실패할 수 있습니다.",
        "keywords": [
          "자동 시간",
          "HTTPS 인증서"
        ]
      }
    ]
  },
  "art-teknis-18": {
    "title": "새 업로드의 지연된 푸시 알림 수정하기",
    "summary": "안드로이드 배터리 최적화가 검정튜브 백그라운드 알림 수신기를 절전 상태로 만들지 않는지 확인하세요.",
    "steps": [
      {
        "title": "검정튜브 배터리 사용량을 제한 없음으로 설정하기",
        "description": "기기 설정 > 앱 > 검정튜브 > 배터리로 이동해 제한 없음을 선택하세요.",
        "keywords": [
          "지연된 알림",
          "배터리 제한 없음"
        ]
      },
      {
        "title": "백그라운드 데이터 사용 허용",
        "description": "시스템 데이터 절약 모드가 검정튜브의 백그라운드 네트워크 데이터를 차단하고 있지 않은지 확인하세요.",
        "keywords": [
          "백그라운드 데이터",
          "푸시 알림"
        ]
      }
    ]
  },
  "art-teknis-19": {
    "title": "스트리밍 중 가상 사설망, 프록시, 프라이빗 DNS 호환성 확인하기",
    "summary": "멀리 떨어진 가상 사설망 터널은 60FPS 스트리밍 처리량을 제한하거나 추가 보안 확인을 유발할 수 있습니다.",
    "steps": [
      {
        "title": "심한 버퍼링 중 가상 사설망 일시적으로 일시 중지하기",
        "description": "가장 가까운 저지연 CDN 엣지 서버에 도달하려면 로컬 ISP를 통해 직접 연결하세요.",
        "keywords": [
          "가상 사설망",
          "가장 가까운 CDN"
        ]
      },
      {
        "title": "가상 사설망이 필요하면 분할 터널링 사용하기",
        "description": "가상 사설망 앱의 분할 터널링 목록에서 검정튜브를 제외하면 동영상 스트림이 최대 속도로 실행됩니다.",
        "keywords": [
          "분할 터널링",
          "최대 속도"
        ]
      }
    ]
  },
  "art-teknis-20": {
    "title": "오래된 GPU의 시각적 결함 또는 사용자 인터페이스 끊김 수정하기",
    "summary": "보급형 또는 오래된 안드로이드 하드웨어에서 스크롤 및 애니메이션 부드러움을 최적화하세요.",
    "steps": [
      {
        "title": "마스코트 애니메이션 끄고 동작 줄이기",
        "description": "설정 > 모양 및 앱을 열고 타코 마스코트 애니메이션 / 동작 줄이기를 꺼서 사용자 인터페이스 렌더링을 가볍게 하세요.",
        "keywords": [
          "시각적 결함",
          "구형 GPU"
        ]
      },
      {
        "title": "플레이 스토어에서 안드로이드 시스템 WebView 업데이트하기",
        "description": "WebView를 업데이트하면 최신 Chromium 하드웨어 가속 수정 사항이 설치됩니다.",
        "keywords": [
          "WebView 업데이트하기",
          "하드웨어 가속"
        ]
      }
    ]
  },
  "art-teknis-21": {
    "title": "탐색 중 빈 화면이 나타나면 앱 복구하기",
    "summary": "페이지 모듈 로드에 실패할 때마다 내장된 다시 로드 버튼이나 오류 경계 복구를 사용하세요.",
    "steps": [
      {
        "title": "복구 오버레이에서 다시 로드 탭하기",
        "description": "모든 화면은 다시 시도 및 홈으로 돌아가기 복구 작업을 제공하는 오류 경계로 보호됩니다.",
        "keywords": [
          "빈 화면",
          "오류 경계"
        ]
      },
      {
        "title": "최근 앱에서 앱을 닫고 다시 실행하기",
        "description": "닫았다가 다시 열면 새로운 WebView 렌더러 프로세스가 생성됩니다.",
        "keywords": [
          "새 렌더러",
          "최근 앱"
        ]
      }
    ]
  },
  "art-teknis-22": {
    "title": "최소 안드로이드 OS 요구 사항 및 기기 사양",
    "summary": "휴대폰이나 태블릿이 원활한 60FPS 재생, 음성 검색, 검정쇼츠를 위한 기본 요구 사항을 충족하는지 확인하세요.",
    "steps": [
      {
        "title": "최소 안드로이드 버전 확인하기(안드로이드 7.0 / API 24)",
        "description": "검정튜브는 안드로이드 7.0 Nougat 이상을 지원하며, 안드로이드 10부터 안드로이드 16에서 최고의 성능을 발휘합니다.",
        "keywords": [
          "안드로이드 7.0",
          "API 24"
        ]
      },
      {
        "title": "충분한 RAM과 여유 저장공간 확보하기",
        "description": "캐시 및 오프라인 다운로드를 위해 최소 3GB RAM과 500MB의 여유 저장공간이 권장됩니다.",
        "keywords": [
          "3GB RAM",
          "최소 사양"
        ]
      }
    ]
  },
  "art-teknis-23": {
    "title": "도움말 센터에서 스크린샷 첨부 업로드 문제 해결하기",
    "summary": "문의하기 양식에 스크린샷이 첨부되지 않으면 이미지 형식과 5MB 파일 크기 제한을 확인하세요.",
    "steps": [
      {
        "title": "PNG, JPG 또는 WebP 이미지 형식 사용하기",
        "description": "도움말 센터 스크린샷 선택기에서 RAW 카메라 파일이나 PDF를 선택하지 마세요.",
        "keywords": [
          "스크린샷 첨부",
          "5MB 제한"
        ]
      },
      {
        "title": "5MB보다 큰 이미지 크기 조정 또는 자르기",
        "description": "일반적인 휴대폰 스크린샷은 보통 300KB~2MB입니다. 너무 크면 관련 영역만 자르세요.",
        "keywords": [
          "이미지 압축",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-teknis-24": {
    "title": "안드로이드 뒤로 버튼으로 모달 및 서랍 닫기",
    "summary": "안드로이드 뒤로 버튼이나 가장자리 제스처를 누르면 전체 화면 모드가 깔끔하게 종료되고, 열린 서랍이 닫히거나 홈으로 돌아갑니다.",
    "steps": [
      {
        "title": "뒤로 한 번 눌러 전체 화면 동영상 종료하기",
        "description": "가로 전체 화면으로 시청 중 뒤로 제스처를 사용하면 표준 시청 페이지로 부드럽게 돌아갑니다.",
        "keywords": [
          "뒤로 버튼",
          "제스처 탐색"
        ]
      },
      {
        "title": "뒤로 눌러 이전 페이지로 돌아가기",
        "description": "인앱 해시 라우터 탐색 기록은 안드로이드 시스템 뒤로 가기 처리와 원활하게 통합됩니다.",
        "keywords": [
          "해시 라우터",
          "뒤로 탐색"
        ]
      }
    ]
  },
  "art-teknis-25": {
    "title": "지원팀에 문의할 때 완전한 진단 정보 포함하기",
    "summary": "앱 버전, 기기 모델, 재현 단계를 포함하면 검정팀 엔지니어가 버그를 더 빨리 해결할 수 있습니다.",
    "steps": [
      {
        "title": "설정 > 정보에서 앱 버전 확인하기",
        "description": "검정튜브 빌드 번호(예: v1.1.8+Stable.202611292200)와 안드로이드 휴대폰 모델을 기록하세요.",
        "keywords": [
          "진단 정보",
          "앱 버전"
        ]
      },
      {
        "title": "문의하기 양식에 세부 정보 제출하기",
        "description": "오류가 발생하기까지의 단계를 설명하고, 표시된 정확한 오류 텍스트를 적고, 가능하면 스크린샷을 첨부하세요.",
        "keywords": [
          "문의하기",
          "버그 신고"
        ]
      }
    ]
  },
  "art-teknis-26": {
    "title": "손상된 로컬 저장소 데이터베이스(IndexedDB) 복구하기",
    "summary": "저장공간 손상으로 로컬 시청 기록이나 게스트 세션 데이터가 저장되지 않으면 로컬 데이터베이스를 안전하게 다시 초기화하세요.",
    "steps": [
      {
        "title": "중요한 항목을 먼저 동기화하거나 메모하기",
        "description": "계정에 로그인한 경우 동기화된 데이터는 안전하게 보존됩니다.",
        "keywords": [
          "손상된 IndexedDB",
          "로컬 재설정"
        ]
      },
      {
        "title": "설정에서 캐시 및 로컬 세션 정리 실행하기",
        "description": "설정 > 저장공간 및 데이터로 이동해 로컬 캐시 재설정을 선택하고 앱을 다시 실행하세요.",
        "keywords": [
          "데이터베이스 재설정",
          "다시 실행"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "시작하고 검정튜브 홈 페이지를 탐색하는 방법",
    "summary": "탐색 바, 즉시 검색, 쇼츠, 구독, 보관함 탭 사용법에 대한 빠른 안내입니다.",
    "steps": [
      {
        "title": "홈에서 콘텐츠 존 선택하기",
        "description": "홈 상단의 애니메이션, 동화, 음악, 게임 같은 카테고리 탭을 사용해 피드를 실시간으로 필터링하세요.",
        "keywords": [
          "홈",
          "탐색",
          "시작하기",
          "지역"
        ]
      },
      {
        "title": "\"?\" 키보드 단축키 사용하기",
        "description": "언제든 물음표(?) 키를 눌러 모든 플레이어 및 탐색 단축키를 확인하세요.",
        "keywords": [
          "단축키",
          "키보드",
          "단축키"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "검정튜브를 홈 화면 앱(PWA)으로 설치하기",
    "summary": "전체 화면 경험과 오프라인 다운로드 이용을 위해 검정튜브를 안드로이드 또는 데스크톱 홈 화면에 설치하세요.",
    "steps": [
      {
        "title": "설정 -> 도움말 및 정책 -> 검정튜브 정보로 이동하기",
        "description": "검정튜브 앱 설치 버튼을 탭하거나 브라우저 주소 표시줄의 설치 아이콘을 사용하세요.",
        "keywords": [
          "PWA",
          "설치",
          "앱",
          "오프라인"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "채널 구독 및 최신 피드 필터 관리하기",
    "summary": "좋아하는 채널을 정리하고, 최신 업로드를 정렬하며, OPML 구독 목록을 가져오거나 내보내세요.",
    "steps": [
      {
        "title": "구독 메뉴 열기",
        "description": "탐색에서 구독 아이콘을 탭해 팔로우하는 채널의 최신 발매물만 보세요.",
        "keywords": [
          "구독",
          "구독",
          "피드"
        ]
      },
      {
        "title": "OPML 이동성",
        "description": "설정 -> 고급 -> 저장공간 및 데이터로 이동해 OPML 구독 목록을 내보내거나 가져오세요.",
        "keywords": [
          "OPML",
          "내보내기",
          "가져오기",
          "RSS"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "공개 채널 RSS 2.0 및 Atom 1.0 피드 구독하기",
    "summary": "모든 크리에이터 채널은 비공개 및 보관함 동영상을 자동으로 제외하는 공식 RSS/Atom 피드 링크를 제공합니다.",
    "steps": [
      {
        "title": "채널 프로필에서 RSS 링크 복사하기",
        "description": "크리에이터 채널 페이지를 열고 RSS / Atom 피드 옵션을 선택해 외부 피드 리더에 복사하세요.",
        "keywords": [
          "RSS",
          "Atom",
          "피드"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "시청 시간 통계 차트 읽기(일별, 주별, 월별)",
    "summary": "설정 -> 시간 관리를 통해 전체 시청 시간, 일일 평균, 카테고리별 분석을 추적하세요.",
    "steps": [
      {
        "title": "일, 주 또는 월 범위 선택하기",
        "description": "설정 -> 2) 시간 관리로 이동해 통계 차트 카드에서 일, 주 또는 월을 탭하세요.",
        "keywords": [
          "시청 시간",
          "통계",
          "차트",
          "웰빙"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "취침 알림, 휴식 알림, 일일 쇼츠 제한 활성화하기",
    "summary": "취침 알림 일정(HH:MM), 주기적 휴식 알림, 잠금 해제 PIN이 있는 일일 쇼츠 피드 제한을 설정하세요.",
    "steps": [
      {
        "title": "취침 시간 및 휴식 간격 구성하기",
        "description": "취침 알림을 켜고 시작/종료 시간을 선택하세요. 쇼츠 제한에 도달하면 활성화된 경우 자녀 보호 PIN으로 잠금을 해제하세요.",
        "keywords": [
          "취침",
          "휴식",
          "쇼츠 제한",
          "고정"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "기기 마스터 토글, 방해 금지(DND), 계정 보안의 차이",
    "summary": "마스터 토글은 기기 OS 알림 권한을 관리하며, DND가 켜져 있어도 계정 보안 알림은 계속 활성화됩니다.",
    "steps": [
      {
        "title": "설정 -> 3) 알림 열기",
        "description": "상단 행을 탭해 OS 권한을 관리하세요. DND를 사용하면 중요한 계정 보안 알림을 차단하지 않고 일반 알림을 조용히 할 수 있습니다.",
        "keywords": [
          "알림",
          "방해 금지",
          "보안",
          "권한"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "예약 다이제스트 및 방해 금지 시간 구성하기",
    "summary": "일일 또는 주간 채널 알림을 하나의 스마트 다이제스트로 묶고 자동 방해 금지 시간을 활성화하세요.",
    "steps": [
      {
        "title": "예약 다이제스트 및 채널 규칙 활성화하기",
        "description": "설정 -> 알림 -> 예약 다이제스트로 이동하거나 고급 설정 -> 알림에서 방해 금지 시간을 구성하세요.",
        "keywords": [
          "다이제스트",
          "요약",
          "조용한 시간"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "댓글, 답글, 다이렉트 메시지 가능 대상 제어하기",
    "summary": "메시지 설정을 통해 상호작용을 모든 사람 또는 팔로우한 사용자만으로 독립적으로 제한하세요.",
    "steps": [
      {
        "title": "괴롭힘 방지 제어 하위 메뉴 열기",
        "description": "설정 -> 4) 메시지 설정 -> 괴롭힘 방지 알림으로 이동해 각 상호작용 그룹을 개별적으로 구성하세요.",
        "keywords": [
          "괴롭힘 방지",
          "댓글",
          "DM",
          "차단"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "차단된 키워드 및 계정 차단 목록 관리하기",
    "summary": "스팸 문구를 자동으로 필터링하고, 사용자 지정 차단 단어를 추가하거나, 차단 목록에서 계정을 검색해 차단 해제하세요.",
    "steps": [
      {
        "title": "키워드 및 차단 목록 관리하기",
        "description": "메시지 설정에서 기본 차단 목록 키워드 관리를 열어 필터를 편집하거나 차단 목록 관리를 열어 계정을 차단 해제하세요.",
        "keywords": [
          "키워드",
          "스팸",
          "차단 목록"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "접근성 플레이어, AAA 고대비, 아몰레드 모드 활성화하기",
    "summary": "고대비 테마, 최대 150% 글꼴 크기 조정, 56px 터치 대상, 동작 줄이기를 사용자 지정하세요.",
    "steps": [
      {
        "title": "접근성 플레이어 및 테마 스튜디오 활성화하기",
        "description": "설정 -> 11) 접근성 또는 고급 설정 -> 디스플레이 및 테마로 이동해 대비, 글꼴 크기, 동작 모드를 사용자 지정하세요.",
        "keywords": [
          "접근성",
          "고대비",
          "아몰레드",
          "SDH"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "오디오 설명(AD), SDH 자막, 수어 오버레이 사용하기",
    "summary": "플레이어는 AD가 활성화될 때 백그라운드 오디오 덕킹, 자막 크기 조정, 수어 오버레이 창을 지원합니다.",
    "steps": [
      {
        "title": "접근성 트랙 환경설정 구성하기",
        "description": "설정 -> 고급 -> 자막 및 접근성 트랙으로 이동해 SDH, 오디오 설명, 자막 글꼴 크기의 우선순위를 정하세요.",
        "keywords": [
          "오디오 설명",
          "SDH",
          "수어",
          "자막"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "동영상 프레임, 동영상 루프, 이미지 워터마크 캡처하기",
    "summary": "PNG/WebP 프레임을 캡처하거나 최대 5초 동영상 루프를 캡처하고, 선택적 워터마크와 빠른 공유를 지원합니다.",
    "steps": [
      {
        "title": "워터마크 및 빠른 공유 구성하기",
        "description": "설정 -> 5) 기타 설정에서 플레이어에서 프레임을 캡처하기 전에 이미지 워터마크 위치(끄기, 가운데, 오른쪽 아래)를 선택하세요.",
        "keywords": [
          "워터마크",
          "캡처",
          "스크린샷",
          "클립"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "타임스탬프 메모, 엑스레이 카드, 타임캡슐 추가하기",
    "summary": "주요 동영상 순간을 개인 메모와 함께 북마크하고, 엑스레이로 캐릭터 정보를 살펴보거나, 타임캡슐을 예약하세요.",
    "steps": [
      {
        "title": "시청 페이지에서 메모 또는 엑스레이 탭 열기",
        "description": "동영상을 시청하는 동안 엑스레이 및 메모 패널을 사용해 타임스탬프를 저장하거나 에피소드 정보를 확인하세요.",
        "keywords": [
          "엑스레이",
          "메모",
          "타임스탬프",
          "캡슐"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "학습 모드로 일본어 및 애니메이션 용어 배우기",
    "summary": "이중 언어 자막을 표시하고, A-B 반복으로 구간을 반복하며, 새 단어를 학습 덱에 저장하세요.",
    "steps": [
      {
        "title": "학습 모드 페이지(/study) 열기",
        "description": "자막이 있는 동영상을 선택하고 이중 자막 표시와 문장 반복을 활성화하세요.",
        "keywords": [
          "학습",
          "학습",
          "이중 자막",
          "단어"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "시리즈 발매 일정 추적 및 서클 커뮤니티 가입하기",
    "summary": "주간 에피소드 발매 캘린더를 보고 팬 서클과 함께 최신 에피소드 가설을 토론하세요.",
    "steps": [
      {
        "title": "발매 캘린더 및 서클 페이지 열기",
        "description": "발매 캘린더 메뉴를 사용해 애니메이션/시리즈 업데이트 알림을 활성화하고 서클 페이지를 토론방으로 사용하세요.",
        "keywords": [
          "캘린더",
          "시리즈",
          "서클",
          "커뮤니티"
        ]
      }
    ]
  }
};

export const enCatalogs = {
  "costumeThemeLabels": {
    "all": "모든 테마",
    "classic": "클래식 & 아이코닉",
    "sports": "스포츠 아레나",
    "professions": "직업",
    "fantasy": "판타지 & 역할 수행 게임",
    "scifi": "SF & 사이버",
    "matsuri": "일본 마쓰리",
    "music": "음악 & 아이돌",
    "culinary": "요리 & 카페",
    "cozy": "아늑한 & 동물",
    "adventure": "모험 & 시즌"
  },
  "costumes": {
    "sailor_cap": {
      "name": "항만 선원 모자",
      "description": "깔끔한 네이비-화이트 선원 모자, 즐거운 바닷바람 표정, 손수건입니다."
    },
    "sakura_bow": {
      "name": "사쿠라 축제 리본",
      "description": "축제 분위기의 분홍색 리본, 수줍은 아이돌의 시선, 꽃처럼 피는 미소입니다."
    },
    "cyber_visor": {
      "name": "네온 사이버 바이저",
      "description": "미래적인 청록색 AR 바이저, 픽셀 광학 시선, 사이버 미소입니다."
    },
    "oni_mask": {
      "name": "마쓰리 키쓰네 가면",
      "description": "장난스러운 미소와 등불 소품이 있는 한정 시즌 축제 가면입니다."
    },
    "crown_aurora": {
      "name": "소버린 오로라 왕관",
      "description": "오션 소버린을 위해 제작된 황금 크리스탈 왕관과 위엄 있는 고요한 눈입니다."
    },
    "kuro_director": {
      "name": "쿠로 스튜디오 디렉터",
      "description": "스튜디오 베레모, 촬영 슬레이트 소품, 날카로운 크리에이티브 디렉터의 집중력입니다."
    },
    "classic_gent": {
      "name": "멋쟁이 신사 타코",
      "description": "반짝이는 황금 외안경, 멋진 콧수염 미소, 나비넥타이입니다."
    },
    "star_guardian": {
      "name": "스타라이트 가디언 쿠로",
      "description": "빛나는 별 안경을 쓴 천상의 베레모와 마법 지팡이입니다."
    },
    "hero_red_scarf": {
      "name": "저스티스 스카프 스트라이커",
      "description": "펄럭이는 과감한 진홍색 스카프와 불타는 정의의 눈입니다."
    },
    "football_striker": {
      "name": "스트라이커 에이스 축구 선수",
      "description": "치열한 스트라이커의 시선, 땀밴드, 저지 칼라, 킥오프를 앞둔 축구공입니다!"
    },
    "football_keeper": {
      "name": "골든 글러브 키퍼",
      "description": "집중하는 골키퍼의 찡그린 눈, 키퍼 캡, 뻗어 공을 막는 모습입니다."
    },
    "football_referee": {
      "name": "경기 심판 휘슬",
      "description": "휘슬을 불고 노란색/빨간색 카드를 준비한 엄격한 심판의 눈입니다."
    },
    "basketball_mvp": {
      "name": "슬램덩크 MVP",
      "description": "버저비터에 흥분한 미소, 코트 헤드밴드, 회전하는 농구공입니다."
    },
    "tennis_ace": {
      "name": "그랜드 슬램 테니스 에이스",
      "description": "테니스 라켓을 휘두르며 깔끔한 선바이저 아래에서 멋지게 윙크하고 있습니다."
    },
    "badminton_smash": {
      "name": "셔틀콕 스매시 프로",
      "description": "번개처럼 빠른 배드민턴 집중력, 땀방울, 깃털 셔틀콕 라켓입니다."
    },
    "baseball_batter": {
      "name": "홈런 강타자",
      "description": "장난스러운 타자의 윙크, 배팅 캡, 나무 홈런 배트입니다."
    },
    "boxing_champ": {
      "name": "헤비급 챔피언",
      "description": "치열한 링 전사의 눈, 반창고, 패딩 헤드기어, 빨간색 복싱 글러브입니다."
    },
    "karate_blackbelt": {
      "name": "도장 블랙벨트 마스터",
      "description": "차분한 무술 집중력, 흰색-빨간색 하치마키, 챔피언십 금메달입니다."
    },
    "swimmer_splash": {
      "name": "오션 버터플라이 수영 선수",
      "description": "색이 있는 수영 고글과 수영모 뒤의 밝은 물보라 눈입니다."
    },
    "cyclist_aero": {
      "name": "투어 스프린트 사이클리스트",
      "description": "공기역학적 사이클 헬멧, 날렵한 스포츠 바이저, 활기찬 미소입니다."
    },
    "racer_f1": {
      "name": "에이펙스 포뮬러 레이서",
      "description": "색이 있는 바이저와 체크무늬 승리 깃발이 있는 프로 레이싱 헬멧입니다!"
    },
    "surfer_wave": {
      "name": "타이달 웨이브 서퍼",
      "description": "느긋한 선글라스, 열대 레이 목걸이, 밝은 서핑보드입니다."
    },
    "skater_street": {
      "name": "스트리트 킥플립 스케이터",
      "description": "뒤로 쓴 스케이트 캡, 환한 미소, 후드티, 스트리트 스케이트보드입니다."
    },
    "archery_ranger": {
      "name": "정밀 활 궁수",
      "description": "레이저처럼 날카로운 한쪽 눈의 조준, 화살통 칼라, 나무 활입니다."
    },
    "gym_lifter": {
      "name": "아이언 텐타클 리프터",
      "description": "무거운 강철 아령을 드는 땀 흘리는 결연한 얼굴입니다!"
    },
    "fencer_duelist": {
      "name": "로열 펜싱 결투사",
      "description": "귀족적인 집중된 시선, 깔끔한 펜싱 플뢰레, 승리의 자세입니다."
    },
    "master_chef": {
      "name": "파이브스타 마스터 셰프",
      "description": "키 큰 흰색 셰프 모자 아래 수프를 저으며 짓는 행복한 붉은 미소입니다."
    },
    "detective_noir": {
      "name": "미스터리 단서 탐정",
      "description": "호기심 많은 눈썹, 외안경 시선, 사냥모, 돋보기입니다."
    },
    "astronaut_cosmos": {
      "name": "심우주 우주비행사",
      "description": "레이저 비컨을 든 반짝이는 우주 헬멧 안의 넓은 별빛 눈입니다."
    },
    "doctor_care": {
      "name": "닥터 타코 메디컬 히어로",
      "description": "머리 거울 반사판, 청진기, 간호 키트와 함께하는 친절하고 안심되는 미소입니다."
    },
    "firefighter_rescue": {
      "name": "블레이즈 구조 소방관",
      "description": "노란색 구조 헬멧 아래 두려움 없는 소방관의 시선, 물 호스를 들고 있습니다."
    },
    "police_patrol": {
      "name": "항만 순찰 장교",
      "description": "멋진 선글라스, 뾰족한 모자, 휘슬 뒤의 날카로운 순찰 눈입니다."
    },
    "pilot_sky": {
      "name": "스카이 캡틴 비행사",
      "description": "비행 캡에 멋진 비행 고글, 황금 날개 배지, 나침반을 착용하고 있습니다."
    },
    "scholar_grad": {
      "name": "최우수 졸업생",
      "description": "학구적인 둥근 안경, 학사모, 진홍색 넥타이, 쌓인 책입니다."
    },
    "painter_atelier": {
      "name": "아틀리에 캔버스 화가",
      "description": "몽환적인 예술가의 눈, 벨벳 베레모, 다채로운 붓입니다."
    },
    "engineer_mech": {
      "name": "메카 피트 정비사",
      "description": "용접 고글, 안전 헬멧, 렌치를 착용한 기름 묻은 미소입니다."
    },
    "photo_journalist": {
      "name": "스쿱 카메라 기자",
      "description": "카메라 플래시를 받으며 경계하는 미소, 프레스 캡, 준비된 DSLR 카메라입니다."
    },
    "plumber_tako": {
      "name": "파이프 수리 장인",
      "description": "엉뚱하고 밝은 미소, 두꺼운 콧수염, 믿음직한 뚫어뻥 소품입니다."
    },
    "arcane_wizard": {
      "name": "아르카나 스타 마법사",
      "description": "별이 빛나는 뾰족한 모자 아래 빛나는 신비로운 눈, 아르카나 지팡이를 들고 있습니다."
    },
    "paladin_knight": {
      "name": "실버 크레스트 팔라딘",
      "description": "강철 투구 문장 뒤의 고귀하고 결연한 눈, 검과 방패입니다."
    },
    "viking_raider": {
      "name": "노르딕 스톰 바이킹",
      "description": "굽은 뿔 헬멧과 나무 전투 방패 아래 포효하는 송곳니 미소입니다."
    },
    "celestial_angel": {
      "name": "세라핌 후광 천사",
      "description": "떠다니는 황금 후광 아래의 순수하고 행복한 눈, 치유 빛이 있습니다."
    },
    "imp_rascal": {
      "name": "진홍색 장난꾸기 임프",
      "description": "귀여운 진홍색 뿔과 빛나는 물약 플라스크와 함께하는 장난스러운 날카로운 미소입니다."
    },
    "potion_witch": {
      "name": "미드나잇 브루 마녀",
      "description": "거품이 이는 영약을 양조하는 넓은 마녀 모자 아래 교활한 고양이 같은 윙크입니다."
    },
    "alchemist_sage": {
      "name": "그랜드 고서 연금술사",
      "description": "빛나는 룬이 적힌 고대 주문서를 살펴보는 호기심 많은 안경입니다."
    },
    "elven_oracle": {
      "name": "문라이트 엘븐 오라클",
      "description": "황금 서클릿과 떠다니는 크리스털 구슬로 둘러싸인 고요한 우주의 눈입니다."
    },
    "royal_jester": {
      "name": "카니발 궁정 광대",
      "description": "어지러운 소용돌이 눈, 장난스러운 혀 내밀기, 쌍방울 광대 모자입니다!"
    },
    "dragon_tamer": {
      "name": "엠버 드래곤 테이머",
      "description": "불타는 용의 눈, 불꽃 스카프, 크리스털 불꽃 구슬입니다."
    },
    "unicorn_dreamer": {
      "name": "파스텔 유니콘 드리머",
      "description": "진주빛 유니콘 뿔과 꽃 스카프 아래의 반짝이는 하트 눈입니다."
    },
    "pirate_corsair": {
      "name": "세븐 시즈 선장",
      "description": "트라이콘 모자, 금색 장식, 반짝이는 보물 동전과 함께 대담한 해적 미소입니다!"
    },
    "esports_pro": {
      "name": "이스포츠 아레나 챔피언",
      "description": "RGB 네온 헤드셋과 무선 프로 컨트롤러를 착용한 초집중 게이머의 눈입니다."
    },
    "mecha_pilot": {
      "name": "건담 프레임 메카 파일럿",
      "description": "V-핀 메카 문장과 전술 칼라를 착용한 무중력 전투 시선입니다."
    },
    "vr_metaverse": {
      "name": "VR 메타버스 다이버",
      "description": "네온 핑크로 빛나는 날렵한 미래형 VR 헤드셋과 놀란 입입니다."
    },
    "android_ai": {
      "name": "홀로 코어 안드로이드 유닛",
      "description": "디지털 픽셀 광학 장치, 쌍둥이 사이버 안테나, 떠다니는 홀로 태블릿입니다."
    },
    "pixel_arcade": {
      "name": "레트로 8비트 아케이드 키드",
      "description": "장난스러운 픽셀 선글라스, 캡, 최고 기록을 노리는 레트로 콘솔 컨트롤러입니다."
    },
    "cyber_hacker": {
      "name": "네온 그리드 넷러너",
      "description": "홀로그램 덱에서 방화벽을 해킹하는 신비로운 야간 투시 광학 장치입니다."
    },
    "galactic_ranger": {
      "name": "스타플릿 레이저 레인저",
      "description": "대담한 우주의 미소, 떠다니는 홀로 후광, 그리고 플라즈마 블래스터!"
    },
    "alien_ufo": {
      "name": "코스믹 UFO 방문자",
      "description": "커다랗고 반짝이는 외계인의 호기심 가득한 눈, 빛나는 더듬이, 그리고 우주 오브."
    },
    "steampunk_inventor": {
      "name": "황동 기어 발명가",
      "description": "번쩍이는 황동 렌치를 들고 있는 괴짜 단안경-고글 발명가."
    },
    "cyber_idol_v2": {
      "name": "보컬로이드 홀로그램 스타",
      "description": "반짝이는 별 아이돌의 시선을 담은 쌍둥이 빛나는 네온 사이버 헤드폰."
    },
    "time_traveler": {
      "name": "크로노 포털 여행자",
      "description": "황금 포켓 나침반을 통해 시간이 휘는 것을 지켜보는 놀란 소용돌이 시선."
    },
    "shogun_kabuto": {
      "name": "크림슨 카부토 쇼군",
      "description": "황금 초승달 카부토와 카타나 아래 위엄 있는 사무라이 시선."
    },
    "shinobi_shadow": {
      "name": "미드나잇 섀도우 닌자",
      "description": "금속 머리 보호대와 회전하는 수리검 아래 날카로운 시노비의 눈."
    },
    "kitsune_shrine": {
      "name": "이나리 신사 여우",
      "description": "흰색-빨간 여우 귀와 행운의 오미쿠지를 가진 장난스럽고 교활한 여우 눈."
    },
    "ronin_wandering": {
      "name": "떠도는 짚 로닌",
      "description": "넓은 대나무 카사 모자에 가려진 쿨하고 반쯤 감긴 무뚝뚝한 시선."
    },
    "taiko_drummer": {
      "name": "마츠리 타이코 비트",
      "description": "꼬인 마츠리 머리띠와 쌍둥이 북채로 터지는 축제 열기!"
    },
    "maiko_sakura": {
      "name": "교토 칸자시 댄서",
      "description": "우아한 기모노 깃, 꽃 칸자시 머리 장식, 그리고 그린 접이 부채."
    },
    "onsen_relax": {
      "name": "온천 온센 타월",
      "description": "머리에 접은 하얀 수건과 말차를 곁들인 행복하고 김에 찐 듯한 졸린 미소."
    },
    "ramen_yatai": {
      "name": "야타이 라멘 마스터",
      "description": "귀여운 라멘 그릇 문장과 젓가락을 착용한 군침 도는 별빛 시선!"
    },
    "daruma_luck": {
      "name": "황금 행운 다루마",
      "description": "축제 등불과 함께 행운을 가져오는 강렬한 행운 부적 눈썹."
    },
    "tengu_wind": {
      "name": "산 텐구 정령",
      "description": "빨간 오니 마스크 부적과 신성한 바람 부채를 가진 장난꾸러기 산 정령."
    },
    "sushi_chef_edo": {
      "name": "에도 스시 장인",
      "description": "꼬인 머리띠, 기모노 깃, 그리고 신선한 연어 스시 플래터!"
    },
    "idol_center": {
      "name": "무대 센터 스타 아이돌",
      "description": "눈부신 별빛 눈, 반짝이는 티아라, 리본, 그리고 빛나는 콘서트 마이크!"
    },
    "rock_shredder": {
      "name": "일렉트릭 록 슈레더",
      "description": "별 선글라스와 타오르는 진홍색 일렉트릭 기타를 든 거친 록스타 윙크!"
    },
    "dj_club_spin": {
      "name": "네온 턴테이블 DJ",
      "description": "스튜디오 DJ 헤드폰을 쓰고 바이닐 디스크를 든 신나는 비트 드롭 미소."
    },
    "symphony_maestro": {
      "name": "그랜드 오케스트라 마에스트로",
      "description": "지휘자 모자, 나비넥타이, 지휘봉을 갖춘 세련된 음악적 품위."
    },
    "violin_virtuoso": {
      "name": "문라이트 바이올리니스트",
      "description": "광택 나는 나무 바이올린을 연주하는 영혼 가득한 감은 눈 표정."
    },
    "jazz_trumpeter": {
      "name": "미드나잇 재즈 브라스",
      "description": "어두운 선글라스, 베레모, 황금 트럼펫과 함께하는 부드럽고 영혼 가득한 그루브!"
    },
    "fan_wotagei": {
      "name": "슈퍼 팬 라이트스틱",
      "description": "빛나는 투톤 라이트스틱으로 크게 응원하는 하트 눈 아이돌 서포터!"
    },
    "karaoke_diva": {
      "name": "팝 가라오케 슈퍼스타",
      "description": "하트 모양 안경과 무선 마이크로 마음껏 노래 부르기!"
    },
    "lofi_chill": {
      "name": "로파이 스터디 비트",
      "description": "김 나는 커피 머그와 아늑한 헤드폰 아래 졸리고 평화로운 분위기."
    },
    "drum_punk": {
      "name": "개러지 펑크 드러머",
      "description": "반항적인 송곳니 미소, 밴드 볼, 스파이크 클립, 그리고 드럼스틱."
    },
    "boba_lover": {
      "name": "흑설탕 보바 팬",
      "description": "귀여운 보바 컵 모자 아래 볼을 부풀리고 펄 보바티를 마시는 모습!"
    },
    "french_baker": {
      "name": "파리지앵 크루아상 베이커",
      "description": "따뜻하고 기쁜 미소, 베리 베레모, 앞치마, 그리고 바삭한 황금 바게트!"
    },
    "cafe_barista": {
      "name": "라떼 아트 바리스타",
      "description": "초록 바리스타 바이저, 앞치마, 라떼 머그를 든 매력적인 카페 윙크."
    },
    "patissier_sweet": {
      "name": "딸기 케이크 파티시에",
      "description": "크림 리본과 거품기로 달콤한 페이스트리를 장식하는 하트 가득한 눈."
    },
    "icecream_summer": {
      "name": "젤라토 콘 스쿠퍼",
      "description": "우뚝 솟은 더블 스쿱 아이스크림 콘을 핥는 상쾌하고 행복한 모습!"
    },
    "pizza_party": {
      "name": "치즈 피자 나이트",
      "description": "뜨겁고 치즈가 녹은 페퍼로니 피자 한 조각을 든 신나는 치즈 미소!"
    },
    "matcha_master": {
      "name": "의식 말차 호스트",
      "description": "거품이 이는 우지 말차를 대접하는 차분한 전통적인 환대."
    },
    "onigiri_picnic": {
      "name": "모닝 피크닉 오니기리",
      "description": "바쁜 아침 토스트 스타일의 귀여운 입으로 김 오니기리를 베어 무는 모습!"
    },
    "taiyaki_festival": {
      "name": "달콤한 타이야키 간식",
      "description": "따뜻한 황금 물고기 모양 타이야키를 든 군침 도는 행복한 반짝이는 눈."
    },
    "takoyaki_grill": {
      "name": "오사카 타코야키 플리퍼",
      "description": "뜨거운 타코야키를 뒤집는 프라이팬을 든 자랑스럽고 지글거리는 셰프의 찡그린 얼굴!"
    },
    "neko_black_cat": {
      "name": "미드나잇 네코 귀",
      "description": "장난꾸러기 고양이 눈, 수염, 방울 목걸이, 그리고 실뭉치 장난감!"
    },
    "usagi_bunny": {
      "name": "푹신한 파스텔 토끼",
      "description": "귀여운 축 처진 토끼 귀, 수줍은 분홍 볼, 그리고 딸기 리본."
    },
    "panda_bamboo": {
      "name": "졸린 대나무 판다",
      "description": "아늑한 베개를 끌어안은 둥근 판다 후드 속 졸린 귀여운 눈."
    },
    "frog_rainy": {
      "name": "비 오는 날 개구리",
      "description": "커다란 초록 잎 우산으로 비를 피하는 밝은 둥근 개구리 후드!"
    },
    "shiba_inu": {
      "name": "충직한 시바견 후드",
      "description": "푹신한 황금 시바 후드 속 신나고 통통 튀는 강아지 눈!"
    },
    "bear_honey": {
      "name": "따뜻한 꿀 테디 베어",
      "description": "달콤한 테디베어 후드, 부드러운 주근깨, 그리고 꿀이 뚝뚝 떨어지는 꿀 항아리!"
    },
    "penguin_chilly": {
      "name": "폴라 칠리 펭귄",
      "description": "겨울 목도리를 두른 둥근 귀여운 펭귄 후드와 삑삑 소리 나는 노란 고무 오리!"
    },
    "dino_chomp": {
      "name": "작은 촘프 디노",
      "description": "뾰족한 초록 공룡 원피스 속 사납지만 귀여운 이빨 드러낸 디노 포효!"
    },
    "bumble_bee": {
      "name": "윙윙거리는 꿀벌",
      "description": "빛나는 호기심 가득한 눈, 쌍둥이 흔들리는 더듬이, 그리고 달콤한 황금 꿀 항아리."
    },
    "sleepy_pajama": {
      "name": "미드나잇 스타 파자마",
      "description": "위로 올린 구름 수면 마스크와 푹신한 베개와 함께하는 아늑한 반쯤 잠든 미소!"
    },
    "sprout_chill": {
      "name": "평화로운 잎 싹",
      "description": "머리 위에 신선한 작은 초록 잎 싹이 있는 선한 분위기의 감은 미소."
    },
    "arctic_parka": {
      "name": "북극 탐험가 파카",
      "description": "황동 쌍안경을 든 모피 장식 탐험가 후드 위의 스노우 고글."
    },
    "safari_ranger": {
      "name": "정글 사파리 스카우트",
      "description": "피쓰 헬멧 아래 쌍안경으로 엿보는 호기심 가득한 정찰 눈."
    },
    "cowboy_sheriff": {
      "name": "와일드 웨스트 보안관 타코",
      "description": "넓은 카우보이 모자와 황금 별 배지를 든 교활하게 찡그린 대치 시선!"
    },
    "deep_diver": {
      "name": "심해 스쿠버 다이버",
      "description": "스쿠버 마스크와 보물 동전과 함께하는 거품 가득한 눈이 커진 수중 경이로움!"
    },
    "angler_fisher": {
      "name": "항구 부두 낚시꾼",
      "description": "짚 햇모자와 바다에 던진 낚싯대와 함께하는 인내심 있는 평화로운 미소!"
    },
    "santa_holiday": {
      "name": "윈터 산타 쿠로",
      "description": "푹신한 수염-콧수염과 선물 상자와 함께하는 명랑하고 볼이 발그레한 산타 미소!"
    },
    "halloween_pumpkin": {
      "name": "으스스한 호박 랜턴",
      "description": "속임수-간식 양동이를 든 장난스럽고 으스스하고 귀여운 잭오랜턴 미소!"
    },
    "spring_botanist": {
      "name": "봄 들판 플로리스트",
      "description": "땋은 꽃 왕관 아래 부드럽게 미소 짓는 모습과 신선한 꽃다발."
    },
    "autumn_cozy": {
      "name": "가을 메이플 니트",
      "description": "김 나는 호박 라떼를 꼭 쥔 니트 비니 속 따뜻하고 포근한 윙크!"
    },
    "mountaineer_peak": {
      "name": "정상 피크 등산가",
      "description": "탐험 나침반과 함께 높은 산 정상에서 바람에 키스 받은 승리의 미소."
    },
    "campfire_camper": {
      "name": "별이 빛나는 밤 캠퍼",
      "description": "따뜻한 비니와 빛나는 랜턴과 함께 반딧불이를 지켜보는 경이로운 눈."
    },
    "aurora_voyager": {
      "name": "오로라 얼음 항해자",
      "description": "빛나는 북방 수정 오브를 든 눈부신 프리즘 왕관 후드 탐험가!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "드리프틀링",
      "perks": [
        "하루 최대 30 가상 코인 획득 한도",
        "2가지 탄막 색상(흰색, 하늘색)",
        "150자 댓글 제한"
      ]
    },
    "1": {
      "name": "웨이브워커",
      "perks": [
        "하루 50 가상 코인 획득 한도",
        "3가지 탄막 색상 + 300자 댓글",
        "쿠로 숍에서 아바타 프레임 잠금 해제"
      ]
    },
    "2": {
      "name": "리프 학자",
      "perks": [
        "하루 80 가상 코인 획득 한도",
        "4가지 탄막 색상 + 네온 글로우 스타일",
        "500자 댓글 제한"
      ]
    },
    "3": {
      "name": "딥 익스플로러",
      "perks": [
        "하루 120 가상 코인 획득 한도",
        "5가지 탄막 색상 + 픽셀 레트로 스타일",
        "800자 댓글 & 추가 마스코트 의상"
      ]
    },
    "4": {
      "name": "심연 장인",
      "perks": [
        "하루 175 가상 코인 획득 한도",
        "6가지 탄막 색상 + 사쿠라 그라디언트 스타일",
        "1,200자 댓글 + 프레스티지 배지 오라"
      ]
    },
    "5": {
      "name": "루미너리 마에스트로",
      "perks": [
        "하루 250 가상 코인 획득 한도",
        "모든 7가지 탄막 색상 + 골드 오로라 스타일",
        "1,600자 댓글 + 모든 쿠로 숍 티어 잠금 해제"
      ]
    },
    "6": {
      "name": "오션 소버린",
      "perks": [
        "하루 최대 400 가상 코인 획득 한도",
        "소버린 Lv6 크라운 배지 & 2,000자 댓글",
        "익스클루시브 크라운 오로라 마스코트 의상 자격"
      ]
    }
  },
  "checkinRewards": {
    "1": "1일차",
    "2": "2일차",
    "3": "3일차 + 프리즈",
    "4": "4일차",
    "5": "5일차",
    "6": "6일차",
    "7": "7일차 그랜드"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "쿠로 마츠리: 사쿠라 웨이브",
      "description": "가을 애니메이션 프리미어 페스티벌을 시즌 미션과 한정 사쿠라 웨이브 배지와 함께 축하하세요!",
      "badgeText": "한정 이벤트"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "데일리 하버 체크인",
      "description": "오늘 일일 출석 연속 기록을 한 번 완료하세요."
    },
    "mis_daily_watch3": {
      "title": "3개 영상 시청",
      "description": "오늘 고유한 영상 또는 쇼츠 3개를 시청하세요."
    },
    "mis_daily_comment1": {
      "title": "사려 깊은 댓글 남기기",
      "description": "오늘 어떤 영상이든 댓글을 최소 1개 게시하세요."
    },
    "mis_daily_share1": {
      "title": "영상 공유하기",
      "description": "오늘 채팅 또는 링크로 영상 1개를 공유하세요."
    },
    "mis_weekly_watch10": {
      "title": "위클리 빈지 익스플로러",
      "description": "이번 주에 영상 10개를 시청하세요."
    },
    "mis_weekly_comments5": {
      "title": "위클리 커뮤니티 보이스",
      "description": "이번 주에 쿠로튜브 전체에 댓글 5개를 남기세요."
    },
    "mis_weekly_follow2": {
      "title": "새로운 크리에이터 발견하기",
      "description": "이번 주에 채널 2개를 팔로우하세요."
    },
    "mis_once_first_follow": {
      "title": "첫 크루 동료",
      "description": "첫 쿠로튜브 크리에이터 채널을 팔로우하세요."
    },
    "mis_once_first_upload": {
      "title": "크리에이터 데뷔",
      "description": "스튜디오에서 첫 영상 또는 쇼츠를 업로드하세요."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "마츠리 시청 마라톤",
      "description": "쿠로 마츠리 시즌 페스티벌 기간에 영상 5개를 시청하세요."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "첫 물보라",
      "description": "첫 영상을 시청하세요."
    },
    "ach_watch_10": {
      "title": "애니메이션 애호가",
      "description": "총 10개 영상을 시청하세요."
    },
    "ach_watch_25": {
      "title": "시리즈 마라토너",
      "description": "총 25개 영상을 시청하세요."
    },
    "ach_watch_50": {
      "title": "오타쿠 아키비스트",
      "description": "총 50개 영상을 시청하세요."
    },
    "ach_min_30": {
      "title": "하프아워 다이버",
      "description": "시청 시간 30분을 누적하세요."
    },
    "ach_min_120": {
      "title": "딥 스트림 보이저",
      "description": "시청 시간 120분을 누적하세요."
    },
    "ach_cmt_1": {
      "title": "첫 잔물결",
      "description": "첫 댓글을 게시하세요."
    },
    "ach_cmt_10": {
      "title": "적극적인 댓글 작성자",
      "description": "댓글 10개를 게시하세요."
    },
    "ach_cmt_30": {
      "title": "로어키퍼",
      "description": "댓글 30개를 게시하세요."
    },
    "ach_follow_1": {
      "title": "크루 신입",
      "description": "채널 1개를 팔로우하세요."
    },
    "ach_follow_5": {
      "title": "서클 서포터",
      "description": "채널 5개를 팔로우하세요."
    },
    "ach_follow_12": {
      "title": "크리에이터 후원자",
      "description": "채널 12개를 팔로우하세요."
    },
    "ach_share_1": {
      "title": "신호탄",
      "description": "영상 1개를 공유하세요."
    },
    "ach_share_10": {
      "title": "웨이브 브로드캐스터",
      "description": "영상 10개를 공유하세요."
    },
    "ach_contrib_1": {
      "title": "목소리와 시의 동료",
      "description": "커뮤니티 자막 또는 더빙 1개가 승인되었어요."
    },
    "ach_contrib_5": {
      "title": "마스터 현지화 길드",
      "description": "커뮤니티 자막 또는 더빙 5개가 승인되었어요."
    },
    "ach_up_1": {
      "title": "첫 프리미어",
      "description": "스튜디오에 영상 1개를 업로드하세요."
    },
    "ach_up_5": {
      "title": "라이징 디렉터",
      "description": "영상 5개를 업로드하세요."
    },
    "ach_up_15": {
      "title": "스튜디오 레전드",
      "description": "영상 15개를 업로드하세요."
    },
    "ach_like_5": {
      "title": "박수의 불꽃",
      "description": "영상에 좋아요 5개를 받으세요."
    },
    "ach_like_25": {
      "title": "관중의 인기 스타",
      "description": "영상에 좋아요 25개를 받으세요."
    },
    "ach_like_100": {
      "title": "호평받는 작가",
      "description": "영상에 좋아요 100개를 받으세요."
    },
    "ach_str_3": {
      "title": "고요한 조류",
      "description": "3일 출석 연속 기록을 달성하세요."
    },
    "ach_str_7": {
      "title": "위클리 앵커",
      "description": "7일 출석 연속 기록을 달성하세요."
    },
    "ach_str_14": {
      "title": "끊기지 않는 해류",
      "description": "14일 출석 연속 기록을 달성하세요."
    },
    "ach_str_30": {
      "title": "영원한 항해자",
      "description": "30일 출석 연속 기록을 달성하세요."
    },
    "ach_lvl_2": {
      "title": "리프 승급",
      "description": "레벨 2(리프 학자)에 도달하세요."
    },
    "ach_lvl_4": {
      "title": "심연 승천",
      "description": "레벨 4(심연 장인)에 도달하세요."
    },
    "ach_lvl_6": {
      "title": "오션 소버린",
      "description": "최대 레벨 6에 도달하세요."
    },
    "ach_mis_1": {
      "title": "바운티 초보자",
      "description": "미션 보상 1개를 수령하세요."
    },
    "ach_mis_10": {
      "title": "태스크마스터",
      "description": "미션 보상 10개를 수령하세요."
    },
    "ach_coins_200": {
      "title": "진주 수집가",
      "description": "평생 가상 코인 200개를 획득하세요."
    },
    "ach_coins_1000": {
      "title": "침몰한 금고",
      "description": "평생 가상 코인 1,000개를 획득하세요."
    },
    "ach_cos_1": {
      "title": "첫 코스메틱",
      "description": "쿠로 숍에서 코스메틱 아이템 1개를 소유하세요."
    },
    "ach_cos_5": {
      "title": "쿠로 패셔니스타",
      "description": "코스메틱 아이템 5개를 소유하세요."
    },
    "ach_seasonal_sakura_wave": {
      "title": "사쿠라 웨이브 전령",
      "description": "쿠로 마츠리: 사쿠라 웨이브 기간에 획득한 한정 배지."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "조수 청록 프레임",
      "description": "아바타를 위한 빛나는 심해 청록 테두리."
    },
    "frame_sakura": {
      "name": "사쿠라 블로섬 프레임",
      "description": "부드러운 사쿠라 핑크-인디고 그라디언트 아바타 링."
    },
    "frame_cyber_gold": {
      "name": "솔라 소버린 프레임",
      "description": "프레스티지 황금 사이버 후광 프레임."
    },
    "frame_aurora": {
      "name": "오로라 매트릭스 프레임",
      "description": "에메랄드와 일렉트릭 청록 오로라 반짝임."
    },
    "theme_obsidian": {
      "name": "옵시디언 웨이브 테마",
      "description": "프로필에 선명한 딥블루 악센트 배경."
    },
    "theme_sakura_night": {
      "name": "사쿠라 나이트폴 테마",
      "description": "벚꽃 황혼 카드 악센트."
    },
    "theme_abyss_neon": {
      "name": "심연 네온 그리드",
      "description": "일렉트릭 아쿠아-바이올렛 지평선 빛."
    },
    "danmu_neon_glow": {
      "name": "네온 글로우 탄막",
      "description": "날아다니는 탄막 주위에 선명한 사이버 빛을 더합니다."
    },
    "danmu_pixel_retro": {
      "name": "픽셀 아케이드 탄막",
      "description": "날카로운 레트로 아케이드 테두리 탄막 스타일."
    },
    "danmu_sakura_gradient": {
      "name": "사쿠라 그라디언트 탄막",
      "description": "투톤 핑크-하늘 탄막 캘리그래피."
    },
    "danmu_gold_aurora": {
      "name": "골드 오로라 탄막",
      "description": "권위 있는 빛나는 황금 탄막 스타일."
    },
    "pack_kuro_party": {
      "name": "쿠로 파티 스티커 팩",
      "description": "파티 & 스타라이트 댓글 스티커를 잠금 해제합니다."
    },
    "pack_sakura_chibi": {
      "name": "사쿠라 치비 스티커",
      "description": "블로섬 & 앙코르 댓글 스티커를 잠금 해제합니다."
    },
    "item_streak_freeze": {
      "name": "연속 프리즈 크리스탈",
      "description": "하루를 놓쳐도 일일 출석 연속 기록을 보호합니다."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "커스텀 마스코트",
      "subtitle": "타코를 115가지 고유 테마 의상 & 표정으로 꾸미세요.",
      "badge": "마스코트"
    },
    "sticker_pack": {
      "title": "스티커 팩",
      "subtitle": "영상 댓글 스레드를 위한 110가지 표현력 있는 스티커 팩.",
      "badge": "스티커"
    },
    "consumable": {
      "title": "유틸리티 아이템",
      "subtitle": "125가지 연속 보호막, 경험치 엘릭서 & 일일 유틸리티 아이템.",
      "badge": "아이템"
    },
    "danmaku_style": {
      "title": "탄막 스타일",
      "subtitle": "105가지 떠다니는 네온, 레트로 & 오로라 탄막 스타일.",
      "badge": "탄막"
    },
    "profile_theme": {
      "title": "프로필 테마",
      "subtitle": "120가지 분위기 있는 프로필 카드 배경 & 빛 팔레트.",
      "badge": "테마"
    },
    "avatar_frame": {
      "title": "아바타 프레임",
      "subtitle": "프로필 & 리더보드를 위한 105가지 빛나는 링 테두리.",
      "badge": "프레임"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "경험치 엘릭서",
      "effect": "시청 및 미션 경험치 획득 가속"
    },
    "coin_magnet": {
      "name": "코인 마그넷",
      "effect": "일일 활동에서 보너스 가상 코인을 끌어옵니다"
    },
    "streak_charm": {
      "name": "연속 부적",
      "effect": "엠버 열기로 출석 모멘텀을 강화합니다"
    },
    "danmu_boost": {
      "name": "탄막 부스터",
      "effect": "영상 스트림을 따라 라이브 댓글 가시성을 활성화합니다"
    },
    "upload_turbo": {
      "name": "크리에이터 터보",
      "effect": "프리미어에서 스튜디오 출시 보상을 슈퍼차지합니다"
    },
    "premiere_pass": {
      "name": "프리미어 티켓",
      "effect": "라이브 룸에서 최전방 프리미어 흥분을 부여합니다"
    },
    "live_beacon": {
      "name": "스테이지 비컨",
      "effect": "호스트에게 활기찬 라이브 응원 물결을 방송합니다"
    },
    "quest_scroll": {
      "name": "퀘스트 스크롤",
      "effect": "일일 작업에 대한 선명한 가이드 노트를 잠금 해제합니다"
    },
    "badge_polish": {
      "name": "크레스트 폴리시",
      "effect": "전시된 프로필 배지에 의식적인 광택을 더합니다"
    },
    "aegis_core": {
      "name": "이지스 코어",
      "effect": "연속 하버 출석을 지연에 대비해 완충합니다"
    },
    "echo_amp": {
      "name": "어쿠스틱 앰프",
      "effect": "리스닝 룸 안에서 사운드트랙 선명도 분위기를 조율합니다"
    },
    "archive_key": {
      "name": "볼트 키",
      "effect": "시즌 기념품을 위한 큐레이션된 수집가 볼트를 엽니다"
    },
    "lucky_pearl": {
      "name": "하버 펄",
      "effect": "보상 상자 전체에 희귀한 해양 행운을 발산합니다"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "듀",
      "duration": "30분 스프린트"
    },
    "ripple": {
      "name": "리플",
      "duration": "1시간 세션"
    },
    "tide": {
      "name": "타이드",
      "duration": "2시간 런"
    },
    "pulse": {
      "name": "펄스",
      "duration": "4시간 블록"
    },
    "crest": {
      "name": "크레스트",
      "duration": "6시간 교대"
    },
    "surge": {
      "name": "서지",
      "duration": "12시간 구간"
    },
    "prism": {
      "name": "프리즘",
      "duration": "하루 종일"
    },
    "nova": {
      "name": "노바",
      "duration": "2일"
    },
    "aurora": {
      "name": "오로라",
      "duration": "3일"
    },
    "sovereign": {
      "name": "소버린",
      "duration": "7일"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect}을(를) {duration} 동안 +{powerPct}%만큼.",
  "danmuFamilies": {
    "laser": {
      "name": "레이저 청록",
      "phrase": "하이퍼 싱크"
    },
    "hologram": {
      "name": "홀로 바이올렛",
      "phrase": "홀로 스테이지"
    },
    "koi": {
      "name": "크림슨 코이",
      "phrase": "페스티벌 히트"
    },
    "starburst": {
      "name": "스타버스트 골드",
      "phrase": "앙코르 맥스"
    },
    "mech": {
      "name": "메카 HUD",
      "phrase": "유닛-01 준비 완료"
    },
    "frost": {
      "name": "글레이셔 민트",
      "phrase": "크리스털 클리어"
    },
    "tempest": {
      "name": "템페스트 인디고",
      "phrase": "스톰 서지"
    },
    "ember": {
      "name": "선셋 엠버",
      "phrase": "불타는 장면"
    },
    "lofi": {
      "name": "카세트 로파이",
      "phrase": "칠 60FPS"
    },
    "prism": {
      "name": "프리즘 라임",
      "phrase": "퍼펙트 루프"
    },
    "celestial": {
      "name": "셀레스티얼 로즈",
      "phrase": "스타라이트 챗"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "스트림",
      "desc": "깨끗한 고대비 알약 글라이드용"
    },
    "surge": {
      "name": "서지",
      "desc": "선명한 에너지 테두리 줄무늬용"
    },
    "wave": {
      "name": "웨이브",
      "desc": "부드러운 투톤 오션 스윕용"
    },
    "dash": {
      "name": "대시",
      "desc": "공기역학적 속도선 궤적용"
    },
    "burst": {
      "name": "버스트",
      "desc": "빛나는 중심 개화 배지용"
    },
    "spark": {
      "name": "스파크",
      "desc": "불꽃 테두리 라이브 해설 배너용"
    },
    "ribbon": {
      "name": "리본",
      "desc": "빛나는 축제 리본 캘리그래피용"
    },
    "flash": {
      "name": "플래시",
      "desc": "스트로브 날카로운 프리미어 하이라이트 캡슐용"
    },
    "drift": {
      "name": "드리프트",
      "desc": "분위기 있는 시네마 마키 간판 프레임용"
    },
    "echo": {
      "name": "소버린 에코",
      "desc": "프레스티지 쌍둥이 오라 방송 명판용"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} 탄막",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower} 오라 타이포그래피.",
  "stickerUniverses": {
    "harbor": {
      "name": "하버 크루",
      "chips": [
        "선장님!",
        "항해!",
        "예!"
      ]
    },
    "boba": {
      "name": "말차 보바",
      "chips": [
        "한 모금!",
        "말차!",
        "맛있어!"
      ]
    },
    "console": {
      "name": "레트로 아케이드",
      "chips": [
        "1UP!",
        "콤보!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "앙코르 스테이지",
      "chips": [
        "앙코르!",
        "스포트!",
        "브라보!"
      ]
    },
    "cyber": {
      "name": "벡터 사이버",
      "chips": [
        "싱크!",
        "핑!",
        "부스트!"
      ]
    },
    "kotatsu": {
      "name": "윈터 코타츠",
      "chips": [
        "아늑해!",
        "포근해!",
        "따뜻해!"
      ]
    },
    "taiko": {
      "name": "마츠리 타이코",
      "chips": [
        "돈!",
        "마츠리!",
        "하이프!"
      ]
    },
    "cosmos": {
      "name": "아스트로 타코",
      "chips": [
        "궤도!",
        "노바!",
        "워프!"
      ]
    },
    "atelier": {
      "name": "픽셀 아틀리에",
      "chips": [
        "스케치!",
        "뮤즈!",
        "그려!"
      ]
    },
    "dojo": {
      "name": "시노비 도장",
      "chips": [
        "스위프트!",
        "대시!",
        "포커스!"
      ]
    },
    "lofi": {
      "name": "레이니 로파이",
      "chips": [
        "칠!",
        "무드!",
        "비트!"
      ]
    },
    "reef": {
      "name": "심연 리프",
      "chips": [
        "스플래시!",
        "다이브!",
        "펄!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "표현력 세트",
      "editionWords": [
        "조이",
        "윙크",
        "하이!"
      ],
      "desc": "애니메이션 댓글 칩을 잠금 해제합니다"
    },
    "moods": {
      "name": "데일리 무드",
      "editionWords": [
        "한 모금",
        "릴랙스",
        "노트"
      ],
      "desc": "일상 시청자 반응을 담은"
    },
    "trio": {
      "name": "치비 트리오",
      "editionWords": [
        "트리오",
        "웨이브",
        "큐티"
      ],
      "desc": "귀여운 세 개의 배지 수집가 스티커 시트"
    },
    "party": {
      "name": "워치 파티",
      "editionWords": [
        "팝콘",
        "워치",
        "조인!"
      ],
      "desc": "프리미어 & 함께 보기 응원을 특징으로 하는"
    },
    "emotes": {
      "name": "라이브 이모트",
      "editionWords": [
        "라이브!",
        "챗",
        "에코"
      ],
      "desc": "선명한 라이브 채팅 스타일 반응 스탬프"
    },
    "stamps": {
      "name": "아티잔 스탬프",
      "editionWords": [
        "스탬프",
        "실",
        "잉크"
      ],
      "desc": "스타일 있는 크리에이터 승인 배지"
    },
    "cheers": {
      "name": "치어 스쿼드",
      "editionWords": [
        "치어!",
        "웨이브",
        "레이즈"
      ],
      "desc": "높은 에너지의 팬덤 응원 스티커"
    },
    "drops": {
      "name": "앙코르 드롭",
      "editionWords": [
        "드롭!",
        "플래시",
        "앙코르"
      ],
      "desc": "수집가 앙코르 에디션 댓글 스티커"
    },
    "deluxe": {
      "name": "디럭스 박스",
      "editionWords": [
        "크라운",
        "포일",
        "VIP"
      ],
      "desc": "시그니처 포일 트림 디럭스 스티커 키트"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName} 컬렉션.",
  "frameSeries": {
    "arcane": {
      "name": "아케인 아이리스",
      "hue": "바이올렛-청록 반짝임"
    },
    "solaris": {
      "name": "솔라리스 블레이즈",
      "hue": "앰버-스칼렛 플레어"
    },
    "glacier": {
      "name": "글레이셔 프로스트",
      "hue": "크리스털 아이스 블루"
    },
    "blossom": {
      "name": "피치 블로섬",
      "hue": "페탈 로즈 미스트"
    },
    "jade": {
      "name": "제이드 랜턴",
      "hue": "빛나는 에메랄드 제이드"
    },
    "nebula": {
      "name": "네뷸라 드리프트",
      "hue": "코스믹 마젠타 인디고"
    },
    "voltage": {
      "name": "볼티지 라임",
      "hue": "일렉트릭 라임-틸"
    },
    "crimson": {
      "name": "크림슨 오니",
      "hue": "루비 & 래커 골드"
    },
    "coral": {
      "name": "코럴 라군",
      "hue": "리프 피치-틸"
    },
    "prism": {
      "name": "프리즘 스펙트럼",
      "hue": "삼색 광학 레인보우"
    },
    "midnight": {
      "name": "문릿 인디고",
      "hue": "미드나잇 사파이어 조류"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "크레스트",
      "desc": "조각된 엠블럼 링으로 제작된"
    },
    "orbit": {
      "name": "오비트",
      "desc": "이중 트랙 오비탈 베젤로 층을 이룬"
    },
    "prism": {
      "name": "프리즘",
      "desc": "굴절 크리스털 컷 테두리가 방사하는"
    },
    "halo": {
      "name": "후광",
      "desc": "부드럽게 확산되는 빛나는 후광으로 유약 처리된"
    },
    "vortex": {
      "name": "볼텍스",
      "desc": "소용돌이치는 심해 전류 테두리가 회전하는"
    },
    "filigree": {
      "name": "필리그리",
      "desc": "정교한 장인 필리그리 장식으로 상감된"
    },
    "beacon": {
      "name": "비컨",
      "desc": "하버 등대 비컨 링이 맥동하는"
    },
    "lattice": {
      "name": "래티스",
      "desc": "정밀한 기하학적 래티스 밴드로 짜여진"
    },
    "sigil": {
      "name": "시길",
      "desc": "아키비스트 신비 시길 링으로 봉인된"
    },
    "crown": {
      "name": "디아뎀",
      "desc": "소버린 계층형 디아뎀 프레임으로 단조된"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} 프레임",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "문릿 하버",
      "region": "해안 랜턴 부두"
    },
    "kagero": {
      "name": "카게로 스테이지",
      "region": "스튜디오 신스 스포트라이트"
    },
    "polar": {
      "name": "폴라 스파이어",
      "region": "북극 크리스털 첨탑"
    },
    "courtyard": {
      "name": "블로섬 코트야드",
      "region": "떠다니는 사쿠라 꽃잎"
    },
    "arcade": {
      "name": "벨벳 아케이드",
      "region": "레트로 캐비닛 스캔라인"
    },
    "trench": {
      "name": "코럴 트렌치",
      "region": "생물발광 리프 해류"
    },
    "loft": {
      "name": "스타라이트 로프트",
      "region": "자정 옥상 별자리"
    },
    "bamboo": {
      "name": "뱀부 미스트",
      "region": "고요한 제이드 숲 안개"
    },
    "shibuya": {
      "name": "네온 크로싱",
      "region": "비에 젖은 사이버 교차로"
    },
    "observatory": {
      "name": "코멧 돔",
      "region": "유리 천문 지평선"
    },
    "shrine": {
      "name": "크림슨 토리이",
      "region": "호박색 축제 신사 계단"
    },
    "vault": {
      "name": "옵시디언 볼트",
      "region": "면 처리된 어두운 현무암 챔버"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "황혼",
      "mood": "따뜻한 석양 호박 빛"
    },
    "midnight": {
      "name": "미드나잇",
      "mood": "차분한 자정 하늘빛 광택"
    },
    "aurora": {
      "name": "오로라",
      "mood": "변화하는 에메랄드 하늘 리본"
    },
    "horizon": {
      "name": "호라이즌",
      "mood": "선명한 와이드스크린 새벽 그라디언트"
    },
    "mirage": {
      "name": "미라주",
      "mood": "무지개빛 베이퍼웨이브 안개"
    },
    "glow": {
      "name": "펄스",
      "mood": "리듬감 있는 네온 윤곽 오라"
    },
    "frost": {
      "name": "림",
      "mood": "서리 낀 사파이어 얼음 광택"
    },
    "prism": {
      "name": "프리즘",
      "mood": "스펙트럼 분할 빛 굴절"
    },
    "eclipse": {
      "name": "이클립스",
      "mood": "드라마틱한 태양 코로나 테두리"
    },
    "sovereign": {
      "name": "셀레스티얼",
      "mood": "위엄 있는 금빛 별빛 분위기"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName} 테마",
  "themeItemDescTemplate": "{region}과(와) {mood}을(를) 배합한 프로필 배경.",
  "checkinDayVisuals": {
    "1": "하버 던 • 주간 연속 기록의 첫걸음",
    "2": "오픈 스카이 메도우 • 일일 코인 & 경험치 부스트",
    "3": "북극 빙하 • 3일차 코인 & 경험치 보상",
    "4": "프리즘 렌즈 랩 • 증가하는 가상 코인 보상",
    "5": "홀로 심포니 스테이지 • 크리에이터 & 시청자 경험치 부스트",
    "6": "오로라 나이트 호라이즌 • 그랜드 데이 한 걸음 전",
    "7": "오션 오로라 • 그랜드 보상 +90 코인 & +100 경험치"
  },
  "levelTierVisuals": {
    "0": "시작 지평선의 열린 파도 물결",
    "1": "크루와 함께 밝은 하늘을 탐험하기",
    "2": "빛나는 기하학적 리프 건축",
    "3": "결정질의 극지 해구 깊이 잠수하기",
    "4": "심연 홀로그램 심포니 챔버",
    "5": "큐레이터 정밀 광학 별 챔버",
    "6": "오로라 보레알리스 아래의 오션 소버린"
  },
  "shopVisualMap": {
    "frame_ocean": "선명한 심해 청록 크레스트 빛",
    "frame_sakura": "부드러운 황혼 블로섬 링",
    "frame_cyber_gold": "정밀한 황금 광학 후광",
    "frame_aurora": "에메랄드 극지 오로라 반짝임",
    "theme_obsidian": "딥 옵시디언 빙하 블루 카드",
    "theme_sakura_night": "바이올렛 나이트폴 호라이즌 테마",
    "theme_abyss_neon": "빛나는 심연 기하학적 매트릭스",
    "danmu_neon_glow": "홀로그램 네온 탄막 빛",
    "danmu_pixel_retro": "클래식 아케이드 테두리 탄막 스타일",
    "danmu_sakura_gradient": "부드러운 블로섬-투-스카이 탄막 캘리그래피",
    "danmu_gold_aurora": "극지 하늘 위 빛나는 황금 오라",
    "pack_kuro_party": "댓글을 위한 즐거운 파티 스티커",
    "pack_sakura_chibi": "댓글을 위한 축제 치비 스티커",
    "outfit_sailor_cap": "열린 바다를 항해할 준비 완료",
    "outfit_sakura_bow": "가을 블로섬 리본 스타일링",
    "outfit_cyber_visor": "벡터 랩의 미래형 AR 광학",
    "outfit_oni_mask": "한정 쿠로 마츠리 스테이지 마스크",
    "outfit_crown_aurora": "로열 오로라 크리스털 소버린 크라운",
    "item_streak_freeze": "일일 연속 기록을 보호하는 빙하 방패"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "빛나는 아바타 테두리",
    "profile_theme": "프로필 카드 장면 테마",
    "danmaku_style": "라이브 탄막 텍스트 효과",
    "sticker_pack": "커뮤니티 댓글 스티커 팩",
    "mascot_outfit": "익스클루시브 쿠로 마스코트 액세서리",
    "default": "일일 진행 유틸리티 아이템"
  }
};

export const enServices = {
  "moods": {
    "chill": {
      "label": "칠",
      "tagline": "편안하게 풀 수 있는 여유로운 페이스"
    },
    "hype": {
      "label": "하이프",
      "tagline": "고에너지 액션과 모멘텀"
    },
    "focus": {
      "label": "포커스",
      "tagline": "깊은 몰입과 꾸준한 집중"
    },
    "cozy": {
      "label": "코지",
      "tagline": "따뜻하고 편안한 분위기"
    },
    "emotional": {
      "label": "감성",
      "tagline": "진심 어린 이야기와 감동적인 전개"
    },
    "funny": {
      "label": "재미",
      "tagline": "가벼운 코미디와 웃음"
    },
    "dark": {
      "label": "다크",
      "tagline": "미스터리, 스릴러, 그리고 심야의 음모"
    },
    "educational": {
      "label": "교육",
      "tagline": "인사이트, 과학, 그리고 딥 다이브"
    }
  },
  "moodPeriods": {
    "morning": "집중된 아침",
    "midday": "정오의 발견",
    "evening": "저녁의 휴식",
    "night": "심야"
  },
  "xrayCategories": {
    "character": "캐릭터",
    "voice_actor": "성우",
    "music_track": "음악 트랙",
    "location": "장소",
    "trivia": "상식"
  },
  "contrastPresets": {
    "high_contrast_dark": "고대비 다크",
    "high_contrast_yellow": "고대비 옐로우",
    "light_box": "라이트 박스",
    "default": "기본"
  },
  "duetSupport": {
    "noMediaDevices": "이 브라우저는 카메라/마이크 캡처(getUserMedia)를 노출하지 않습니다.",
    "noMediaRecorder": "이 브라우저는 듀엣 녹화를 위한 MediaRecorder를 지원하지 않습니다.",
    "noCaptureStream": "이 브라우저는 듀엣 합성을 위한 canvas.captureStream을 지원하지 않습니다."
  },
  "policyAntiHarassment": {
    "blocked": "계정이 해당 크리에이터의 차단 목록에 있어 이 크리에이터와 상호작용할 수 없습니다.",
    "mentionDisabled": "이 사용자는 원클릭 안티 괴롭힘을 활성화했으며 @ 멘션을 받지 않습니다.",
    "oneClickFollowedOnly": "원클릭 안티 괴롭힘(팔로우한 계정만)으로 보호됨.",
    "disabledAll": "이 사용자는 메시지 설정에서 이 상호작용을 비활성화했습니다.",
    "followedOnly": "이 사용자가 팔로우한 계정으로 제한됨(안티 괴롭힘 설정)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn 패스키는 안전한 HTTPS 또는 localhost 출처가 필요합니다.",
      "unsupported": "이 WebView 또는 브라우저에서는 WebAuthn을 사용할 수 없습니다.",
      "supported": "이 기기에서는 WebAuthn 패스키가 지원됩니다."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA 키 있음(현지 클라이언트 런타임)",
      "localLabel": "로컬 전용 IndexedDB 모드; 서버 앱 체크 강제 적용 없음",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY가 구성되어 있으며, 활성 지속성은 원격 Firebase 서버 강제 적용 엔드포인트 없이 로컬 IndexedDB에서 실행됩니다.",
      "localDetail": "쿠로튜브는 로컬 IndexedDB / WebView 모드로 실행됩니다. Firebase 앱 체크 토큰은 여기에서 서버 강제 적용되지 않습니다."
    },
    "checkup": {
      "passwordTitle": "비밀번호 자격 증명",
      "passwordDescHasPwd": "계정 비밀번호는 PBKDF2 SHA-256으로 보호됩니다.",
      "passwordDescGoogle": "계정은 로컬 비밀번호 없이 Google로 로그인합니다.",
      "passwordVerified": "확인됨",
      "passwordReview": "검토",
      "mfaTitle": "2단계 인증(TOTP / 패스키)",
      "mfaDesc": "6자리 코드 또는 기기 패스키로 로그인 및 민감한 작업을 보호합니다.",
      "statusEnabled": "활성화됨",
      "statusDisabled": "비활성화됨",
      "recoveryTitle": "백업 복구 코드",
      "recoveryDesc": "인증기를 분실한 경우를 대비해 일회용 백업 코드를 보관하세요.",
      "recoveryRemaining": "{count}개 남음",
      "sessionsTitle": "활성 세션 위생",
      "sessionsDesc": "30일 이상 사용하지 않은 오래되거나 낯선 기기를 해지하세요.",
      "sessionsClean": "깨끗함",
      "sessionsStale": "{count}개 오래됨",
      "appLockTitle": "로컬 앱 잠금(PIN)",
      "appLockDesc": "백그라운드로 전환되거나 비활성 상태가 되면 앱 화면을 잠급니다."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "오픈 3D 시네마, 셀-셰이딩 & 리깅",
    "demo_ch_2": "신스 세션, OST & 어쿠스틱 공연",
    "demo_ch_3": "4K 야생동물, 오로라 보레알리스 & 우주 다큐",
    "demo_ch_4": "4K UHD, 240 FPS 슬로모 & 정밀 모션 랩",
    "demo_ch_5": "4K 사이파이, 경치 여행 & 월드 다큐"
  }
};

export const enAnalytics = {
  "cards": {
    "geography": {
      "title": "지리",
      "subtitle": "지역별 시청자 비중",
      "expandLabel": "모든 국가 보기",
      "collapseLabel": "더 적은 국가 표시",
      "rows": {
        "id": {
          "label": "인도네시아"
        },
        "us": {
          "label": "미국"
        },
        "jp": {
          "label": "일본"
        },
        "in": {
          "label": "인도"
        },
        "br": {
          "label": "브라질"
        },
        "de": {
          "label": "독일"
        },
        "other": {
          "label": "기타 국가"
        }
      },
      "expandedRows": {
        "my": "말레이시아",
        "ph": "필리핀",
        "gb": "영국",
        "kr": "한국"
      }
    },
    "gender": {
      "title": "성별",
      "subtitle": "시청자 성별 분포",
      "rows": {
        "male": {
          "label": "남성"
        },
        "female": {
          "label": "여성"
        },
        "user_specified": {
          "label": "사용자 지정"
        }
      }
    },
    "traffic_sources": {
      "title": "시청자가 이 채널을 찾는 방법",
      "subtitle": "주요 트래픽 획득 소스",
      "rows": {
        "yt_search": {
          "label": "유튜브 검색"
        },
        "suggested": {
          "label": "추천 영상"
        },
        "browse": {
          "label": "탐색 기능"
        },
        "external": {
          "label": "외부 소스"
        },
        "channel_pages": {
          "label": "채널 페이지"
        },
        "playlists": {
          "label": "재생목록"
        },
        "notifications": {
          "label": "알림"
        },
        "other_sources": {
          "label": "기타 소스"
        }
      }
    },
    "device_type": {
      "title": "기기 유형",
      "subtitle": "채널을 시청하는 데 사용된 기기",
      "rows": {
        "phone": {
          "label": "휴대전화"
        },
        "laptop": {
          "label": "노트북"
        },
        "desktop": {
          "label": "데스크톱"
        },
        "television": {
          "label": "텔레비전"
        },
        "tablet": {
          "label": "태블릿"
        }
      }
    },
    "age": {
      "title": "나이",
      "subtitle": "청중 연령대 분석",
      "rows": {
        "13_17": {
          "label": "13–17"
        },
        "18_24": {
          "label": "18–24"
        },
        "25_34": {
          "label": "25–34"
        },
        "35_44": {
          "label": "35–44"
        },
        "45_54": {
          "label": "45–54"
        },
        "55_64": {
          "label": "55–64"
        },
        "65_plus": {
          "label": "65+"
        }
      }
    },
    "subtitle_languages": {
      "title": "상위 자막/CC 언어",
      "subtitle": "가장 자주 활성화된 자막 트랙",
      "rows": {
        "cc_en": {
          "label": "영어"
        },
        "cc_id": {
          "label": "인도네시아어"
        },
        "cc_jp": {
          "label": "일본어"
        },
        "cc_es": {
          "label": "스페인어"
        },
        "cc_ko": {
          "label": "한국어"
        },
        "cc_pt": {
          "label": "포르투갈어"
        },
        "cc_cn": {
          "label": "중국어"
        },
        "cc_th": {
          "label": "태국어"
        },
        "cc_sa": {
          "label": "아랍어"
        },
        "cc_other": {
          "label": "기타 언어"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "팔로워 시청 시간",
      "subtitle": "팔로우 상태별 시청 시간 분할",
      "rows": {
        "subscribed": {
          "label": "팔로우 중"
        },
        "not_subscribed": {
          "label": "팔로우 안 함"
        }
      }
    },
    "returning_vs_new": {
      "title": "돌아온 시청자 대 신규 시청자",
      "subtitle": "충성도 높은 청중 유지 대 신규 도달",
      "rows": {
        "returning": {
          "label": "돌아온 시청자"
        },
        "new": {
          "label": "신규 시청자"
        }
      }
    },
    "viewer_activity": {
      "title": "시청자 활동",
      "subtitle": "상대 일일 활동 지수(0–100 척도)",
      "peakBadge": "최고: 토요일(96)",
      "rows": {
        "mon": {
          "label": "월요일",
          "shortLabel": "월"
        },
        "tue": {
          "label": "화요일",
          "shortLabel": "화"
        },
        "wed": {
          "label": "수요일",
          "shortLabel": "수"
        },
        "thu": {
          "label": "목요일",
          "shortLabel": "목"
        },
        "fri": {
          "label": "금요일",
          "shortLabel": "금"
        },
        "sat": {
          "label": "토요일",
          "shortLabel": "토"
        },
        "sun": {
          "label": "일요일",
          "shortLabel": "일"
        }
      }
    },
    "active_hours": {
      "title": "가장 활발한 시청 시간",
      "subtitle": "4시간 블록별 상대 시청 밀도 지수",
      "peakBadge": "피크: 20:00–24:00",
      "rows": {
        "h00_04": {
          "label": "00:00–04:00",
          "shortLabel": "00-04"
        },
        "h04_08": {
          "label": "04:00–08:00",
          "shortLabel": "04-08"
        },
        "h08_12": {
          "label": "08:00–12:00",
          "shortLabel": "08-12"
        },
        "h12_16": {
          "label": "12:00–16:00",
          "shortLabel": "12-16"
        },
        "h16_20": {
          "label": "16:00–20:00",
          "shortLabel": "16-20"
        },
        "h20_24": {
          "label": "20:00–24:00",
          "shortLabel": "20-24"
        }
      }
    },
    "viewer_interests": {
      "title": "시청자 관심사",
      "subtitle": "시청자들 사이에서 가장 인기 있는 콘텐츠 카테고리",
      "rows": {
        "gaming": {
          "label": "게임"
        },
        "technology": {
          "label": "기술"
        },
        "entertainment": {
          "label": "엔터테인먼트"
        },
        "animation": {
          "label": "애니메이션"
        },
        "music": {
          "label": "음악"
        },
        "education": {
          "label": "교육"
        }
      }
    },
    "operating_systems": {
      "title": "운영체제",
      "subtitle": "시청자 세션에 사용된 플랫폼",
      "rows": {
        "android": {
          "label": "안드로이드"
        },
        "windows": {
          "label": "Windows"
        },
        "ios": {
          "label": "iOS"
        },
        "macos": {
          "label": "macOS"
        },
        "linux": {
          "label": "Linux"
        },
        "os_other": {
          "label": "기타"
        }
      }
    },
    "average_duration": {
      "title": "평균 시청 시간",
      "subtitle": "시청자 세션 길이 분포",
      "peakBadge": "최적 구간: 5–10분",
      "rows": {
        "under_1": {
          "label": "1분 미만",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3분",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5분",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10분",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20분",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "20분 초과",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "시청 빈도",
      "subtitle": "시청자가 얼마나 자주 돌아와서 시청하는지",
      "rows": {
        "daily": {
          "label": "매일"
        },
        "several_week": {
          "label": "주 여러 번"
        },
        "weekly": {
          "label": "매주"
        },
        "several_month": {
          "label": "월 여러 번"
        },
        "rarely": {
          "label": "거의 안 함"
        }
      }
    },
    "content_discovery": {
      "title": "콘텐츠 발견",
      "subtitle": "시청자가 개별 동영상을 발견하는 방법",
      "rows": {
        "search_results": {
          "label": "검색 결과"
        },
        "recommendations": {
          "label": "추천"
        },
        "home_feed": {
          "label": "홈 피드"
        },
        "shared_links": {
          "label": "공유 링크"
        },
        "disc_playlists": {
          "label": "재생목록"
        },
        "channel_profile": {
          "label": "채널 프로필"
        }
      }
    },
    "audience_engagement": {
      "title": "시청자 참여",
      "subtitle": "시청자 상호작용 행동 분석",
      "rows": {
        "likes": {
          "label": "좋아요"
        },
        "comments": {
          "label": "댓글"
        },
        "shares": {
          "label": "공유"
        },
        "playlist_saves": {
          "label": "재생목록 저장"
        },
        "other_interactions": {
          "label": "기타 상호작용"
        }
      }
    },
    "location_type": {
      "title": "시청자 위치 유형",
      "subtitle": "시청자의 지리적 환경",
      "rows": {
        "urban": {
          "label": "도시"
        },
        "suburban": {
          "label": "교외"
        },
        "rural": {
          "label": "농촌"
        }
      }
    },
    "audience_language": {
      "title": "시청자 언어",
      "subtitle": "주 사용/선택 언어(자막과 무관)",
      "rows": {
        "lang_en": {
          "label": "영어"
        },
        "lang_id": {
          "label": "인도네시아어"
        },
        "lang_jp": {
          "label": "일본어"
        },
        "lang_es": {
          "label": "스페인어"
        },
        "lang_ko": {
          "label": "한국어"
        },
        "lang_pt": {
          "label": "포르투갈어"
        },
        "lang_cn": {
          "label": "중국어"
        },
        "lang_th": {
          "label": "태국어"
        },
        "lang_sa": {
          "label": "아랍어"
        },
        "lang_other": {
          "label": "기타"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "피크: {label} ({value})",
  "peakHourBadgeTemplate": "피크: {range}"
};

export const enUi = {
  onboardingInterests: {
    Anime: "시즌 애니메이션",
    Gaming: "게임 & e스포츠",
    Music: "음악 & 제이팝",
    VTuber: "버추얼 유튜버",
    Tech: "기술 & 코딩",
    Art: "일러스트 & 디자인",
    Cosplay: "코스프레 & 이벤트",
    Tutorial: "팁 & 튜토리얼",
  },
  channelVideoFilters: {
    terbaru: "최신",
    terpopuler: "인기",
    terlama: "오래된 순",
    publik: "공개",
    tidak_publik: "비공개",
  },
  badgeRarityLabels: {
    common: "일반",
    rare: "희귀",
    epic: "에픽",
    legendary: "전설",
    limited: "한정",
  },
  profileMascotAvatars: {
    cheerful: "활기찬 타코",
    gamer: "게이머 타코",
    music: "음악 타코",
    artist: "아티스트 타코",
    idol: "아이돌 타코",
    mecha: "메카 타코",
  },
  settingsFeedbackCategories: {
    other: "일반",
    playback: "플레이어 & 탄막",
    accessibility: "자막 & 사용자 인터페이스",
    bug: "버그 & 충돌",
    feature: "기능 제안",
    safety: "안전 & 개인정보",
  },
  postComposer: {
    vibes: {
      update: "업데이트",
      sakuga: "사쿠가",
      musik: "음악",
      diskusi: "토론",
      bts: "비하인드 신",
    },
    templates: {
      rilis: {
        label: "출시 공지",
        text: "최신 에피소드가 공개됐습니다! 어떤 장면에서 가장 소름이 돋았나요? #rilisbaru #anime",
      },
      tanya: {
        label: "팬에게 묻기",
        text: "이번 주 최고의 순간이나 캐릭터에 투표해 주세요! 댓글로 생각을 공유해 주세요! #anime",
      },
      sakuga: {
        label: "사쿠가 스포트라이트",
        text: "가장 좋아하는 클라이맥스 장면의 프레임별 애니메이션 분석. 움직임 디테일이 믿기지 않아요! #sakuga",
      },
      bts: {
        label: "비하인드 신",
        text: "최종 렌더링에 들어가기 전 이번 주 제작 과정 살짝 공개! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "확인됨",
      estimated: "추정",
      unsupported: "지원 안 함",
    },
    severity: {
      critical: "심각 (게시 차단)",
      warning: "경고 (해제 가능)",
      informational: "정보",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "검정튜브 가로 시네마틱 오프너",
    clip_synth_session: "신스 & 라이브 스튜디오 오디오 세션",
    clip_elephants_reel: "메카 애니메이션 & 3D 렌더 릴",
    clip_sakura_concert: "검정 마츠리 밤 축제 하이라이트",
    clip_glacier_expedition: "해양 & 북극 탐험 다큐멘터리",
    clip_vertical_short: "검정튜브 세로 쇼츠 클립",
    clip_moon_tycho: "티코 달 분화구 HD 타임랩스",
    clip_fractal_cube: "60FPS 프랙탈 큐브 셰이더 시뮬레이션",
    clip_ocean_splash: "120FPS 바다 파도 슬로모션",
    clip_short_cosplay: "검정튜브 캐릭터 코스튬 티저",
    clip_bbb_nest: "클래식 아침 애니메이션 컷신",
    clip_kangaroo_wild: "호주 야생동물 & 자연 클립",
  },
  studioPostingPicks: {
    pick_1: "검정 마츠리 축제",
    pick_2: "스튜디오 애니메이션 클립",
    pick_3: "사쿠라 쇼츠 스포트라이트",
  },
  studioShortsMode: {
    audioSakuraBeat: "사쿠라 웨이브 로파이",
    backdrops: {
      none: "배경 없음",
      stage_sakura: "축제 무대",
      stage_glacier: "북유럽 빙하",
      stage_aurora: "오로라",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "끝없는 버퍼링",
    playback_stuttering: "재생 끊김",
    page_hijacking: "페이지 하이재킹",
    progress_not_working: "진행 표시줄이 작동하지 않음",
    black_screen: "검은 화면",
    av_out_of_sync: "오디오/동영상 싱크 안 맞음",
    danmu_not_displayed: "탄막이 표시되지 않음",
    poor_quality: "동영상 화질 저하",
  },
  reportReasons: {
    spam: "스팸 또는 오해의 소지가 있는 콘텐츠",
    copyright: "저작권 침해 / 재업로드",
    harassment: "혐오 발언 또는 괴롭힘",
    inappropriate: "성인 콘텐츠 / 노골적 폭력",
    other: "기타",
  },
  timelineReactions: {
    hype: "신남",
    funny: "웃김",
    amazed: "놀람",
    moved: "감동",
    love: "사랑",
    awesome: "멋짐",
  },
  channelTabs: {
    beranda: "홈",
    video: "동영상",
    short: "쇼츠",
    live: "라이브",
    playlist: "재생목록",
    postingan: "게시물",
  },
  downloadFilterTabs: {
    all: "전체",
    anime: "애니메이션",
    original: "오리지널",
    mv: "MV & 음악",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "탄막",
      Subtitle: "자막",
      "60FPS": "60FPS",
      Download: "다운로드",
      PiP: "PiP",
      Akun: "계정",
    },
    categories: {
      Akun: "계정 & 프로필",
      "Menonton video": "재생 & 60FPS",
      "Mengunggah video": "크리에이터 스튜디오",
      Komentar: "댓글 & 탄막",
      "Keamanan & privasi": "보안 & 개인정보",
      "Masalah teknis": "버그 & 기술",
      Lainnya: "기타",
    },
    topicSettingsMap: {
      "Pemutaran Video": "재생 설정",
      "Aksesibilitas & Tampilan": "접근성 설정",
      "Koleksi & Offline": "다운로드 설정",
      "Notifikasi & Ringkasan": "알림 설정",
      "Keamanan & Privasi": "보안 & 개인정보",
      "Anti-Pelecehan & Keselamatan": "댓글 안전",
      "Manajemen Waktu & Kesejahteraan": "디지털 웰빙",
      "Interaksi & Komunitas": "상호작용 설정",
      "Akun & Profil": "계정 설정",
      "Langganan & Feed": "피드 설정",
      "Studio Kreator": "크리에이터 스튜디오 열기",
      KuroShorts: "검정쇼츠 열기",
      "Bantuan Teknis": "도움말 & 진단",
    },
  },
  homeFeedTabs: {
    recommended: "추천",
    popular: "인기",
    latest: "최신",
    following: "팔로잉",
  },
  memoriesTimezones: {
    "Asia/Jakarta": "자카르타 (WIB)",
    "Asia/Makassar": "마카사르 (WITA)",
    "Asia/Jayapura": "자야푸라 (WIT)",
    "Asia/Singapore": "싱가포르 (SGT)",
    "Asia/Tokyo": "도쿄 (JST)",
    "America/Los_Angeles": "로스앤젤레스 (PT)",
    "America/New_York": "뉴욕 (ET)",
    "Europe/London": "런던 (UK)",
    UTC: "UTC",
  },
  notificationFilters: {
    all: "전체",
    comments: "댓글",
    mentions: "멘션",
    subscriptions: "팔로잉",
  },
  rewardsTabs: {
    overview: "출석체크",
    missions: "미션",
    badges: "배지",
  },
  seriesWatchlistLabels: {
    watching: "시청 중",
    plan_to_watch: "시청 예정",
    completed: "완료",
    dropped: "중단",
  },
  settingsRootSections: {
    account: "계정 & 웰빙",
    alerts: "알림 & 메시지",
    preferences: "기본 설정 & 재생",
    support: "지원 & 정책",
  },
  shopPage: {
    categories: {
      all: "전체",
      mascot_outfit: "의상",
      avatar_frame: "프레임",
      profile_theme: "테마",
      danmaku_style: "탄막",
      sticker_pack: "스티커",
      consumable: "소모품",
    },
    sortOptions: {
      featured: "추천",
      price_asc: "낮은 가격",
      price_desc: "높은 가격",
      rarity: "최고 희귀도",
    },
    mascotExpressions: {
      happy: "행복",
      excited: "신남",
      angry: "화남",
      sad: "슬픔",
      love: "사랑",
      winking: "윙크",
      surprised: "놀람",
      scared: "무서움",
      sleeping: "졸림",
      "thumbs-up": "좋아요",
      costume: "기본",
    },
    frameBackdrops: {
      void: "어두움",
      ocean: "바다",
      sakura: "사쿠라",
    },
  },
  shortsFeedbackIssues: {
    stutter: "동영상 끊김 / 버퍼링",
    audioSync: "오디오 싱크 안 맞음",
    blurry: "흐릿한 동영상 화질",
    subtitles: "맞지 않는 자막",
    buttons: "버튼이 반응하지 않음",
    layout: "화면 레이아웃 문제",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "카게로 렌더웍스",
      title: "카게로 렌더웍스",
      message: "업로드됨: Big Buck Bunny 4K 60fps — 블렌더 오픈소스 애니메이션 영화.",
      timeAgo: "16시간 전",
    },
    n2: {
      author: "벡터 옵틱 랩",
      title: "벡터 옵틱 랩",
      message: "업로드됨: 빠른 모션 테스트 240 FPS & 네이티브 120 FPS 벤치마크.",
      timeAgo: "5시간 전",
    },
    n3: {
      author: "추천",
      title: "추천",
      message: "오로라 타임랩스 — 북극광 녹색 하늘 1080p",
      timeAgo: "35분 전",
    },
    n4: {
      author: "추천",
      title: "추천",
      message: "Hyperbubble — 크리스마스를 위한 신시사이저 [공식 MV HD]",
      timeAgo: "7시간 전",
    },
    n5: {
      author: "좋아요 6개를 받았습니다",
      title: "좋아요 6개를 받았습니다",
      message: "\"60 FPS 애니메이션 디테일이 정말 선명해요!\" (Big Buck Bunny 4K에서)",
      timeAgo: "2시간 전",
    },
    n6: {
      author: "검정튜브 시스템",
      title: "검정튜브 업데이트 v1.1.7",
      message: "4K & 240 FPS 동영상 카탈로그와 멀티 윈도우 지원이 활성화되었습니다!",
      timeAgo: "4시간 전",
    },
    n7: {
      author: "나디아 키라나",
      title: "나디아 키라나",
      message: "댓글에 답글을 달았습니다: \"완전 동의해요, 봄 숲 장면이 정말 멋져요!\"",
      timeAgo: "1일 전",
    },
    n8: {
      author: "바가스 프라코소",
      title: "바가스 프라코소",
      message: "댓글에서 당신을 멘션했습니다: \"@takokuro 이 240 FPS 데모를 봐보세요\"",
      timeAgo: "2일 전",
    },
    welcome: {
      senderName: "검정튜브 시스템",
      title: "검정튜브에 오신 것을 환영합니다!",
      message: "크리에이터 계정이 준비되었습니다. 프로필 기능, 분석, 업로드를 탐색하고 최고의 작품을 업로드하세요.",
    },
  },
  simulatedNotifications: {
    justNow: "방금",
    uploadSintel: "업로드됨: Sintel 1080p 블렌더 오픈 무비 리뷰!",
    mentionFractal: "댓글에서 당신을 멘션했습니다: \"@takokuro 이 새로운 4K 50fps 프랙탈을 봐보세요!\"",
    premiereWildlife: "4K 60FPS 프리미어 시작: 세계 야생동물 다큐멘터리",
    likedSynth: "댓글에 좋아요를 눌렀습니다: \"Hyperbubble 아날로그 신스 사운드가 멋져요\"",
  },
  relativeTime: {
    justNow: "방금",
    yesterday: "어제",
    lastWeek: "지난주",
    lastMonth: "지난달",
    today: "오늘",
    secondsAgo: "{count}초 전",
    minutesAgo: "{count}분 전",
    hoursAgo: "{count}시간 전",
    daysAgo: "{count}일 전",
    weeksAgo: "{count}주 전",
    monthsAgo: "{count}개월 전",
    yearsAgo: "{count}년 전",
  },
  notificationDigest: {
    forYou: "맞춤 추천",
    receivedLikes: "좋아요 {count}개를 받았습니다",
    dailyDigest: "일일 다이제스트",
    weeklyDigest: "주간 다이제스트",
    digestSummary: "다이제스트 요약",
    digestSuffix: "다이제스트",
    digestCount: "{cadence} 다이제스트: 업데이트 {count}개",
    updatesFromChannels: "{channels}개 채널에서 업데이트 {count}개 ({cadence}).",
    noNewUpdates: "{cadence} 다이제스트에 새 업데이트가 없습니다 ({period}).",
    uploadedPrefix: "업로드됨: ",
    mentionedPrefix: "댓글에서 당신을 멘션했습니다: ",
    repliedPrefix: "댓글에 답글을 달았습니다: ",
    likedPrefix: "댓글에 좋아요를 눌렀습니다: ",
    premierePrefix: "4K 60FPS 프리미어 시작: ",
    summaryUpdates: "이 요약에 업데이트가 {count}개 있습니다.",
  },
  eqPresets: {
    flat: "플랫",
    anime_ost: "애니메이션 OST",
    anime_vocals: "애니메이션 보컬",
    voice: "보이스 부스트",
    bass_boost: "베이스 부스트",
    concert: "콘서트",
    night: "야간 모드",
  },
  shortcutActions: {
    play_pause: "재생 / 일시정지",
    seek_back: "뒤로 탐색",
    seek_forward: "앞으로 탐색",
    mute: "음소거",
    fullscreen: "전체 화면",
    theater: "극장 모드",
    captions: "자막",
    danmaku: "탄막 켜기/끄기",
    pip: "화면 속 화면",
    volume_up: "볼륨 높이기",
    volume_down: "볼륨 낮추기",
    help: "키보드 단축키",
  },
  helpCategories: {
    Semua: "전체",
    "Aksesibilitas & Tampilan": "접근성 & 표시",
    "Akun & Profil": "계정 & 프로필",
    "Anti-Pelecehan & Keselamatan": "괴롭힘 방지 & 안전",
    "Bantuan Teknis": "기술 지원",
    "Interaksi & Komunitas": "상호작용 & 커뮤니티",
    "Keamanan & Privasi": "보안 & 개인정보",
    Klip: "클립",
    "Klip, Catatan & X-Ray": "클립, 노트 & 엑스레이",
    "Koleksi & Offline": "라이브러리 & 오프라인",
    KuroShorts: "검정쇼츠",
    "Langganan & Feed": "구독 & 피드",
    "Manajemen Waktu & Kesejahteraan": "시간 관리 & 웰빙",
    "Memulai & Navigasi": "시작하기 & 내비게이션",
    "Mode Belajar": "학습 모드",
    "Mode Belajar, Seri & Circle": "학습 모드, 시리즈 & 서클",
    "My KuroCoin & Monetisasi": "내 검정코인 & 수익 창출",
    "Notifikasi & Ringkasan": "알림 & 다이제스트",
    "Pemutaran Video": "동영상 재생",
    "Pencarian & Personalisasi": "검색 & 개인화",
    "Studio Kreator": "크리에이터 스튜디오",
  },
  seedUsers: {
    adminBio: "공식 검정튜브 플랫폼 관리자. 커뮤니티 안전과 안정성을 관리하고 있습니다.",
    creatorBio: "공식 검정튜브 크리에이터 채널. 매주 토요일마다 양질의 콘텐츠를 공개합니다!",
    modBio: "검정튜브 커뮤니티 운영자.",
    viewerBio: "열렬한 애니메이션 팬 & 충성스러운 검정튜브 시청자.",
  },
  demoSeed: {
    deletingProgress: "{collection}에서 데모 문서를 삭제하는 중...",
    deletingMediaProgress: "저장소 /demo/에서 미디어 파일을 정리하는 중...",
    deletingDone: "완료! 문서 {deletedDocs}개와 /demo/ 파일 {deletedFiles}개를 삭제했습니다.",
    chapterIntro: "오프닝 & 인트로",
    chapterMain: "메인 장면",
    chapterOutro: "요약 & 아웃트로",
    danmakuSmooth: "네이티브 {quality} • {fps} FPS 스트림이 정말 부드럽습니다!",
    danmakuSync: "오디오와 영상이 완벽하게 동기화되었습니다!",
    pinnedComment: "공식 오픈 라이선스 {quality} ({fps} FPS) 스트림 — 바로 부드럽게 재생됩니다!",
    demoGenerationAborted: "데모 데이터 생성이 취소되었습니다.",
    preparingUsers: "데모 시청자 계정 {index}/{total} 준비 중: {name}",
    preparingChannels: "데모 채널 {index}/{total} 준비 중: {name}",
    preparingVideos: "동영상 {index}/{total} 준비 중: {title}...",
    preparingShorts: "쇼츠 {index}/{total} 준비 중: {title}...",
    preparingBanners: "추천 배너 & 데모 재생목록 준비 중...",
    fillDone: "완료! 16:9 오픈소스 동영상 {videos}개 & 쇼츠 {shorts}개가 시청 준비가 되었습니다.",
    playlistTitle: "저작권 없는 동영상 컬렉션: 4K 60fps, 240fps & 애니메이션",
    playlistDesc: "오픈소스 블렌더 4K 영화, 240 FPS 모션 벤치마크, CC-BY MV, 자연 탐험을 엄선한 재생목록.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — CC-BY 오픈 무비",
      b1Subtitle: "블렌더 재단 3D 애니메이션을 울트라 HD 4K 60 FPS 또는 데이터 절약형 360p로 시청하세요.",
      b2Title: "음악 존: Hyperbubble 신스 MV & CC-BY 공연",
      b2Subtitle: "공식 크리에이티브 커먼즈 아날로그 신시사이저 뮤직비디오를 선명한 오디오로 즐기세요.",
      b3Title: "240 FPS 모션 랩 & 4K 세계 풍경",
      b3Subtitle: "네이티브 240 FPS 스트림, 4K 50 FPS 프랙탈, 풀 HD 오로라로 플레이어를 벤치마크하세요.",
    },
  },
  demoVtt: {
    welcome: "검정튜브에 오신 것을 환영합니다: {title}",
    opening: "선명한 시각적 프레이밍과 균형 잡힌 오디오가 돋보이는 오프닝 시퀀스.",
    mainScene: "재생과 정확히 동기화된 메인 장면을 소개합니다.",
    motionClarity: "움직임 선명도, 색감, 부드러운 장면 전환에 주목해 보세요.",
    adaptivePlayback: "적응형 재생이 자막을 모든 타임스탬프에 정확히 맞춥니다.",
    switchTracks: "자막 메뉴에서 데모 트랙이나 AI 번역 사이를 언제든지 전환하세요.",
    closing: "마무리 구간과 요약 하이라이트에 다가가고 있습니다.",
    thanks: "{title}을(를) 검정튜브에서 시청해 주셔서 감사합니다.",
  },
  stage11Seed: {
    serAzureSynopsis: "사이버펑크 해양 탐험가가 가라앉은 타워 유적을 탐험하며 세계 기억의 잃어버린 조각을 회수합니다.",
    serSakuraSynopsis: "전통 멜로디와 현대 비트를 결합한 전자 신스 프로듀서 듀오에 관한 뮤지컬 애니메이션 시리즈.",
    ssnAzure1Synopsis: "첫 번째 심해 구역으로 하강이 시작됩니다.",
    ssnAzure2Synopsis: "수심 8,000미터의 타워 코어에서의 대결.",
    epAz101Title: "푸른 바다의 문",
    epAz101Synopsis: "검정이 첫 번째 바다 타워를 봉인 해제하고 신비한 보컬 신호를 발견합니다.",
    epAz102Title: "유리 복도의 메아리",
    epAz102Synopsis: "수중 복도의 수호자와의 첫 만남.",
    epAz201Title: "네온 리액터의 각성",
    epAz201Synopsis: "새로운 내비게이션 시스템과 두 가지 도전으로 두 번째 시즌에 진입합니다.",
    epSk101Title: "시부야의 첫 음표",
    epSk101Synopsis: "황혼의 옥상 무대 데뷔 공연.",
    relAzEp3Title: "깊은 해류의 교향곡",
    relSkEp2Title: "봄밤의 울림",
    relAzEp4Title: "해구의 끝에서 빛",
    reqJaNote: "오프닝 대사 타이밍이 포함된 전체 일본어 자막이 필요합니다.",
    reqIdNote: "에피소드 2 설정 나레이션을 위한 인도네시아어 음성 더빙.",
    ievDecisionTitle: "아주르 타워 갈림길",
    ievDecisionPrompt: "다음 장면의 다이빙 경로를 선택하세요:",
    ievChoiceKoridor: "유리 복도로 들어가기 (0:14)",
    ievChoiceReaktor: "네온 리액터로 다이빙하기 (0:02)",
    ievQuizTitle: "바다 지식 퀴즈",
    ievQuizPrompt: "딥 아주르 타워 내부의 주요 에너지원은 무엇인가요?",
    ievQuizExplanation: "블루 레조넌스 코어가 심해 압력 안정성을 유지합니다.",
    ievQuizChoiceA: "블루 레조넌스 코어",
    ievQuizChoiceB: "붉은 화산 결정",
    ievQuizChoiceC: "남쪽 구름 터빈",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "에피소드 02 \"Starlight Journey\"의 비하인드 신: 노을 하늘 색감과 네온 글로우 조명이 이제 최종 합성에 들어갔습니다. 기다려 주셔서 모두 감사합니다!",
      createdAt: "2시간 전",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "렌지 애니메이션",
          text: "조명 그라데이션이 정말 생동감이 있어요! 출시가 기다려져요.",
          time: "1시간 전",
        },
        {
          id: "r2",
          author: "미카_채널",
          text: "합성 팀의 비하인드 신 분석도 있을까요?",
          time: "42분 전",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "검정튜브에서 월말 스페셜을 골라 주세요! 우승한 옵션은 다음 주에 스튜디오 팀과 함께 바로 제작에 들어갑니다.",
      createdAt: "1일 전",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — 어쿠스틱 리믹스 MV", votes: 540 },
        { id: "opt2", label: "애니메이션 팀과의 라이브 Q&A", votes: 315 },
        { id: "opt3", label: "3D 캐릭터 리깅 분석", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "카이토비트",
          text: "어쿠스틱 리믹스 MV에 투표했어요! 원곡을 계속 반복해서 듣고 있었어요.",
          time: "18시간 전",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "\"Neo Tokyo Dream\"의 배경 음악과 오프닝 테마 아카이브가 이제 채널 재생목록 안에서 마스터 오디오 품질로 제공됩니다.",
      createdAt: "4일 전",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "소라신스",
          text: "헤드폰으로 들으니 베이스 마스터링과 앰비언트 패드가 정말 선명하게 들려요.",
          time: "3일 전",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "커뮤니티와 함께 팔로워 1,000명을 돌파했습니다! 모든 댓글, 피드백, 응원이 독립 애니메이션 품질에 대한 우리의 헌신을 북돋아 줍니다.",
      createdAt: "1주 전",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "하나_아트",
          text: "마일스톤 축하해요! 애니메이션 커뮤니티를 위해 계속 창작해 주세요.",
          time: "5일 전",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "클래식 에피소드 아카이브를 위한 새로운 다국어 자막 지원을 준비하고 있습니다. 아래에 원하는 언어나 용어집 수정 사항을 남겨 주세요.",
      createdAt: "2주 전",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "나츠메_서브",
          text: "인도네시아어와 일본어 이중 자막이 공부에 정말 도움이 될 것 같아요!",
          time: "1주 전",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"],
    daysShortEn: ["일", "월", "화", "수", "목", "금", "토"],
    monthsEn: [
      "1월",
      "2월",
      "3월",
      "4월",
      "5월",
      "6월",
      "7월",
      "8월",
      "9월",
      "10월",
      "11월",
      "12월",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "에헤헤~ 간지러워! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "검정이 당신을 사랑해요! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "쓰다듬어 줘서 고마워! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "행복! (≧▽≦)♡",
      sad: "슬픔... (╥﹏╥)",
      scared: "깜짝 놀랐어! (⊙д⊙)",
      angry: "으~ 화났어! (ง •̀_•́)ง",
      jealous: "질투나! (¬_¬')",
      love: "사랑이 가득해! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "엄청 신나! ヽ(>∀<☆)ノ",
      winking: "윙크! (｡•̀ᴗ-)✧",
      thinking: "애니메이션 생각 중... (￣ω￣;)",
      "thumbs-up": "최고! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["효과 없음", "검정 HUD", "사쿠라 프레임", "스튜디오 비네트"],
  },
  videos: enVideos,
  legal: enLegal,
  zones: enZones,
  settingsSchema: enSettingsSchema,
  helpTopics: enHelpTopics,
  catalogs: enCatalogs,
  services: enServices,
  analytics: enAnalytics,
  ui: enUi,
} as const;

export const enDynamic: Record<string, string> = {
  welcomeUser: "환영합니다, {username}",
  videosAvailable: "동영상 {count}개 사용 가능",
  downloadedFile: "{fileName} 다운로드됨",
  externalLinkWarning: "{brand}을(를) 떠나 타사 사이트로 이동합니다. 개인정보나 비밀번호를 입력하기 전에 이 도메인을 신뢰할 수 있는지 확인하세요.",
  channelNoVideosInCategory: "\"{category}\" 카테고리에 동영상이 없습니다.",
  memoriesWatchedYearsAgoOne: "{channelName} • {yearsAgo}년 전 시청",
  memoriesWatchedYearsAgoOther: "{channelName} • {yearsAgo}년 전 시청",
  memoriesYearsAgoGroupOne: "{yearsAgo}년 전 ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo}년 전 ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo}년 전 • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo}년 전 • {year}",
  memoriesItemCountOne: "추억 {count}개",
  memoriesItemCountOther: "추억 {count}개",
  wantTo: "{resolvedAction}하시겠습니까?",
  stepOf3AccountPersonalization: "3단계 중 {step}단계: 계정 개인화",
  copiedToClipboard: "{label}이(가) 클립보드에 복사됨",
  views: "조회수 {formattedViews}회",
  followers: "팔로워 {formattedSubs}명",
  posts: "{channelTitle} 게시물",
  postsBy: "{channelTitle}님의 게시물",
  voted: "투표함: {label}",
  inviteCodeCopied: "초대 코드 {inviteCode} 복사됨!",
  approved: "{displayName} 승인됨.",
  roleChangedTo: "역할이 {nextRole}(으)로 변경됨.",
  feedUrlCopied: "{format} 피드 URL 복사됨",
  xmlFileDownloaded: "{format} XML 파일 다운로드됨",
  subscribeRssOrAtomFor: "{targetTitle}에 대해 RSS 또는 Atom 구독",
  rssAtomFeed: "RSS & Atom 피드 {targetTitle}",
  totalPublicItems: "전체 공개 항목: {totalItems}개",
  xmlPreview: "XML 미리보기 ({format})",
  downloadXml: ".{format}.xml 다운로드",
  opmlImportFollowedDuplicateFailed: "OPML 가져오기: 팔로우 +{subscribedCount}개, 중복 {duplicateCount}개, 실패 {failedCount}개",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF 검증 활성화 • 가져오기당 최대 {value1}개 개요",
  extraOutlinesExceededTheLimitAnd: "추가 개요 {truncatedCount}개가 {maxLimit}개 제한을 초과하여 건너뛰었습니다.",
  confirmImportChannels: "가져오기 확인 ({readyCount}개 채널)",
  importResultSucceededDuplicateFailed: "가져오기 결과: 성공 {subscribedCount}개 • 중복 {duplicateCount}개 • 실패 {failedCount}개",
  retryFailedItems: "실패한 항목 {retryableFailedItemsCount}개 다시 시도",
  guides: "가이드 {helpTopicsCount}개",
  searchFromHelpGuidesEG: "{helpTopicsCount}개 도움말 가이드에서 검색 (예: 4K, 자막, 계정, 다운로드)...",
  tryChangingYourSearchKeywordOr: "검색 키워드를 변경하거나 사용 가능한 {helpTopicsCount}개 주제 중 다른 카테고리를 선택해 보세요.",
  showAll: "전체 보기 ({helpTopicsCount})",
  steps: "{stepsCount}단계",
  loadMoreRemaining: "더 불러오기 (남은 {visibleCount}개)",
  kidsProfileCreated: "어린이 프로필 \"{kidsName}\"이(가) 생성되었습니다!",
  uploading: "{bannerProgress}% 업로드 중",
  links: "링크 {linksCount}개",
  swappedWith: "\"{keyName}\"을(를) \"{conflictLabel}\"(으)로 교체했습니다.",
  shortcutUpdatedTo: "단축키가 \"{keyName}\"(으)로 업데이트됨",
  lowContrast1451: "낮은 대비 ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "보안 점수: {score}/100",
  activeSessions: "활성 세션 ({sessionsCount}개)",
  youCanChangeYourNicknameAgain: "닉네임을 다시 변경할 수 있는 날까지 {cooldownDaysLeft}일 남았습니다.",
  cooldownNoteD: "쿨다운 참고: {cooldownDaysLeft}일",
  saveDateOfBirthAs: "생년월일을 \"{value1}\"(으)로 저장하시겠습니까?",
  avgMinDaily: "일평균 {avgMinutes}분",
  everyMin: "{breakIntervalMinutes}분마다",
  getAllYourNotificationsAsA: "모든 알림을 {value1}에 일일 다이제스트로 받아보세요. 전달 시간을 맞춤 설정하려면 탭하세요.",
  silenceNotificationsDuringTapToCustomize: "{value1} – {value2} 동안 알림을 무음으로 설정합니다. 시간을 맞춤 설정하려면 탭하세요.",
  currentBrowserPermission: "현재 브라우저 권한: {notifPerm}",
  browserNotificationPermission: "브라우저 알림 권한: {res}",
  cleared: "{value1} 지워짐",
  thisClearsTemporaryThumbnailsSearchCache: "임시 썸네일, 검색 캐시, 런타임 캐시를 지웁니다 (~{value1}). 저장된 오프라인 다운로드와 계정 로그인은 그대로 유지됩니다.",
  effectiveCapP: "유효 상한: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "이 기기에서 다운로드한 동영상 {count}개 ({value2})를 삭제하시겠습니까? 온라인 북마크와 재생목록은 그대로 유지됩니다.",
  feedbackReceivedRefThankYouFor: "피드백을 받았습니다 (참조: {feedbackSubmittedRef}). 검정튜브를 개선하는 데 도움을 주셔서 감사합니다!",
  updated: "{name} 업데이트됨",
  muted: "{authorName} 음소거됨.",
  blocked: "{authorName} 차단됨.",
  postIn: "{circleName}에 게시",
  imageAttachments9: "이미지 첨부 ({totalImages}/9)",
  pollOptions5: "설문 옵션 ({pollOptionsCount}/5)",
  option: "옵션 {value1}",
  attachScene: "장면 {value1} 첨부",
  scene: "장면 {value1}",
  startAt: "{formattedTs}부터 시작",
  experimentStatusUpdated: "실험 상태가 업데이트되었습니다 ({action}).",
  passedWithNoCriticalIssuesWarning: "심각한 문제 없이 통과 ({warning}개 경고)",
  aspectResolutionContrastHeuristicsOverlapCps: "종횡비/해상도/대비 휴리스틱 + 겹침 & {subtitleMaxCpsWarn} CPS 제한",
  contributionApprovedAddedAsAnOfficial: "기여 \"{label}\"이(가) 승인되어 공식 트랙으로 추가되었습니다! ({contributorName}님에게 +50 경험치)",
  xRayCardApprovedPublished: "엑스레이 카드 \"{title}\"이(가) 승인되어 게시되었습니다.",
  editDetails: "세부정보 수정 {title}",
  play: "{title} 재생",
  searchLanguagesEnglishIndonesian: "{WORLD_LANGUAGESCount}+개 언어 검색 (영어, 인도네시아어, 日本語, العربية...)",
  close: "{title} 닫기",
  videos: "동영상 {value1}개",
  originalVideoLanguageLanguages: "원본 동영상 언어 ({WORLD_LANGUAGESCount}+개 언어)",
  lyrics: "가사 ({value1})",
  dubbing: "{value1} 더빙",
  version: "{value1} 버전",
  supports1UpToGlobalLanguages: "전 세계 {WORLD_LANGUAGESCount}+개 언어까지 지원 (>1개)",
  lyrics_2: "가사 ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+개 언어",
  captionValidationCuesMaxChSec: "자막 검증: 큐 {cuesCount}개 • 최대 {maxCps}자/초",
  orAutoGenerateAiSubtitlesIn: "또는 다음 {WORLD_LANGUAGESCount}+개 언어 중 하나로 AI 자막을 자동 생성하세요:",
  generateAiSubtitles: "AI 자막 생성 ({value1})",
  lines: "{linesCount}줄",
  previewS: "{value1}초에 미리보기",
  tipUploadRepeatedlyToAddUp: "팁: 반복 업로드하여 최대 {WORLD_LANGUAGESCount}+개 언어까지 추가하거나, 여러 파일을 한 번에 선택하세요 (접미사 예: ",
  tipAddVideoVersionsInUp: "팁: 최대 {WORLD_LANGUAGESCount}+개 언어로 동영상 버전을 추가하거나 여러 파일을 한 번에 업로드하세요.",
  attachedTracks: "첨부된 트랙 ({tracksCount}개)",
  deleteTrack: "트랙 {label} 삭제",
  uploadThumbnailsForUpToViewer: "최대 {WORLD_LANGUAGESCount}+개 시청자 언어용 썸네일 업로드 (선택 사항)",
  uploadYourOwnCustomThumbnailImages: "언어별로 사용자 지정 썸네일 이미지를 직접 업로드하세요 (전 세계 최대 {WORLD_LANGUAGESCount}+개 언어). 피드 & 플레이어의 썸네일이 시청자의 앱 또는 기기 언어에 자동으로 맞춰집니다.",
  addLanguageThumbnailAttached: "언어 썸네일 추가 ({entriesCount}개 첨부됨)",
  replaceThumbnailImage: "썸네일 이미지 교체 ({selectedLang})",
  thumbnailTranslations: "썸네일 번역 ({entriesCount}개)",
  replaceImage: "{langCode} 이미지 교체",
  deleteThumbnailTranslation: "썸네일 번역 {langCode} 삭제",
  noActiveWebhookIsSubscribedTo: "{eventType}에 구독 중인 활성 웹훅이 없습니다.",
  webhookSDelivered: "웹훅 {delivered}개 전달됨.",
  uploading_2: "{value1}% 업로드 중...",
  isLiveNow: "{hostName}님이 지금 라이브 중입니다!",
  visibilityUpdatedForVideos: "{selectedIdsCount}개 동영상의 공개 범위가 업데이트됨",
  zoneUpdatedForVideos: "{selectedIdsCount}개 동영상의 존이 업데이트됨",
  videosDeleted: "동영상 {selectedIdsCount}개 삭제됨",
  select: "{title} 선택",
  deleteText: "{title} 삭제",
  commentsOnYourVideos: "내 동영상의 댓글 ({commentsCount}개)",
  danmakuOnYourVideos: "내 동영상의 탄막 ({danmakuListCount}개)",
  yourPlaylists: "내 재생목록 ({playlistsCount}개)",
  deletePlaylist: "재생목록 {title} 삭제",
  communityPosts: "커뮤니티 게시물 ({postsCount}개)",
  seriesCreated: "시리즈 \"{title}\" 생성됨!",
  seasonAdded: "시즌 {nextNum} 추가됨!",
  seasonTitle: "시즌 {value1} 제목",
  remixFrom: "{value1}에서 리믹스 {title}{value3}",
  audioSpeedX: "오디오: {selectedAudioTitle} ({artist}) • 속도 {speedMultiplier}배",
  remixOf: "{title}의 리믹스",
  shortsDurationSeconds15To180: "쇼츠 길이 {durationLimitSec}초 (15~180초)",
  uploadIsReadyToEditDetails: "업로드 \"{title}\"이(가) 세부정보 편집 준비됨",
  uploadSPausedTapResumeTo: "업로드 {interruptedCount}개가 일시정지됨. 계속하려면 다시 시작을 탭하세요. 저장된 청크가 이어집니다.",
  languageThumbnailReadyToSave: "언어 썸네일 ({langCode}) 저장 준비됨",
  languageThumbnailsReadyToSave: "언어 썸네일 {addedCount}개 저장 준비됨",
  thumbnailTranslationRemoved: "썸네일 번역 ({langCode}) 제거됨",
  playlistCreated: "재생목록 \"{title}\" 생성됨",
  trackAdded: "{type} 트랙 \"{label}\" 추가됨",
  lyricsTrackSaved: "가사 트랙 \"{label}\" 저장됨!",
  audioDescription: "음성 설명 {langDisplay}",
  signLanguage: "수어 {langDisplay}",
  multiLanguageTracksAdded: "다국어 {type} 트랙 {createdListCount}개 추가됨",
  aiSubtitlesGenerated: "AI 자막 ({label}) 생성됨",
  more: "{value1} (외 {value2}개)",
  tags: "태그 ({parsedTagCount}개)",
  mentioning: "{value1} 멘션 중",
  sponsoredBy: "{paidPromotionBrand} 제공",
  multiLanguage: "다국어 ({WORLD_LANGUAGESCount}+)",
  subtitles: "자막 {subtitleTracksListCount}개 ({value2})",
  tracks: "트랙 {audioTracksListCount}개 ({value2})",
  videos_2: "동영상 {videoTracksListCount}개 ({value2})",
  languages_2: "언어 {localizedLangCodesCount}개 ({value2})",
  chapters: "챕터 {chaptersCount}개 • {title}",
  cardsEndScreens: "카드 {videoCardsCount}개 • 종료 화면 {endScreensCount}개",
  criticalIssuesBlockingPublish: "게시 차단 중인 심각한 문제 {criticalCount}개",
  warnings: "경고 {warningCount}개 {value2}",
  cardPublishedToXRay: "카드 \"{title}\"이(가) 엑스레이에 게시됨!",
  endSecondsMaxS: "종료 (초, 최대 {value1}초)",
  activeChapters: "활성 챕터 ({mergedChaptersCount}개)",
  communitySuggestions: "커뮤니티 제안 ({pendingOrOtherCount}개)",
  playlistCreatedVideoSaved: "재생목록 \"{title}\" 생성됨 & 동영상 저장됨!",
  scanWithAPhoneCameraTo: "휴대폰 카메라로 스캔하여 동영상을 바로 여세요{value1}.",
  sendReaction: "{label} 반응 보내기",
  capacityParticipantsMinToTalk: "정원 {previewCount}/{VOICE_ROOM_MAX_PEERS}명 (대화하려면 최소 {VOICE_ROOM_MIN_PEERS}명)",
  microphone: "마이크 {value1}",
  waitingForOtherParticipantsToJoin: "다른 참가자가 참여하기를 기다리는 중 (활성 통화에는 최소 {VOICE_ROOM_MIN_PEERS}명 필요).",
  doneDemoVideosShortsCreated: "완료! 데모 동영상 {createdVideos}개 & 쇼츠 {createdShorts}개 생성됨.",
  demoDocsFilesDeleted: "데모 문서 {deletedDocs}개 & 파일 {deletedFiles}개 삭제됨.",
  feedbackStatusUpdatedTo: "피드백 상태가 \"{nextStatus}\"(으)로 업데이트됨.",
  videoPublished: "동영상 \"{title}\" 게시됨!",
  olderDemoVideosDetectedPress: "{demoStatus}개의 오래된 데모 동영상이 감지됨. 눌러 주세요 ",
  filterShopItems: "상점 아이템 {gShopItemsCount}개 필터...",
  unfollowed: "{channelTitleText} 팔로우 취소됨",
  following: "{channelTitleText} 팔로잉 중",
  playing: "재생 중: {title}",
  playingShort: "쇼츠 재생 중: {title}",
  videoDownloadedPToOfflineLibrary: "동영상 다운로드됨 ({effectivePx}p) 오프라인 라이브러리에!",
  membersOwner: "멤버 {membersCount}명 • #{topicTag} • 소유자: {ownerName}",
  shareAPostIn: "{name}에 게시물 공유...",
  writeAMessageSlowModeS: "메시지 작성 (슬로우 모드 {slowModeSec}초)...",
  roomCreated: "방 #{name} 생성됨!",
  circleCreated: "서클 \"{name}\" 생성됨!",
  membersPosts: "멤버 {membersCount}명 • 게시물 {postsCount}개 • #{topicTag}",
  likeClip: "클립 {title} 좋아요",
  shareClip: "클립 {title} 공유",
  deleteClip: "클립 {title} 삭제",
  removedFromOfflineStorage: "\"{title}\"이(가) 오프라인 저장소에서 제거됨",
  playingAllOfflineVideosVideos: "모든 오프라인 동영상 재생 중 ({filteredVideosCount}개 동영상)",
  offlineSuggestionsMatchingYourQualityPreference: "화질 기본 설정에 맞는 오프라인 추천 ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "이 기기의 로컬 저장소에서 모든 오프라인 동영상 {videosCount}개 ({totalUsedFormatted})가 제거됩니다.",
  noTopicsMatchedTryAnotherKeyword: "\"{searchQuery}\"와(과) 일치하는 주제가 없습니다. 다른 키워드를 시도하거나 모든 가이드를 둘러보거나 아래 문의 양식을 사용해 보세요.",
  browseAllTopics: "모든 주제 둘러보기 ({helpTopicsCount}개)",
  browseAllKurotubeHelpGuides: "검정튜브 도움말 가이드 {helpTopicsCount}개 모두 둘러보기",
  exploreFullscreenDirectoryWithCategoryFilters: "{helpCategoriesCount}개 카테고리 필터와 즉시 검색으로 전체 화면 디렉토리를 탐색하세요",
  reportSavedRefThankYou: "신고가 저장되었습니다 (참조: {submittedTicketRef}). 감사합니다!",
  guideSteps: "가이드 단계 {stepsCount}개",
  step: "{step}단계: {title}",
  relatedTopicsIn: "{value1}의 관련 주제",
  noNonDemoActivityHistoryYet: "{year}에 아직 데모가 아닌 활동 기록이 없습니다. 원본 업로드 동영상을 시청하거나 클립을 만들거나 노트를 저장하면 검정랩이 자동으로 채워집니다.",
  versionUpdated: "버전 {value1} · 업데이트됨 {value2}",
  memoriesFromPastYearS: "지난 {groupsCount}년 동안의 추억 {totalItems}개",
  noMemoriesForYet: "{monthDayLabel}에 대한 추억이 아직 없습니다",
  noMemoriesInThisCategoryFor: "이 카테고리에 {monthDayLabel}에 대한 추억이 없습니다.",
  memoryCardPreview: "추억 카드 미리보기 {year}",
  blocked_2: "{name} 차단됨.",
  notificationsFromMuted: "\"{author}\"의 알림이 음소거됨",
  channelRuleForUpdated: "{author}에 대한 채널 규칙이 업데이트됨.",
  noNotificationsFoundFor: "\"{searchKeyword}\"에 대한 알림이 없습니다.",
  muteNotifications: "{author} 알림 음소거",
  hiddenVideos: "숨겨진 동영상 ({vaultVideoIdsCount}개)",
  hiddenPlaylists: "숨겨진 재생목록 ({vaultPlaylistIdsCount}개)",
  backTo: "{backLabel}(으)로 돌아가기",
  duetFrom: "{originalChannelName}에서 듀엣",
  comments: "댓글 ({commentsCount}개)",
  maximumSourceResolution: "최대 원본 해상도 ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "{label}용 동영상 선택",
  pause: "{label} 일시정지",
  unmute: "{label} 음소거 해제",
  speed: "속도 {label}",
  mascotAnimation: "마스코트 애니메이션 {value1}",
  expressionSelected: "표정 선택됨: {expr}",
  postsDiscussingThisTopic: "이 주제에 대해 논의 중인 게시물 {postsCount}개",
  noPostsYetFor: "#{cleanTag}에 대한 게시물이 아직 없습니다",
  beTheFirstToStartA: "#{cleanTag}으로(로) 토론을 가장 먼저 시작해 보세요.",
  limitM: "제한 {dailyLimitMinutes}분",
  dailyLimitOfMinutesReachedToday: "오늘 일일 제한 {dailyLimitMinutes}분에 도달했습니다. 잠시 쉬는 것을 고려해 보세요.",
  gentleReminderAfterExceedingDailyDuration: "일일 사용 시간({dailyLimitMinutes}분) 초과 후 부드러운 알림",
  kuroBreakReminderMin: "검정 휴식 알림 ({breakIntervalMinutes}분)",
  switchedTo: "@{username} ({role})(으)로 전환됨",
  role: "역할 @{username} -> {newRole}",
  deleteDocument: "문서 {path} 삭제하시겠습니까?",
  collectionIsEmpty: "컬렉션 \"{activeCollection}\"이(가) 비어 있습니다.",
  inbox: "받은편지함 ({emailsCount}개)",
  invalidTimestampOnLine: "줄 \"{line}\"에 잘못된 타임스탬프가 있습니다.",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount}줄이 읽기 속도 임계값 {maxCpsThreshold}자/초를 초과합니다 (최대 {maxCps}자/초).",
  aRequestForThisVideoAlready: "이 동영상에 대한 {type} 요청 ({cleanLang})이 이미 게시판에 있습니다.",
  thisRequestIsCurrentlyBeingWorked: "이 요청은 현재 {value1}이(가) 작업 중입니다.",
  requestTimedOutAfterMs: "요청이 {timeoutMs}ms 후 시간 초과됨",
  attemptLimitReachedDeliveryMovedTo: "시도 제한 ({maxAttempts}/{maxAttempts2})에 도달 — 배달이 미배달 상태로 이동했습니다.",
  requiresAtLeastLevelToUnlock: "이 항목을 잠금 해제하려면 최소 레벨 {minLevel}이(가) 필요합니다.",
  accountTemporarilyLockedDueToToo: "실패 횟수가 너무 많아 계정이 일시적으로 잠겼습니다. {remainingMinutes}분 후에 다시 시도해 주세요.",
  tooManyFailedAttemptsAccountLocked: "실패 횟수가 너무 많습니다. 계정이 {LOCKOUT_MINUTES}분 동안 잠겼습니다.",
  incorrectPasswordRemainingAttempts: "비밀번호가 잘못되었습니다. 남은 시도 횟수: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "@{username} 사용자 이름이 이미 사용 중입니다. 다른 사용자 이름을 선택해 주세요.",
  emailIsAlreadyRegisteredPleaseSign: "이메일 {email}이(가) 이미 등록되었습니다. 로그인하거나 다른 이메일을 사용해 주세요.",
  usernameIsAlreadyTaken: "@{cleanUsername} 사용자 이름이 이미 사용 중입니다.",
  securityPolicyAccessDeniedOn: "[보안 정책] {collection}:{action}에 대한 액세스가 거부됨 - {message}",
  documentSizeKbExceedsTheKb: "문서 크기 ({value1} KB)가 {maxDocumentSizeKb} KB 제한을 초과합니다",
  roleDoesNotHavePermissionFor: "역할 '{currentRole}'은(는) 작업 '{action}'에 대한 권한이 없습니다",
  totpVerificationTemporarilyLockedMinUse: "TOTP 검증이 일시적으로 잠겼습니다 ({mins}분). 패스키 또는 복구 코드를 사용하세요.",
  kurotubeReleaseScheduleForEpisode: "{seriesTitle} 에피소드 {episodeNumber}의 검정튜브 출시 일정",
  repostedSPost: "@{authorName}님의 게시물을 리포스트함",
  officialCommunityForFans: "{cleanName} 팬을 위한 공식 커뮤니티.",
  youAreMutedInThisCircle: "이 서클에서 음소거되었습니다 (남은 시간 {mins}분).",
  messageContainsABlockedWordIn: "이 서클에서 메시지에 차단된 단어가 포함되어 있습니다 ({value1}).",
  slowModeEnabledSWaitS: "슬로우 모드가 활성화됨 ({slowModeSec}초). {waitSec}초 더 기다리세요.",
  yourAppealWasApproved: "이의신청이 승인되었습니다 ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "계정이 현재 정지되었습니다 ({value1}). 이의신청 탭에서 이의신청을 제출하세요.",
  pleaseSelectAValidFile: "유효한 {value1} 파일을 선택해 주세요.",
  invalidTimezone: "잘못된 시간대: {timezone}",
  uploadedBy: "{cleanTitle} — {title}님이 업로드.",
  commentExceedsTheLevelCharacterLimit: "댓글이 레벨 {realLevel} 문자 제한을 초과합니다 ({cleanCount}/{maxChars}자). 더 긴 댓글을 위해 경험치 레벨을 올리세요.",
  multiPartSeriesParts: "다중 파트 시리즈 ({partDocsCount}개 파트)",
  endTimeSExceedsVideoDuration: "종료 시간 ({value1}초)이 동영상 길이 ({value2}초)를 초과합니다.",
  timeRangeOverlapsWithOtherCard: "시간 범위가 다른 카드 {overlappingCount}개와 겹칩니다 ({value2}).",
  viewAllDetails: "모든 세부정보 {totalCount}개 보기",
  playingAllVideos: "모두 재생 중 ({displayedVideosCount}개 동영상)",
  videoDownloadedPToOfflineCollection: "동영상 다운로드됨 ({effectivePx}p) 오프라인 컬렉션에!",
  m: "{val}백만",
  k: "{val}천",
  hrs: "{formatted}시간",
  mAgo: "{mins}분 전",
  hAgo: "{hrs}시간 전",
  dAgo: "{days}일 전",
  wAgo: "{weeks}주 전",
  moAgo: "{months}개월 전",
  helloEveryoneWelcomeToTheOfficial: "여러분 안녕하세요! 공식 {channelTitle} 커뮤니티 공간에 오신 것을 환영합니다. 에피소드 아이디어나 좋아하는 주제를 여기서 공유해 주세요!",
  seekS: "탐색 -/+ {doubleTapSeekSeconds}초",
  unlocked: "{unlockedCount}/{achievementsCount} 잠금 해제됨",
  all: "전체 ({achievementsCount}개)",
  unlocked_2: "잠금 해제됨 ({unlockedCount}개)",
  unlockedOn: "{unlockedDateText}에 잠금 해제됨",
  pinToProfileShowcase3: "프로필 쇼케이스에 고정 ({showcasedIdsCount}/3)",
  day: "{day}일차",
  d: "D{day}",
  claimDayReward: "{activeDayNumber}일차 보상 받기",
  lvDanmaku: "Lv.{level} 탄막!",
  previewColor: "색상 미리보기 {hex}",
  missions: "미션 {filteredMissionsCount}개",
  switchedTo_2: "{displayName}(으)로 전환됨!",
  switchedToProfile: "프로필로 전환됨: {value1}",
  profilesInThisAccount: "이 계정의 프로필 ({displayName})",
  kuroRecommends: "검정이 추천합니다: \"{title}\"!",
  kuroMood: "검정 기분: {next}",
  activeWatchSessionM: "활성 시청 세션: {value1}분",
  pet: "쓰다듬기 ({petCount})",
  levelExp: "레벨 {level} 경험치",
  enterPinForToUnlock: "잠금 해제하려면 {displayName}의 PIN을 입력하세요",
  sLoopReadyToSave: "{durationSec}초 루프 ({extension}) 저장 준비됨!",
  sMax5s: "{loopDuration}초 (최대 5초)",
  recordingLoop: "루프 녹화 중... {value1}%",
  recordSLoop: "{loopDuration}초 루프 녹화",
  save: "{extension} 저장",
  sClipIsReadyToShare: "{spanSec}초 클립 ({value2} - {value3})이 공유 준비됨!",
  imageAttached: "{extBadge} 이미지 첨부됨",
  revealAll: "모두 표시 ({hiddenSpoilerCount}개)",
  scheduledTimeCapsules: "예정된 타임 캡슐 ({timeCapsulesCount}개)",
  totalReplies: "답글 총 {totalReplyCount}개",
  contributionSubmittedForCreatorReview: "{trackType} 기여 ({language})가 크리에이터 검토를 위해 제출됨!",
  votedFor: "\"{title}\"에 투표함",
  playReel: "릴 재생 ({playableClipsCount}개)",
  clipByLikes: "{creatorName}님의 클립 • 좋아요 {value2}개",
  step_2: "{value1}단계",
  switchedToInstrumentalTrack: "반주 트랙으로 전환됨: {label}",
  totalEpisodes: "전체 에피소드 {episodesCount}개",
  bookmarkLabelAt: "{value1}에 북마크 라벨",
  selectColor: "색상 {hex} 선택",
  writeMarkdownNoteAtBoldCode: "{value1}에 마크다운 노트 작성... (**굵게**, `코드`, - 목록)",
  qrCodeFor: "{title}용 QR 코드",
  by: "{creatorName}님",
  showingInfoAt: "{value1}의 정보 표시 중",
  infoCardsAcrossThisVideo: "이 동영상 전체에 정보 카드 {publishedCardsCount}개",
  all_2: "전체 ({publishedCardsCount}개)",
  kFollowers: "팔로워 {value1}천 명",
  resume: "{resumeLabel} 이어보기",
  watched: "{progressPct}% 시청함",
  importCompletePlaylistsChannels: "가져오기 완료: 재생목록 +{importedPlaylists}개, 채널 +{res}개",
  playlistCreated_2: "재생목록 \"{clean}\" 생성됨!",
  releases: "출시 {dayItemsCount}개 • {value2}",
  noScheduledEpisodesFor: "{value1}에 예정된 에피소드가 없습니다.",
  frameOwnedBonusCoins: " (프레임 보유: 보너스 코인 +{value1}개)",
  dayCheckInCoinsExp: "{streakDays}일차 출석체크! 코인 +{rewardCoins}개, 경험치 +{rewardExp}{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "미션 완료! 코인 +{rewardCoins}개 & 경험치 +{rewardExp}",
  showcaseUpdated3: "쇼케이스 업데이트됨 ({nextCount}/3)",
  searchResults: "검색 결과: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "총 {totalCount}개 결과 (제목, 설명, 태그, 채널명 기준)",
  rated10: "{score}/10점 평가!",
  watchEp: "Ep {episodeNumber} 시청",
  yourCurrentRating10: "현재 평가: {score}/10",
  purchasedWithVirtualCoins: "\"{name}\"을(를) 가상 코인으로 구매했습니다!",
  activated: "\"{itemTitle}\" 활성화됨!{bonusSuffix}",
  collectionItems: "컬렉션: {size} / {all}개 항목",
  streakShieldXArmed: "연속 쉴드: {freezeReserveCount}개 장착됨",
  activeX: "활성 x{consumableQty}",
  armedX: "장착됨 x{consumableQty}",
  buyMoreX: "더 구매 ({consumableQty}개)",
  loadMoreRemaining_2: "더 불러오기 (남은 {displayedItemsCount}개)",
  sentStickerX: "\"{selectedLabel}\" 스티커 전송됨 ({value2}개)",
  ownedX: "보유: {itemQty}개",
  active: "활성 ({badgeTag})",
  useX: "사용 ({itemQty}개)",
  youVeWatchedMinutesOfShorts: "오늘 쇼츠를 {value1}분 시청했습니다 (제한: {tmSettings}분).",
  mobileDataActiveCappedAtP: "모바일 데이터 활성 · 최대 {maxResolutionPx}p로 제한됨",
  intervalDEf: "간격 {value1}일 • EF {value2}",
  mViews: "조회수 {val}백만 회",
  kViews: "조회수 {val}천 회",
  views_2: "조회수 {n}회",
  following_2: "{title} 팔로잉 중!",
  unfollowed_2: "{title} 팔로우 취소됨",
  manage: "{title} 관리",
  dailyLimitOfMinReachedMin: "일일 제한 {dailyLimitMinutes}분 도달 ({todayMinutes}분 시청). 잠시 쉬는 것을 고려해 보세요.",
  playbackPreferencesRememberedFor: "{channelName}의 재생 기본 설정이 기억됨",
  remotePlaybackReadyTapBelowTo: "원격 재생 준비됨 ({value1}). 아래를 탭하여 대상 화면을 선택하세요.",
  savedOffline: "오프라인 저장됨 ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "스포일러 탄막 {hiddenDanmuCount}개 숨겨짐 • 표시",
  fastReadCps: "빠른 읽기 • {cueCps} cps",
  skipped: "{label} 건너뜀",
  resumedFrom: "{value1}부터 이어보기",
  sleepTimerSetForMin: "수면 타이머가 {val}분으로 설정됨",
  kuroAudioFxProfileSavedWeb: "검정 오디오 FX: {preset} (프로필 저장됨; 로컬 스트림에서 웹 오디오 EQ 활성)",
  kuroAudioFx: "검정 오디오 FX: {preset}",
  subtitles_2: "자막: {value1}",
  aiSubtitles: "AI 자막: {code}",
  pathMap: "경로 지도 ({stepsCount}단계)",
  sendDanmuAt: "{value1}에서 탄막 보내기...",
  blocked_3: "{authorName} 차단됨",
  muted_2: "{authorName} 음소거됨",
  clippedByFromOriginalVideo: "{creatorName}님이 원본 동영상에서 클립함",
  following_3: "{title} 팔로잉 중",
  streamingOverCellularPEnableData: "셀룰러({maxResolutionPx}p)로 스트리밍 중입니다. 모바일 데이터를 절약하려면 설정에서 데이터 절약을 활성화하세요.",
  messagesHeldForModeratorReviewS10: "운영자 검토를 위해 메시지 {heldPremiereChatsCount}개가 보류 중 (S10-01).",
  by_2: "{contributorName}님",
  reportTrack: "트랙 {label} 신고",
  allZones: "모든 존 ({ZONESCount}개)",
  topZone: "상위 {nameEn} 존",
  zone: "{nameEn} 존",
  seriesInZone: "{nameEn} 존의 시리즈",
  circlesInZone: "{nameEn} 존의 서클",
  twoStepVerificationPassedWelcomeBack: "2단계 인증 통과. 다시 오신 것을 환영합니다, {displayName}님!",
  signedInWithGoogleAs: "Google 계정 {displayName}님으로 로그인했습니다!",
  welcomeBackToKurotube: "검정튜브에 다시 오신 것을 환영합니다, {displayName}님!",
  clipYouMadeFrom: "{videoTitle}에서 만든 클립",
  favoriteClipFrom: "{videoTitle}에서 가져온 좋아하는 클립",
  badgeExp: "배지 +{rewardExp} 경험치",
  totalMemoriesSavedOnKurotube: "검정튜브에 저장된 추억 총 {itemsCount}개",
  invalidIanaTimeZoneValidExample: "잘못된 IANA 시간대: \"{nextTz}\". 유효한 예: Asia/Jakarta.",
  from: "{author}의 {noun} {uniqueItemsCount}개",
  noNewUpdatesForDigest: "{value1} 다이제스트에 새 업데이트가 없습니다 ({periodKey}).",
  updatesFromChannels: "{size}개 채널에서 업데이트 {entriesCount}개 ({value3}).",
  digestUpdates: "{value1} 다이제스트: 업데이트 {entriesCount}개",
  dHM: "{days}일 {hours}시간 {mins}분",
  hMS: "{hours}시간 {mins}분 {secs}초",
  mS: "{mins}분 {secs}초",
  mAgo_2: "{diffMin}분 전",
  hAgo_2: "{diffHour}시간 전",
  dAgo_2: "{diffDay}일 전",
  wAgo_2: "{diffWeek}주 전",
  moAgo_2: "{diffMonth}개월 전",
  yAgo: "{diffYear}년 전",
  minsHrs: "{totalMinutes}분 ({totalHours}시간)",
  daysVideos: "{activeDays}일 • 동영상 {videosCount}개",
  clipsNotes: "클립 {clipsCreatedCount}개 • 노트 {notesSavedCount}개",
  views_3: "조회수 {views}회",
  mSubscribers: "구독자 {val}백만 명",
  kSubscribers: "구독자 {val}천 명",
  subscribers: "구독자 {count}명",
  formatNotSupportedMedia: "형식 \"{name}\"은(는) 지원되지 않습니다. MP4, WebM, MOV, MKV 또는 M4V를 사용하세요.",
  fileZeroBytesMedia: "파일 \"{name}\"이(가) 0바이트이거나 손상되었습니다.",
  fileSizeExceedsLimitMedia: "파일 \"{name}\"의 크기 ({size})가 {maxSize} 업로드 제한을 초과합니다.",
  fileAlreadyInQueueMedia: "같은 크기의 파일 \"{name}\"이(가) 이미 대기열에 있습니다.",
  etaSecondsLeft: "남은 시간 {secs}초",
  etaMinsSecs: "{mins}분 {secs}초",
  etaHoursMins: "{hours}시간 {mins}분",
  studyVocabAlreadyExists: "\"{word}\"이(가) 이미 존재합니다 — 노트 & 맥락이 업데이트되었습니다!",
  studyVocabSaved: "\"{word}\"이(가) 어휘 & 플래시카드에 저장되었습니다!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "#1 챔피언",
    msg_12ZoneCategories: "12개 존 카테고리",
    adminDashboard: "관리자 대시보드",
    adminPanel: "관리자 패널",
    adminPanelUpload: "관리자 패널 & 업로드",
    allCircles: "모든 서클 →",
    allSeries: "모든 시리즈 →",
    allZones: "모든 존",
    antiCheatVerifiedRespectsPrivacyOpt: "부정행위 방지 인증됨 & 개인정보 옵트아웃 설정을 존중합니다.",
    backFromSearch: "검색에서 돌아가기",
    bedtimeMode: "취침 모드",
    bottomNavigationError: "하단 내비게이션 오류",
    channelProfile: "채널 & 프로필",
    closeIncognitoInfo: "시크릿 정보 닫기",
    creatorStudio: "크리에이터 스튜디오",
    creatorsLikes: "크리에이터 (좋아요)",
    creatorsViews: "크리에이터 (조회수)",
    demoSeederModerationBanners: "데모 시더, 조정 & 배너",
    drawerMenuError: "드로어 메뉴 오류",
    exitIncognitoMode: "시크릿 모드 종료",
    exitedIncognitoMode: "시크릿 모드를 종료했습니다",
    explore: "탐색",
    explore12CuratedContentCategoriesTop: "엄선된 12개 콘텐츠 카테고리 & 상위 리더보드를 탐색하세요.",
    failedToLoadPage: "페이지를 불러오지 못했습니다",
    gamificationOverlayError: "게이미피케이션 오버레이 오류",
    guest: "게스트",
    guestMode: "게스트 모드",
    headerError: "헤더 오류",
    incognito: "시크릿",
    incognitoModeActive: "시크릿 모드 활성",
    incognitoModeStatus: "시크릿 모드 상태",
    introSplashError: "인트로 스플래시 오류",
    kurotubeAnimeMusicCreativeVideo: "검정튜브 — 애니메이션, 음악 & 창작 동영상",
    kurotubeHome: "검정튜브 홈",
    leaderboard: "리더보드",
    localDataEmailInspector: "로컬 데이터 & 이메일 검사기",
    mainNavigation: "메인 내비게이션",
    manageVideosBranding: "동영상 & 브랜딩 관리",
    memories: "추억",
    messages: "메시지",
    miniplayerError: "미니플레이어 오류",
    monthly: "월간",
    mostCommented: "댓글 가장 많음",
    multiAccountKidsProfile: "다중 계정 & 어린이 프로필",
    myNotes: "내 노트",
    navigationDrawer: "내비게이션 드로어",
    noVerifiedLeaderboardEntriesForThis: "이 필터에 인증된 리더보드 항목이 아직 없습니다.",
    noVideosAvailableToRankIn: "이 카테고리에서 순위를 매길 동영상이 아직 없습니다.",
    noVideosFoundInThisSub: "이 하위 카테고리에서 동영상을 찾을 수 없습니다.",
    openMessages: "메시지 열기",
    openNavigationDrawer: "내비게이션 드로어 열기",
    openNotifications: "알림 열기",
    openZone: "존 열기",
    privacySettings: "개인정보 설정",
    profile: "프로필",
    rankings: "순위",
    releaseSchedule: "출시 일정",
    removeHistory: "기록 삭제",
    searchHistory: "검색 기록",
    searchSuggestions: "검색 제안",
    skipToMainContent: "본문으로 건너뛰기",
    subCategories: "하위 카테고리",
    switchText: "전환",
    system: "시스템",
    timeManagement: "시간 관리",
    topVideos: "상위 동영상",
    topZoneSeries: "상위 존 시리즈",
    trackContributions: "기여 추적",
    trackTopScoringVideosAcrossAll: "모든 12개 존에서 최고 점수 동영상을 추적하세요",
    trendingSearches: "인기 검색어",
    uploadAiSubtitlesAnalytics: "업로드, AI 자막 & 분석",
    userProfileMenu: "사용자 프로필 메뉴",
    videosFound: "개 동영상 찾음",
    viewHub: "허브 보기",
    viewWeeklyTopRankings: "주간 상위 순위 보기",
    viewersExp: "시청자 (경험치)",
    youHaveSignedOutOfYour: "계정에서 로그아웃했습니다.",
    yourCollection: "내 컬렉션",
    zonesRankings: "존 & 순위",
  },
  settings: {
    current: "(현재)",
    msg_2faSessionsPin: "2FA, 세션, PIN",
    msg_48DigitPin: "4–8자리 PIN",
    msg_5BandCustomEqualizerDb: "5밴드 사용자 지정 이퀄라이저 (dB)",
    msg_6DigitCode: "6자리 코드",
    msg_7Days: "7일",
    msg_7DayWatchActivity: "7일 시청 활동",
    aboutAiDubbing: "AI 더빙 정보",
    aboutAiTranslation: "AI 번역 정보",
    aboutKurotube: "검정튜브 정보",
    accentColor: "강조 색상",
    accessibility: "접근성",
    accessibilityPlayer: "접근성 플레이어",
    accountSubProfiles: "계정 & 하위 프로필",
    accountWellbeing: "계정 & 웰빙",
    accountDataExported: "계정 데이터 내보내짐",
    accountSecurity: "계정 보안",
    accountSecurityNotification: "계정 보안 알림",
    accountUnblocked: "계정 차단 해제됨",
    activeDaysVideos: "활성 일수 & 동영상",
    activeMode: "활성 모드:",
    activityOnMyChannel: "내 채널의 활동",
    activityOnMyComments: "내 댓글의 활동",
    add: "추가",
    addAShortBio: "짧은 소개 추가...",
    addBlockedKeyword: "차단 키워드 추가...",
    addPasskey: "패스키 추가",
    addToVault: "보관함에 추가",
    admin: "관리자",
    advancedSettings: "고급 설정",
    advancedSettingsHdrFps: "고급 설정 (HDR & FPS)",
    after10Seconds: "10초 후",
    after30Seconds: "30초 후",
    after5Seconds: "5초 후",
    afterAddingMessagesContainingBlockedWords: "추가하면 차단된 단어가 포함된 메시지는 더 이상 수락되지 않습니다",
    afterEnablingMessagesFromNonFollowers: "활성화하면 팔로워가 아닌 사람의 메시지가 비팔로워 메시지 폴더로 접힙니다",
    afterEnablingOnlyReceivePrivateMessages: "활성화하면 팔로우한 사용자의 비공개 메시지, 탄막, 댓글만 수신하고 @ 멘션은 더 이상 받지 않습니다.",
    afterTurningOffTheAppHomepage: "끄면 앱 홈페이지에 숫자 알림이 더 이상 표시되지 않습니다.",
    aiTranslation: "AI 번역",
    all: "전체",
    allBlockedAccountsUnblocked: "차단된 모든 계정의 차단이 해제됨",
    allNotes: "모든 노트",
    allOfflineDownloadsDeleted: "모든 오프라인 다운로드가 삭제됨.",
    allResolutions: "모든 해상도",
    allVideosAreAlreadyInThe: "모든 동영상이 이미 보관함에 있습니다.",
    allowTimelineReactionsAndStickerResponses: "댓글에 타임라인 반응과 스티커 답장을 허용",
    alwaysAutoPlay: "항상 자동 재생",
    alwaysShowCaptionsWhenAvailable: "사용 가능할 때 항상 자막 표시",
    alwaysTranslatePosts: "게시물을 항상 번역",
    alwaysZoomSoThatVideosFill: "전체 화면에서 동영상이 화면을 채우도록 항상 확대",
    animeDramaUpdateReminders: "애니메이션/드라마 업데이트 알림",
    antiHarassmentInteraction: "괴롭힘 방지 & 상호작용",
    appSharingPreferences: "앱 & 공유 기본 설정",
    appLanguage: "앱 언어",
    appLockPin: "앱 잠금 PIN",
    appLockPinSaved: "앱 잠금 PIN 저장됨",
    appearanceThemeStudio: "외관 & 테마 스튜디오",
    appliesToDoubleTapLeftRight: "두 번 탭 왼쪽/오른쪽 제스처와 키보드 탐색 화살표에 적용됩니다 (5–60초).",
    applyForCertification: "인증 신청",
    asc: "오름차순",
    aspectRatio: "종횡비",
    attachDiagnosticLogSummary: "진단 로그 요약 첨부",
    attachScreenshot: "스크린샷 첨부",
    attachedScreenshotPreview: "첨부된 스크린샷 미리보기",
    audioSoundEffects: "오디오 및 음향 효과",
    audioDescription: "오디오 설명",
    audioMode: "오디오 모드",
    audioQuality: "오디오 품질",
    audioOnlyBandwidthMode: "오디오 전용 대역폭 모드",
    auditEntries: "감사 항목",
    autoHighQualityOnWiFi: "자동(와이파이에서 고화질, 모바일 데이터에서 일반 화질)",
    autoFpsWatchdogGuard: "자동 FPS 가드",
    autoFixContrast: "대비 자동 수정",
    autoFullscreenOnVideoPage: "동영상 페이지에서 자동 전체 화면",
    autoFullscreenPlaybackOnVideoPage: "동영상 페이지에서 자동 전체 화면 재생",
    autoPlayNext: "다음 자동 재생",
    autoPlayOnVideoPage: "동영상 페이지에서 자동 재생",
    autoPlaySingleColumnVideosIn: "동적/활동 페이지에서 단일 열 동영상 자동 재생",
    autoPlayUnderMobileData: "모바일 데이터에서 자동 재생",
    autoPrepareInstallationPackagesOnWi: "와이파이에서 설치 패키지 자동 준비",
    automaticallyAdjustsSettingsToSaveMobile: "모바일 데이터를 절약하도록 설정을 자동으로 조정",
    automaticallyOpensAMiniWindowWhen: "앱을 벗어날 때 동영상/라이브 스트림을 계속 재생하도록 미니 창을 자동으로 열기",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "지원되는 경우 동영상 제목, 설명, 게시물을 선택한 앱 언어로 자동 번역합니다.",
    autoplayNextVideo: "다음 동영상 자동 재생",
    autoplaySettings: "자동 재생 설정",
    availableStorage: "사용 가능한 저장소",
    availableStorageUsed: "사용된 사용 가능한 저장소",
    avatar: "아바타",
    avatarCroppedAndUpdated: "아바타가 잘리고 업데이트됨",
    avatarRemoved: "아바타 제거됨",
    back: "뒤로",
    backToHelpPolicy: "도움말 및 정책으로 돌아가기",
    backToResolution: "해상도로 돌아가기",
    backToSettings: "설정으로 돌아가기",
    backToSettings_2: "설정으로 돌아가기",
    backgroundPlay: "백그라운드 재생",
    backgroundPlayback: "백그라운드 재생",
    backspace: "백스페이스",
    bedtimeModeDimUiPauseAutoplay: "취침 모드(사용자 인터페이스 어둡게 하기 및 자동 재생 일시 중지)",
    bedtimeScheduleSaved: "취침 일정 저장됨",
    bedtimeSnoozedFor10Minutes: "취침 알림이 10분간 연기됨",
    bilingualSubtitles: "이중 언어 자막",
    bio: "소개",
    bioSaved: "소개 저장됨",
    blocked: "차단됨",
    blocklist: "차단 목록",
    blueYellowFilter: "파랑/노랑 필터",
    blurEpisodeSpoilersDanmakuPlotLeaks: "에피소드 스포일러 및 탄막 줄거리 유출을 자동으로 흐리게 처리합니다.",
    breakTimeLimits: "휴식 및 시간 제한",
    breakReminderInterval: "휴식 알림 간격",
    breakReminderUpdated: "휴식 알림 업데이트됨",
    buildLoyaltyPointsDuringBroadcastsTo: "방송 중 충성도 포인트를 쌓아 채널 서포터 보드에서 순위를 올리고 등급 배지를 표시하세요. 이를 끄면 순위와 획득한 배지가 숨겨집니다.",
    bypassesDnd: "방해 금지 모드 우회",
    cacheDownloads: "캐시 및 다운로드",
    cancel: "취소",
    canvasIsUnavailable: "캔버스를 사용할 수 없습니다.",
    captionFileContentIsEmpty: "자막 파일 내용이 비어 있습니다.",
    captionFontSize: "자막 글꼴 크기",
    capture: "캡처",
    castExternalPlayback: "캐스트 및 외부 재생",
    castToTvExternalDisplay: "티비/외부 디스플레이로 캐스트",
    category: "카테고리",
    centerOfImage: "이미지 중앙",
    certificationRequestSubmittedForReview: "인증 요청이 검토를 위해 제출되었습니다.",
    changePassword: "비밀번호 변경",
    channel: "채널",
    channelSettings: "채널 설정",
    charging: "충전 중",
    chartRange: "차트 범위",
    chatMessages: "채팅 메시지",
    checkForUpdates: "업데이트 확인",
    checkingAppLockStatus: "앱 잠금 상태 확인 중...",
    chooseDemoDubbingEmbeddedAudioTrack: "데모 더빙(내장 오디오 트랙) 또는 AI 더빙(실시간 번역 음성)을 선택하세요. 더빙 선택은 자막 설정을 절대 변경하지 않습니다.",
    choosePhoto: "사진 선택",
    clearCache: "캐시 지우기",
    clearStorageSpace: "저장소 공간 지우기",
    clip: "클립",
    clipboardAutoJump: "클립보드 자동 이동",
    clipsNotes: "클립 및 노트",
    close: "닫기",
    closeOpenModalOrMenu: "열린 모달 또는 메뉴 닫기",
    collapseUnfollowedUserMessages: "팔로우하지 않은 사용자의 메시지 접기",
    collectSteadyAccountExpBonusesWhile: "활성 검정튜브 스트림을 시청하는 동안 꾸준한 계정 경험치 보너스를 받으세요.",
    colorBookmarks: "색상 북마크",
    colorFilters: "색상 필터",
    colorTheme: "색상 테마",
    comment: "댓글",
    communityChaptersSkip: "커뮤니티 챕터 및 건너뛰기",
    communityGuidelines: "커뮤니티 가이드라인",
    compact: "컴팩트",
    completedKurotubeProfileNickname: "검정튜브 프로필 및 닉네임 완성됨",
    confirm: "확인",
    confirmDateOfBirth: "생년월일 확인",
    contactEmailOptional: "연락처 이메일(선택 사항)",
    contacts: "연락처",
    contentRecommendation: "콘텐츠 추천",
    continueAudioWhenSwitchingTabsMinimizing: "탭 전환/최소화 시 오디오 계속 재생",
    continuePlayingVideoAudioWhenThe: "화면이 잠기거나 앱이 백그라운드에 있어도 동영상 오디오 계속 재생",
    continuousCare: "지속적인 관리",
    copied: "복사됨",
    copyLink: "링크 복사",
    copyLinkForExternalPlayer: "외부 플레이어용 링크 복사",
    copyVideoLink: "동영상 링크 복사",
    cornerCompanionBuddy: "코너 동반자 버디",
    couldNotAccessClipboard: "클립보드에 접근할 수 없습니다.",
    couldNotCheckUpdatesRightNow: "지금 업데이트를 확인할 수 없습니다.",
    creator: "크리에이터",
    creatorAssistant: "크리에이터 어시스턴트",
    cropProfileAvatar: "프로필 아바타 자르기",
    currentPassword: "현재 비밀번호",
    currentlyActive: "현재 활성",
    custom: "사용자 지정",
    customMinutes: "사용자 지정 분",
    customMinutes1600: "사용자 지정 분(1–600):",
    customSpeed: "사용자 지정 속도",
    custom_2: "사용자 지정:",
    customizePlaybackKeysAnytimeUnderSettings: "설정 → 재생 → 플레이어에서 재생 키를 언제든지 사용자 지정하세요.",
    customizeQuietSoundsWindow: "조용한 사운드 시간 사용자 지정",
    customizeScheduledDigestTime: "예약된 다이제스트 시간 사용자 지정",
    dailyDeliveryTime: "매일 배송 시간",
    dailyLimit: "일일 한도",
    dailyLimitDuration: "일일 한도 기간",
    dailyLimitSettingsSaved: "일일 한도 설정 저장됨",
    dailyWatchLimit: "일일 시청 한도",
    danmakuOpacity: "탄막 불투명도",
    danmuQuickSelectFeature: "탄막 빠른 선택 기능",
    danmuSettings: "탄막 설정",
    danmuToggleStatusChangesWillSync: "탄막 토글 상태 변경 사항이 이 기기의 모든 동영상에 동기화됩니다",
    dataMonitoringControl: "데이터 모니터링 및 제어",
    dataSavingMode: "데이터 절약 모드",
    dateOfBirth: "생년월일",
    dateOfBirthUpdated: "생년월일 업데이트됨",
    day: "일",
    defaultImageQuality: "기본 이미지 품질",
    defaultKidsProfileRatingLimit: "기본 키즈 프로필 등급 제한",
    defaultPipSize: "기본 PiP 크기",
    defaultPlaybackSpeed: "기본 재생 속도",
    defaultSettings: "기본 설정",
    deleteAllDownloads: "모든 다운로드 삭제",
    deleteAllDownloads_2: "모든 다운로드를 삭제하시겠습니까?",
    deleteNote: "노트 삭제",
    desc: "설명",
    describeWhatHappenedOrWhatYou: "무슨 일이 있었는지 또는 제안 사항을 설명하세요...",
    details: "세부 정보",
    deuteranopiaGreenWeak: "녹색약(녹색 약시)",
    deviceLabel: "기기 라벨",
    deviceNotificationSettings: "기기 알림 설정",
    diagnosticSnapshotCopiedToClipboard: "진단 스냅샷이 클립보드에 복사되었습니다.",
    digest: "다이제스트",
    digestGenerated: "다이제스트 생성됨",
    digitalWellbeing: "디지털 웰빙",
    directMessageReadReceipts: "쪽지 읽음 확인",
    directMessageSmartFilter: "쪽지 스마트 필터",
    disable: "비활성화",
    disableSoundsVibrations: "소리 및 진동 비활성화",
    disableTotp: "TOTP 비활성화",
    disabled: "비활성화됨",
    dismiss: "닫기",
    dismissNotification: "알림 닫기",
    display: "디스플레이",
    displayAccessibilityControlsInThePlayer: "플레이어에 접근성 컨트롤 표시",
    displayArea: "표시 영역",
    displayQuickMediaPlaybackStatusIn: "알림 표시줄에 빠른 미디어 재생 상태를 표시합니다.",
    doNotDisturb: "방해 금지",
    doNotRemind: "다시 알리지 않기",
    done: "완료",
    doubleClickThePipToAdjust: "PiP를 더블 클릭하여 크기 조정",
    doubleTapToSeek: "더블 탭하여 탐색",
    download: "다운로드",
    downloadHelp: "다운로드 도움말",
    downloadOverWiFiOnly: "와이파이에서만 다운로드",
    downloadQuality: "다운로드 품질",
    downloadVideosToSdCard: "동영상을 SD 카드에 다운로드",
    dynamicRangeSdrHdr: "다이내믹 레인지(SDR / HDR)",
    editPlayer: "플레이어 편집",
    editShortcuts: "단축키 편집",
    eligibilityChecklist: "자격 체크리스트",
    enableAppLockPinFirst: "먼저 앱 잠금 PIN 활성화",
    enableBedtimeSchedule: "취침 일정 활성화",
    enableBreakReminder: "휴식 알림 활성화",
    enableClickableSubtitlesForFeedback: "피드백용 클릭 가능한 자막 활성화",
    enableDailyLimit: "일일 한도 활성화",
    enableDanmu: "탄막 활성화",
    enableEnhancedSecurity: "향상된 보안 활성화",
    enableGyroscopeRotation: "자이로스코프 회전 활성화",
    enableHttpsPlayback: "HTTPS 재생 활성화",
    enableKeywordFilter: "키워드 필터 활성화",
    enableLiveDanmakuByDefault: "기본적으로 라이브 탄막 활성화",
    enableToMoveSubtitles: "자막 이동 활성화",
    enableWebPush: "웹 푸시 활성화",
    enabled: "활성화됨",
    endOfEpisode: "에피소드 종료",
    endOfEps: "회차 종료",
    endTime: "종료 시간",
    endTimeHhMm: "종료 시간(HH:MM)",
    enhancedStageWidthClarity: "향상된 무대 폭 및 선명도",
    enterAppLockPin: "앱 잠금 PIN 입력",
    enterParentalAppLockPin: "보호자/앱 잠금 PIN 입력",
    enterYourAppLockPin: "앱 잠금 PIN을 입력하세요...",
    episodes: "에피소드",
    equalizerPreset: "이퀄라이저 프리셋",
    error: "오류",
    everyone: "모든 사람",
    exportJson: "JSON 내보내기",
    exportOpml: "OPML 내보내기",
    externalAutoPip: "외부 자동 PiP",
    eyeProtectionMode: "눈 보호 모드",
    failedProcessingAvatarImage: "아바타 이미지 처리 실패.",
    failedSubmittingFeedback: "피드백 제출 실패.",
    failedToGenerateKurowrappedCard: "검정랩 카드 생성 실패.",
    failedToVerifyPin: "PIN 확인 실패.",
    fast: "빠름",
    favoriteCreators: "좋아하는 크리에이터",
    feedbackCategory: "피드백 카테고리",
    feedbackSavedAdminsCanReviewIt: "피드백 저장됨! 관리자가 관리자 패널에서 검토할 수 있습니다.",
    female: "여성",
    fill: "채우기",
    filterHoldSuspiciousMessages: "의심스러운 메시지 필터링 및 보류",
    filterBlockedUsers: "차단된 사용자 필터링",
    filterBlockedUsers_2: "차단된 사용자 필터링...",
    filterOpenSourceLicenses: "오픈소스 라이선스 필터링",
    filterPackages: "패키지 필터링...",
    findAnswersToYourQuestionsAbout: "동영상 다운로드에 대한 질문의 답변 찾기",
    fineTuneSpeed01x80x: "미세 속도 조정(0.1x–8.0x)",
    fit: "맞춤",
    focusedMidRangeDialogueClarity: "집중된 중음역 대사 선명도",
    followed: "팔로우 중",
    followedUsers: "팔로우한 사용자",
    followingNotifications: "팔로잉 알림",
    fontSize: "글꼴 크기",
    forColorBlindness: "색맹용",
    forConsistentSecurityPrivateVaultShares: "일관된 보안을 위해 비공개 보관소는 앱 잠금 PIN을 공유합니다. 별도의 PIN은 없습니다. 보관소를 열기 전에 계정 및 보안 설정에서 앱 잠금 PIN을 활성화하세요.",
    frameRateFps: "프레임 속도(FPS)",
    free: "무료",
    full: "전체",
    fullShareTimestampQrEmbed: "전체 공유, 타임스탬프 QR 및 삽입",
    gender: "성별",
    generateDigestNow: "지금 다이제스트 생성",
    gotIt: "알겠어요",
    grayscale: "그레이스케일",
    greenRedFilter: "초록/빨강 필터",
    half: "절반",
    helpCenterFaq: "도움말 센터(FAQ)",
    hideGuide: "\"?\" 가이드 숨기기",
    hideFineTune01x80x: "미세 조정(0.1x–8.0x) 숨기기",
    hidePlayerControls: "플레이어 컨트롤 숨기기",
    high: "높음",
    historyAutoDelete: "기록 자동 삭제",
    homepageAutoPlay: "홈페이지 자동 재생",
    horizontal: "가로",
    ignore: "무시",
    imageWatermarkSettings: "이미지 워터마크 설정",
    importOpml: "OPML 가져오기",
    inReview: "검토 중",
    inAppMini: "앱 내 미니",
    inAppNotificationBanner: "앱 내 알림 배너",
    inAppTopBannerReminders: "앱 내 상단 배너 알림",
    inPlayerShortcutCheatSheet: "플레이어 내 단축키 요약",
    incognitoActive: "시크릿 모드 활성",
    incognitoBrowsingMode: "시크릿 탐색 모드",
    incorrectAppLockPin: "잘못된 앱 잠금 PIN입니다.",
    incorrectPinOrDoesNotMatch: "잘못된 PIN이거나 앱 잠금과 일치하지 않습니다.",
    incorrectPin: "잘못된 PIN입니다.",
    informationCenter: "정보 센터",
    installKurotubeApp: "검정튜브 앱 설치",
    interactionNotification: "상호작용 알림",
    interactionNotifications: "상호작용 알림",
    internalAutoPip: "내부 자동 PiP",
    invalidCode: "잘못된 코드",
    invalidDate: "잘못된 날짜",
    ipLocationDisplay: "IP 위치 표시",
    issueDescription: "문제 설명",
    keepEnabled: "활성화 유지",
    keepLikedVideosPrivate: "좋아요한 동영상 비공개 유지",
    keepSavedPlaylistsPrivate: "저장된 재생목록 비공개 유지",
    keepSubscriptionsPrivate: "구독 비공개 유지",
    keyboardShortcuts: "키보드 단축키",
    kidsProfileWeeklyReport: "키즈 프로필 주간 보고서",
    kurotubeRealStatsNoDemoData: "검정튜브 • 실제 통계(데모 데이터 없음)",
    kurotubeCertification: "검정튜브 인증",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "검정튜브 인증은 진짜 크리에이터, 오리지널 채널, 신뢰할 수 있는 파트너를 확인합니다.",
    kurotubeLinkDetected: "검정튜브 링크 감지됨",
    kurotubeLocked: "검정튜브 잠김",
    kurotubeViewer: "검정튜브 뷰어",
    language: "언어",
    large: "큼",
    largeSubtitles: "큰 자막",
    last7Days: "최근 7일",
    layoutDensity: "레이아웃 밀도",
    legalHelpAppInfo: "법률, 도움말 및 앱 정보",
    like: "좋아요",
    likes: "좋아요",
    listLoop: "목록 반복",
    liveChat: "라이브 채팅",
    liveGiftStickerHighlights: "라이브 선물 및 스티커 하이라이트",
    liveSensorActive: "라이브 센서 활성",
    liveWatchExpBonus: "라이브 시청 경험치 보너스",
    loadingYourSavedPreferences: "저장된 환경설정 불러오는 중...",
    lock: "잠금",
    lockNow: "지금 잠금",
    longPressToSpeedUp: "길게 눌러 속도 높이기",
    loopPlayback: "반복 재생",
    low: "낮음",
    male: "남성",
    manageNotificationDeliveryForEachSubscribed: "구독한 각 채널의 알림 배송을 관리하세요.",
    manageSubProfilesAccount: "하위 프로필 및 계정 관리",
    manualBedtimeModeTurnedOff: "수동 취침 모드 꺼짐",
    markerColor: "마커 색상:",
    masterSwitchForReceivingNotifications: "알림 수신을 위한 마스터 스위치",
    maxAvatarSizeIs5Mb: "아바타 최대 크기는 5 MB입니다.",
    medium: "보통",
    mentions: "언급",
    messageBlocklistKeywords: "메시지 차단 목록 키워드",
    messageReceptionSettings: "메시지 수신 설정",
    min: "분",
    minDay: "분/일",
    minutes: "분",
    minutes_2: "분",
    mirrorFlip: "거울 뒤집기",
    mobileDataUsageReminder: "모바일 데이터 사용량 알림",
    morePlaybackSettings: "재생 설정 더보기",
    motionAnimations: "모션 및 애니메이션",
    motionActive: "모션 활성",
    mutedPlaybackInFeedsOverWi: "와이파이에서만 피드에서 음소거 재생",
    never: "안 함",
    neverMind: "괜찮아요",
    newBadges: "새 배지",
    newFollowers: "새 팔로워",
    newPasswordMin8Chars: "새 비밀번호(최소 8자)",
    newVersionAvailable: "새 버전 사용 가능",
    nickname: "닉네임",
    nicknameMustBe224Characters: "닉네임은 2–24자여야 합니다.",
    nicknameSaved: "닉네임 저장됨",
    no: "아니요",
    noAdditionalPlaylistsAvailable: "사용 가능한 추가 재생목록이 없습니다.",
    noBlockedAccountsYet: "차단된 계정이 아직 없습니다.",
    noKidsProfileConfiguredYetCreate: "구성된 키즈 프로필이 아직 없습니다. 프로필 페이지에서 키즈 하위 프로필을 만들어 자녀별 주간 보고서를 모니터링하세요.",
    noLoop: "반복 없음",
    noMatchingSettingsFound: "일치하는 설정이 없습니다.",
    noNotesOrBookmarksSavedYet: "저장된 노트나 북마크가 아직 없습니다.",
    noPlaylistsInsidePrivateVaultYet: "비공개 보관소 안에 재생목록이 아직 없습니다.",
    noRealActivityYet: "실제 활동이 아직 없습니다",
    noValidWebvttSrtTimestampCues: "유효한 WebVTT/SRT 타임스탬프 큐가 없습니다(형식: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "비공개 보관소 안에 동영상이 아직 없습니다.",
    nonBinary: "논바이너리",
    normal: "일반",
    normalLessDataFasterLoading: "일반(데이터 절약, 더 빠른 로딩)",
    notInterested: "관심 없음",
    notesMarkdown: "노트(Markdown)",
    notesBookmarks: "노트 및 북마크",
    notifications: "알림",
    notifyMeAboutActivityFromThe: "구독한 채널의 활동에 대해 알림 받기",
    notifyMeAboutCommentsAndOther: "내 채널이나 동영상의 댓글 및 기타 활동에 대해 알림 받기",
    notifyMeAboutRepliesLikesAnd: "내 댓글에 대한 답글, 좋아요 및 기타 활동과 다른 채널에서의 내 게시물 활동에 대해 알림 받기",
    notifyMeOfNewProductUpdates: "새 제품 업데이트 및 공지사항에 대해 알림 받기",
    notifyMeOfPromotionalContentAnd: "멤버 전용 혜택 같은 프로모션 콘텐츠 및 혜택에 대해 알림 받기",
    notifyMeOfSuggestedPostsFor: "내 채널에 추천된 게시물에 대해 알림 받기",
    notifyMeOfVideosIMight: "시청 기록을 바탕으로 좋아할 만한 동영상에 대해 알림 받기",
    notifyMeWhenIReceiveA: "새 배지를 받을 때 알림 받기",
    notifyMeWhenOthersMentionMy: "다른 사람이 내 채널을 언급할 때 알림 받기",
    notifyMeWhenOthersShareRemix: "다른 사람이 내 채널에서 내 콘텐츠를 공유, 리믹스 또는 답글할 때 알림 받기",
    notifyMeWithRecommendedTrendsAnd: "추천 트렌드 및 제작 방법에 대해 알림 받기",
    nowPlaying: "지금 재생 중",
    off: "끄기",
    offerAQuickPromptToOpen: "클립보드에서 감지된 검정튜브 동영상 링크를 열 수 있는 빠른 안내를 제공합니다.",
    offlineStorage: "오프라인 저장소",
    onAndroidThisActionLaunchesOs: "안드로이드에서는 이 작업이 OS 앱 알림 설정을 직접 엽니다. 웹 브라우저에서는 아래에서 권한을 요청하거나 사이트 설정을 사용하세요.",
    onVaultItemsAreHiddenFrom: "켬: 보관소 항목이 홈, 검색, 기록, 재생목록, 자막 색인 및 미니플레이어에서 숨겨집니다.",
    onceEnabledYourCommentsAndReplies: "활성화하면 댓글 섹션에서 내 댓글과 답글에 IP 위치가 표시됩니다",
    oneClickAntiHarassment: "원클릭 괴롭힘 방지",
    ongoingSafeguarding: "지속적인 보호",
    onlyDownloadOverWiFiAnd: "와이파이 및 무제한 모바일 데이터에서만 다운로드",
    opacity: "불투명도",
    open: "열기",
    openCreatorStudio: "크리에이터 스튜디오 열기",
    openKeyboardShortcuts: "키보드 단축키 열기",
    openKidsWeeklyReportWellbeing: "키즈 주간 보고서 및 웰빙 열기",
    openPrivateVault: "비공개 보관소 열기",
    openStudyModeBilingualAudioSubs: "학습 모드 열기(이중 언어 오디오/자막)",
    openSourceLicenses: "오픈소스 라이선스",
    opensAMiniWindowWhenNavigating: "동영상 재생을 계속하기 위해 다른 앱 내 페이지로 이동할 때 미니 창을 엽니다",
    opmlImported: "OPML 가져옴",
    optOutOfPublicLeaderboards: "공개 리더보드에서 제외",
    originalBalancedAudioOutput: "오리지널 균형 오디오 출력",
    other: "기타",
    otherNotifications: "기타 알림",
    otherSettings: "기타 설정",
    otherSubscriptionScheduledReminders: "기타 구독/예약 알림",
    othersReusingMyContent: "다른 사람이 내 콘텐츠 재사용",
    parentalControlsKidsMode: "보호자 제어 및 키즈 모드",
    parentalPinProtectionIsEnabledEnter: "보호자 PIN 보호가 활성화되었습니다. 시간 제한을 줄이거나 비활성화하려면 PIN을 입력하세요.",
    parentalPinRequirementDisabled: "보호자 PIN 요구 사항 비활성화됨.",
    passkeyAdded: "패스키 추가됨",
    passkeyUnavailable: "패스키를 사용할 수 없습니다.",
    passkeyVerificationCancelled: "패스키 확인이 취소되었습니다.",
    passkeys: "패스키",
    passwordChanged: "비밀번호 변경됨",
    pauseLocalWatchSearchHistoryWhile: "탐색 중 로컬 시청 및 검색 기록 일시 중지",
    performanceEngineDataExportImport: "성능 엔진 및 데이터 내보내기/가져오기",
    pictureInPicture: "화면 속 화면",
    pictureInPicture_2: "화면 속 화면",
    pinProtectionKidsWeeklySummaryAnd: "PIN 보호, 키즈 주간 요약 및 취침 강제",
    pinToDisable: "비활성화용 PIN",
    pinchToRotateOrZoom: "핀치하여 회전 또는 확대/축소",
    pipPlayback: "PiP 재생",
    pipSubtitlesAudio: "PiP, 자막, 오디오",
    playPauseVideo: "동영상 재생/일시 중지",
    playbackFeedback: "재생 피드백",
    playbackSettings: "재생 설정",
    playbackSpeed: "재생 속도",
    playerDanmaku: "플레이어 및 탄막",
    playerRemappableKeyboardShortcuts: "플레이어 및 다시 매핑 가능한 키보드 단축키",
    playlistAddedToPrivateVault: "재생목록이 비공개 보관소에 추가되었습니다.",
    playlistRemovedFromVault: "재생목록이 보관소에서 제거되었습니다.",
    playlists: "재생목록",
    pleaseEnterADetailedMessageMin: "자세한 메시지를 입력하세요(최소 8자).",
    pleaseEnterASubjectMin3: "제목을 입력하세요(최소 3자).",
    pleaseModifyNotificationSettingsForKurotube: "기기의 설정 - 알림에서 검정튜브의 알림 설정을 변경하세요",
    pleaseSelectAJpegPngOr: "JPEG, PNG 또는 WebP 이미지를 선택하세요.",
    postSuggestions: "게시물 추천",
    postsWillBeTranslatedIntoYour: "가능한 경우 게시물이 선택한 언어로 번역됩니다.",
    preCacheAppUpdatesAndOffline: "요금이 부과되지 않는 와이파이에서만 앱 업데이트 및 오프라인 워커 번들을 미리 캐시합니다.",
    predictiveFeedPrefetch: "예측 피드 프리페치",
    preferAudioDescriptionTrack: "오디오 설명 트랙 우선",
    preferSdhCaptionsDeafHardOf: "SDH 자막 우선(청각 장애인/난청인)",
    pressAnytimeInTheVideoPlayer: "동영상 플레이어에서 언제든지 \"?\"를 눌러 모든 단축키를 여세요. 아래 행을 클릭하고 새 키를 눌러 다시 매핑하세요(충돌 시 자동으로 교환됩니다).",
    pressKey: "키를 누르세요...",
    privacyVault: "개인정보 및 보관소",
    privacyPolicy: "개인정보처리방침",
    privateMessageNotifications: "쪽지 알림",
    privateVault: "비공개 보관소",
    privateVaultIsTiedToYour: "비공개 보관소는 계정에 연결되어 있으며 앱 잠금 PIN으로 보호됩니다.",
    privateVaultLocked: "비공개 보관소가 잠겼습니다.",
    productUpdates: "제품 업데이트",
    profileAvatar: "프로필 아바타",
    profileLinkCopied: "프로필 링크 복사됨",
    profilePhoto: "프로필 사진",
    profileQrCode: "프로필 QR 코드",
    promotionalContentAndOfferings: "프로모션 콘텐츠 및 혜택",
    promotions: "프로모션",
    promptRemotePlaybackDevice: "원격 재생 기기 확인",
    protanopiaRedWeak: "적색약(빨강 약시)",
    protectAndHideYourSelectedVideos: "선택한 동영상과 재생목록을 보호하고 숨기세요",
    qrCodeProfile: "QR 코드 프로필",
    queueFlaggedOrSpammyLiveChat: "신고되거나 스팸성인 라이브 채팅 메시지를 스트림에 표시되기 전에 호스트 승인 대기열에 넣기",
    quickHideFromAllFeeds: "모든 피드에서 빠르게 숨기기",
    quietHoursOn: "조용한 시간: 켬",
    reactionManagement: "반응 관리",
    ready: "준비 완료",
    realTimeActivityPulse1sInterval: "실시간 활동 펄스(1초 간격)",
    realTimeDeviceScreenSensors: "실시간 기기 및 화면 센서",
    receiveNotifications: "알림 받기",
    receiveNotificationsForNewFollowers: "새 팔로워에 대한 알림을 받으시겠습니까?",
    recommendPotentiallyInterestingContent: "관심 있을 만한 콘텐츠 추천",
    recommendationsForYou: "맞춤 추천",
    recommendedDownloads: "추천 다운로드",
    recommendedVideos: "추천 동영상",
    recommendedWaysToCreate: "추천 제작 방법",
    redGreenFilter: "빨강/초록 필터",
    reduceDownloadQuality: "다운로드 품질 낮추기",
    reduceSmartDownloadsQuality: "스마트 다운로드 품질 낮추기",
    reduceVideoQuality: "동영상 품질 낮추기",
    refresh: "새로고침",
    regenerateRecoveryCodes: "복구 코드 재생성",
    remappablePlayerShortcuts: "다시 매핑 가능한 플레이어 단축키",
    rememberDanmuToggleStatus: "탄막 토글 상태 기억",
    rememberPrefsForChannel: "채널별 환경설정 기억",
    remindMeToTakeABreak: "휴식 알림 받기",
    remindMeWhenItSTime: "잘 시간에 알림 받기",
    reminders: "알림",
    remindersBedtimeMode: "알림 및 취침 모드",
    remove: "제거",
    replies: "답글 및 @",
    report: "신고",
    reportCommunityAudioTrack: "커뮤니티 오디오 트랙 신고",
    reportCommunitySubtitleTrack: "커뮤니티 자막 트랙 신고",
    reportThisCommunitySubtitle: "이 커뮤니티 자막 신고",
    reportThisCommunityTrack: "이 커뮤니티 트랙 신고",
    requestBrowserNotificationPermission: "브라우저 알림 권한 요청",
    requireAppPinForTimeContent: "시간/콘텐츠 재정의에 앱 PIN 요구",
    reset: "재설정",
    resolution: "해상도",
    restoreDefaultKeywords: "기본 키워드 복원",
    revoke: "취소",
    revokeOthers: "기타 취소",
    rightBottomOfImage: "이미지 오른쪽 하단",
    role: "역할",
    sample: "샘플",
    save: "저장",
    saveQr: "QR 저장",
    saved: "저장됨",
    saving: "저장 중...",
    schedule: "일정",
    scheduledDigest: "예약된 다이제스트",
    screen: "화면",
    screenshotAttached: "스크린샷 첨부됨",
    screenshotMustBe5MbOr: "스크린샷은 5 MB 이하여야 합니다.",
    screenshotQuickSharing: "스크린샷 빠른 공유",
    scrollSpeed: "스크롤 속도",
    sdCard: "SD 카드",
    sdCardStorageUsed: "사용된 SD 카드 저장소",
    sdhTracksShouldIncludeSoundEffect: "SDH 트랙에는 [이렇게] 같은 음향 효과 태그나 화자 이름(이름:)이 포함되어야 합니다.",
    searchContentUpdateReminder: "검색 콘텐츠 업데이트 알림",
    searchSettings: "설정 검색",
    searchSettings_2: "설정 검색...",
    seconds: "초",
    secret: "비밀",
    securityAlertsWarnYouAboutUnrecognized: "보안 알림은 방해 금지 모드가 활성화되어 있어도 인식되지 않은 로그인, 비밀번호 변경 및 2FA 변경에 대해 경고합니다. 계속하시겠습니까?",
    securityCenter: "보안 센터",
    seeOriginal: "원문 보기",
    seekDuration: "탐색 기간",
    selectFilter: "필터 선택",
    selectQualityForEveryVideo: "모든 동영상의 품질 선택",
    selfServiceTools: "셀프서비스 도구",
    sendDanmu: "탄막 보내기",
    sending: "보내는 중...",
    sensorsWatch: "센서 및 시청",
    sent: "전송됨",
    series: "시리즈",
    seriesUpdateReminders: "시리즈 업데이트 알림",
    serviceNotifications: "서비스 알림",
    session: "세션",
    set: "설정",
    setAppLockPinInSettings: "설정에서 앱 잠금 PIN 설정",
    setHowLongYouCanScroll: "매일 쇼츠 동영상 피드를 얼마나 오래 스크롤할 수 있는지 설정",
    setPin: "PIN 설정",
    setUpTotp2fa: "TOTP 2FA 설정",
    settings: "설정",
    settingsCategories: "설정 카테고리",
    settingsCategoryNotFound: "설정 카테고리를 찾을 수 없습니다",
    sfxMasterVolume: "효과음 마스터 볼륨",
    share: "공유",
    shortBookmarkDescriptionOptional: "짧은 북마크 설명(선택 사항)...",
    shortSummaryOfYourFeedback: "피드백의 짧은 요약",
    shortTermProtection: "단기 보호",
    shortsFeedLimit: "쇼츠 피드 한도",
    showAQuickShareBarAfter: "플레이어 내 동영상 프레임을 캡처한 후 빠른 공유 표시줄을 표시합니다.",
    showHighlightedChatNoticesWhenViewers: "시청자가 검정코인 선물 또는 애니메이션 스티커 마일스톤에 도달할 때 강조된 채팅 알림을 표시합니다.",
    showSignLanguagePipOverlayWhen: "사용 가능한 경우 수어 PiP 오버레이 표시",
    signIn: "로그인",
    signInRequired: "로그인 필요",
    signInToAccount: "계정에 로그인",
    signInToCustomizePerChannel: "로그인하여 채널별 알림을 사용자 지정하세요.",
    signInToImportSubscriptionsOr: "로그인하여 구독 또는 재생목록을 가져오세요.",
    signInToManage2faPasskeys: "로그인하여 2FA, 패스키 및 활성 기기 세션을 관리하세요.",
    signInToManageLinkedIdentities: "로그인하여 연결된 ID 및 하위 프로필을 관리하세요.",
    signInToOpenPrivateVault: "로그인하여 비공개 보관소를 여세요.",
    signLanguage: "수어",
    signOut: "로그아웃",
    signOutAccount: "계정 로그아웃",
    signedInKurotubeAccountInGood: "로그인한 검정튜브 계정이 정상 상태입니다",
    singleEpisode: "단일 에피소드",
    singleColumnVideoAutoplay: "단일 열 동영상 자동 재생",
    singleTapDanmuToLikeOr: "탄막을 한 번 탭하여 좋아요 또는 신고",
    sleepReminder: "수면 알림",
    sleepTimer: "수면 타이머",
    sleepTimerEndedPlaybackPaused: "수면 타이머 종료 — 재생이 일시 중지되었습니다.",
    slow: "느림",
    small: "작음",
    smartDigestQuietHoursWebPush: "스마트 다이제스트, 조용한 시간 및 웹 푸시",
    snooze10m: "10분 연기",
    social: "소셜",
    someFeaturesMayNotDisplayOn: "동영상 속성에 따라 일부 기능이 화면에 표시되지 않을 수 있습니다",
    source: "출처",
    speed: "속도",
    spoilerGuard: "스포일러 가드",
    startPlaybackWhenEnteringVideoDetails: "동영상 세부 정보에 들어갈 때 재생 시작",
    startTime: "시작 시간",
    startTimeHhMm: "시작 시간(HH:MM)",
    stretch: "늘이기",
    subject: "제목",
    submit: "제출",
    submitEncounteredPlaybackIssuesWeLl: "발생한 재생 문제를 제출하세요. 최대한 빨리 수정할게요, 먀옹~",
    subscriptionReservationNotifications: "구독/예약 알림",
    subscriptions: "구독",
    subscriptionsExportedAsOpml: "구독이 OPML로 내보내졌습니다",
    subtitleAiDubbing: "자막 및 AI 더빙",
    subtitleFeedbackMode: "자막 피드백 모드",
    subtitleRepositioning: "자막 위치 조정",
    subtitleSettings: "자막 설정",
    subtitles: "자막",
    subtitlesSdhAccessibilityTracks: "자막, SDH 및 접근성 트랙",
    suggestVideosIMightLikeTo: "티비에서 좋아할 만한 동영상을 추천합니다.",
    supporterRanksLevelBadges: "서포터 등급 및 레벨 배지",
    surfaceColor: "표면 색상",
    switchBetweenHalfFullScreenPlayer: "자이로스코프를 통해 절반/전체 화면 플레이어 전환",
    switchProfileVerifyIdentityOrManage: "프로필 전환, 신원 확인 또는 계정 상태 관리",
    takoMascotAnimations: "타코 마스코트 애니메이션",
    tapDanmuToLikeCopyEtc: "탄막을 탭하여 좋아요, 복사 등",
    tapHereToManageNotificationSettings: "여기를 탭하여 구독한 각 채널의 알림 설정을 관리하세요",
    tappingHomeButtonWhileWatchingContinues: "시청 중 홈 버튼을 탭하면 다른 앱 위에 미니어처 플레이어로 재생이 계속됩니다",
    termsOfService: "서비스 약관",
    textSizeScaling: "텍스트 크기 조정",
    thatNicknameIsAlreadyTaken: "해당 닉네임이 이미 사용 중입니다.",
    themeStudioAa451: "테마 스튜디오(AA 4.5:1 대비 가드)",
    timer: "타이머",
    today: "오늘",
    todaySScreenWatchTime24: "오늘의 화면 및 시청 시간(24시간)",
    toggleCaptions: "자막 켜기/끄기",
    toggleDanmaku: "탄막 켜기/끄기",
    toggleDanmu: "탄막 켜기/끄기",
    toggleFullscreen: "전체 화면 켜기/끄기",
    toggleMute: "음소거 켜기/끄기",
    toggleTheaterMode: "극장 모드 켜기/끄기",
    top: "상단",
    topSafeZones: "상단 안전 영역",
    topZones: "상단 영역",
    totalWatchTimeReal: "총 시청 시간(실제)",
    totpCodeToDisable: "비활성화할 TOTP 코드",
    totpDisabled: "TOTP 비활성화됨.",
    totpEnabled: "TOTP 활성화됨!",
    touchTargetSize: "터치 대상 크기",
    translationSubtitles: "번역 및 자막",
    triggersKuroMascotBreakSuggestionsDuring: "지속적인 시청 중 검정 마스코트 휴식 제안을 트리거합니다",
    tritanopiaBlueWeak: "청색약(파랑 약시)",
    turnOff: "끄기",
    turnOffAccountSecurityNotification: "계정 보안 알림을 끄시겠습니까?",
    turnOffBedtimeModeNow: "지금 취침 모드 끄기",
    twoFingerDoubleTapToToggle: "두 손가락 더블 탭으로 탄막 켜기/끄기",
    uiSoundEffectsKawaiiSfx: "사용자 인터페이스 음향 효과(귀여운 효과음)",
    uidCopied: "UID 복사됨",
    ultraHd: "울트라 HD",
    unblock: "차단 해제",
    unblockAll: "모두 차단 해제",
    unfollowedUserMessageAlerts: "팔로우하지 않은 사용자 메시지 알림",
    unlockWithPasskey: "패스키로 잠금 해제",
    unset: "설정 안 함",
    untitledPlaylist: "제목 없는 재생목록",
    updatePassword: "비밀번호 업데이트",
    updateReadyReloadToApply: "업데이트 준비 완료 — 다시 로드하여 적용하세요!",
    updateRemindersForFollowedCreators: "팔로우한 크리에이터의 업데이트 알림",
    updates: "업데이트",
    uploadAJpegPngOrWebp: "JPEG, PNG 또는 WebP 사진(최대 5 MB)을 업로드하세요. 저장 전에 자를 수 있습니다.",
    uploadOverWiFiOnly: "와이파이에서만 업로드",
    uploadServiceNotification: "업로드 서비스 알림",
    useJpegPngOrWebpScreenshot: "JPEG, PNG 또는 WebP 스크린샷을 사용하세요.",
    useSdCard: "SD 카드 사용",
    used: "사용됨",
    usedForAgeRestrictedContentVerification: "연령 제한 콘텐츠 확인에 사용됩니다.",
    valueAddedServiceNotifications: "부가 서비스 알림",
    vaultQuickHideEnabled: "보관소 빠른 숨기기 활성화됨",
    vaultWillAutomaticallyRelockWhenYou: "이 페이지를 떠나거나 앱을 전환하면 보관소가 자동으로 다시 잠깁니다.",
    verificationUnderReview: "확인 검토 중",
    verified: "인증됨",
    verifiedCreatorAccount: "인증된 크리에이터 계정",
    verify: "확인",
    verifyParentalAppLockPin: "보호자/앱 잠금 PIN 확인",
    verifying: "확인 중...",
    vertical: "세로",
    videoAddedToPrivateVault: "동영상이 비공개 보관소에 추가되었습니다.",
    videoNotes: "동영상 노트",
    videoQualityOnMobileNetworks: "모바일 네트워크에서의 동영상 품질",
    videoQualityOnWiFi: "와이파이에서의 동영상 품질",
    videoRemovedFromVault: "동영상이 보관소에서 제거되었습니다.",
    videoShareCode: "동영상 공유 코드",
    videoSourceDisplaySupportCheck: "동영상 소스 및 디스플레이 지원 확인",
    videos: "동영상",
    videos_2: "동영상",
    volumeNormalization: "볼륨 정규화",
    warmLowFrequencyPunch: "따뜻한 저주파 펀치",
    watch: "시청",
    watchLater: "나중에 볼 동영상",
    watchOnTv: "티비에서 시청",
    watchOnTvAlerts: "티비에서 시청 알림",
    watchTimeStatistics: "시청 시간 통계",
    watched: "시청함",
    watchedThisWeek: "이번 주에 시청함",
    watchedToday: "오늘 시청함",
    watermarkLivePreview: "워터마크 실시간 미리보기",
    week: "주",
    weeklyTotal: "주간 합계",
    whenAutoplayIsEnabledASuggested: "자동 재생이 활성화되면 추천 동영상이 자동으로 다음에 재생됩니다.",
    whenEnabledNoPushNotificationsWill: "활성화하면 방해 금지 시간 동안 푸시 알림이 수신되지 않습니다",
    whenEnabledSuspectedHarassmentAndInappropriate: "활성화하면 의심스러운 괴롭힘 및 부적절한 대화가 자동으로 차단됩니다",
    whenEnabledWatermarksWillBeAdded: "활성화하면 다이나믹 및 댓글에 게시된 이미지에 워터마크가 추가됩니다",
    whenEnabledYouWillReceivePush: "활성화하면 앱을 사용하는 동안 푸시 알림을 받게 됩니다",
    whetherToReceiveNotificationsForLikes: "좋아요 및 유사한 활동에 대한 알림 수신 여부",
    whoCanPostComments: "댓글을 게시할 수 있는 사람",
    whoCanPostDanmu: "탄막을 게시할 수 있는 사람",
    whoCanSendPrivateMessages: "쪽지를 보낼 수 있는 사람",
    wiFiOnly: "와이파이 전용",
    writeAShortBioOrAnime: "짧은 소개나 애니메이션 명언을 작성하세요...",
    yes: "예",
    youAppearOfflineChangesAreSaved: "오프라인 상태로 보입니다. 변경 사항은 로컬에 저장되며 다시 연결되면 동기화를 위해 대기합니다.",
    youAreOnTheLatestVersion: "최신 버전(v1.1.8+Stable.202611292200)을 사용 중입니다.",
    youHaveNotSubscribedToAny: "아직 구독한 채널이 없습니다.",
    youWillReceiveNotificationsForComments: "이 사람들의 댓글, 탄막(실시간 댓글) 등에 대한 알림을 받게 됩니다",
    yourChannel: "내 채널",
    yourScheduledDailyDigestIsReady: "예약된 일일 다이제스트가 알림에 준비되었습니다.",
    zoom: "확대/축소",
    zoomToFillScreen: "화면을 채우도록 확대/축소",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "작업 확인됨!",
    audioEchoWarning: "오디오 에코 경고",
    closeContributionModal: "기여 모달 닫기",
    closeFeedDialog: "피드 대화상자 닫기",
    closeModal: "모달 닫기",
    closeOpmlImportModal: "OPML 가져오기 모달 닫기",
    closeShareDialog: "공유 대화상자 닫기",
    confirmKurotubeAction: "검정튜브 작업 확인",
    deleteDocument: "문서 삭제",
    deleteEmail: "이메일 삭제",
    deleteVocabulary: "단어 삭제",
    deviceStorageQuotaIsFullDelete: "기기 저장소 할당량이 가득 찼습니다. 로컬 동영상이나 오래된 다운로드를 삭제하고 다시 시도하세요.",
    dialog: "대화상자",
    documentDeleted: "문서 삭제됨",
    emailDeleted: "이메일 삭제됨",
    externalLinkWarning: "외부 링크 경고",
    failedToRemoveVideo: "동영상 제거 실패.",
    highlightVoteRemoved: "하이라이트 투표 제거됨.",
    noteDeleted: "노트 삭제됨",
    openDemoModal: "데모 모달 열기",
    overlaysModalDrawerToastSystem: "오버레이, 모달, 드로어 및 토스트 시스템:",
    passkeyRegistrationWasCancelledOrFailed: "패스키 등록이 취소되거나 실패했습니다.",
    removeFromPlaylist: "재생목록에서 제거",
    removedFromSaved: "저장된 항목에서 제거됨",
    signInToCancelATime: "로그인하여 타임캡슐을 취소하세요.",
    signInToDeleteClips: "로그인하여 클립을 삭제하세요.",
    signInToDeleteComments: "로그인하여 댓글을 삭제하세요.",
    signInToRemoveYourVote: "로그인하여 투표를 제거하세요.",
    takoAlwaysMakesSureDialogsLook: "타코는 항상 대화상자가 모바일 및 태블릿 기기에서 깔끔하게 보이도록 합니다!",
    takoNoticedAnUnexpectedIssueLoading: "타코가 이 보기를 로드하는 중 예기치 않은 문제를 발견했습니다. 아래 작업을 사용하여 복구하세요.",
    thisIsAKurotubeModalDialog: "부드러운 60FPS 스프링 애니메이션, 스크롤 잠금 및 일관된 버튼 레이아웃을 갖춘 검정튜브 모달 대화상자입니다.",
    videoRemovedFromPlaylist: "동영상이 재생목록에서 제거되었습니다.",
    vocabularyDeleted: "단어 삭제됨.",
    warningQualityLoweredDueToNetwork: "경고: 네트워크로 인해 화질이 낮아졌습니다!",
    youDoNotHavePermissionTo: "이 타임캡슐을 취소할 권한이 없습니다.",
    youDoNotHavePermissionTo_2: "이 댓글을 삭제할 권한이 없습니다.",
  },
  notifications: {
    simulate: "+ 시뮬레이션",
    allNotificationsCleared: "모든 알림 지워짐",
    allNotificationsMarkedAsRead: "모든 알림이 읽음으로 표시됨",
    allWatchActivityAndCreatorUpdates: "모든 시청 활동 및 크리에이터 업데이트가 여기에 표시됩니다.",
    browserNotificationPermissionIsDeniedEnable: "브라우저 알림 권한이 거부되었습니다. 브라우저 사이트 설정에서 활성화하세요.",
    building: "구축 중...",
    bundleIntoDigest: "다이제스트로 묶기",
    clearAll: "모두 지우기",
    clearNotifications: "알림 지우기",
    clearSearch: "검색 지우기",
    digestIsCurrentlyPausedOrSnoozed: "다이제스트가 현재 일시 중지되거나 연기되었습니다.",
    digestSnoozedFor2Hours: "다이제스트가 2시간 연기되었습니다.",
    hideThisNotification: "이 알림 숨기기",
    items: "항목",
    justNow: "방금",
    loadingMoreNotifications: "알림 더 불러오는 중...",
    localNotificationPermissionIsAvailableBut: "로컬 알림 권한은 사용할 수 있지만 이 로컬 런타임에서는 VAPID/FCM 백그라운드 푸시가 구성되지 않았습니다. 닫힌 상태에서의 원격 백그라운드 푸시에는 서버 배포가 필요합니다.",
    markAllAsRead: "모두 읽음으로 표시",
    markAsUnread: "읽지 않음으로 표시",
    moveToDigest: "다이제스트로 이동",
    muteChannel: "채널 음소거",
    newText: "신규",
    newEpisodes: "새 에피소드",
    newNotificationReceived: "새 알림 수신됨!",
    newVideos: "새 동영상",
    noMatchingResults: "일치하는 결과 없음",
    noUnreadNotifications: "읽지 않은 알림 없음",
    notificationHidden: "알림 숨김",
    notificationOptions: "알림 옵션",
    notificationRemoved: "알림 제거됨",
    notificationSettings: "알림 설정",
    notificationsCleared: "알림 지워짐",
    openFull: "전체 열기 →",
    optionsMenu: "옵션 메뉴",
    priority: "우선순위",
    priority_2: "우선순위: ",
    quietHoursActive: "조용한 시간 활성",
    quietHoursFormatMustBeHh: "조용한 시간 형식은 HH:mm(00:00 - 23:59)이어야 합니다.",
    readAll: "모두 읽기",
    removeChannelPriority: "채널 우선순위 제거",
    removePriority: "우선순위 제거",
    searchNotifications: "알림 검색",
    searchNotifications_2: "알림 검색...",
    signInToSaveChannelRules: "로그인하여 채널 규칙을 저장하세요.",
    signInToYourAccountTo: "로그인하여 알림 환경설정을 저장하세요.",
    simulateIncomingNotification: "수신 알림 시뮬레이션",
    smartDigest: "스마트 다이제스트",
    snooze2h: "2시간 연기",
    tapToCollapse: "탭하여 접기",
    thisBrowserAndroidWebviewDoesNot: "이 브라우저/안드로이드 WebView는 웹 알림 API를 지원하지 않습니다. 알림은 여전히 앱 내 알림으로 전달됩니다.",
    unread: "읽지 않음",
    viewAllNotifications: "모든 알림 보기",
    watchNow: "지금 시청",
    webPushIsReadyToReceive: "허용되면 웹 푸시가 알림을 수신할 준비가 되었습니다.",
  },
  states: {
    aBExperimentNotFound: "A/B 실험을 찾을 수 없습니다.",
    aBVariantNotFound: "A/B 변형을 찾을 수 없습니다.",
    clipNotFoundOrHiddenBy: "클립을 찾을 수 없거나 검토로 인해 숨겨졌습니다.",
    commentOrPhotoCannotBeEmpty: "댓글 또는 사진은 비어 있을 수 없습니다.",
    componentFailedToLoad: "컴포넌트 로드 실패",
    danmakuTextCannotBeEmpty: "탄막 텍스트는 비어 있을 수 없습니다.",
    deviceIsStillOfflineCheckWi: "기기가 여전히 오프라인입니다. 와이파이 또는 비행기 모드를 확인하세요.",
    duetRecordingFileIsEmptyOr: "듀엣 녹음 파일이 비어 있거나 아직 녹음되지 않았습니다.",
    emptyFile0BytesPleaseChoose: "빈 파일(0바이트)입니다. 유효한 동영상 파일을 선택하세요.",
    failedToChangeRole: "역할 변경 실패",
    failedToCopyJson: "JSON 복사 실패",
    failedToDownloadFeed: "피드 다운로드 실패.",
    failedToExportData: "데이터 내보내기 실패: ",
    failedToJoinVoiceChat: "음성 채팅 참여 실패.",
    failedToLoadBundledDemoVideo: "번들 데모 동영상 애셋 로드 실패",
    failedToLoadImageForCompression: "압축용 이미지 로드 실패",
    failedToLoadVideoSegment: "동영상 세그먼트 로드 실패!",
    failedToLoadXmlFeed: "XML 피드 로드 실패.",
    failedToOpenMicrophone: "마이크 열기 실패.",
    failedToPublishReactionDuet: "반응 듀엣 게시 실패.",
    failedToReadOpmlFile: "OPML 파일 읽기 실패.",
    failedToRecordCardReview: "카드 리뷰 기록 실패.",
    failedToRunOpmlImport: "OPML 가져오기 실행 실패.",
    failedToSubmitContribution: "기여 제출 실패.",
    failedToSubmitHighlightVote: "하이라이트 투표 제출 실패.",
    failedToSubmitReportPleaseSign: "신고 제출 실패. 먼저 로그인하세요.",
    failedToSubmitSuggestion: "제안 제출 실패.",
    failedToUpdatePlaylist: "재생목록 업데이트 실패",
    failedToVote: "투표 실패.",
    inboxEmpty: "받은편지함 비어 있음",
    inputWithError: "오류가 있는 입력",
    interactiveEventNotFoundForThis: "이 동영상에 대한 인터랙티브 이벤트를 찾을 수 없습니다.",
    kurotubeIsEngineeredWith60fpsPerformance: "검정튜브는 60FPS 성능, 오류 경계 격리, 다국어 지원, 그리고 휴대폰, 태블릿, 데스크톱, 울트라와이드 화면에 걸친 반응형 레이아웃으로 설계되었습니다.",
    loadingOembed: "oEmbed 로딩 중...",
    loadingPlaylists: "재생목록 로딩 중...",
    loadingTopicPosts: "주제 게시물 로딩 중...",
    loadingXmlFeed: "XML 피드 로딩 중...",
    loadingYourStudyDeck: "학습 덱 로딩 중...",
    loading: "로딩 중...",
    noCommunityMarkerSuggestionsForThis: "이 동영상에 대한 커뮤니티 마커 제안이 아직 없습니다.",
    noMomentClipsForThisEpisode: "이 에피소드에 대한 모먼트 클립이 아직 없습니다",
    noNotesOrBookmarksYet: "노트나 북마크가 아직 없습니다",
    noPasskeysRegisteredOnThisAccount: "이 계정에 등록된 패스키가 아직 없습니다.",
    noPublicItemsAvailableForThis: "이 피드에 사용할 수 있는 공개 항목이 아직 없습니다.",
    noSavedPlaylistsYetCreateYour: "저장된 재생목록이 아직 없습니다. 아래에서 첫 재생목록을 만드세요.",
    noSavedVocabularyYet: "저장된 단어가 아직 없습니다",
    noVideosFromFollowedChannelsYet: "팔로우한 채널의 동영상이 아직 없습니다",
    noVideosInDatabaseYet: "데이터베이스에 동영상이 아직 없습니다",
    noteContentOrBookmarkLabelCannot: "노트 내용이나 북마크 라벨은 비어 있을 수 없습니다.",
    offlineModeNoInternetConnectionShowing: "오프라인 모드 — 인터넷 연결이 없습니다. 저장된 로컬 데이터를 표시합니다.",
    originalSourceVideoNotFound: "원본 소스 동영상을 찾을 수 없습니다.",
    playlistNameCannotBeEmpty: "재생목록 이름은 비어 있을 수 없습니다.",
    playlistNotFound: "재생목록을 찾을 수 없습니다.",
    schemaValidationFailed: "스키마 유효성 검사 실패",
    sourceVideoNotFound: "소스 동영상을 찾을 수 없습니다.",
    studyCardNotFound: "학습 카드를 찾을 수 없습니다.",
    suggestionNotFound: "제안을 찾을 수 없습니다.",
    thisPlaylistHasNoVideosYet: "이 재생목록에는 아직 동영상이 없습니다.",
    timeCapsuleCommentCannotBeEmpty: "타임캡슐 댓글은 비어 있을 수 없습니다.",
    timeCapsuleNotFound: "타임캡슐을 찾을 수 없습니다.",
    uploadingContribution: "기여 업로드 중...",
    useVideoOptionsToDownloadOffline: "동영상 옵션을 사용하여 오프라인으로 다운로드하세요.",
    userSessionNotFound: "사용자 세션을 찾을 수 없습니다.",
    vocabularyEntryNotFound: "단어 항목을 찾을 수 없습니다.",
    wordOrPhraseCannotBeEmpty: "단어 또는 구는 비어 있을 수 없습니다.",
  },
  player: {
    follow: "+ 팔로우",
    msg_1DayAgo: "1일 전",
    about: "정보",
    active: "활성",
    adaptsToVideoSourceResolutionScreen: "동영상 소스 해상도 및 화면에 적응",
    advanceLyrics025Seconds: "가사를 0.25초 앞당기기",
    audioDubbingTrack: "오디오 더빙 트랙",
    audioModeActive: "오디오 모드 활성",
    audioTrackChanged: "오디오 트랙 변경됨.",
    authenticationRequired: "인증이 필요합니다.",
    backToHome: "홈으로 돌아가기",
    backToMenu: "메뉴로 돌아가기",
    backgroundPlay: "백그라운드 재생",
    backgroundPlayDisabled: "백그라운드 재생 비활성화됨",
    backgroundPlayEnabled: "백그라운드 재생 활성화됨",
    beTheFirstToComment: "첫 댓글을 남겨보세요!",
    beTheFirstToSuggest: "첫 제안을 남겨보세요",
    bedtimeModeActiveAutoplayPaused: "취침 모드 활성 — 자동 재생이 일시 중지되었습니다.",
    best560SecondHighlightMomentsStraight: "네이티브 플레이어에서 바로 가져온 최고의 5–60초 하이라이트 순간",
    bookmarkSaved: "북마크 저장됨!",
    brightness: "밝기",
    browserWirelessDisplayPickerAvailable: "브라우저 무선 디스플레이 선택기를 사용할 수 있습니다.",
    bufferingVideo: "동영상 버퍼링 중",
    by: "작성자",
    canvasStreamIsNotSupportedOn: "이 기기에서는 캔버스 스트림이 지원되지 않습니다.",
    captionFileIsInvalidAndCould: "자막 파일이 유효하지 않아 완전히 파싱할 수 없습니다.",
    cardTitleEGCharacterName: "카드 제목(예: 캐릭터 이름, OST 제목...)",
    castTargetPromptCompleted: "캐스트 대상 안내 완료.",
    cellularNetworkDetectedChoosePlaybackQuality: "셀룰러 네트워크가 감지되었습니다 — 재생 품질을 선택하세요.",
    character: "캐릭터",
    checkingAudioDubbingTracks: "오디오 더빙 트랙 확인 중...",
    clearScreen: "화면 지우기",
    clearSearch: "검색 지우기",
    clearXRaySearch: "엑스레이 검색 지우기",
    clipContainsSpoilers: "클립에 스포일러 포함",
    clipDeleted: "클립 삭제됨.",
    clipLinkCopiedToClipboard: "클립 링크가 클립보드에 복사되었습니다!",
    clip: "클립:",
    clippedBy: "클립 작성자",
    closeCard: "카드 닫기",
    closeComments: "댓글 닫기",
    closeDescription: "설명 닫기",
    closeDetails: "세부 정보 닫기",
    closeEndScreen: "종료 화면 닫기",
    closeFeedback: "피드백 닫기",
    closeLyricsPanel: "가사 패널 닫기",
    closeMenu: "메뉴 닫기",
    closeMiniplayer: "미니플레이어 닫기",
    closeSignLanguageWindow: "수어 창 닫기",
    closeXRay: "엑스레이 닫기",
    commentDeleted: "댓글 삭제됨",
    commentPosted: "댓글 게시됨!",
    commentReported: "댓글 신고됨",
    communityClips: "커뮤니티 클립",
    communityTrackContributors: "커뮤니티 트랙 기여자",
    containsSpoiler: "스포일러 포함",
    containsSpoilers: "스포일러 포함",
    contributionsHub: "기여 허브 →",
    copyFailed: "복사 실패",
    createShortNow: "지금 쇼츠 만들기",
    creatorAuthenticationRequired: "크리에이터 인증이 필요합니다.",
    creatorsCanUploadLrcEnhancedLrc: "크리에이터는 스튜디오 트랙 매니저를 통해 .LRC, 향상된 LRC(<mm:ss.xx>) 또는 .VTT 파일을 업로드할 수 있습니다.",
    dailyShortsLimitReached: "일일 쇼츠 한도 도달",
    danmakuIsDisabledByTheCreator: "탄막이 크리에이터에 의해 비활성화되었습니다.",
    danmuColor: "탄막 색상:",
    danmuCopied: "탄막 복사됨",
    danmuDisabled: "탄막 비활성화됨",
    danmuLiked: "탄막 좋아요",
    danmuPosted: "탄막 게시됨!",
    danmuReported: "탄막 신고됨",
    danmuSent: "탄막 전송됨!",
    danmuUnliked: "탄막 좋아요 취소됨",
    defaultView: "기본 보기",
    delayLyrics025Seconds: "가사를 0.25초 늦추기",
    describeTypoTranslationFixOrTiming: "오타, 번역 수정 또는 타이밍 오프셋을 설명하세요...",
    describeYourFeedbackOrIssue: "피드백이나 문제를 설명하세요...",
    dislike: "싫어요",
    dismissReminder: "알림 닫기",
    donTRecommendThisChannel: "이 채널 추천하지 않기",
    downloadBlockedWiFiOnlyDownload: "다운로드 차단됨: 셀룰러에서 와이파이 전용 다운로드 정책이 활성화되어 있습니다.",
    editedApprovedByOwner: "소유자가 편집 및 승인함.",
    embedUnavailable: "삽입 불가",
    embeddingIsNotAllowedForThis: "이 동영상은 삽입이 허용되지 않습니다.",
    endS: "종료(초)",
    endSeconds: "종료(초)",
    endScreenRecommendations: "종료 화면 추천",
    endTimeMustBeGreaterThan: "종료 시간은 시작 시간보다 커야 합니다.",
    enterParentalPin: "보호자 PIN 입력",
    errorLoadingMedia: "미디어 로드 오류.",
    exitFullscreen: "전체 화면 종료",
    exitFullscreenKaraokeView: "전체 화면 노래방 보기 종료",
    expandPlayer: "플레이어 확장",
    factDescriptionOrContextForThis: "이 타임스탬프에 대한 사실 설명 또는 맥락...",
    failedSendingFeedback: "피드백 전송 실패",
    failedToCancelTimeCapsule: "타임캡슐 취소 실패.",
    failedToCaptureVideoFrame: "동영상 프레임 캡처 실패.",
    failedToCreateScreenshotImageFile: "스크린샷 이미지 파일 생성 실패.",
    failedToDeleteClip: "클립 삭제 실패.",
    failedToLoadEmbedPlayer: "삽입 플레이어 로드 실패.",
    failedToLoadLyricsFile: "가사 파일 로드 실패.",
    failedToLoadLyricsTrack: "가사 트랙 로드 실패.",
    failedToLoadShortVideo: "쇼츠 동영상 로드 실패",
    failedToPostComment: "댓글 게시 실패",
    failedToRecordVideoLoop: "동영상 루프 녹화 실패.",
    failedToRestartInteractiveStoryPath: "인터랙티브 스토리 경로 다시 시작 실패.",
    failedToSaveNote: "노트 저장 실패.",
    failedToSaveOffline: "오프라인 저장 실패",
    failedToScheduleTimeCapsule: "타임캡슐 예약 실패.",
    failedToSendXRaySuggestion: "엑스레이 제안 전송 실패.",
    failedToUpdateTimeCapsule: "타임캡슐 업데이트 실패.",
    featuredClip: "추천 클립",
    follow_2: "팔로우",
    followYourFavoriteCreatorsSoTheir: "좋아하는 크리에이터를 팔로우하면 그들의 쇼츠 동영상이 이 탭에 표시됩니다.",
    followers: "팔로워",
    following: "팔로잉",
    frameSavedToDevice: "프레임이 기기에 저장되었습니다.",
    fullscreen: "전체 화면",
    fullscreenKaraokeMode: "전체 화면 노래방 모드",
    fullscreenKaraokeMode_2: "전체 화면 노래방 모드",
    hiddenFromRecommendations: "추천에서 숨김",
    highlights: "하이라이트",
    highlightsReelFinishedPlaying: "하이라이트 릴 재생이 종료되었습니다.",
    includeActiveSubtitleOverlay: "활성 자막 오버레이 포함",
    instrumentalMode: "반주 모드",
    instrumentalUnavailable: "반주 사용 불가",
    invalidCaptionFile: "잘못된 자막 파일:",
    invalidVideoId: "잘못된 동영상 ID입니다.",
    invalidXRayCardCategory: "잘못된 엑스레이 카드 카테고리입니다.",
    invalidXRayCardImageUrl: "잘못된 엑스레이 카드 이미지 URL입니다.",
    jumpTo: "이동",
    kurotubeClip: "검정튜브 클립",
    likeClip: "클립 좋아요",
    likeShort: "쇼츠 좋아요",
    linkCopiedToClipboard: "링크가 클립보드에 복사되었습니다",
    linkMustBeAValidHttp: "링크는 유효한 http(s) URL 또는 내부 경로(/watch/...)여야 합니다.",
    loadingAndParsingLyrics: "가사 로딩 및 파싱 중...",
    loadingKurotubeEmbedPlayer: "검정튜브 삽입 플레이어 로딩 중...",
    loadingKurotubeShorts916: "검정튜브 쇼츠 9:16 로딩 중...",
    loadingSubtitleLanguages: "자막 언어 로딩 중...",
    loadingVideo: "동영상 로딩 중...",
    locationSetting: "위치/설정",
    lockScreen: "화면 잠금",
    lockedTapLock: "잠김 • 자물쇠를 탭하세요",
    loopMax5s: "루프(최대 5초)",
    loopDuration: "루프 기간",
    loopThisLine: "이 줄 반복:",
    lyrics: "가사",
    lyricsFileContentIsEmptyOr: "가사 파일 내용이 비어 있거나 읽을 수 없습니다.",
    lyricsFormatWarnings: "가사 형식 경고",
    manageTimeSettings: "시간 설정 관리",
    markDanmuAsSpoiler: "탄막을 스포일러로 표시",
    markdownNoteSaved: "Markdown 노트 저장됨!",
    markedAsNotInterested: "관심 없음으로 표시됨",
    mediarecorderRecordingIsNotSupportedOn: "이 브라우저에서는 MediaRecorder 녹화가 지원되지 않습니다.",
    minimizeToMiniplayer: "미니플레이어로 최소화",
    musicOst: "음악 / OST",
    newText: "신규",
    nextEpisode: "다음 에피소드",
    noCastDevicesFoundOnCurrent: "현재 네트워크에서 캐스트 기기를 찾을 수 없습니다.",
    noClipsPublishedYet: "게시된 클립이 아직 없습니다",
    noInstrumentalAudioTrackProvidedBy: "크리에이터가 제공한 반주 오디오 트랙이 없습니다.",
    noLiveShortsRightNow: "지금 라이브 쇼츠 없음",
    noLyricsTrackYet: "아직 가사 트랙이 없습니다",
    noMessagesInTheWaitingRoom: "대기실에 메시지가 아직 없습니다. 크리에이터와 다른 시청자에게 인사하세요!",
    noNativeCastReceiverAvailableIn: "이 WebView에서 사용할 수 있는 네이티브 캐스트 수신기가 없습니다.",
    noShortsFromFollowedChannelsYet: "팔로우한 채널의 쇼츠가 아직 없습니다",
    noSyncedLyricsHaveBeenAdded: "이 동영상에 동기화된 가사가 아직 추가되지 않았습니다.",
    noValidTimestampedLyricLinesFound: "이 트랙에서 유효한 타임스탬프 가사 줄을 찾을 수 없습니다.",
    noXRayCardsMatchYour: "필터와 일치하는 엑스레이 카드가 없습니다.",
    notInterested: "관심 없음",
    noteTheCreatorHasNotUploaded: "참고: 크리에이터가 아직 이 동영상에 전용 반주 오디오 트랙을 업로드하지 않았습니다.",
    nowShowing: "현재 상영 중",
    onlyTheVideoOwnerCanEdit: "동영상 소유자만 공식 엑스레이 카드를 편집할 수 있습니다.",
    onlyTheVideoOwnerCanModerate: "동영상 소유자만 엑스레이 카드 제안을 검토할 수 있습니다.",
    openAnyVideoAndPressThe: "아무 동영상이나 열고 플레이어에서 클립 버튼을 눌러 5–60초 구간을 자르세요.",
    openSourceVideo: "소스 동영상 열기",
    original: "오리지널",
    originalAudio: "오리지널 오디오",
    originalAudio_2: "오리지널 오디오",
    originalBy: "원작자 ",
    originalVideo: "오리지널 동영상",
    originalVideoResolutionStream: "오리지널 동영상 해상도 스트림",
    ownerDisabledCapturesForThisVideo: "소유자가 이 동영상의 캡처를 비활성화했습니다.",
    pauseVideo: "동영상 일시 중지",
    pictureInPictureIsDisabledIn: "재생 설정에서 화면 속 화면이 비활성화되어 있습니다.",
    pictureInPictureUnavailable: "화면 속 화면 사용 불가",
    playClipSegment: "클립 구간 재생",
    playShort: "쇼츠 재생",
    playVideo: "동영상 재생",
    playbackEnded: "재생이 종료되었습니다.",
    playbackFeedbackSubmitted: "재생 피드백 제출됨!",
    playbackPosition: "재생 위치",
    playerSettings: "플레이어 설정",
    playingVideo: "동영상 재생 중.",
    position: "위치",
    premiereLive: "프리미어 라이브",
    premiereWaitingRoom: "프리미어 대기실",
    preparingMedia: "미디어 준비 중...",
    quickShare: "빠른 공유",
    readyToScanForRemotePlayback: "원격 재생/외부 디스플레이 스캔 준비 완료.",
    recordedLoopOutputIsEmptyEnsure: "녹음된 루프 출력이 비어 있습니다. 동영상이 재생 중이고 CORS를 지원하는지 확인하세요.",
    reference: "참조",
    rejectedByVideoOwner: "동영상 소유자가 거부했습니다.",
    releaseToMinimize: "놓으면 최소화",
    resetLyricsOffset: "가사 오프셋 재설정",
    resizeSignLanguageWindow: "수어 창 크기 조정",
    restart: "다시 시작",
    retakeFrame: "프레임 다시 촬영",
    revealClip: "클립 표시",
    revealVideo: "동영상 표시",
    sceneXRay: "장면 엑스레이",
    scheduledPremiere: "예약된 프리미어:",
    screenLockedTapLockToUnlock: "화면이 잠겼습니다. 자물쇠를 탭하여 잠금 해제하세요.",
    screenshotFrame: "스크린샷 프레임",
    screenshotQuickSharingIsActive: "스크린샷 빠른 공유가 활성화되었습니다",
    searchCharactersVoiceActorsMusicOr: "캐릭터, 성우, 음악 또는 잡학을 검색하세요...",
    searchClipTitleSourceVideoOr: "클립 제목, 소스 동영상 또는 크리에이터를 검색하세요...",
    searchClips: "클립 검색",
    searchShorts: "쇼츠 검색",
    searchTitleCreatorOrTag: "제목, 크리에이터 또는 #태그를 검색하세요...",
    segments: "구간",
    selectAudioTrack: "오디오 트랙 선택",
    selectLyricsTrack: "가사 트랙 선택",
    selectSubtitles: "자막 선택",
    send: "보내기",
    sendComment: "댓글 보내기",
    sendFeedback: "피드백 보내기",
    sendShortsFeedback: "쇼츠 피드백 보내기",
    sent: "전송됨!",
    settingsMenu: "설정 메뉴",
    shareClip: "클립 공유",
    shortDescription: "짧은 설명",
    shortNotFound: "쇼츠를 찾을 수 없습니다",
    shortSubtitleOptionalEGCv: "짧은 자막(선택 사항, 예: CV: 카미야 히로시)",
    shortXRayCardDescriptionIs: "짧은 엑스레이 카드 설명이 필요합니다.",
    shortsOptions: "쇼츠 옵션",
    shortsVideoOptions: "쇼츠 동영상 옵션",
    showAllShorts: "모든 쇼츠 표시",
    showScreenUi: "화면 사용자 인터페이스 표시",
    showShort: "쇼츠 표시",
    showUi: "사용자 인터페이스 표시",
    sign: "수어",
    signInToBlock: "로그인하여 차단하세요",
    signInToFollow: "로그인하여 팔로우하세요",
    signInToLikeClips: "로그인하여 클립에 좋아요를 누르세요.",
    signInToReact: "로그인하여 반응하세요",
    signInToReport: "로그인하여 신고하세요",
    signInToSaveStoryChoices: "로그인하여 스토리 선택을 저장하세요.",
    signInToSendPremiereChat: "로그인하여 프리미어 채팅을 보내세요.",
    signInWithAnActiveAccount: "활성 계정으로 로그인하여 엑스레이 카드를 관리하세요.",
    signInWithAnActiveAccount_2: "활성 계정으로 로그인하여 엑스레이 카드 제안을 제출하세요.",
    signLanguageInterpreter: "수어 통역사",
    signLanguageWindowUseArrowKeys: "수어 창(방향 키를 사용하여 이동)",
    skip: "건너뛰기",
    sleepModeActiveAutoPlayPaused: "수면 모드 활성 — 자동 재생이 일시 중지되었습니다.",
    sleepTimerFinishedPlaybackPaused: "수면 타이머 종료, 재생이 일시 중지되었습니다.",
    spoilerGuardActiveTapToReveal: "스포일러 가드 활성 — 탭하여 동영상 표시",
    spoilerGuardIsHidingThisShort: "스포일러 가드가 시청 경험을 보호하기 위해 이 쇼츠를 숨기고 있습니다.",
    spoilerHeavyVideo: "스포일러가 많은 동영상",
    startS: "시작(초)",
    startAndEndTimesMustBe: "시작 시간과 종료 시간은 음이 아닌 숫자여야 합니다.",
    stopLoop: "루프 중지",
    style: "스타일:",
    subOff: "자막 끄기",
    submitToModerationQueue: "검토 대기열에 제출",
    submittingSuggestion: "제안 제출 중...",
    subtitleFeedback: "자막 피드백",
    subtitleFeedbackSent: "자막 피드백 전송됨!",
    subtitlesChanged: "자막 변경됨.",
    subtitlesOff: "자막 끄기",
    suggestCard: "카드 제안",
    suggestXRayCardToCreator: "크리에이터에게 엑스레이 카드 제안",
    switchToVideo: "동영상으로 전환",
    switchedBackToOriginalVocals: "오리지널 보컬로 다시 전환됨",
    switchedToOriginalAudioText: "오리지널 오디오 및 텍스트로 전환됨",
    syncAdjustment: "동기화 조정",
    syncedLyricsKaraoke: "동기화된 가사 및 노래방",
    syncedLyricsKaraokeMode: "동기화된 가사 및 노래방 모드",
    tapPlayToStartPlayback: "재생을 눌러 재생 시작",
    tapToReveal: "탭하여 표시",
    tapToRevealClip: "탭하여 클립 표시",
    tapToRevealThisXRay: "탭하여 이 엑스레이 정보 표시",
    theVideoOwnerDisabledFrameLoop: "동영상 소유자가 이 동영상의 프레임 및 루프 캡처를 비활성화했습니다.",
    theaterMode: "극장 모드",
    thisSdhSubtitleTrackHasA: "이 SDH 자막 트랙에는 손상되었거나 유효하지 않은 타임스탬프 형식이 있습니다.",
    thisVideoDoesNotHaveAny: "이 동영상에는 아직 자막 언어 트랙이 없습니다.",
    thisVideoIsMarkedAsSpoiler: "이 동영상은 크리에이터에 의해 스포일러가 많은 것으로 표시되었습니다.",
    thisVideoOnlyProvidesOriginalAudio: "이 동영상은 추가 더빙 오디오 트랙 없이 오리지널 오디오만 제공합니다.",
    thisWebviewDoesNotExposeNative: "이 WebView는 네이티브 원격 재생 API를 노출하지 않습니다. 아래 링크를 복사하여 티비나 외부 플레이어에서 여세요.",
    timeCapsuleCancelled: "타임캡슐 취소됨.",
    timeCapsuleScheduled: "타임캡슐 예약됨!",
    timeCapsuleUpdated: "타임캡슐 업데이트됨.",
    toChat: "채팅으로",
    toggleSignLanguagePip: "수어 PiP 켜기/끄기",
    toggleSubtitles: "자막 켜기/끄기",
    translation: "번역",
    trending: "인기",
    tryAgain: "다시 시도",
    unavailable: "사용 불가",
    unlockScreen: "화면 잠금 해제",
    unlockViaLevelOrCoinShop: "레벨 또는 코인 상점을 통해 잠금 해제",
    unlockWithPin: "PIN으로 잠금 해제",
    unmute: "음소거 해제",
    upNext: "다음",
    uploaded: "업로드됨",
    verifiedCreator: "인증된 크리에이터",
    verifyPinExtend: "PIN 확인 및 연장",
    videoEnded: "동영상 종료됨",
    videoFailedToLoadCheckConnection: "동영상 로드 실패. 연결을 확인하거나 다시 로드하세요.",
    videoFramePreview: "동영상 프레임 미리보기",
    videoIsNotReadyToCapture: "동영상이 캡처할 준비가 되지 않았습니다.",
    videoLoopSaved: "동영상 루프 저장됨.",
    videoMiniplayer: "동영상 미니플레이어",
    videoPaused: "동영상 일시 중지됨",
    videoPaused_2: "동영상 일시 중지됨.",
    videoPlaying: "동영상 재생 중",
    videoQuality: "동영상 품질",
    videoSceneXRay: "동영상 장면 엑스레이",
    videoSourceDoesNotAllowCanvas: "동영상 소스에서 캔버스 녹화를 허용하지 않습니다(CORS).",
    videoSourceIsRestrictedByCors: "동영상 소스가 CORS에 의해 제한되어 프레임을 내보낼 수 없습니다.",
    viewOriginal: "원본 보기",
    viewReset: "보기 재설정",
    vocalsOffInstrumental: "보컬: 끄기(반주)",
    voiceActor: "성우",
    volume: "볼륨",
    waitingRoomActive: "대기실 활성",
    watchFull: "전체 시청",
    watchLater: "나중에 볼 동영상",
    watchOnKurotube: "검정튜브에서 시청",
    watchPartyRoom: "함께 보기 방",
    watching: "시청 중",
    webpCompact: "WebP(컴팩트)",
    willPauseAtEndOfEpisode: "에피소드 종료 시 일시 중지됩니다",
    writeAComment: "댓글 작성...",
    writeALiveChatMessage: "라이브 채팅 메시지 작성...",
    xRayCardSuggestionNotFound: "엑스레이 카드 제안을 찾을 수 없습니다.",
    xRayCardSuggestionSentTo: "엑스레이 카드 제안이 크리에이터 검토 대기열로 전송되었습니다.",
    xRayCardTitleIsRequired: "엑스레이 카드 제목이 필요합니다.",
    xRayCardTitleMustBe: "엑스레이 카드 제목은 80자 이하여야 합니다.",
    xRayVideoInfo: "엑스레이 동영상 정보",
  },
  downloads: {
    allOfflineVideosRemoved: "모든 오프라인 동영상 제거됨",
    allOfflineVideosWereRemovedDownload: "모든 오프라인 동영상이 제거되었습니다. 좋아하는 동영상을 다운로드하여 모바일 데이터 없이 시청하세요.",
    deleteAllDownloadedVideos: "다운로드한 모든 동영상을 삭제하시겠습니까?",
    downloadPausedBecauseDownloadOverWi: "셀룰러 연결에서 \"와이파이에서만 다운로드\"가 활성화되어 있어 다운로드가 일시 중지되었습니다.",
    downloaded: "다운로드됨",
    downloads: "다운로드",
    fileSize: "파일 크기",
    formatCodec: "형식 및 코덱",
    free: "무료",
    internalAppStorage: "내부 앱 저장소",
    loadingMoreDownloadedVideos: "다운로드한 동영상 더 불러오는 중...",
    manage: "관리",
    noDownloadedVideosYet: "다운로드한 동영상이 아직 없습니다",
    noOfflineVideosToPlay: "재생할 오프라인 동영상이 없습니다",
    offlineDemoDownloadsRestored: "오프라인 데모 다운로드 복원됨",
    offlineFileDetails: "오프라인 파일 세부 정보",
    offlineVideoOptions: "오프라인 동영상 옵션",
    playAll: "모두 재생",
    playOfflineVideo: "오프라인 동영상 재생",
    playingOffline: "오프라인 재생 중",
    removeFromOfflineStorage: "오프라인 저장소에서 제거",
    restoreOfflineDemoCollection: "오프라인 데모 컬렉션 복원",
    smartRecommendedDownloads: "스마트 추천 다운로드",
    storage: "저장소",
    targetQuality: "대상 품질",
    title: "제목",
    videosBelowCanBePlayedAnytime: "아래 동영상은 인터넷 연결이나 모바일 데이터 없이 언제든지 재생할 수 있습니다.",
    wiFiOnlyOn: "와이파이 전용 켬",
    yesDeleteAll: "예, 모두 삭제",
  },
  community: {
    attachment: "[첨부 파일]",
    add: "+ 추가",
    addWatchlist: "+ 시청 목록 추가",
    msg_1Hour: "+1시간",
    msg_30Coins: "+30 코인",
    msg_1TapFill: "원탭 채우기",
    msg_100Completed: "100% 완료",
    msg_15Seconds: "15초",
    msg_2DaysAgo: "2일 전",
    msg_25VotingOptions: "2–5개 투표 옵션",
    msg_30Seconds: "30초",
    msg_5DaysAgo: "5일 전",
    msg_5Seconds: "5초",
    msg_60Seconds: "60초",
    accept: "수락",
    acceptRequest: "요청 수락",
    accountIsRestricted: "계정이 제한되었습니다.",
    activeTitles: "활성 칭호",
    addAShortNoteOptional: "짧은 메모 추가(선택 사항)...",
    addChannels: "채널 추가",
    addPoll: "투표 추가",
    addToCategory: "카테고리에 추가",
    addToPlaylist: "재생목록에 추가",
    addYourQuoteComment: "인용 댓글 추가...",
    addedToWatchLater: "나중에 볼 동영상에 추가됨",
    airing: "방영 중",
    airingNow: "지금 방영 중",
    allHours: "모든 시간",
    allSubscriptions: "모든 구독",
    allowFollowersToParticipateBySending: "팔로워가 게시물과 답글을 보내 참여할 수 있도록 허용",
    allowFollowersToSubmitPostsIn: "팔로워가 내 게시물 탭에 게시물을 제출할 수 있도록 허용",
    analytics: "분석",
    animatedGifBannerUploaded: "애니메이션 GIF 배너 업로드됨!",
    animationAndSeriesCollectionsCuratedBy: "크리에이터가 큐레이션한 애니메이션 및 시리즈 컬렉션.",
    animeSeries: "애니메이션/시리즈",
    animeFanClubsCuratedTopicsChat: "애니메이션 팬 클럽, 큐레이션된 주제, 채팅방 및 함께 보기 이벤트.",
    appearanceIdentityStudioLinks: "외모, 정체성 및 스튜디오 링크",
    approved50Exp: "승인됨(+50 경험치)",
    archiveChat: "채팅 보관",
    attachImage: "이미지 첨부",
    attachKurotubeVideo: "검정튜브 동영상 첨부",
    attachPhoto: "사진 첨부",
    attachVideo: "동영상 첨부",
    attachedVideo: "첨부된 동영상",
    attachment_2: "첨부 파일",
    audioDubbing: "오디오 더빙",
    autoPublish: "자동 게시",
    autoPublishSchedule: "자동 게시 일정",
    automaticallySyncedForEveryVideoAnd: "시청하는 모든 동영상과 쇼츠에 자동으로 동기화됩니다.",
    avatarUpdated: "아바타 업데이트됨!",
    backToCircleDirectory: "서클 디렉토리로 돌아가기",
    backToMessagesList: "메시지 목록으로 돌아가기",
    backToProfileMenu: "프로필 메뉴로 돌아가기",
    backToSeriesHub: "시리즈 허브로 돌아가기",
    backToToday: "오늘로 돌아가기",
    banFromCircle: "서클에서 차단",
    bannedMembers: "차단된 멤버",
    bannerSafeArea: "배너 안전 영역",
    beFriendlyRespectFellowMembersNo: "친절하게 대하고 다른 멤버를 존중하세요\n태그 없는 스포일러 금지",
    beFriendlyAndRespectFellowMembers: "친절하게 대하고 다른 멤버를 존중하세요.",
    blockUser: "사용자 차단",
    bookmarkFavoriteTimestamp: "좋아하는 타임스탬프 북마크",
    bookmarkMomentStartSec: "북마크 모먼트 시작(초)",
    braveSoulGoForgeThoseTrending: "용감한 영혼이여! 인기 댓글을 만들어 보세요!",
    broadcasts: "방송",
    byPopularity: "인기순",
    calendar: "캘린더",
    cannotSanctionTheCircleOwner: "서클 소유자에게 제재를 가할 수 없습니다.",
    cannotSendMessageDueToAn: "활성 차단으로 인해 메시지를 보낼 수 없습니다.",
    cannotStartAConversationBecauseOne: "한쪽이 다른 쪽을 차단했기 때문에 대화를 시작할 수 없습니다.",
    canvasIsUnavailableInNonBrowser: "비브라우저 환경에서는 캔버스를 사용할 수 없습니다.",
    capsuleTimezone: "캡슐 시간대",
    categories: "카테고리",
    categoriesMenu: "카테고리 메뉴",
    categoriesOfChannels: "채널 카테고리",
    categorizeThisChannelForEasierAccess: "더 쉽게 접근할 수 있도록 이 채널을 분류하세요",
    categoryDeleted: "카테고리 삭제됨.",
    categoryFilter: "카테고리 필터:",
    categoryNameCannotBeEmpty: "카테고리 이름은 비어 있을 수 없습니다.",
    categoryOptions: "카테고리 옵션",
    categoryTitle: "카테고리 제목...",
    categoryUpdated: "카테고리 업데이트됨!",
    ch: "채널",
    changeBanner: "배너 변경",
    changeWatchlistStatus: "시청 목록 상태 변경",
    channelBannerUpdated: "채널 배너 업데이트됨!",
    channelBio: "채널 소개",
    channelBioMax3000Words: "채널 소개 최대 3000단어",
    channelCategoriesUpdated: "채널 카테고리 업데이트됨!",
    channelClub: "채널 클럽",
    channelCommunityLinkCopiedToClipboard: "채널 커뮤니티 링크가 클립보드에 복사되었습니다!",
    channelDisplayName: "채널 표시 이름",
    channelIdentity: "채널 정체성",
    channelLinkCopiedToClipboard: "채널 링크가 클립보드에 복사되었습니다!",
    channelName: "채널 이름",
    channelNameCannotBeEmpty: "채널 이름은 비어 있을 수 없습니다",
    channelNotFound: "채널을 찾을 수 없습니다",
    channelSavedToCategory: "채널이 카테고리에 저장되었습니다!",
    channelUrl: "채널 URL",
    channels: "채널",
    channelsSelected: "선택된 채널",
    channelsYouFollowAreHiddenFrom: "팔로우하는 채널은 방문자에게 숨겨집니다",
    chatAttachment: "채팅 첨부 파일",
    chatRoomIsQuietSayHello: "채팅방이 조용합니다. 멤버들에게 인사하세요!",
    chatRoomModerationRules: "채팅방 검토 및 규칙",
    chatRooms: "채팅방",
    choosePhotoFromDevice: "기기에서 사진 선택",
    chooseVideoToSend: "보낼 동영상 선택",
    circleBanRemoved: "서클 차단 제거됨.",
    circleCategory: "서클 카테고리",
    circleInviteCode: "서클 초대 코드",
    circleModerationSettingsSaved: "서클 검토 설정 저장됨!",
    circleName: "서클 이름",
    circleNameIsRequired: "서클 이름이 필요합니다.",
    circleNotFound: "서클을 찾을 수 없습니다.",
    circleOwnerCannotLeaveBeforeDeleting: "서클 소유자는 삭제하거나 소유권을 이전하기 전에 나갈 수 없습니다.",
    circleRules: "서클 규칙",
    circleRules1PerLine: "서클 규칙(한 줄에 하나)",
    circlesCommunities: "서클 및 커뮤니티",
    claimEpisodeTranslationOrVoiceDubbing: "에피소드 번역 또는 음성 더빙 퀘스트를 수락하고, 트랙을 업로드한 뒤, 크리에이터 승인 시 길드 현상금을 받으세요.",
    claimedBy: "수락자",
    classicBroadcastAlmanac: "클래식 방송 연감",
    clipsMoments: "클립 및 모먼트",
    closeComposer: "작성기 닫기",
    closeForm: "양식 닫기",
    closeImage: "이미지 닫기",
    closeOptions: "옵션 닫기",
    closePreview: "미리보기 닫기",
    collapseReplies: "답글 접기",
    collectionOfVideosYouHaveLiked: "좋아요한 동영상 모음.",
    commentCannotBeEmpty: "댓글은 비어 있을 수 없습니다.",
    commentOptions: "댓글 옵션",
    commentsDanmaku: "댓글/탄막",
    commentsAreTurnedOffByThe: "이 동영상에 대한 댓글이 크리에이터에 의해 꺼졌습니다.",
    communityRequested: "커뮤니티 요청",
    communityScoreDistribution: "커뮤니티 점수 분포",
    communitySettings: "커뮤니티 설정",
    completed: "완료됨",
    connectedLinks: "연결된 링크",
    contextNoteOrTranslationStyle: "맥락 메모 또는 번역 스타일...",
    contributionNotFound: "기여를 찾을 수 없습니다.",
    contributionsAreDisabledByTheVideo: "기여가 동영상 소유자에 의해 비활성화되었습니다.",
    conversationArchived: "대화 보관됨.",
    conversationNotFound: "대화를 찾을 수 없습니다.",
    conversations: "대화",
    copyInviteCode: "초대 코드 복사",
    create: "만들기",
    createCategory: "카테고리 만들기",
    createCircle: "서클 만들기",
    createGroup: "그룹 만들기",
    createGroupChat: "그룹 채팅 만들기",
    createGroupChatMax50: "그룹 채팅 만들기(최대 50명)",
    createNewChatRoom: "새 채팅방 만들기",
    createNewCommunityCircle: "새 커뮤니티 서클 만들기",
    createNewPlaylist: "새 재생목록 만들기",
    createPoll: "투표 만들기",
    createPoll_2: "투표 만들기",
    createPost: "게시물 만들기",
    createTrackQuest: "트랙 퀘스트 만들기",
    createYourFirstCircleForAnime: "애니메이션, 토론 주제 또는 채널 팬 클럽을 위한 첫 서클을 만드세요!",
    creatorViewerOnKurotube: "검정튜브의 크리에이터 및 시청자.",
    creatorLiveStreamsWillAppearHere: "크리에이터 라이브 스트림이 여기에 자동으로 표시됩니다.",
    creatorQuickTemplates: "크리에이터 빠른 템플릿",
    curatedMultiSeasonEpisodesAutoTracked: "큐레이션된 다중 시즌 에피소드, 자동 추적 진행 상황 및 시청 목록 관리.",
    curatedVideoAndAnimationCreatorOn: "검정튜브의 큐레이션된 동영상 및 애니메이션 크리에이터.",
    daytime: "낮",
    decline: "거절",
    declineRequest: "요청 거절",
    deleteCategory: "카테고리 삭제",
    deleteComment: "댓글 삭제",
    deleteMessage: "메시지 삭제",
    deletePost: "게시물 삭제",
    demoteToMember: "멤버로 강등",
    describeTheFocusOfThisCircle: "이 서클의 주제를 설명하세요...",
    directMessages: "쪽지",
    discoverSeries: "시리즈 탐색",
    discussion: "토론",
    discussionPosted: "토론 게시됨!",
    dislikeComment: "댓글 싫어요",
    dismissCard: "카드 닫기",
    doesNotMeetSyncOrAudio: "아직 동기화 또는 오디오 품질 기준을 충족하지 못합니다.",
    downloadPausedBecauseDownloadOverWi: "셀룰러 네트워크에서 \"와이파이에서만 다운로드\"가 활성화되어 있어 다운로드가 일시 중지되었습니다.",
    downloadPausedBecauseDownloadOverWi_2: "셀룰러 네트워크에서 \"와이파이에서만 다운로드\" 모드가 활성화되어 있어 다운로드가 일시 중지되었습니다.",
    downloadPngMemoryCard: "PNG 메모리 카드 다운로드",
    downloadVideoSaveOffline: "동영상 다운로드(오프라인 저장)",
    dropped: "중단됨",
    dubbingAudioFormatMustBeMp3: "더빙 오디오 형식은 .mp3, .wav, .ogg, .webm, .m4a 또는 .mp4여야 합니다.",
    dynamicPost: "동적 게시물",
    earlier: "이전",
    editCategory: "카테고리 편집",
    editCategory_2: "카테고리 편집",
    editChannel: "채널 편집",
    editMessage: "메시지 편집",
    editPost: "게시물 편집",
    editPost_2: "게시물 편집",
    editTimeCapsule: "타임캡슐 편집",
    edited: "편집됨",
    editingMessage: "메시지 편집 중...",
    emojiReaction: "이모지 반응",
    enterACircleInviteCode: "서클 초대 코드를 입력하세요.",
    episodeTitleAndReferenceVideoAre: "에피소드 제목과 참조 동영상이 필요합니다.",
    episodes: "에피소드",
    episodesWatched: "시청한 에피소드",
    eventNotFound: "이벤트를 찾을 수 없습니다.",
    eventTitle: "이벤트 제목",
    exampleMangaSpoilers: "예: manga-spoilers",
    exampleMechaAnimeFanClub: "예: 메카 애니메이션 팬 클럽",
    exampleSpecialEpisodeWatchParty: "예: 특별 에피소드 함께 보기",
    exploreCircles: "서클 탐색",
    exploreVideos: "동영상 탐색",
    failedToCreateCircle: "서클 만들기 실패.",
    failedToCreateEvent: "이벤트 만들기 실패.",
    failedToCreateGroup: "그룹 만들기 실패.",
    failedToCreateQuestRequest: "퀘스트 요청 만들기 실패.",
    failedToCreateRoom: "방 만들기 실패.",
    failedToExportMemoryCard: "메모리 카드 내보내기 실패.",
    failedToGenerateMemoryPng: "메모리 PNG 생성 실패.",
    failedToImportPlaylistsJson: "재생목록 JSON 가져오기 실패.",
    failedToInitialize2dCanvasContext: "2D 캔버스 컨텍스트 초기화 실패.",
    failedToPostSeriesDiscussion: "시리즈 토론 게시 실패.",
    failedToProcessAvatar: "아바타 처리 실패: ",
    failedToProcessBanner: "배너 처리 실패: ",
    failedToProcessQuestClaim: "퀘스트 수락 처리 실패.",
    failedToQuoteRepost: "인용 리포스트에 실패했습니다.",
    failedToRenderMemoryCardPreview: "메모리 카드 미리보기를 렌더링하지 못했습니다.",
    failedToRepost: "리포스트에 실패했습니다.",
    failedToSavePost: "게시물을 저장하지 못했습니다.",
    failedToSaveProfile: "프로필을 저장하지 못했습니다",
    failedToSaveSettings: "설정을 저장하지 못했습니다.",
    failedToSendChatRoomMessage: "채팅방 메시지를 보내지 못했습니다.",
    failedToSendComment: "댓글을 보내지 못했습니다.",
    failedToSendMessage: "메시지를 보내지 못했습니다.",
    failedToSendToThisUser: "이 사용자에게 보내지 못했습니다.",
    failedToShareVideoToChat: "동영상을 채팅에 공유하지 못했습니다.",
    failedToUnfollow: "언팔로우에 실패했습니다",
    failedToUpdateFollowStatus: "팔로우 상태를 업데이트하지 못했습니다",
    failedToUpdateMembership: "멤버십을 업데이트하지 못했습니다.",
    failedToUpdateWatchlist: "시청 목록을 업데이트하지 못했습니다.",
    fanForum: "팬 포럼",
    fanForumOpenFollowersCanAlso: "팬 포럼 공개 — 팔로워도 게시물을 만들 수 있습니다.",
    featuredAnimatedSeriesOnKurotube: "검정튜브의 추천 애니메이션 시리즈.",
    featuredPostPinnedToTop: "추천 게시물이 상단에 고정됨",
    flashbackOfWatchedVideosMomentClips: "지난 몇 년간 시청한 동영상, 순간 클립 및 배지의 회고",
    followAtLeast1SeriesFirst: "먼저 최소 1개의 시리즈를 팔로우하여 일정을 캘린더(.ics)로 내보내세요.",
    followCreatorsFirstToAddThem: "먼저 크리에이터를 팔로우하여 카테고리에 추가하세요.",
    followThisChannel: "이 채널 팔로우",
    followYourFavoriteCreatorsBelowSo: "아래에서 좋아하는 크리에이터를 팔로우하면 구독 목록과 카테고리에 바로 표시됩니다.",
    followedChannelsHaveNoVideoUploads: "팔로우한 채널에 아직 업로드된 동영상이 없습니다.",
    followerDiscussionForum: "팔로워 토론 포럼",
    followerPostsEnabled: "팔로워 게시물 사용",
    followersFollowingListIsPrivatePer: "팔로워 및 팔로잉 목록은 개인정보 설정에 따라 비공개입니다.",
    followingSeries: "시리즈 팔로우 중!",
    fullSchedule: "전체 일정",
    gallery: "갤러리",
    generalTopic: "일반 주제",
    generateNewCode: "새 코드 생성",
    group: "그룹",
    groupChat: "그룹 채팅",
    groupChatNameIsRequired: "그룹 채팅 이름이 필요합니다.",
    groupChatName: "그룹 채팅 이름...",
    groupChatsSupportUpTo50: "그룹 채팅은 최대 50명까지 지원합니다.",
    haveAnInviteCodeEnterCode: "초대 코드가 있으신가요? 코드 입력...",
    hideFollowingList: "팔로잉 목록 숨기기",
    hideSceneStrip: "장면 스트립 숨기기",
    hideSpoilers: "스포일러 숨기기",
    highQualityAnimationMusicVideoAnd: "고품질 애니메이션, 뮤직비디오, 독립 다큐멘터리 채널.",
    history: "기록",
    historyOptions: "기록 옵션",
    image: "이미지",
    imagePreview: "이미지 미리보기",
    importJson: "JSON 가져오기",
    inProgress: "진행 중",
    incognitoModeIsActiveCurrentWatches: "시크릿 모드가 활성화됨: 현재 시청 기록과 비공개 보관함 항목은 메모리에 절대 추가되지 않습니다.",
    incomingMessageRequests: "받은 메시지 요청",
    independentCreativeChannelOnKurotubeShowcasing: "검정튜브의 독립 크리에이티브 채널로, 오리지널 애니메이션, J-pop 뮤직비디오, 비하인드 다큐멘터리, 독점 비주얼 작품을 선보입니다.",
    interactionVisibility: "상호작용 및 공개 범위",
    invalidChatRoomName: "잘못된 채팅방 이름입니다.",
    invalidReleaseTime: "잘못된 공개 시간입니다.",
    invalidSeasonForThisSeries: "이 시리즈에 유효하지 않은 시즌입니다.",
    inviteCodeIsInvalidOrExpired: "초대 코드가 유효하지 않거나 만료되었습니다.",
    inviteCodeUpdated: "초대 코드가 업데이트되었습니다.",
    isNotSomeoneYouFollowAccept: "팔로우하는 사람이 아닙니다. 메시지 요청을 수락하시겠습니까?",
    isTyping: "입력 중...",
    join: "가입",
    joinRequestSentToModerators: "가입 요청이 운영자에게 전송되었습니다!",
    joinRequests: "가입 요청",
    joinRoom: "방 참가",
    joinThisCircleFirstToSend: "메시지를 보내려면 먼저 이 서클에 가입하세요.",
    joinedOnOct142025: "2025년 10월 14일에 가입",
    k: "천",
    kickMember: "멤버 추방",
    kidsProfileName: "키즈 프로필 이름...",
    kurotubeStickers: "검정튜브 스티커",
    kurotubeUser: "검정튜브 사용자",
    languageAndSubtitleSupportIsAvailable: "언어 및 자막 지원은 인도네시아어, 영어(미국), 영어(영국), 일본어, 한국어, 중국어, 스페인어, 프랑스어, 독일어, 포르투갈어, 아랍어, 태국어, 베트남어, 러시아어로 제공됩니다.",
    languageAndTrackLabelAreRequired: "언어와 트랙 라벨이 필요합니다.",
    languageCodeIsRequired: "언어 코드가 필요합니다.",
    latest: "최신",
    latestAnimation: "최신 애니메이션",
    levelTier: "레벨 등급",
    library: "라이브러리",
    liked: "좋아요",
    likedClip: "좋아요한 클립",
    likedVideos: "좋아요한 동영상",
    likedVideos_2: "좋아요한 동영상",
    linkCopied: "링크가 복사되었습니다!",
    linkVideo: "동영상 연결",
    links: "링크",
    loadingChannel: "채널 불러오는 중...",
    loadingCircle: "서클 불러오는 중...",
    loadingCircles: "서클들 불러오는 중...",
    loadingComments: "댓글 불러오는 중...",
    loadingMemoriesArchive: "추억 아카이브 불러오는 중...",
    loadingQuestBoard: "퀘스트 보드 불러오는 중...",
    loadingSchedule: "일정 불러오는 중...",
    loadingSeries: "시리즈 불러오는 중...",
    m: "백만",
    managePlaylistsInStudio: "스튜디오에서 재생목록 관리",
    markAsSpoiler: "스포일러로 표시",
    markCommentAsSpoiler: "댓글을 스포일러로 표시",
    markWatched: "시청 완료로 표시",
    maximum9ImagesPerPost: "게시물당 최대 9장의 이미지.",
    maximumGifFileSizeIs15: "GIF 파일 최대 크기는 15MB입니다",
    member: "멤버",
    memberBannedFromCircle: "멤버가 서클에서 차단되었습니다.",
    memberKicked: "멤버가 추방되었습니다.",
    members: "멤버",
    membersList: "멤버 목록",
    memoriesCategoryFilter: "추억 카테고리 필터",
    memoriesTimezone: "추억 시간대",
    memoryCardIsReadyToShare: "메모리 카드를 공유할 준비가 되었습니다!",
    memoryCardSharingCancelled: "메모리 카드 공유가 취소되었습니다.",
    message: "메시지",
    messageFilteredSmartFilterBlockedWords: "메시지가 필터링됨(스마트 필터 / 차단된 단어) — 표시하려면 탭하세요",
    messageRequestAccepted: "메시지 요청이 수락되었습니다!",
    messageRequestDeclined: "메시지 요청이 거절되었습니다.",
    messageUpdated: "메시지가 업데이트되었습니다.",
    more: "더보기",
    moreInfo: "자세히 보기",
    moreOptions: "옵션 더보기",
    mostRelevant: "가장 관련성 높음",
    mostVideos: "동영상 가장 많음",
    mostViewed: "조회수 가장 많음",
    music: "음악",
    muteChatNotifications: "채팅 알림 음소거",
    muteRemoved: "음소거가 해제되었습니다.",
    muteUser: "사용자 음소거",
    myCircles: "내 서클",
    myClip: "내 클립",
    mySubmissions: "내 제출",
    new1On1Chat: "새 1:1 채팅",
    newCategory: "새 카테고리",
    newCategory_2: "새 카테고리",
    newCategoryCreated: "새 카테고리가 생성되었습니다!",
    newPlaylist: "새 재생목록",
    newPost: "새 게시물",
    newRoom: "새 방",
    newestReleases: "최신 공개",
    next: "다음",
    nextDate: "다음 날짜",
    nextDay: "다음 날",
    nextMonth: "다음 달",
    next_2: "다음:",
    night: "밤",
    noCategoriesYetTapNewCategory: "아직 카테고리가 없습니다. \"+ 새 카테고리\"를 탭하여 만드세요.",
    noChannelCategoriesYet: "아직 채널 카테고리가 없습니다.",
    noChannelsInThisCategoryYet: "이 카테고리에 아직 채널이 없습니다.",
    noCirclesFoundYet: "아직 찾은 서클이 없습니다",
    noCommentsYetBeTheFirst: "아직 댓글이 없습니다. 첫 댓글을 남겨보세요!",
    noCommentsYetBeTheFirst_2: "아직 댓글이 없습니다. 첫 댓글을 남겨보세요!",
    noConversationsInThisTabYet: "이 탭에 아직 대화가 없습니다.",
    noDiscussionsYet: "아직 토론이 없습니다.",
    noEpisodesAddedToThisSeason: "이 시즌에 아직 추가된 에피소드가 없습니다.",
    noFollowedChannelsYet: "팔로우한 채널이 아직 없습니다",
    noHistoryMatchesYourFilters: "필터와 일치하는 기록이 없습니다.",
    noLiveStreamsRightNow: "지금 라이브 스트림이 없습니다",
    noMatchingCategories: "일치하는 카테고리가 없습니다.",
    noMatchingSeriesFound: "일치하는 시리즈를 찾을 수 없습니다.",
    noMessagesYet: "아직 메시지가 없습니다",
    noMessagesYetStartAConversation: "아직 메시지가 없습니다. 대화를 시작하거나 좋아하는 동영상을 공유하세요!",
    noPostsInThisCategoryYet: "이 카테고리에 아직 게시물이 없습니다.",
    noPostsInThisCircleYet: "이 서클에 아직 게시물이 없습니다.",
    noRequestsMatchingThisFilter: "이 필터와 일치하는 요청이 없습니다.",
    noScheduledEpisodesMatchThisFilter: "이 필터와 일치하는 예정된 에피소드가 없습니다.",
    noSpamHarmfulLinksOrUnmarked: "스팸, 유해 링크, 표시되지 않은 스포일러가 없습니다.",
    noVideos: "동영상 없음",
    noVideosInThisCollectionYet: "이 컬렉션에 아직 동영상이 없습니다.",
    noVideosToPlay: "재생할 동영상이 없습니다",
    noWatchActivityYet: "아직 시청 활동이 없습니다.",
    noWatchPartyEventsScheduledYet: "아직 예정된 시청 파티 이벤트가 없습니다.",
    noWatchlistItemsInThisStatus: "이 상태의 시청 목록 항목이 없습니다.",
    none: "없음",
    notAuthorizedToDeleteThisMessage: "이 메시지를 삭제할 권한이 없습니다.",
    notAuthorizedToEditThisPost: "이 게시물을 편집할 권한이 없습니다.",
    notificationPreferenceUpdated: "알림 설정이 업데이트되었습니다.",
    off0s: "끄기(0초)",
    offAir: "방송 종료",
    oldestReleases: "가장 오래된 공개",
    onKurotube: "검정튜브에서",
    onAir: "방송 중",
    ongoing: "진행 중",
    onlyCreatorsOrAdminsCanManage: "시리즈는 크리에이터나 관리자만 관리할 수 있습니다.",
    onlyTheCircleOwnerCanChange: "서클 소유자만 운영자 역할을 변경할 수 있습니다.",
    onlyTheCircleOwnerOrModerators: "서클 소유자나 운영자만 이 작업을 수행할 수 있습니다.",
    onlyTheClaimerOrAnAdmin: "청구자나 관리자만 이 청구를 해제할 수 있습니다.",
    onlyTheVideoOwnerCanChange: "동영상 소유자만 기여 권한을 변경할 수 있습니다.",
    onlyTheVideoOwnerOrAn: "동영상 소유자나 관리자만 이 기여를 승인/거절할 수 있습니다.",
    openHistory: "기록 열기",
    openVideoDetails: "동영상 세부정보 열기",
    originalPostNotFound: "원본 게시물을 찾을 수 없습니다.",
    pauseHistory: "기록 일시 중지",
    pendingApproval: "승인 대기 중",
    personalized: "개인 맞춤",
    photo: "사진",
    photoGallery: "사진 갤러리",
    pin: "고정",
    pinChat: "채팅 고정",
    pinPost: "게시물 고정",
    planToWatch: "시청 예정",
    playAll: "모두 재생",
    playInShorts: "쇼츠에서 재생",
    playNow: "지금 재생",
    playlistMenu: "재생목록 메뉴",
    playlistName: "재생목록 이름...",
    playlistOptions: "재생목록 옵션",
    playlistTitle: "재생목록 제목",
    playlistsExportedToJson: "재생목록이 JSON으로 내보내졌습니다!",
    pleaseSignInFirstToSave: "시청 목록에 저장하려면 먼저 로그인하세요.",
    pleaseSignInFirstToSubmit: "기여를 제출하려면 먼저 로그인하세요.",
    pleaseSignInFirst: "먼저 로그인하세요.",
    pleaseSignInToFollowThis: "이 시리즈를 팔로우하려면 로그인하세요.",
    pleaseSignInToMarkEpisodes: "에피소드를 표시하려면 로그인하세요.",
    pleaseSignInToSubmitA: "평점을 제출하려면 로그인하세요.",
    pollNotFound: "투표를 찾을 수 없습니다.",
    postContainsSpoilers: "게시물에 스포일러 포함",
    postContentCannotBeEmpty: "게시물 내용은 비워둘 수 없습니다.",
    postDeleted: "게시물이 삭제되었습니다.",
    postLinkCopiedToClipboard: "게시물 링크가 클립보드에 복사됨",
    postLinkCopied: "게시물 링크가 복사되었습니다!",
    postNewQuest: "새 퀘스트 게시",
    postNotFound: "게시물을 찾을 수 없습니다.",
    postOptions: "게시물 옵션",
    postPinnedToTopOfFeed: "게시물이 피드 상단에 고정됨",
    postPinned: "게시물이 고정되었습니다.",
    postScheduledForAutomaticPublishing: "게시물이 자동 게시되도록 예약되었습니다.",
    postUpdated: "게시물이 업데이트되었습니다.",
    posting: "게시 중...",
    posts: "게시물",
    prev: "이전",
    previousDate: "이전 날짜",
    previousDay: "이전 날",
    previousMonth: "이전 달",
    privateApprovalCode: "비공개(승인 / 코드)",
    privateFollowingList: "비공개 팔로잉 목록",
    privateVideos: "비공개 동영상",
    profileAndChannelUpdated: "프로필과 채널이 업데이트되었습니다!",
    publicInstantJoin: "공개(즉시 가입)",
    publicOpenForum: "공개 • 공개 포럼",
    publicVideos: "공개 동영상",
    publish: "게시하기",
    publishEvent: "이벤트 게시",
    publishFailed: "게시 실패",
    publishRequest: "게시 요청",
    questBoard: "퀘스트 보드",
    questClaimReleased: "퀘스트 청구가 해제되었습니다.",
    questClaimedSubmitYourTrack: "퀘스트 청구 완료! 트랙을 제출하세요.",
    questRequestPublished: "퀘스트 요청이 게시되었습니다!",
    quoteRepostPublished: "인용 리포스트가 게시되었습니다!",
    ratingScoreMustBeBetween1: "평점 점수는 1에서 10 사이여야 합니다.",
    ratings: "평점",
    recentConversations: "최근 대화",
    recentlyAdded: "최근에 추가됨",
    recentlyFollowed: "최근에 팔로우함",
    recentlySubscribed: "최근에 구독함",
    referenceVideoNotFoundInDatabase: "데이터베이스에서 참조 동영상을 찾을 수 없습니다.",
    refreshMemories: "추억 새로고침",
    rejectionNote: "거절 사유:",
    relatedZone: "관련 존",
    releaseCalendar: "공개 캘린더",
    releaseScheduleNotFound: "공개 일정을 찾을 수 없습니다.",
    release: "공개:",
    released: "공개됨",
    remind: "알림",
    remindMe: "알림 설정",
    reminded: "알림 받음",
    reminderEnabledYouWillBeNotified: "알림이 활성화되었습니다! 공개되면 알림을 받게 됩니다.",
    reminderRemoved: "알림이 제거되었습니다.",
    reminderTurnedOff: "알림이 꺼졌습니다.",
    removeAttachedVideo: "첨부된 동영상 제거",
    removeFromHistory: "기록에서 제거",
    removeFromHistory_2: "기록에서 제거",
    removeLink: "링크 제거",
    removeNewImage: "새 이미지 제거",
    removeOption: "옵션 제거",
    removedFromWatchHistory: "시청 기록에서 제거됨",
    removedFromWatchLater: "나중에 볼 동영상에서 제거됨",
    reply: "답글",
    replyAdded: "답글이 추가됨",
    replyToMessage: "메시지에 답글",
    replyingTo: "답글 대상",
    reportCircle: "서클 신고",
    reportMessage: "메시지 신고",
    reportPost: "게시물 신고",
    repost: "리포스트",
    repostPreview: "리포스트 미리보기",
    repostedToFeed: "피드에 리포스트되었습니다!",
    requestDeclined: "요청이 거절되었습니다.",
    requestNotFound: "요청을 찾을 수 없습니다.",
    requestToJoin: "가입 요청",
    resetDraft: "초안 재설정",
    resetDraft_2: "초안 재설정",
    resumeHistory: "기록 다시 시작",
    rsvpCancelled: "RSVP가 취소되었습니다.",
    rules1PerLine: "규칙(줄당 1개)",
    saveChanges: "변경 사항 저장",
    saveChannelToCategory: "채널을 카테고리에 저장",
    saveChannelTo: "채널을 저장할 위치...",
    saveToWatchLater: "나중에 볼 동영상에 저장",
    savedOffline: "오프라인으로 저장됨",
    savedPlaylistsArePrivate: "저장된 재생목록은 비공개입니다",
    savedTitles: "저장된 제목",
    savedToWatchLater: "나중에 볼 동영상에 저장됨",
    scheduleAsTimeCapsuleConfidentialUntil: "타임캡슐로 예약(잠금 해제 전까지 비공개)",
    schedulePost: "게시물 예약",
    scheduleRelease: "공개 예약",
    scheduleWatchParty: "시청 파티 예약",
    searchCategories: "카테고리 검색",
    searchCategories_2: "카테고리 검색...",
    searchCategory: "카테고리 검색",
    searchCircleNameOrTopic: "서클 이름 또는 #주제 검색...",
    searchConversations: "대화 검색",
    searchConversations_2: "대화 검색...",
    searchInChat: "채팅에서 검색",
    searchKurotubeVideosToAttach: "첨부할 검정튜브 동영상 검색...",
    searchMessagesOrVideoTitles: "메시지 또는 동영상 제목 검색...",
    searchNameOrUsername: "이름 또는 @사용자 이름 검색...",
    searchPosts: "게시물 검색",
    searchPostsOrTopics: "게시물 또는 주제 검색...",
    searchSeriesOrTag: "시리즈 또는 #태그 검색...",
    searchUsersToDm: "DM할 사용자 검색...",
    searchVideoOrLanguage: "동영상 또는 언어 검색...",
    searchVideoTitle: "동영상 제목 검색...",
    searchVideoTitlesOrCreatorsIn: "기록에서 동영상 제목 또는 크리에이터 검색...",
    seasonNotFound: "시즌을 찾을 수 없습니다.",
    seasonTitleIsRequired: "시즌 제목이 필요합니다.",
    seasonsArchiveWatchlist: "시즌 아카이브 및 시청 목록",
    selectAVideoForWatchParty: "시청 파티용 동영상 선택.",
    selectAtLeast1OtherMember: "그룹 채팅을 만들려면 최소 1명의 다른 멤버를 선택하세요.",
    selectOrStartAChat: "채팅 선택 또는 시작",
    selectVideo: "동영상 선택",
    sendMessage: "메시지 보내기",
    sendRealTime1On1: "검정튜브 동영상 공유와 함께 실시간 1:1 메시지를 보내거나 최대 50명의 그룹을 만드세요.",
    sendRoomMessage: "방 메시지 보내기",
    seriesCatalog: "시리즈 카탈로그",
    seriesNotFound: "시리즈를 찾을 수 없습니다.",
    seriesSpotlight: "시리즈 스포트라이트",
    seriesTitleIsRequired: "시리즈 제목이 필요합니다.",
    seriesLevelDiscussionIsSeparateFrom: "시리즈 단위 토론은 개별 에피소드 댓글 및 탄막과 별개입니다.",
    shareAClipAnimeTheoryOr: "클립, 애니메이션 이론 또는 다음 업데이트를 공유하세요...",
    shareAPreviewTheoryOrNext: "미리보기, 이론 또는 다음 업데이트를 공유하세요...",
    shareAnnouncementsProductionClipsOrQuestions: "공지, 제작 클립 또는 질문을 공유하세요...",
    shareLink: "링크 공유",
    shareMemoryCard: "메모리 카드 공유",
    sharePost: "게시물 공유",
    shareTheoriesOrSeriesLevelReview: "이론이나 시리즈 단위 리뷰를 공유하세요...",
    shareToDynamicPostsFeed: "다이나믹 게시물 피드에 공유",
    shareVideoLink: "동영상 링크 공유",
    shareVideoToChatPost: "채팅 / 게시물에 동영상 공유",
    showAllCategories: "모든 카테고리 표시",
    showOrHideSceneStrip: "장면 스트립 표시 또는 숨기기",
    shows: "쇼",
    signInToClaimRequests: "요청을 청구하려면 로그인하세요.",
    signInToCreateAPlaylist: "재생목록을 만들려면 로그인하세요.",
    signInToCreateASubtitle: "자막/더빙 요청을 만들려면 로그인하세요.",
    signInToDiscussThisSeries: "이 시리즈에 대해 토론하려면 로그인하세요.",
    signInToEnableReleaseReminders: "공개 알림을 활성화하려면 로그인하세요.",
    signInToExportFollowedSeries: "팔로우한 시리즈 캘린더를 내보내려면 로그인하세요.",
    signInToFollowThisSeries: "이 시리즈를 팔로우하려면 로그인하세요.",
    signInToLikePosts: "게시물에 좋아요를 누르려면 로그인하세요.",
    signInToManageYourWatchlist: "시청 목록을 관리하려면 로그인하세요",
    signInToMarkEpisodeProgress: "에피소드 진행 상황을 표시하려면 로그인하세요.",
    signInToRateThisSeries: "이 시리즈를 평가하려면 로그인하세요.",
    signInToReviewContributions: "기여를 검토하려면 로그인하세요.",
    signInToSave: "저장하려면 로그인하세요",
    signInToSaveToWatch: "나중에 볼 동영상에 저장하려면 로그인하세요",
    signInToSaveToYour: "시청 목록에 저장하려면 로그인하세요.",
    signInToSendVideosTo: "다이렉트 또는 그룹 채팅으로 동영상을 보내려면 로그인하세요.",
    signInToSharePosts: "게시물을 공유하려면 로그인하세요.",
    signInToUpvoteRequests: "요청에 추천하려면 로그인하세요.",
    signInToUpvote: "추천하려면 로그인하세요.",
    signInToViewFollowedChannels: "팔로우한 채널을 보려면 로그인하세요",
    signInToVoteInPolls: "투표에 투표하려면 로그인하세요.",
    signInToYourKurotubeAccount: "다이렉트 메시지를 보내고 실시간 그룹 채팅에 참여하려면 검정튜브 계정에 로그인하세요.",
    simulcastReleaseCalendar: "동시 공개 캘린더",
    slowModeSeconds: "슬로우 모드(초)",
    sortBy: "정렬 기준",
    start1On1Chat: "1:1 채팅 시작",
    startWatchingAnyVideoOrShort: "동영상이나 쇼츠를 시청해 보세요 — 활동이 바로 여기에 표시됩니다.",
    startsAt: "시작 시간",
    subProfileWithKidFriendlyContent: "어린이 친화적 콘텐츠 필터가 있는 하위 프로필",
    submitTrack: "트랙 제출",
    subscriptionOptions: "구독 옵션",
    subscriptionsExportedToOpml: "구독이 OPML로 내보내졌습니다",
    subscriptionsFeed: "구독 피드",
    subtitleDubbingQuestBoard: "자막 및 더빙 퀘스트 보드",
    subtitleFileHasNoValidDialogue: "자막 파일에 유효한 대사 큐가 없습니다.",
    subtitleFormatMustBeVttSrt: "자막 형식은 .vtt, .srt 또는 .ass/.ssa여야 합니다.",
    tapAnyHighlightedDateToInspect: "공개 내용을 확인하려면 강조 표시된 날짜를 탭하세요",
    tapCardForProfileFullCatalog: "프로필 및 전체 카탈로그를 보려면 카드를 탭하세요",
    targetEpisode: "대상 에피소드",
    targetUserNotFound: "대상 사용자를 찾을 수 없습니다.",
    targetVideo: "대상 동영상",
    targetVideoNotFound: "대상 동영상을 찾을 수 없습니다.",
    tellViewersAboutYourChannelAnd: "채널과 업로드 일정에 대해 시청자에게 알려주세요...",
    the15MinutePostEditWindow: "15분 게시물 편집 기간이 만료되었습니다.",
    theAccountOwnerHasHiddenSaved: "계정 소유자가 개인정보 설정에 따라 저장된 재생목록을 숨겼습니다.",
    theChannelOwnerHasTemporarilyDisabled: "채널 소유자가 팔로워의 게시물을 일시적으로 비활성화했습니다.",
    theCreatorDisabledCommunityContributionsFor: "크리에이터가 이 동영상에 대한 커뮤니티 기여를 비활성화했습니다.",
    thisRequestHasAlreadyBeenFulfilled: "이 요청은 이미 이행되었습니다.",
    thisUserDoesNotAcceptIncoming: "이 사용자는 들어오는 메시지를 받지 않습니다.",
    timeCapsule: "타임캡슐",
    timeCapsuleMode: "타임캡슐 모드",
    timeCapsuleUnlockTime: "타임캡슐 잠금 해제 시간",
    timeCapsuleCommentContentIsLocked: "타임캡슐 댓글 내용은 잠금 해제 시간까지 잠겨 있습니다.",
    today: "오늘",
    toggleWatchlist: "시청 목록 전환",
    tomorrow1200: "내일 12:00",
    tonight1900: "오늘 밤 19:00",
    topComments: "인기 댓글",
    topRated: "최고 평점",
    topic: "주제",
    topicTag: "주제 태그",
    totalEpisodes: "총 에피소드",
    trackType: "트랙 유형",
    translateComment: "댓글 번역",
    tryChangingYourSearchKeywordsOr: "검색 키워드를 변경하거나 \"전체\" 필터를 선택해 보세요.",
    unableToOpenConversation: "대화를 열 수 없습니다.",
    unableToOpenDmConversation: "DM 대화를 열 수 없습니다.",
    unclaim: "청구 해제",
    unfollow: "언팔로우",
    unfollowedSeries: "시리즈 언팔로우됨.",
    unsupportedFormatChoosePngJpgJpeg: "지원되지 않는 형식입니다. .png, .jpg, .jpeg, .heic 또는 .gif을 선택하세요",
    upTo9Images: "최대 9장의 이미지",
    uploadImage: "이미지 업로드",
    user: "사용자",
    videoFeed: "동영상 피드",
    videoLinkCopied: "동영상 링크가 복사되었습니다!",
    videoOptions: "동영상 옵션",
    videoRemovedFromWatchHistory: "동영상이 시청 기록에서 제거되었습니다.",
    videoSentToNewChat: "동영상이 새 채팅으로 전송되었습니다!",
    videoSharedToConversation: "동영상이 대화에 공유되었습니다!",
    videoSharedToDynamicPostsFeed: "동영상이 다이나믹 게시물 피드에 공유되었습니다!",
    videosYouSavedToWatchLater: "나중에 볼 동영상에 저장한 동영상.",
    videosYouWatchWillAutomaticallyAppear: "시청한 동영상은 자동으로 여기에 표시됩니다.",
    viewChannel: "채널 보기 →",
    viewFullWeeklySchedule: "전체 주간 일정 보기",
    viewKurowrapped: "검정랩드 보기",
    viewPlaylist: "재생목록 보기",
    viewPlaylistDetails: "재생목록 세부정보 보기",
    viewSeries: "시리즈 보기",
    viewVideo: "동영상 보기",
    viewVideoFeed: "동영상 피드 보기",
    viewer: "시청자",
    viewingFollowersList: "팔로워 목록 보기",
    visual: "비주얼:",
    vote: "투표",
    votes: "투표",
    votes_2: "투표",
    watchHistory: "시청 기록",
    watchHistoryIsEmpty: "시청 기록이 비어 있습니다",
    watchHistoryRecordingPaused: "시청 기록 기록이 일시 중지되었습니다.",
    watchHistoryRecordingResumed: "시청 기록 기록이 다시 시작되었습니다.",
    watchParty: "시청 파티",
    watchPartyEventTitleIsRequired: "시청 파티 이벤트 제목이 필요합니다.",
    watchPartyScheduleCreated: "시청 파티 일정이 생성되었습니다!",
    watchSeries: "시리즈 시청",
    watching: "시청 중",
    watchlist: "시청 목록",
    watchlistCompletion: "시청 목록 완료율",
    watchlistStatus: "시청 목록 상태",
    watchlistStatus_2: "시청 목록 상태",
    watchlistUpdated: "시청 목록이 업데이트되었습니다",
    whenYouWatchAnimeCreateHighlight: "오늘 애니메이션을 시청하거나 하이라이트 클립을 만들거나 배지를 해제하면, 그 순간이 내년 이 날짜에 다시 나타납니다.",
    wordFilterCommaSeparated: "단어 필터(쉼표로 구분)",
    words: "단어",
    writeAConfidentialMessageForThe: "미래를 위한 비밀 메시지를 작성하세요...",
    writeAMessageOrAttachMedia: "먼저 메시지나 미디어를 작성하세요.",
    writeAMessageAttachAnImage: "메시지를 작성하거나, 이미지를 첨부하거나, 보낼 동영상을 선택하세요.",
    writeAMessage: "메시지 작성...",
    writeAReply: "답글 작성...",
    writeYourPostContentFirst: "먼저 게시물 내용을 작성하세요",
    yesterday: "어제",
    you: "나",
    youAreBannedFromThisCircle: "이 서클에서 차단되었습니다.",
    youAreNotAMemberOf: "이 대화의 멤버가 아닙니다.",
    youCannotBlockOrMuteYour: "자신의 계정을 차단하거나 음소거할 수 없습니다.",
    youCannotEditThisMessage: "이 메시지를 편집할 수 없습니다.",
    youCannotMessageYourOwnAccount: "자신의 계정에 메시지를 보낼 수 없습니다.",
    youDoNotHavePermissionTo: "다른 크리에이터가 소유한 시리즈를 편집할 권한이 없습니다.",
    youHaveNotSubmittedAnyContributions: "아직 제출한 기여가 없습니다.",
    youLeftTheCircle: "서클을 떠났습니다.",
    yourAccountIsCurrentlyRestricted: "계정이 현재 제한되었습니다.",
    yourAccountIsSuspendedAndCannot: "계정이 정지되어 소셜 상호작용을 수행할 수 없습니다.",
    yourCategory: "내 카테고리",
    yourCustomPlaylistsAndWatchLater: "맞춤 재생목록 및 나중에 볼 동영상 컬렉션.",
    yourRating110: "내 평점(1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] 감지됨",
    speakerLabelsDetected: " • 화자 라벨 감지됨",
    areAutoDetected: " 자동 감지됩니다).",
    atOnce: " 한 번에.",
    selectChannelVideo: "-- 채널 동영상 선택 --",
    optional: "(선택 사항)",
    addEpisodeToSeason: "+ 시즌에 에피소드 추가",
    addOption: "+ 옵션 추가",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: 카메라에서 직접 저지연 라이브 방송, 크리에이터별 방 토큰 사용.",
    msg_100Standard: "100(표준)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live 또는 Livepeer Studio: 오픈 브로드캐스터 소프트웨어/모바일 앱에서 실시간 메시지 프로토콜 스트림을 수신하고 HLS(.m3u8) URL을 검정튜브 플레이어에 배포합니다.",
    msg_250Strict: "250(엄격)",
    msg_3MeanwhileUseThePremiereFeature: "3. 한편, 위의 프리미어 기능을 사용하여 대기실과 실시간 라이브 채팅이 있는 동기화된 시청 파티를 진행하세요.",
    msg_30QuickTest: "30(빠른 테스트)",
    aRevokedApiKeyCannotBe: "해지된 API 키는 교체할 수 없습니다. 새 키를 만드세요.",
    aRevokedWebhookCannotBeRe: "해지된 웹훅은 다시 활성화할 수 없습니다.",
    aBExperimentStarted: "A/B 실험이 시작되었습니다!",
    aBExperiments: "A/B 실험",
    aBExperimentsTitleThumbnail: "A/B 실험(제목 및 썸네일)",
    aVDurationDelta: "A/V 재생 시간 차이",
    accountSuspensionBan: "계정 정지(차단)",
    activeEventsOnVideo: "동영상에 대한 활성 이벤트",
    activeThumbnailPreview: "활성 썸네일 미리보기",
    addCard: "카드 추가",
    addChapter: "챕터 추가",
    addCharacterVoiceActorMusicLocation: "타임라인에 캐릭터, 성우, 음악, 장소 및 상식 세부정보 추가",
    addDescription: "설명 추가",
    addDetails: "세부정보 추가",
    addEndScreen: "종료 화면 추가",
    addEventToTimeline: "타임라인에 이벤트 추가",
    addFromGallery: "갤러리에서 추가",
    addOption_2: "옵션 추가",
    addRecordingLocationAndChooseA: "녹화 위치를 추가하고 검정튜브 카테고리 존을 선택하세요",
    addShortsAudio: "쇼츠 오디오 추가",
    addToPlaylist: "재생목록에 추가",
    addVideoInfoTrivia: "동영상 정보 및 상식 추가",
    addVideoInteractions: "동영상 상호작용 추가",
    addWebhookSubscription: "웹훅 구독 추가",
    additionalEvidenceNoteOptional: "추가 증거 메모(선택 사항)",
    adminOnly: "관리자 전용.",
    ageRestriction18Only: "연령 제한(18세 이상만)",
    aiContentDisclosed: "AI 콘텐츠 공개됨",
    allAlbums: "모든 앨범",
    allChannelVideos: "모든 채널 동영상",
    allInteractionsDisabled: "모든 상호작용 비활성화됨",
    allTime: "전체 기간",
    allVisibility: "모든 공개 범위",
    allowCamera: "카메라 허용",
    allowCameraAndMicrophoneAccessTo: "쇼츠 녹화를 시작하려면 카메라와 마이크 접근을 허용하세요.",
    allowCameraAndMicrophoneSoLive: "라이브 미리보기가 활성 상태를 유지하도록 카메라와 마이크를 허용하세요.",
    allowEmbeddingEmbedOembed: "임베드 허용(임베드 및 oEmbed)",
    allowOtherCreatorsToUseAudio: "다른 크리에이터가 쇼츠 리믹스용으로 오디오나 클립을 사용하도록 허용.",
    allowPartnerCreatorsToCollaborateAnd: "파트너 크리에이터가 이 동영상을 협업하고 연결하도록 허용.",
    allowReactionBarAndFloatingReactions: "동영상 타임라인을 따라 반응 표시줄과 떠다니는 반응을 허용.",
    allowReactionDuets: "반응 듀엣 허용",
    allowTheDislikeFeedbackButtonTo: "플레이어 아래에 싫어요 피드백 버튼이 표시되도록 허용.",
    allowThisVideoToBeEmbedded: "크롬리스 임베드, oEmbed, RSS를 통해 외부 사이트에 이 동영상을 임베드할 수 있도록 허용.",
    allowViewersToCapturePngWebp: "시청자가 PNG/WebP 프레임을 캡처하거나 이 동영상에서 짧은 루프를 녹화하도록 허용.",
    allowViewersToClip560s: "시청자가 공유할 클립 페이지에 5-60초 구간을 클립하도록 허용.",
    allowViewersToRecordSideBy: "시청자가 원본 출처 크레딧과 함께 나란히 또는 화면 속 화면 반응 동영상을 녹화하도록 허용.",
    allowViewersToSubmitCommunitySubtitles: "시청자가 이 동영상에 대한 커뮤니티 자막이나 더빙 트랙을 제출하도록 허용.",
    allowViewersToWriteAndDiscuss: "시청자가 댓글 섹션에 글을 쓰고 토론하도록 허용.",
    alreadyLiveAiredNow: "이미 라이브 / 지금 방영 중",
    alteredOrSyntheticAiContent: "변경되거나 합성된 AI 콘텐츠",
    alternativeVideoResolution: "대체 동영상 해상도",
    alternativeVideoTrackLabel: "대체 동영상 트랙 라벨",
    anAiUsageDisclosureLabelWill: "AI 사용 공개 라벨이 동영상 세부정보에 첨부됩니다.",
    anIssueOccurredWhileLoadingThe: "검정튜브 스튜디오 패널을 불러오는 중 문제가 발생했습니다.",
    analyticsTimeRange: "분석 기간",
    analyzingVideo: "동영상 분석 중...",
    anyoneCanDiscover: "누구나 발견할 수 있음",
    apiWebhookUsageMetricsLiveData: "API 및 웹훅 사용 지표(실시간 데이터)",
    apiKeyCreatedSaveItNow: "API 키가 생성되었습니다. 한 번만 표시되므로 지금 저장하세요.",
    apiKeyName: "API 키 이름",
    apiKeyNameCannotBeEmpty: "API 키 이름은 비워둘 수 없습니다.",
    apiKeyNotFoundOrDoes: "API 키를 찾을 수 없거나 본인 소유가 아닙니다.",
    apiKeyPermanentlyRevoked: "API 키가 영구적으로 해지되었습니다.",
    apiKeyRotatedThePreviousKey: "API 키가 교체되었습니다. 이전 키는 즉시 비활성화되었습니다.",
    appealApproved: "이의 제기 승인됨",
    appealReason: "이의 제기 사유",
    appealReasonIsRequired: "이의 제기 사유가 필요합니다.",
    appealRecordNotFound: "이의 제기 기록을 찾을 수 없습니다.",
    appealSentToAdminModerationTeam: "이의 제기가 관리자 검토 팀에 전송됨",
    appears: "표시됨",
    applyVisibility: "공개 범위 적용",
    applyWinner: "승자 적용",
    approvePublishCard: "카드 승인 및 게시",
    approveShow: "승인 및 표시",
    asset: "자산:",
    attachYourChannelVideoOptional: "채널 동영상 첨부(선택 사항)",
    attributes: "속성",
    audience: "대상",
    audienceRetentionCurvePerSecond: "시청자 유지 곡선(초당)",
    audioDescriptionAd: "오디오 설명(AD)",
    audioDescriptionAdTracksMustBe: "오디오 설명(AD) 트랙은 오디오 유형이어야 합니다.",
    audioDubbingInstrumentalTrack: "오디오 더빙 / 인스트루멘탈 트랙",
    audioDubbingLanguage: "오디오 더빙 언어",
    audioDubbingTracks: "오디오 더빙 트랙",
    audioSyncOffsetMilliseconds: "오디오 동기화 오프셋 밀리초",
    audioTrackLabel: "오디오 트랙 라벨",
    audioTrackLabelEGEnglish: "오디오 트랙 라벨(예: 영어 더빙 / 오디오 설명)",
    audio: "오디오:",
    auditHistory: "감사 기록",
    authenticationScopes: "인증 및 범위",
    authenticationIsRequiredToManageThe: "크리에이터 API를 관리하려면 인증이 필요합니다.",
    autoSelectTimerSeconds: "자동 선택 타이머(초)",
    avgLatency: "평균 지연 시간",
    avgViews: "평균 조회수",
    avgWatch: "평균 시청:",
    back1Second: "1초 뒤로",
    backFromDescription: "설명에서 뒤로",
    backToStudioCameraGallery: "스튜디오 카메라 및 갤러리로 돌아가기",
    backdrop: "배경",
    bearerApiKeyForEndpointTest: "엔드포인트 테스트용 Bearer API 키",
    bestPublishingHours: "최적의 게시 시간",
    blockDanmakuSender: "탄막 발신자 차단",
    blockUser: "사용자 차단",
    brandSponsorPartnerNameOptional: "브랜드 / 스폰서 파트너 이름(선택 사항)",
    broadcastPremiereDetails: "방송 및 프리미어 세부정보",
    broadcastTitle: "방송 제목",
    broadcastTitleCannotBeEmpty: "방송 제목은 비워둘 수 없습니다.",
    broadcastVisibility: "방송 공개 범위",
    browserWebviewWebrtcSupport: "브라우저/WebView WebRTC 지원:",
    bulkChangeVisibility: "일괄 공개 범위 변경",
    bulkChangeZone: "일괄 존 변경",
    by: "작성자",
    calloutText: "콜아웃 텍스트",
    calls: "호출",
    cameraHidden: "카메라 숨김",
    cameraIsNotReadyEnableCamera: "카메라가 준비되지 않았습니다. 녹화하려면 카메라 권한을 활성화하세요.",
    camera: "카메라:",
    cancelCheck: "검사 취소",
    cancelEdit: "편집 취소",
    cancelTimer: "타이머 취소",
    cannotRotateTheSecretOnA: "해지된 웹훅에서는 시크릿을 교체할 수 없습니다.",
    cardTargetVideo: "카드 대상 동영상",
    cardsEndScreens: "카드 및 종료 화면",
    changeSchedule: "일정 변경",
    channelAnalytics: "채널 분석",
    chapter: "챕터",
    chapterEditorTimeline: "챕터 편집기(타임라인)",
    chapterMarker: "챕터 마커",
    chapterName: "챕터 이름",
    chapterTitle: "챕터 제목",
    checkCancelledYouCanRetryAnytime: "검사가 취소되었습니다. 초안 변경 사항을 잃지 않고 언제든 다시 시도할 수 있습니다.",
    checkVideoQualityBeforePublishing: "게시하기 전에 동영상 품질 확인",
    checksMetadataThumbnailSubtitleOverlapSpeed: "게시하기 전에 기기에서 메타데이터, 썸네일, 자막 겹침/속도, 어두운 동영상 프레임, 오디오 레벨을 검사합니다. 중요한 문제만 게시를 차단합니다. 비공개 초안은 항상 저장할 수 있습니다.",
    choiceOptions24Options: "선택 옵션(2~4개 옵션)",
    chooseARecordingLimitFrom15: "15~180초 사이의 녹화 제한 선택",
    chooseAVideoFrameOrUpload: "동영상 프레임을 선택하거나 맞춤 이미지 업로드",
    chooseFileFromDevice: "기기에서 파일 선택...",
    chooseMp3AudioFromDevice: "기기에서 MP3 / 오디오 선택",
    chunkedUploadQueue: "청크 업로드 대기열",
    cleanChannelStatus: "깨끗한 채널 상태",
    clearLanguageSearch: "언어 검색 지우기",
    clearLocation: "위치 지우기",
    clicks: "클릭:",
    clipLinkCopied: "클립 링크가 복사되었습니다!",
    clipPublished: "클립이 게시되었습니다!",
    clipTitle: "클립 제목",
    closeAudioPicker: "오디오 선택기 닫기",
    closeBroadcastDetails: "방송 세부정보 닫기",
    closeDurationModal: "재생 시간 모달 닫기",
    closeKurotubeStudio: "검정튜브 스튜디오 닫기",
    closeLiveBroadcast: "라이브 방송 닫기",
    closeLiveModal: "라이브 모달 닫기",
    closePost: "게시물 닫기",
    closeShortsCamera: "쇼츠 카메라 닫기",
    collaboration: "협업",
    collaborationCommentsClipsReactionDuetRemix: "협업, 댓글, 클립, 반응 듀엣, 리믹스 및 탄막",
    commaSeparatedTagsAnimeAction: "쉼표로 구분된 태그(애니메이션, 액션...)",
    commentModerationUpdated: "댓글 검토가 업데이트됨",
    comments: "댓글",
    comments_2: "댓글",
    community: "커뮤니티",
    communityViewerPermissions: "커뮤니티 및 시청자 권한",
    communityContributionReviewQueue: "커뮤니티 기여 검토 대기열",
    communityContributionsSubDub: "커뮤니티 기여(자막 및 더빙)",
    communityGuidelinesViolation: "커뮤니티 가이드라인 위반",
    communityPostPublished: "커뮤니티 게시물이 게시됨",
    communityPostPublished_2: "커뮤니티 게시물이 게시되었습니다!",
    confirmReject: "거절 확인",
    connectingDeviceCamera: "기기 카메라 연결 중...",
    connectingLiveCamera: "라이브 카메라 연결 중...",
    contentIsIntendedForGeneralAudiences: "콘텐츠는 일반 시청자, 청소년 또는 성인을 대상으로 합니다.",
    contributionRejectedWithReasonSentTo: "기여가 거절되었으며 사유가 제출자에게 전송되었습니다.",
    contributor: "기여자:",
    controlWhoCanSeeThisVideo: "이 동영상을 볼 수 있는 사람 제어",
    copiedToClipboard: "클립보드에 복사됨",
    copy: "복사",
    copyClipLink: "클립 링크 복사",
    copyCurl: "cURL 복사",
    copyTheLinkAboveManually: "위의 링크를 수동으로 복사하세요.",
    correct: "정답",
    couldNotDecodeInThisBrowser: "이 브라우저에서 디코딩할 수 없음",
    coverImageUrl: "커버 이미지 URL",
    createATitleTypeToMention: "제목을 만드세요(@를 입력하여 채널 언급)",
    createAVertical916Upload: "세로 9:16 업로드 만들기",
    createClip: "클립 만들기",
    createClip560s: "클립 만들기(5–60초)",
    createCommunityPost: "커뮤니티 게시물 만들기",
    createNewApiKey: "새 API 키 만들기",
    createNewPlaylist: "새 재생목록 만들기",
    createNewSeries: "새 시리즈 만들기",
    createPost: "게시물 만들기",
    creating: "만드는 중...",
    creatorApiRestEndpointTester: "크리에이터 API REST 엔드포인트 테스터",
    creatorApiWebhooksIntegrationAnalytics: "크리에이터 API, 웹훅 및 통합 분석",
    creatorChannelNotFoundForThis: "이 계정에 대한 크리에이터 채널을 찾을 수 없습니다.",
    creatorOriginalWork: "크리에이터 오리지널 작품",
    creatorStudioMenu: "크리에이터 스튜디오 메뉴",
    critical: "심각",
    criticalIssuesFoundDuringPreFlight: "비행 전 품질 검사 검사 중 심각한 문제가 발견되었습니다.",
    customThumbnailPngJpgWebp: "맞춤 썸네일(PNG / JPG / WebP)",
    d: "일",
    danmakuModerationUpdated: "탄막 검토가 업데이트됨",
    decisionPointBranch: "결정 지점(분기)",
    decisionTypeToAppeal: "이의 제기할 결정 유형",
    declarePaidSponsorshipsOrBrandPartnerships: "유료 스폰서십 또는 브랜드 파트너십 신고",
    defaultPublicationZone: "기본 게시 존",
    deleteCard: "카드 삭제",
    deleteChapter: "챕터 삭제",
    deleteCommunityPost: "커뮤니티 게시물 삭제",
    deleteEndScreen: "종료 화면 삭제",
    deletePlaylist: "재생목록 삭제",
    deletePost: "게시물 삭제",
    deleteSelected: "선택 항목 삭제",
    deleteSeries: "시리즈 삭제",
    deleteVideo: "동영상 삭제",
    delta: "델타",
    devicePhoto: "기기 사진",
    directViewersToOtherEpisodesOr: "시청자를 채널의 다른 에피소드나 동영상으로 안내",
    disableC: "C 비활성화",
    displayFloatingLiveCommentsDirectlyOver: "동영상 플레이어 위에 떠다니는 실시간 댓글을 표시.",
    doNotAttachAVideo: "동영상을 첨부하지 않음",
    doesNotMeetTrackQualityStandards: "트랙 품질 기준을 충족하지 않습니다.",
    donTShowThisVideoTo: "18세 미만 시청자에게 이 동영상을 표시하지 않음.",
    draft: "초안",
    draftHidden: "초안(숨김)",
    draftSaved: "초안이 저장됨",
    dragClipEnd: "클립 끝 드래그",
    dragClipStart: "클립 시작 드래그",
    dragTheScrubberToPreviewLyrics: "가사 타이밍을 미리 보려면 스크러버를 드래그하세요...",
    dubbedAlternativeVersion: "더빙 / 대체 버전",
    eGOriginalWorkLicensePermission: "예: 오리지널 작품 라이선스 허가 또는 클립 맥락",
    edit: "편집",
    editApprove: "편집 및 승인",
    editApproveXRaySuggestion: "엑스레이 제안 편집 및 승인",
    editTracks: "편집 및 트랙",
    editStreamDetails: "스트림 세부정보 편집",
    editThumbnail: "썸네일 편집",
    editVideoThumbnail: "동영상 썸네일 편집",
    editXRayCard: "엑스레이 카드 편집",
    effects: "효과",
    enableADisclosureLabelIfVisuals: "시각, 목소리 또는 사실적인 장면이 AI로 생성된 경우 공개 라벨을 활성화하세요.",
    enableCameraMicrophone: "카메라 및 마이크 활성화",
    enableIfTheVideoCoversPlot: "동영상이 줄거리 결말을 다루는 경우 활성화하세요. 스포일러 가드가 활성화된 시청자는 미리보기/댓글을 보기 전에 경고를 받습니다.",
    end: "종료",
    endScreenTargetVideo: "종료 화면 대상 동영상",
    endScreens: "종료 화면",
    endpointsCopyExamples: "엔드포인트 및 복사 예시",
    enterAtLeast2PollOptions: "최소 2개의 투표 옵션을 입력하세요.",
    enterBroadcastOrPremiereTitle: "방송 또는 프리미어 제목 입력...",
    episodeAddedToSeason: "에피소드가 시즌에 추가되었습니다!",
    episodeTitle: "에피소드 제목",
    errorsRateLimit: "오류 / 속도 제한",
    eventType: "이벤트 유형",
    events: "이벤트:",
    exampleEpicClimaxBattleMoment: "예: 웅장한 클라이맥스 전투 장면!",
    exampleNewEpisodeQACasual: "예: 새 에피소드 Q&A, 캐주얼 채팅...",
    exampleStudioAnimediaId: "예: 스튜디오 아니미디어 ID",
    experiments: "실험",
    explainWhyThisModerationDecisionShould: "이 검토 결정이 재고되어야 하는 이유를 설명하세요...",
    failedToAddEpisode: "에피소드를 추가하지 못했습니다.",
    failedToAddSeason: "시즌을 추가하지 못했습니다.",
    failedToApplyBulkAction: "일괄 작업을 적용하지 못했습니다.",
    failedToApplyWinner: "승자를 적용하지 못했습니다.",
    failedToApproveContribution: "기여를 승인하지 못했습니다.",
    failedToCopyText: "텍스트를 복사하지 못했습니다.",
    failedToCreateApiKey: "API 키를 만들지 못했습니다.",
    failedToCreateClip: "클립을 만들지 못했습니다.",
    failedToCreatePlaylist: "재생목록을 만들지 못했습니다.",
    failedToCreateSeries: "시리즈를 만들지 못했습니다.",
    failedToCreateWebhook: "웹훅을 만들지 못했습니다.",
    failedToDeletePlaylist: "재생목록을 삭제하지 못했습니다.",
    failedToDeletePost: "게시물을 삭제하지 못했습니다.",
    failedToDeleteSeries: "시리즈를 삭제하지 못했습니다.",
    failedToDeleteTrack: "트랙을 삭제하지 못했습니다.",
    failedToDeleteXRayCard: "엑스레이 카드를 삭제하지 못했습니다.",
    failedToGenerateAiSubtitles: "AI 자막을 생성하지 못했습니다.",
    failedToImportShortVideo: "쇼츠 동영상을 가져오지 못했습니다.",
    failedToLoadStudioApiData: "스튜디오 API 데이터를 불러오지 못했습니다.",
    failedToLoadStudioManagementData: "스튜디오 관리 데이터를 불러오지 못했습니다.",
    failedToModerateComment: "댓글을 검토하지 못했습니다.",
    failedToModerateDanmaku: "탄막을 검토하지 못했습니다.",
    failedToPrepareVideoDraft: "동영상 초안을 준비하지 못했습니다.",
    failedToProcessGalleryVideo: "갤러리 동영상을 처리하지 못했습니다.",
    failedToProcessSuggestion: "제안을 처리하지 못했습니다.",
    failedToProcessXRaySuggestion: "엑스레이 제안을 처리하지 못했습니다.",
    failedToPublishPost: "게시물을 게시하지 못했습니다.",
    failedToReachWebhookEndpointCheck: "웹훅 엔드포인트에 연결하지 못했습니다(CORS / 서버 연결 확인).",
    failedToReadVideoFileMetadata: "동영상 파일 메타데이터를 읽지 못했습니다.",
    failedToRejectContribution: "기여를 거절하지 못했습니다.",
    failedToReorderCards: "카드 순서를 변경하지 못했습니다.",
    failedToRevokeApiKey: "API 키를 해지하지 못했습니다.",
    failedToRevokeWebhook: "웹훅을 해지하지 못했습니다.",
    failedToRollbackToBaseline: "기준선으로 롤백하지 못했습니다.",
    failedToRotateApiKey: "API 키를 교체하지 못했습니다.",
    failedToRotateWebhookSecret: "웹훅 시크릿을 교체하지 못했습니다.",
    failedToRunPreFlightQa: "비행 전 품질 검사 미디어 분석을 실행하지 못했습니다.",
    failedToSaveABExperiment: "A/B 실험을 저장하지 못했습니다.",
    failedToSaveInteractiveEvent: "상호작용 이벤트를 저장하지 못했습니다.",
    failedToSaveLyrics: "가사를 저장하지 못했습니다.",
    failedToSaveReleaseSchedule: "공개 일정을 저장하지 못했습니다.",
    failedToSaveShortRecording: "쇼츠 녹화를 저장하지 못했습니다.",
    failedToSaveVideoChanges: "동영상 변경 사항을 저장하지 못했습니다.",
    failedToSaveXRayCard: "엑스레이 카드를 저장하지 못했습니다.",
    failedToSaveXRayEdit: "엑스레이 편집을 저장하지 못했습니다.",
    failedToSubmitAppeal: "이의 제기를 제출하지 못했습니다.",
    failedToTriggerWebhookEvent: "웹훅 이벤트를 트리거하지 못했습니다.",
    failedToUpdateExperimentStatus: "실험 상태를 업데이트하지 못했습니다.",
    failedToUpdateStatus: "상태를 업데이트하지 못했습니다.",
    failedToUpdateWebhookStatus: "웹훅 상태를 업데이트하지 못했습니다.",
    failedToUploadTrack: "트랙을 업로드하지 못했습니다.",
    failedToUploadVideoFile: "동영상 파일을 업로드하지 못했습니다.",
    filterAnalyticsVideo: "분석 동영상 필터",
    filterAttachedTracksList: "첨부된 트랙 목록 필터",
    filterLanguages: "언어 필터...",
    filterThumbnailTranslationsList: "썸네일 번역 목록 필터",
    filterTracks: "트랙 필터...",
    filterVideoType: "동영상 유형 필터",
    filterVisibility: "공개 범위 필터",
    filters: "필터",
    fixSuggestion: "제안 수정:",
    flip: "뒤집기",
    forward1Second: "1초 앞으로",
    frameLoopCapture: "프레임 및 루프 캡처",
    frameSamplingUnsupportedCorsBlocked: "프레임 샘플링 지원 안 됨 / CORS 차단됨",
    generatingThumbnailSprite: "썸네일 및 스프라이트 생성 중...",
    goLive: "라이브 시작",
    h: "시간",
    heart: "하트",
    hidden: "숨김",
    hideDraft: "초안 숨기기",
    homeCardPreview: "홈 카드 미리보기",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "아래의 중요하지 않은 경고를 검토했으며 이 동영상을 게시하도록 허용하고 싶습니다.",
    importLrcVttFileToPreview: "미리보기용 .LRC / .VTT 파일 가져오기",
    impressions: "노출:",
    inClientWebviewSpaModeHttp: "클라이언트 WebView/SPA 모드에서는 외부 엔드포인트로의 HTTP POST 전달이 직접 fetch를 사용하며 대상 엔드포인트의 CORS 정책을 따릅니다. Cloud Functions 배포에서는 전달이 서버 간에 실행되며 CORS 제한이 없습니다.",
    inVideoCards: "동영상 내 카드",
    indonesianDubbing: "인도네시아어 더빙",
    integrationNameEGObsAutomation: "통합 이름(예: 오픈 브로드캐스터 소프트웨어 자동화)",
    interactiveEventSaved: "상호작용 이벤트가 저장되었습니다!",
    interactiveTimelineEditor: "상호작용 타임라인 편집기",
    interactiveVideoBranchingQuizPoll: "상호작용 동영상(분기, 퀴즈, 투표)",
    interactiveVideoAnalytics: "상호작용 동영상 분석",
    intro: "인트로",
    invalidFile: "잘못된 파일입니다.",
    invalidShortVideoFormat: "잘못된 쇼츠 동영상 형식입니다.",
    isThisVideoMadeForKids: "이 동영상이 어린이용으로 제작되었나요?(필수)",
    issueApiKey: "API 키 발급",
    jumpSec: "점프(초)",
    kuroAnalytics: "검정 분석",
    kurotubeCreator: "검정튜브 크리에이터",
    kurotubeCreatorChannel: "검정튜브 크리에이터 채널.",
    kurotubeGuest: "검정튜브 게스트",
    kurotubeStudioEncounteredAnError: "검정튜브 스튜디오에 오류가 발생했습니다",
    kurotubeStudioManagementTools: "검정튜브 스튜디오 관리 도구",
    kurotubeStudioModes: "검정튜브 스튜디오 모드",
    kurotubeStudioOnlyDisplaysRealMetrics: "검정튜브 스튜디오는 조회수, 시청 시간, 댓글, 구독에서 얻은 실제 지표만 표시합니다. 텔레메트리가 기록을 시작하려면 동영상을 업로드하고 시청하세요.",
    kurotubeZoneCategory: "검정튜브 존 / 카테고리",
    last30Days: "지난 30일",
    last7Days: "지난 7일",
    last90Days: "지난 90일",
    lastUsed: "마지막 사용:",
    licenseDistributionRights: "라이선스 및 배포 권한",
    lighting: "조명",
    likes: "좋아요",
    limit: "제한",
    liveAudio: "라이브 오디오",
    liveInteractionModerationSyncedSettings: "라이브 상호작용 및 검토(동기화된 설정)",
    liveReadinessPremiereSchedule: "라이브 준비 및 프리미어 일정",
    liveStreamingStatus: "라이브 스트리밍 상태",
    liveTelemetryStatisticalVerdict: "라이브 텔레메트리 및 통계 판정",
    location: "위치",
    locationContentZone: "위치 및 콘텐츠 존",
    locationZone: "위치 및 존",
    lyricsJapanese: "가사(일본어)",
    lyricsContentOrFileIsEmpty: "가사 내용이나 파일이 비어 있습니다.",
    lyricsLabelEGRomajiEnglish: "가사 라벨(예: 로마자 + 영어 번역)",
    lyricsLanguage: "가사 언어",
    lyricsTrackLabel: "가사 트랙 라벨",
    madeForKids: "어린이용으로 제작됨",
    madeSpecificallyForKids: "어린이를 위해 특별히 제작됨",
    mainThumbnail: "메인 썸네일",
    manageContentPlaylists: "콘텐츠 및 재생목록 관리",
    manageInteractionsCollaboration: "상호작용 및 협업 관리",
    manageSha256HashedApiKeys: "SHA-256 해시된 API 키, 속도 제한이 있는 REST 엔드포인트, HMAC-SHA256 서명된 웹훅을 관리하세요.",
    manageStudio: "스튜디오 관리",
    markAsInstrumentalTrackFor1: "인스트루멘탈 트랙으로 표시(1탭 가라오케 모드용)",
    markAsSpoilerFollowsSpoilerGuard: "스포일러로 표시(스포일러 가드 규칙 적용)",
    markClipAsSpoiler: "클립을 스포일러로 표시",
    markThisVideoAsGreatFor: "학습 모드, 자막 단어 캡처 및 라인 반복으로 언어 연습에 좋은 동영상으로 표시.",
    markVideoAsSpoilerHeavy: "동영상을 스포일러가 많은 동영상으로 표시",
    max3ThumbnailVariants2Title: "최대 3개 썸네일 변형 및 2개 제목 변형, 95% Z-테스트 유의성 + 유지율 가드레일",
    maxRetries: "최대 재시도:",
    mediaMetadataCheckBeforePublishing: "게시 전 미디어 및 메타데이터 검사",
    mentionChannel: "채널 언급",
    messageCannotBeEmpty: "메시지는 비워둘 수 없습니다.",
    mic: "마이크",
    microphoneMuted: "마이크 음소거됨",
    minSamplesVariant: "최소 샘플/변형:",
    moderationWarning: "검토 경고",
    more: "더보기",
    moveDown: "아래로 이동",
    moveUp: "위로 이동",
    moveZone: "존 이동",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV 또는 MKV • 세부정보 추가 화면이 자동으로 열립니다",
    multiPartSeries: "다부작 시리즈",
    mute: "음소거",
    muted: "음소거됨",
    myVideoContainsPaidPromotion: "내 동영상에 유료 프로모션이 포함되어 있습니다",
    newApiKeyShownOnceOnly: "새 API 키(한 번만 표시됨)",
    newEpisodeDraftViaApi: "API를 통한 새 에피소드 초안",
    newPlaylistName: "새 재생목록 이름",
    newPlaylistVisibility: "새 재생목록 공개 범위",
    newSeries: "새 시리즈",
    newShort: "새 쇼츠",
    newUpdateFromKurotubeStudio: "검정튜브 스튜디오의 새 업데이트!",
    newUpload: "새 업로드",
    newUploadsAndInteractionsAreDisabled: "관리자가 이의제기를 승인할 때까지 새 업로드 및 상호작용이 비활성화됩니다.",
    newVideo: "새 동영상",
    noActiveABExperimentsYet: "활성 A/B 실험이 아직 없습니다. 내 동영상에서 동영상 편집기를 열어 변형 테스트를 시작하세요.",
    noApiKeysYetCreateYour: "API 키가 아직 없습니다. 위에서 첫 번째 키를 만들어 크리에이터 REST 엔드포인트에 액세스하세요.",
    noChaptersYetClickAddChapter: "챕터가 아직 없습니다. 챕터 추가를 클릭하여 동영상 구간을 나누세요.",
    noCommentsOnYourVideosYet: "내 동영상에 댓글이 아직 없습니다.",
    noCommunityPostsForYourChannel: "내 채널에 커뮤니티 게시물이 아직 없습니다.",
    noCommunityXRaySuggestionsAwaiting: "검토 대기 중인 커뮤니티 엑스레이 제안이 없습니다.",
    noCompletePlaybackSessionsYetTo: "유지율 곡선을 만들 완전한 재생 세션이 아직 없습니다. 시청 페이지에서 내 동영상 중 하나를 몇 초간 시청하여 실제 샘플을 기록하세요.",
    noDanmakuOnYourVideosYet: "내 동영상에 탄막이 아직 없습니다.",
    noEndScreenVideoRecommendationsYet: "종료 화면 동영상 추천이 아직 없습니다.",
    noIncomingContributionsForYourVideos: "내 동영상에 대한 수신 기여가 아직 없습니다.",
    noInteractiveCardsScheduledAtAny: "어떤 타임스탬프에도 예약된 인터랙티브 카드가 아직 없습니다.",
    noInteractiveEventsDecisionQuizPoll: "인터랙티브 이벤트(결정/퀴즈/설문) 또는 시청자 응답이 아직 기록되지 않았습니다.",
    noInteractiveEventsYet: "인터랙티브 이벤트가 아직 없습니다.",
    noMatchingChannelsFound: "일치하는 채널이 없습니다.",
    noPlaylistsYetCreateYourFirst: "재생목록이 아직 없습니다. 아래에서 첫 번째 재생목록을 만드세요.",
    noPremiereSchedulesYet: "프리미어 일정이 아직 없습니다",
    noRealAnalyticsDataYet: "실제 분석 데이터가 아직 없습니다",
    noSavedPlaylistsYet: "저장된 재생목록이 아직 없습니다.",
    noSessionRecordsInThisCategory: "이 카테고리에 세션 기록이 아직 없습니다.",
    noValidLyricsTimestampsFoundUse: "유효한 가사 타임스탬프가 없습니다(LRC [mm:ss.xx] 또는 VTT 형식을 사용하세요).",
    noValidSubtitleTimeCuesFound: "유효한 자막 시간 신호가 없습니다(VTT, SRT, ASS 지원).",
    noVideosInThisFilter: "이 필터에 동영상이 없습니다",
    noVideosOnThisChannelYet: "이 채널에 동영상이 아직 없습니다",
    noWebhookEventDeliveriesYet: "웹훅 이벤트 전송이 아직 없습니다.",
    noXRayCardSuggestionsSubmitted: "내 동영상에 대해 제출된 엑스레이 카드 제안이 없습니다.",
    noXRayCardsForThis: "이 동영상에 대한 엑스레이 카드가 아직 없습니다.",
    noItIsNotMadeFor: "아니요, 어린이용으로 제작되지 않았습니다",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express 웹훅 HMAC-SHA256 검증",
    nonCriticalWarningsAcknowledgedVideoIs: "중요하지 않은 경고가 확인되었습니다. 동영상을 게시할 준비가 되었습니다.",
    officialAnimatedSeries: "공식 애니메이션 시리즈.",
    on: "켜짐",
    onlyAdminsOrModeratorsCanExecute: "관리자 또는 운영자만 조정 작업을 실행할 수 있습니다.",
    onlyAdminsOrModeratorsCanProcess: "관리자 또는 운영자만 이의제기를 처리할 수 있습니다.",
    onlyTheSha256HashIs: "SHA-256 해시만 데이터베이스에 저장됩니다. 분실 시 키를 교체하세요.",
    openAnyVideoInTheContent: "콘텐츠 또는 수정 및 트랙 탭에서 동영상을 열고, 공개 범위를 예약됨 / 프리미어로 설정하세요.",
    openQa: "품질 검사 열기",
    openWaitingRoom: "대기실 열기",
    option: "옵션",
    optionalImageUrlHttpsOr: "선택 이미지 URL(https://... 또는 ./...)",
    optionalLinkHttpsOrWatch: "선택 링크(https://... 또는 /watch/...)",
    orient: "방향",
    originalVideoLanguage: "원본 동영상 언어",
    paidPromotionBrand: "유료 프로모션 및 브랜드",
    pasteYourBearerApiKeyKrt: "Bearer API 키를 붙여넣으세요(krt_live_...)",
    pathsCompleted: "경로 완료됨",
    pause: "일시 정지",
    paused: "일시 정지됨",
    percentageOfViewersRetainedUpTo: "실제 재생 샘플을 기준으로 각 타임스탬프까지 유지된 시청자의 비율.",
    personalizedAdsCertainFeaturesWillBe: "맞춤 광고 및 일부 기능은 어린이 안전을 위해 제한됩니다.",
    pick: "선택",
    pickAQuickPhotoOrUpload: "빠른 사진을 선택하거나 갤러리에서 업로드하세요:",
    pickDeviceVideo: "기기 동영상 선택",
    pickVideoFromGalleryDeviceStorage: "갤러리 / 기기 저장소에서 동영상 선택",
    playlistCreated: "재생목록이 생성되었습니다",
    playlistDeleted: "재생목록이 삭제되었습니다",
    playlistNameEGEpisodes1: "재생목록 이름(예: 에피소드 1-12 모음)",
    playlistNameEGFavoriteAnime: "재생목록 이름(예: 좋아하는 애니메이션 2026)",
    playlistTitleCannotBeEmpty: "재생목록 제목은 비워둘 수 없습니다.",
    playlistVisibility: "재생목록 공개 범위",
    pleaseSignInFirstToAccess: "검정튜브 스튜디오에 액세스하려면 먼저 로그인하세요.",
    pleaseWriteYourAppealReasonFirst: "먼저 이의제기 사유를 작성하세요.",
    poll: "설문",
    pollOptions: "설문 옵션",
    popularChoicePaths: "인기 선택 경로:",
    post: "게시물",
    postAttachment: "게시물 첨부파일",
    postDeleted: "게시물이 삭제되었습니다",
    practice: "연습",
    practiceMode: "연습 모드",
    preFlightQaAnalysisCancelledVideo: "사전 비행 품질 검사 분석이 취소되었습니다. 동영상 초안은 안전하게 유지됩니다.",
    preFlightQaCompletedWithSome: "사전 비행 품질 검사가 일부 중요하지 않은 경고와 함께 완료되었습니다.",
    preFlightQaReady: "사전 비행 품질 검사 준비 완료",
    prePublishPreFlightQa: "게시 전 사전 비행 품질 검사",
    premiereVideosFeatureACountdownWaiting: "프리미어 동영상은 재생이 시작되기 전에 카운트다운 대기실과 실시간 라이브 채팅을 제공합니다.",
    premieresScheduledReleases: "프리미어 및 예약 공개",
    preparingAddDetailsScreen: "세부정보 추가 화면을 준비하는 중...",
    preparingThumbnails: "썸네일을 준비하는 중...",
    preview: "미리 보기",
    previewFrom: "미리 보기 시작",
    primaryThumbnailDefault: "기본 썸네일(기본값)",
    private: "비공개",
    privateVideoDraftTitle: "비공개 동영상 초안 제목",
    privateDraft: "비공개/초안",
    proposer: "제안자:",
    public: "공개",
    public_2: "공개",
    publicCommunityCircleFeed: "공개 • 커뮤니티 및 서클 피드",
    publishClip: "클립 게시",
    publishPost: "게시물 게시",
    publishVideosToCompareReleaseHour: "동영상을 게시하여 공개 시간대별 성과를 비교하세요.",
    published: "게시됨",
    publishing: "게시하는 중...",
    qaReportIsStaleReRun: "품질 검사 보고서가 오래되었습니다 • 게시 전에 다시 실행하세요",
    questionOrInteractiveChoicePrompt: "질문 또는 인터랙티브 선택 프롬프트...",
    queueHistory: "대기열 및 기록",
    quizAccuracy: "퀴즈 정확도:",
    quizAnswerExplanationShownAfterViewer: "시청자가 답변한 후 표시되는 퀴즈 답변 설명...",
    quotaOnDeviceProcessing: "할당량 및 온디바이스 처리",
    range: "범위",
    range15180Seconds: "범위 15–180초",
    rateLimitErrorSchemaWebhookHmac: "속도 제한, 오류 스키마 및 웹훅 HMAC 검증",
    reRunQa: "품질 검사 다시 실행",
    readyToEditDetails: "세부정보를 편집할 준비가 되었습니다",
    readyToSaveOnUploadSave: "업로드/저장 시 저장할 준비가 되었습니다",
    realMultiViewerLiveStreamingIs: "실제 다중 시청자 라이브 스트리밍은 이 로컬 WebView 환경에서 시뮬레이션되거나 위조되지 않습니다. 실시간 메시지 프로토콜/HLS 또는 WebRTC 방송에는 외부 인제스트 서버와 SFU/CDN이 필요하기 때문입니다.",
    realTimeAnalytics: "실시간 분석",
    realTimeDanmaku: "실시간 탄막",
    realTimeTimelineReactions: "실시간 타임라인 반응",
    reason: "사유:",
    recentContent: "최근 콘텐츠",
    recommendedProductionIntegrationOptions: "권장 프로덕션 통합 옵션:",
    recordingOutputIsEmptyMakeSure: "녹화 출력이 비어 있습니다. 카메라가 활성화되어 있는지 확인하거나 갤러리에서 동영상을 가져오세요.",
    redeliverySucceeded: "재전송 성공!",
    refreshAnalytics: "분석 새로고침",
    regardlessOfYourLocationYouAre: "위치와 관계없이 어린이 온라인 개인정보 보호법(COPPA) 및 검정튜브 커뮤니티 가이드라인을 준수해야 할 법적 의무가 있습니다.",
    regardlessOfYourLocationYouRe: "위치와 관계없이 어린이 온라인 개인정보 보호법(COPPA)을 준수해야 할 법적 의무가 있습니다. 콘텐츠가 어린이용인지 알려주세요.",
    regularVideo: "일반 동영상",
    releaseScheduleAddedToCalendar: "공개 일정이 캘린더에 추가되었습니다!",
    reload: "새로고침",
    reloadStudio: "스튜디오 다시 로드",
    remixCreation: "리믹스 생성",
    removeAudio: "오디오 제거",
    removeFromQueue: "대기열에서 제거",
    removeImage: "이미지 제거",
    removePoll: "설문 제거",
    replace: "바꾸기",
    reportNotFound: "보고서를 찾을 수 없습니다.",
    reselectFile: "파일 다시 선택",
    responses: "응답",
    restrictCertainChatFeaturesPerCoppa: "COPPA 정책에 따라 특정 채팅 기능 제한",
    resume: "다시 시작",
    retouch: "보정",
    retry: "다시 시도",
    retryFailed: "다시 시도가 실패했습니다.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: HTTP 429 RATE_LIMITED가 반환될 때 대기할 초",
    reviewCommunitySubtitlesDubbingAndX: "시청 페이지에 게시하기 전에 커뮤니티 자막, 더빙 및 엑스레이 정보 카드 제안을 검토하세요.",
    reviewerNote: "검토자 메모:",
    revoked: "취소됨",
    rollbackBaseline: "기준선으로 롤백",
    rotate: "회전",
    rotateSecret: "시크릿 교체",
    rtcpeerconnectionAvailable: "RTC 피어 연결 사용 가능",
    runABTest: "A/B 테스트 실행",
    running: "실행 중...",
    s: "초",
    savePublishCard: "카드 저장 및 게시",
    savePublishLyricsTrack: "가사 트랙 저장 및 게시",
    saveCardChanges: "카드 변경 사항 저장",
    saveDraft: "초안 저장",
    saveNewSeries: "새 시리즈 저장",
    savePlaylist: "재생목록 저장",
    savePrivateDraft: "비공개 초안 저장",
    saveSchedule: "일정 저장",
    saveSettings: "설정 저장",
    saveThisVideoToYourChannel: "이 동영상을 채널 재생목록 모음 또는 시리즈에 저장",
    saveWebhook: "웹훅 저장",
    sceneContextDescription: "장면 맥락 설명...",
    schedulePremiere: "예약 및 프리미어",
    scheduleEpisodeRelease: "에피소드 공개 예약",
    scheduleLatestVideoAsPremiere: "최신 동영상을 프리미어로 예약",
    scheduleNotSet: "일정이 설정되지 않음",
    scheduled: "예약됨",
    scheduledReleaseTime: "예약 공개 시간",
    scheduledReleaseTime_2: "예약 공개 시간",
    sdhDeafHohSfxSpeakers: "SDH(청각 장애인/난청: [SFX] 및 화자)",
    sdhTracksMustBeOfType: "SDH 트랙은 자막 유형이어야 합니다.",
    searchAiCaptionTargetLanguage: "AI 자막 대상 언어 검색...",
    searchOrTypeCityCountryE: "도시 / 국가 검색 또는 입력(예: 도쿄, 일본)",
    searchVideoTitleOrZone: "동영상 제목 또는 존 검색...",
    searchingChannels: "채널을 검색하는 중...",
    seasonsFor: "시즌 대상",
    sec: "초",
    second: "두 번째",
    secondsBeforeEnd: "종료 전 초",
    select916ShortsVideo: "9:16 쇼츠 동영상 선택",
    selectASeasonAndVideoFirst: "먼저 시즌과 동영상을 선택하세요.",
    selectAValidScheduledBroadcastTime: "유효한 예약 방송 시간을 선택하세요.",
    selectAnImageFilePngJpg: "썸네일용 이미지 파일(PNG/JPG/WebP)을 선택하세요.",
    selectAnImageFilePngJpg_2: "썸네일 번역용 이미지 파일(PNG/JPG/WebP)을 선택하세요.",
    selectAtLeastOneValidApi: "유효한 API 권한 범위를 하나 이상 선택하세요.",
    selectAtLeastOneWebhookEvent: "웹훅 이벤트 유형을 하나 이상 선택하세요.",
    selectAudience: "시청자 선택",
    selectFiles: "파일 선택",
    selectHd169VideoFile: "기기에서 HD / 16:9 동영상 파일 선택",
    selectLanguageForThumbnailTranslation: "썸네일 번역용 언어 선택",
    selectManually: "수동으로 선택",
    selectMultiPartEpisodes: "다부작 에피소드 선택",
    selectRemovedVideo: "제거된 동영상 선택",
    selectRestEndpoint: "REST 엔드포인트 선택",
    selectVideoFile: "동영상 파일 선택",
    selectVideoFilesToUpload: "업로드할 동영상 파일 선택",
    selected: "선택됨",
    seriesDeleted: "시리즈가 삭제되었습니다.",
    seriesId: "시리즈 ID",
    seriesTitleEGAzureHorizon: "시리즈 제목(예: Azure Horizon)",
    sessions: "세션",
    setAsPremiere: "프리미어로 설정",
    setTitleVisibilityAndAudienceCompliance: "제목, 공개 범위 및 시청자 규정 준수 설정",
    setUpPremiereCountdown: "프리미어 카운트다운 설정",
    shareLatestEpisodeAnnouncementsOrGreet: "최신 에피소드 소식 공유 또는 팬들에게 인사...",
    shareStreamLink: "스트림 링크 공유",
    shortSeriesSynopsis: "짧은 시리즈 시놉시스...",
    shortsVertical916: "쇼츠(세로 9:16)",
    shortsVideoDuration: "쇼츠 동영상 길이",
    shortsVideoDurationSlider15To: "쇼츠 동영상 길이 슬라이더 15~180초",
    show: "표시",
    showComment: "댓글 표시",
    showCountdownLiveChatRoomBefore: "동영상 재생 전에 카운트다운 및 라이브 채팅방 표시.",
    showDanmaku: "탄막 표시",
    showDislikeCount: "싫어요 수 표시",
    showLess: "간략히 보기",
    shownWhenAViewerSLanguage: "시청자의 언어에 맞는 현지화된 썸네일이 없을 때 표시됩니다.",
    sign: "서명",
    signInNow: "지금 로그인",
    signInToDeleteVideos: "동영상을 삭제하려면 로그인하세요.",
    signInToKurotubeStudio: "검정튜브 스튜디오에 로그인",
    signInToManageUploadQueues: "업로드 대기열, 동영상 콘텐츠, 유지율 분석 및 채널 프리미어를 관리하려면 로그인하세요.",
    signInToSubmitAnAppeal: "이의제기를 제출하려면 로그인하세요.",
    signLanguageInterpreterPip: "수어 통역사(PiP)",
    signLanguageTracksMustBeOf: "수어 트랙은 동영상 유형이어야 합니다.",
    someTracksFailedToUpload: "일부 트랙 업로드에 실패했습니다.",
    splitEpisodeSegmentsSoViewersCan: "에피소드 구간을 나누어 시청자가 주요 순간으로 이동할 수 있게 하세요",
    standardDubbingAudio: "표준 더빙 / 오디오",
    standardKurotubeLicense: "표준 검정튜브 라이선스",
    standardSubtitles: "표준 자막",
    standardVideoVersion: "표준 동영상 버전",
    start: "시작",
    startSeconds: "시작(초)",
    startPart: "파트 시작",
    startTimeForChapter: "챕터 시작 시간",
    stop: "중지",
    stopPracticeMode: "연습 모드 중지",
    stopShortsRecording: "쇼츠 녹화 중지",
    storageUsed: "사용된 저장소:",
    studioComplianceQuality: "스튜디오 규정 준수 및 품질",
    studyFriendly: "학습 친화적",
    studyFriendly_2: "학습 친화적",
    submitModerationAppeal: "조정 이의제기 제출",
    subtitleFileIsEmpty: "자막 파일이 비어 있습니다.",
    subtitleLabel: "자막 라벨",
    subtitleLabelAutoFilledByLanguage: "자막 라벨(언어별로 자동 입력됨)",
    subtitleLanguage: "자막 언어",
    subtitlesVttSrtAssAiCaptions: "자막(VTT / SRT / ASS) 및 AI 캡션",
    subtitlesAudio: "자막 및 오디오",
    subtitlesLyricsAudioVideo: "자막, 가사, 오디오 및 동영상",
    suchAsPaidProductPlacementSponsorships: "유료 제품 배치, 스폰서십 또는 추천 등이 있습니다.",
    syncedLyricsKaraokeLrcEnhancedLrc: "동기화된 가사 및 노래방(LRC / 향상된 LRC / VTT)",
    tapUploadAboveToSelectA: "위의 업로드를 눌러 동영상을 선택하고 게시 세부정보를 완료하세요.",
    targetAiSubtitleLanguage: "대상 AI 자막 언어",
    tellViewersAboutYourVideoTimestamps: "동영상, 타임스탬프, 크레딧 또는 #태그에 대해 시청자에게 알려주세요",
    testNewUploadEvent: "new_upload 이벤트 테스트",
    testThumbnailsTitlesWithStatisticalSignificance: "통계적 유의성으로 썸네일 및 제목을 테스트하세요",
    testTitlesAndThumbnails: "제목 및 썸네일 테스트",
    theVideoOwnerDisabledClipCreation: "동영상 소유자가 이 동영상에 대한 클립 생성을 비활성화했습니다.",
    thereAreNoActiveWarningsOr: "계정에 활성 경고 또는 조정 제재가 없습니다.",
    thumbnailSubtitles: "썸네일 및 자막",
    thumbnailBUrlData: "썸네일 B URL / 데이터",
    thumbnailCUrlData: "썸네일 C URL / 데이터",
    thumbnailTranslations: "썸네일 번역",
    thumbnailVariantC: "썸네일 변형 C",
    time: "시간:",
    timestampSeconds: "타임스탬프(초)",
    titleEGFrierenSawanoHiroyuki: "제목(예: Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "제목 및 썸네일 A/B 실험",
    titleThumbnailABExperiments: "제목 및 썸네일 A/B 실험",
    titleThumbnailRolledBackToBaseline: "제목 및 썸네일이 기준선으로 롤백되었습니다.",
    titleThumbnailOrTrackListChanged: "마지막 품질 검사 보고서 이후 제목, 썸네일 또는 트랙 목록이 변경되었습니다. 결과를 정확하게 유지하려면 게시 전에 품질 검사를 다시 실행하세요.",
    to: "까지",
    toHelpViewersDiscoverYourVideo: "시청자가 동영상을 찾을 수 있도록 돕기 위해.",
    topicBroadcastNote: "주제 / 방송 메모",
    totalCalls: "총 호출",
    totalDuration: "총 길이:",
    totalViews: "총 조회수",
    trackRemoved: "트랙이 제거되었습니다",
    trackVersionHistory: "트랙 버전 기록",
    unlisted: "미등록",
    unlisted_2: "미등록",
    unpin: "고정 해제",
    unsupportedVideoFormat: "지원되지 않는 동영상 형식입니다.",
    upcomingEpisodeTitle: "예정된 에피소드 제목",
    upload: "업로드",
    upload1OrMultipleAudioDubs: "오디오 더빙 1개 또는 여러 개 업로드",
    upload1OrMultipleVideoDub: "동영상 더빙 트랙 1개 또는 여러 개 업로드",
    upload1OrMultipleVttSrt: "VTT / SRT / ASS 파일 1개 또는 여러 개 업로드",
    uploadFailed: "업로드 실패",
    uploadFormat: "업로드 형식",
    uploadFromGallery: "갤러리에서 업로드",
    uploadNow: "지금 업로드",
    uploadSequentialAnimeTutorialEpisodes: "순차적인 애니메이션 / 튜토리얼 에피소드 업로드",
    uploadVideosViaTheUploadTab: "업로드 탭을 통해 동영상을 업로드하여 세부정보, 자막 및 공개 일정을 여기서 관리하세요.",
    uploadingDetails: "세부정보를 업로드하는 중...",
    uploadingVideo: "동영상을 업로드하는 중...",
    uploadsAreAutomaticallyPausedBecauseUpload: "\"Wi-Fi에서만 업로드\" 모드가 활성화되어 있어 업로드가 자동으로 일시 정지됩니다.",
    uploadsAreSplitInto256Kb: "업로드는 256 KB 청크로 나뉘어 연결이 끊겨도 안전하게 재개할 수 있습니다. 썸네일 후보와 탐색 스프라이트는 세부정보 추가 화면을 열기 전에 기기에서 직접 추출됩니다.",
    usage: "사용법:",
    useTheEditButtonOnEach: "각 동영상에서 수정 버튼을 사용하여 공개 범위, 시청자 COPPA, 제목 @채널 언급, 유료 프로모션, 타임라인 챕터, AI 자막 및 종료 화면을 관리하세요.",
    useTheSliderOrLeftRight: "슬라이더나 마커의 왼쪽/오른쪽 화살표 키를 사용하여 초를 이동하세요.",
    userIsNotAuthenticated: "사용자가 인증되지 않았습니다.",
    userNotFound: "사용자를 찾을 수 없습니다.",
    variantBThumbnail: "변형 B 썸네일",
    variantBTitleMax2Title: "변형 B 제목(최대 제목 변형 2개)",
    versionHistory: "버전 기록",
    viaInviteLinkOnly: "초대 링크로만",
    videoCards: "동영상 카드",
    videoChapters: "동영상 챕터",
    videoDeleted: "동영상이 삭제되었습니다",
    videoDescriptionUpTo10000Characters: "동영상 설명 최대 10000자",
    videoDetailsUploadedSaved: "동영상 세부정보가 업로드 및 저장되었습니다",
    videoDubbingTrackLanguageVersion: "동영상 더빙 트랙 / 언어 버전",
    videoDubbingTrackLanguage: "동영상 더빙 트랙 언어",
    videoDubbingTracks: "동영상 더빙 트랙",
    videoFrameOptions: "동영상 프레임 옵션",
    videoFrameSampling: "동영상 프레임 샘플링",
    videoLocation: "동영상 위치",
    videoMoodVibeMoodDiscovery: "동영상 분위기 / 바이브(분위기 발견)",
    videoMoodSpoilerProtectionAiLanguage: "동영상 분위기, 스포일러 보호, AI, 언어 및 태그",
    videoNotFound: "동영상을 찾을 수 없습니다.",
    videoPassedAllPreFlightQa: "동영상이 모든 사전 비행 품질 검사 검사를 통과했습니다!",
    videoPreview: "동영상 미리 보기",
    videoReadyCompleteDetailsBeforePublishing: "동영상 준비 완료! 게시 전에 세부정보를 작성하세요.",
    videoRemoval: "동영상 제거",
    videoSyncOffsetMilliseconds: "동영상 동기화 오프셋 밀리초",
    videoTagsCommaSeparatedMax20: "동영상 태그(쉼표로 구분, 최대 20개)",
    videoTitleIsRequired: "동영상 제목이 필요합니다.",
    videoTitleMustBe100Characters: "동영상 제목은 100자 이하여야 합니다.",
    videoTrackLabel: "동영상 트랙 라벨",
    videosCommentsCommunityPosts: "동영상, 댓글 및 커뮤니티 게시물",
    viewAll: "모두 보기",
    viewerClipping: "시청자 클리핑",
    viewerSuggestions: "시청자 제안",
    viewers: "시청자",
    views: "조회수",
    visibility: "공개 범위",
    warningHistoryAppealStatus: "경고 기록 및 이의제기 상태",
    warnings: "경고",
    webhookCreatedCopyYourHmacSigning: "웹훅이 생성되었습니다. HMAC 서명 시크릿을 지금 복사하세요.",
    webhookDeliveryLogNotFound: "웹훅 전송 로그를 찾을 수 없습니다.",
    webhookDeliveryLogsMax5Retries: "웹훅 전송 로그(최대 5회 재시도 + 데드 레터)",
    webhookEnabled: "웹훅이 활성화되었습니다.",
    webhookEndpointUrl: "웹훅 엔드포인트 URL",
    webhookEndpointUrlIsInvalidOr: "웹훅 엔드포인트 URL이 유효하지 않거나 차단되었습니다.",
    webhookHmacSigningSecretShownOnce: "웹훅 HMAC 서명 시크릿(한 번만 표시됨)",
    webhookName: "웹훅 이름",
    webhookNameEGDiscordRelay: "웹훅 이름(예: Discord Relay)",
    webhookNameCannotBeEmpty: "웹훅 이름은 비워둘 수 없습니다.",
    webhookNotFound: "웹훅을 찾을 수 없습니다.",
    webhookRevoked: "웹훅이 취소되었습니다.",
    webhookSigningSecretRotated: "웹훅 서명 시크릿이 교체되었습니다.",
    webhooksOkDlq: "웹훅(정상 / DLQ)",
    webvttStoredInBlob: "WebVTT가 blob에 저장되었습니다.",
    whatAreYouWorkingOnShare: "무엇을 작업하고 있나요? 클립, 설문 또는 최신 공개물을 공유하세요...",
    winningVariantAppliedToVideo: "우승 변형이 동영상에 적용되었습니다!",
    writeAClearRejectionReasonFor: "기여자에 대한 명확한 거부 사유를 작성하세요...",
    writeAMessageOrAttachA: "먼저 메시지 작성이나 사진/동영상 첨부하세요.",
    writeFullEpisodeSynopsisKeyChapter: "전체 에피소드 시놉시스, 주요 챕터 타임스탬프, 음악 크레딧, 참조 링크 또는 @멘션 협업자 채널 작성...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id>(멱등성 키로 사용)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: API 키당 분당 최대 요청 수",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: 활성 윈도우에 남은 할당량",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: 할당량이 재설정되는 에포크 초",
    xRayCardCategory: "엑스레이 카드 카테고리",
    xRayCardEditedPublished: "엑스레이 카드가 수정 및 게시되었습니다.",
    xRayCardUpdated: "엑스레이 카드가 업데이트되었습니다.",
    xRayInfoCards: "엑스레이 정보 카드",
    xRayInfoCardsCommunitySuggestions: "엑스레이 정보 카드 및 커뮤니티 제안",
    xRayPublishStatus: "엑스레이 게시 상태",
    xRaySuggestionEditedPublished: "엑스레이 제안이 수정 및 게시되었습니다.",
    xRaySuggestions: "엑스레이 제안",
    yesItIsMadeForKids: "예, 어린이용으로 제작되었습니다",
    youCanChoose1ImageFor: "선택한 언어마다 이미지 1개를 선택하거나 이름이 다음과 같은 여러 파일을 선택할 수 있습니다 ",
    youDoNotHaveAnySeries: "아직 시리즈가 없습니다. 위에서 첫 번째 시리즈를 만드세요!",
    youDoNotHavePermissionTo: "이 동영상을 삭제할 권한이 없습니다.",
    youDoNotHavePermissionTo_2: "이 동영상을 수정할 권한이 없습니다.",
    yourAccountIsSuspendedBanned: "계정이 정지(차단)되었습니다",
    zone: "존:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " 데모 시더, 조정, 사용자 피드백 및 보안을 관리할 계정.",
    demoBadgeOnCards: "\"DEMO\" 배지 카드에 표시",
    demoBadgeShown: "\"DEMO\" 배지가 표시됩니다.",
    demoFiles: "/demo/ 파일",
    accessDeniedAdminOnly: "액세스 거부 • 관리자 전용",
    accountAppeal: "계정 이의제기",
    accountBanLifted: "계정 차단이 해제되었습니다.",
    actionReasonNoteForWarningBan: "조치 사유 메모(경고 / 차단용)...",
    active: "활성",
    actor: "행위자:",
    addHomeBanner: "홈 배너 추가",
    addShopItemVirtualCoins: "상점 아이템 추가(가상 코인)",
    adminConsole: "관리자 콘솔",
    adminPermissionRequired: "관리자 권한 필요",
    allDemoDocuments: "모든 데모 문서",
    andThe: "및",
    appealApprovedAccountContentRestored: "이의제기가 승인되어 계정/콘텐츠가 복원되었습니다.",
    appealRejected: "이의제기가 거부되었습니다.",
    approve: "승인",
    approvedByAdmin: "관리자가 승인함",
    auto: "자동",
    avatarFrame: "아바타 프레임",
    badgeEGNew: "배지(예: NEW)",
    badgeLabel: "배지 라벨",
    banAccount: "계정 차단",
    banned: "차단됨",
    bannerDeleted: "배너가 삭제되었습니다.",
    banners: "배너",
    bannersList: "배너 목록",
    browser: "브라우저:",
    coinPrice: "코인 가격",
    coinReward: "코인 보상",
    coinShopItemAdded: "코인 상점 아이템이 추가되었습니다!",
    coins: "코인",
    consumableItem: "소모성 아이템",
    cosmeticItemName: "코스메틱 아이템 이름...",
    create5FeaturedCreatorChannelsKagero: "추천 크리에이터 채널 5개(카게로 렌더웍스, 히비키 사운드크래프트, 펠라직 & 폴라, 벡터 옵틱 랩, 시네마 센자 아카이브), 원본 동영상 14개(360p–4K, 24–240 FPS), 쇼츠 12개, 선택 더빙, VTT 자막, 챕터 및 탄막을 생성합니다.",
    createSeasonalEvent: "시즌 이벤트 생성",
    daily: "일간",
    dailyCheckIn: "일간 체크인",
    danmakuStyle: "탄막 스타일",
    deleteText: "삭제",
    deleteAll: "모두 삭제",
    deleteAllDemo: "모든 데모 삭제",
    deleteAllDemoData: "모든 데모 데이터를 삭제하시겠습니까?",
    deleteDemo: "데모 삭제",
    demoChannels: "데모 채널",
    demoDataGenerationCancelled: "데모 데이터 생성이 취소되었습니다.",
    demoDataStatus: "데모 데이터 상태",
    demoSeederQuickUploadModerationFeedback: "데모 시더, 빠른 업로드, 조정, 피드백 및 보안.",
    demoVideos: "데모 동영상",
    description: "설명",
    device: "기기:",
    durationDays: "기간(일)",
    eventAccentColor: "이벤트 강조 색상",
    eventDeleted: "이벤트가 삭제되었습니다.",
    event: "이벤트:",
    evidence: "증거:",
    exampleKurotubeEpisode1Teaser: "예: 검정튜브 에피소드 1 티저",
    excluded: "제외됨.",
    expReward: "경험치 보상",
    failedToAddShopItem: "상점 아이템 추가에 실패했습니다.",
    failedToApproveAppeal: "이의제기 승인에 실패했습니다.",
    failedToApproveVideo: "동영상 승인에 실패했습니다.",
    failedToBanTargetAccount: "대상 계정 차단에 실패했습니다.",
    failedToDeleteBanner: "배너 삭제에 실패했습니다.",
    failedToDeleteDemoData: "데모 데이터 삭제에 실패했습니다.",
    failedToDeleteEvent: "이벤트 삭제에 실패했습니다.",
    failedToDeleteMission: "미션 삭제에 실패했습니다.",
    failedToDeleteReportTarget: "신고 대상 삭제에 실패했습니다.",
    failedToDeleteShopItem: "상점 아이템 삭제에 실패했습니다.",
    failedToDeleteVideo: "동영상 삭제에 실패했습니다.",
    failedToDismissReport: "신고 기각에 실패했습니다.",
    failedToHideVideo: "동영상 숨기기에 실패했습니다.",
    failedToPopulateDemoData: "데모 데이터 채우기에 실패했습니다.",
    failedToRejectAppeal: "이의제기 거부에 실패했습니다.",
    failedToSaveBanner: "배너 저장에 실패했습니다.",
    failedToSaveEvent: "이벤트 저장에 실패했습니다.",
    failedToSaveMission: "미션 저장에 실패했습니다.",
    failedToSendWarning: "경고 전송에 실패했습니다.",
    failedToUpdateBadgeSetting: "배지 설정 업데이트에 실패했습니다.",
    failedToUpdateBannerStatus: "배너 상태 업데이트에 실패했습니다.",
    failedToUpdateEventStatus: "이벤트 상태 업데이트에 실패했습니다.",
    failedToUpdateFeedbackStatus: "피드백 상태 업데이트에 실패했습니다.",
    failedToUpdateItemStatus: "아이템 상태 업데이트에 실패했습니다.",
    failedToUpdateMissionStatus: "미션 상태 업데이트에 실패했습니다.",
    failedToUpdateUserBanStatus: "사용자 차단 상태 업데이트에 실패했습니다.",
    failedToUploadVideo: "동영상 업로드에 실패했습니다.",
    featured: "추천",
    featuredContentCuratedByKurotubeAdmins: "검정튜브 관리자가 선별한 추천 콘텐츠.",
    feedback: "피드백",
    feedbackBugReportsInbox: "피드백 및 버그 신고 받은 편지함",
    feedbackScreenshotAttachment: "피드백 스크린샷 첨부파일",
    fillDemoData: "데모 데이터 채우기",
    folderWillBeDeletedYourReal: "폴더가 삭제됩니다. 실제 동영상은 안전하게 유지됩니다.",
    followChannel: "채널 팔로우",
    hide: "숨기기",
    highlightTitle: "하이라이트 제목...",
    home: "홈",
    homeBannerAdded: "홈 배너가 추가되었습니다.",
    ifEmptyAFrameIsAutomatically: "비어 있으면 동영상에서 프레임이 자동으로 캡처됩니다.",
    imageUrlOptional: "이미지 URL(선택)",
    items: "아이템",
    kuroOutfit: "검정 의상",
    kurotubeAdminPanel: "검정튜브 관리자 패널",
    limitedSeasonalEvents: "한정 시즌 이벤트",
    loadingAnalyticsSummary: "분석 요약을 불러오는 중...",
    manageMissions: "미션 관리",
    markAsShort916: "쇼츠(9:16)로 표시",
    markAsSpoilerHeavy: "스포일러 많음으로 표시",
    markDemoVideosOnTheFeed: "피드에서 데모 동영상을 표시합니다.",
    markResolved: "해결됨으로 표시",
    markReviewed: "검토됨으로 표시",
    mediaSize: "미디어 크기",
    minLevel: "최소 레벨",
    missionDeleted: "미션이 삭제되었습니다.",
    missionTitleEGWatch5: "미션 제목(예: 애니메이션 동영상 5개 시청)...",
    moderation: "조정",
    newMissionAdded: "새 미션이 추가되었습니다!",
    noAppealsSubmittedYet: "제출된 이의제기가 아직 없습니다.",
    noBannersSavedYet: "저장된 배너가 아직 없습니다.",
    noMatchingAuditLogEntriesYet: "일치하는 감사 로그 항목이 아직 없습니다.",
    noNonDemoAccountsRegisteredYet: "등록된 비데모 계정이 아직 없습니다.",
    noReportsMatchThisFilter: "이 필터와 일치하는 신고가 없습니다.",
    noSeasonalEventLinkGeneral: "시즌 이벤트 링크 없음(일반)",
    noUserFeedbackMatchesTheFilter: "필터와 일치하는 사용자 피드백이 없습니다.",
    noVideosInDatabaseYet: "데이터베이스에 동영상이 아직 없습니다.",
    oneTime: "1회성",
    openOnly: "열린 항목만",
    openReports: "열린 신고",
    or: "또는",
    originalVideoSourcesOfflineFallback: "원본 동영상 소스 및 오프라인 대체",
    password: "비밀번호:",
    pending: "대기 중",
    phase: "단계:",
    play: "재생",
    postComment: "댓글 게시",
    previewToken: "미리 보기 토큰",
    profileTheme: "프로필 테마",
    publishVideo: "동영상 게시",
    quickInitial1VideoTitleUpload: "스튜디오 단계 7 이전 빠른 초기 동영상 1개 + 제목 업로드.",
    quickUploadAdmin: "빠른 업로드(관리자)",
    readOnlyChronologicalTrailForSign: "로그인, 2FA, 세션 취소 및 속도 제한에 대한 읽기 전용 시간순 기록.",
    realAnalyticsNonDemo: "실제 분석(비데모)",
    realChannels: "실제 채널",
    realVideos: "실제 동영상",
    reject: "거부",
    rejectedByAdmin: "관리자가 거부함",
    reloadAnalytics: "분석 다시 로드",
    reportDismissed: "신고가 기각되었습니다.",
    reportsQueue: "신고 대기열",
    reviewAppeals: "이의제기 검토",
    reviewerNote: "검토자 메모...",
    role: "역할:",
    routeZonesAnime: "경로(/zones/anime)",
    route: "경로:",
    royaltyFreeVideoCatalog: "로열티 프리 동영상 카탈로그",
    safeToReRunWithoutDuplicates: "중복 없이 다시 실행해도 안전합니다. 스튜디오(7단계)에서 실제 동영상이 업로드된 후 데모 데이터를 삭제하세요.",
    saveBanner: "배너 저장",
    saveMission: "미션 저장",
    searchActionUidUsernameOrSummary: "작업, UID, 사용자 이름 또는 요약 검색...",
    seasonal: "계절",
    seasonalEventNameEGWinter: "계절 이벤트 이름(예: 겨울 리프 갈라)...",
    seasonalEventSaved: "계절 이벤트가 저장되었습니다!",
    security: "보안",
    securityAuditLogImmutable: "보안 감사 로그(변경 불가)",
    selectAVideoAndEnterA: "먼저 동영상을 선택하고 제목을 입력하세요.",
    sender: "발신자:",
    shareVideo: "동영상 공유",
    shopItemDeleted: "상점 아이템이 삭제되었습니다.",
    shortEventDescription: "짧은 이벤트 설명...",
    shortSubtitle: "짧은 자막...",
    shortVideoSummary: "짧은 동영상 요약...",
    showingUserFeedbackSubmittedFromSettings: "설정(S12-04) 및 도움말 센터에서 제출된 사용자 피드백을 표시하고 있습니다.",
    stickerPack: "스티커 팩",
    subCategory: "하위 카테고리",
    switchAccount: "계정 전환",
    tagsCommaSeparated: "태그(쉼표로 구분)",
    target: "대상",
    targetAccountBanned: "대상 계정이 차단되었습니다.",
    targetDeletedTakenDown: "대상이 삭제/내려졌습니다.",
    testAccount: "테스트 계정:",
    thisPageIsOnlyAvailableFor: "이 페이지는 다음에서만 사용할 수 있습니다 ",
    thumbnailOptional: "썸네일(선택 사항)",
    toContinue: "계속하려면:",
    toUpdateToTheLatestSeekable: "최신 탐색 가능 형식으로 업데이트합니다.",
    total: "합계",
    type: "유형",
    typeHapusDemoOrDeleteDemo: "확인하려면 HAPUS DEMO 또는 DELETE DEMO를 입력하세요.",
    unban: "차단 해제",
    until: "까지",
    uploadVideo: "동영상 업로드",
    userModeration: "사용자 관리",
    usesOfficialRoyaltyFreeHttpsStreaming: "공식 로열티 프리 HTTPS 스트리밍 소스(Wikimedia Commons, Internet Archive, 블렌더 재단, Video.js)를 사용하며, 오프라인일 때 로컬 클립으로 자동 전환됩니다.",
    videoApproved: "동영상이 승인되었습니다.",
    videoDeleted: "동영상이 삭제되었습니다.",
    videoFileMp4Webm: "동영상 파일(MP4/WebM) *",
    videoHidden: "동영상이 숨겨졌습니다.",
    videoMoodOptional: "동영상 분위기(선택 사항)",
    videoTitle: "동영상 제목 *",
    videosShorts: "동영상 및 쇼츠",
    videosList: "동영상 목록",
    views: "조회수",
    virtualCoinShop: "가상 코인 상점",
    warn: "경고",
    warningSentToUser: "사용자에게 경고가 전송되었습니다.",
    warnings: "경고:",
    watchMinutes: "시청 분",
    watchVideos: "동영상 시청",
    weekly: "주간",
    zone: "존",
  },
  accessibility: {
    poseExpressionVariants: "(자세/표정 변형)",
    aBExperimentsRequire2To: "A/B 실험에는 2~3개의 변형이 필요합니다.",
    buttonsButtonRippleEffect: "버튼(버튼 및 물결 효과):",
    closeDrawer: "서랍 닫기",
    closeDrawer_2: "서랍 닫기",
    closeReactionDuet: "반응 듀엣 닫기",
    closeVoting: "투표 닫기",
    dangerButtonClicked: "위험 버튼을 클릭했습니다!",
    ghostButtonClicked: "고스트 버튼을 클릭했습니다!",
    iconbuttonClicked: "IconButton을 클릭했습니다",
    localAccountVerificationEmailUseThe: "로컬 계정 확인 이메일입니다. 아래 토큰이나 버튼을 사용해 계속하세요.",
    maximum2TitleVariants: "제목 변형은 최대 2개까지입니다.",
    maximum3ThumbnailVariants: "썸네일 변형은 최대 3개까지입니다.",
    openAdminPanel: "관리자 패널 열기",
    openAnyVideoAndTapThe: "아무 동영상이나 열고 플레이어 아래의 학습 버튼을 눌러 자막에서 단어를 수집하세요.",
    openAnyVideoPlayerToCreate: "아무 동영상 플레이어나 열고 Markdown 타임스탬프 메모나 탐색 표시줄의 색상 북마크를 만드세요.",
    openSlideDrawerDemo: "슬라이드 서랍 데모 열기",
    openVoting: "투표 열기",
    outlineButtonClicked: "테두리 버튼을 클릭했습니다!",
    primaryButtonClicked: "기본 버튼을 클릭했습니다!",
    secondaryButtonClicked: "보조 버튼을 클릭했습니다!",
    toggle: "전환",
    toggleAllIcons: "모든 아이콘 전환",
    uploadedSintel1080pBlenderOpenMovie: "업로드됨: Sintel 1080p 블렌더 오픈 무비 리뷰!",
  },
  routes: {
    applicationError: "애플리케이션 오류",
    failedToLoadAdminPanel: "관리자 패널을 불러오지 못했습니다",
    failedToLoadChannel: "채널을 불러오지 못했습니다",
    failedToLoadCircleDetails: "서클 세부정보를 불러오지 못했습니다",
    failedToLoadClipDetails: "클립 세부정보를 불러오지 못했습니다",
    failedToLoadClips: "클립을 불러오지 못했습니다",
    failedToLoadCommunityCircles: "커뮤니티 서클을 불러오지 못했습니다",
    failedToLoadCommunityGuidelines: "커뮤니티 가이드라인을 불러오지 못했습니다",
    failedToLoadContributionsHub: "기여 허브를 불러오지 못했습니다",
    failedToLoadConversation: "대화를 불러오지 못했습니다",
    failedToLoadDataInspector: "데이터 검사기를 불러오지 못했습니다",
    failedToLoadDevMailbox: "개발자 메일함을 불러오지 못했습니다",
    failedToLoadDigitalWellbeing: "디지털 웰빙을 불러오지 못했습니다",
    failedToLoadDownloads: "다운로드를 불러오지 못했습니다",
    failedToLoadEmbedPlayer: "삽입 플레이어를 불러오지 못했습니다",
    failedToLoadFollowing: "팔로잉을 불러오지 못했습니다",
    failedToLoadHelpCenter: "도움말 센터를 불러오지 못했습니다",
    failedToLoadHelpTopic: "도움말 주제를 불러오지 못했습니다",
    failedToLoadHistory: "기록을 불러오지 못했습니다",
    failedToLoadHome: "홈을 불러오지 못했습니다",
    failedToLoadKuroReward: "검정 리워드를 불러오지 못했습니다",
    failedToLoadKuroShop: "검정 상점을 불러오지 못했습니다",
    failedToLoadKurotubeStudio: "검정튜브 스튜디오를 불러오지 못했습니다",
    failedToLoadKurowrapped: "검정랩드를 불러오지 못했습니다",
    failedToLoadLikedVideos: "좋아요한 동영상을 불러오지 못했습니다",
    failedToLoadMessages: "메시지를 불러오지 못했습니다",
    failedToLoadMyNotes: "내 메모를 불러오지 못했습니다",
    failedToLoadNotifications: "알림을 불러오지 못했습니다",
    failedToLoadOnThisDay: "오늘의 추억을 불러오지 못했습니다",
    failedToLoadPasswordRecovery: "비밀번호 복구를 불러오지 못했습니다",
    failedToLoadPasswordReset: "비밀번호 재설정을 불러오지 못했습니다",
    failedToLoadPlaylists: "재생목록을 불러오지 못했습니다",
    failedToLoadPrivacyPolicy: "개인정보처리방침을 불러오지 못했습니다",
    failedToLoadPrivateVault: "비공개 보관함을 불러오지 못했습니다",
    failedToLoadProfile: "프로필을 불러오지 못했습니다",
    failedToLoadRegistrationPage: "가입 페이지를 불러오지 못했습니다",
    failedToLoadReleaseSchedule: "출시 일정을 불러오지 못했습니다",
    failedToLoadSearchResults: "검색 결과를 불러오지 못했습니다",
    failedToLoadSeriesDetails: "시리즈 세부정보를 불러오지 못했습니다",
    failedToLoadSeriesHub: "시리즈 허브를 불러오지 못했습니다",
    failedToLoadSettings: "설정을 불러오지 못했습니다",
    failedToLoadShorts: "쇼츠를 불러오지 못했습니다",
    failedToLoadSignInPage: "로그인 페이지를 불러오지 못했습니다",
    failedToLoadSplitView: "분할 보기를 불러오지 못했습니다",
    failedToLoadStudyMode: "학습 모드를 불러오지 못했습니다",
    failedToLoadStyleGuide: "스타일 가이드를 불러오지 못했습니다",
    failedToLoadTermsOfService: "서비스 약관을 불러오지 못했습니다",
    failedToLoadTopic: "주제를 불러오지 못했습니다",
    failedToLoadVideoPlayer: "동영상 플레이어를 불러오지 못했습니다",
    failedToLoadVirtualCoinAccount: "가상 코인 계정을 불러오지 못했습니다",
    failedToLoadWatchLater: "나중에 볼 동영상을 불러오지 못했습니다",
    failedToLoadZones: "존을 불러오지 못했습니다",
    pageNotFound: "페이지를 찾을 수 없습니다",
  },
  gamification: {
    msg_1StreakShield: " (+1 연속 보호막)",
    streakFreezeActive: " (연속 동결 활성화!)",
    buy: "+ 구매",
    buyMore: "+ 더 구매",
    msg_1StreakFreezeCrystal: "+1 연속 동결 크리스탈",
    avatarFrame: "+아바타 프레임",
    msg_1DayMissed1StreakFreeze: "1일을 놓쳤습니다 — 연속 동결 1개가 오늘 자동으로 연속 기록을 보호합니다.",
    accountIsInactiveOrRestricted: "계정이 비활성화되었거나 제한되었습니다.",
    activeBoostsNone: "활성 부스트: 없음",
    activity: "활동",
    allLevels: "모든 레벨",
    alreadyCheckedInToday: "오늘 이미 출석했습니다.",
    angry: "화남",
    autoArmed: "자동 장착됨",
    avatarPreview: "아바타 미리보기",
    awesome: "멋져요!",
    badgeUnlocked: "배지 잠금 해제!",
    best: "최고",
    bonusTidalCyanFrame: "보너스: 조수 청록 프레임",
    buy_2: "구매",
    buyNow: "지금 구매",
    cancelChangeMethod: "취소 및 결제 수단 변경",
    categorySpotlight: "카테고리 스포트라이트",
    checkStatusSimulatePaymentSuccess: "상태 확인 / 결제 성공 시뮬레이션",
    checkInFailed: "출석 실패",
    checkedInToday: "오늘 출석 완료",
    claim: "수령",
    claimed: "수령 완료",
    claiming: "수령 중...",
    closeBadgeDetails: "배지 세부정보 닫기",
    closeCelebration: "축하 닫기",
    closeDialog: "대화 상자 닫기",
    closePreview: "미리보기 닫기",
    coinsDayCap: "코인/일 상한",
    common: "일반",
    completeTargetToUnlock: "잠금 해제하려면 목표를 완료하세요",
    copied: "복사됨!",
    current: "현재",
    d7Grand: "D7 • 그랜드",
    dailyCheckIn: "일일 출석",
    dailyCoinCap: "일일 코인 상한",
    date: "날짜",
    detail: "세부정보",
    downloadQr: "QR 다운로드",
    epic: "에픽",
    equip: "장착",
    equipNow: "지금 장착",
    equipped: "장착됨",
    equippedCosmeticUpdated: "장착한 꾸미기 아이템이 업데이트되었습니다!",
    excited: "신남",
    failedToClaimMission: "미션 수령 실패",
    failedToEquipItem: "아이템 장착 실패",
    failedToUpdateProfileShowcase: "프로필 쇼케이스 업데이트 실패",
    failedToUseItem: "아이템 사용 실패",
    filterMonth: "월 필터",
    fireShot: "파이어 샷",
    frame: "프레임",
    framePreview: "프레임 미리보기",
    happy: "행복",
    instantQrisAllEWallets: "즉시 QRIS(모든 전자지갑)",
    insufficientVirtualCoinsBalance: "가상 코인 잔액이 부족합니다.",
    itemIsNotAvailableInThe: "이 아이템은 상점에서 이용할 수 없습니다.",
    itemNotOwnedInInventory: "인벤토리에 소유하지 않은 아이템입니다.",
    jealous: "질투",
    kuroInteractive: "검정(인터랙티브)",
    kuroCostume: "검정 의상",
    kuroMascot: "검정 마스코트",
    kuroRewardNavigation: "검정 리워드 내비게이션",
    kuroShop: "검정 상점",
    kuroShopCategories: "검정 상점 카테고리",
    kuroShopCategoryCarousel: "검정 상점 카테고리 캐러셀",
    kyuuuTapKuroToChat: "뀨우~! 검정을 눌러 채팅하세요!",
    ledger: "원장",
    ledgerEntryDetails: "원장 항목 세부정보",
    legendary: "전설",
    levelUp: "레벨 업!",
    levels06Roadmap: "레벨 0–6 로드맵",
    limited: "한정",
    limitedEvent: "한정 이벤트",
    list: "목록",
    locked: "잠김",
    love: "사랑",
    maxLevel: "최대 레벨",
    minimize: "최소화",
    missed2DaysCheckInRestarts: "2일 이상 놓쳤습니다 — 출석이 1일차부터 다시 시작됩니다.",
    missionNotFound: "미션을 찾을 수 없습니다.",
    missionProgressHasNotReachedThe: "미션 진행도가 아직 목표에 도달하지 않았습니다.",
    missionRewardHasAlreadyBeenClaimed: "이 기간의 미션 보상이 이미 수령되었습니다.",
    mood: "기분",
    needCoins: "코인 필요",
    newPerksUnlocked: "새로운 특전이 잠금 해제되었습니다:",
    nextItem: "다음 아이템",
    noActiveMissions: "활성 미션 없음",
    noBadgesInThisCategory: "이 카테고리에 배지가 없습니다",
    noMatchingOutfitsOrItemsFound: "일치하는 의상이나 아이템이 없습니다.",
    noPublicCatalogVideosFoundYet: "아직 공개 카탈로그 동영상이 없습니다.",
    noUnlockedBadgesYet: "아직 잠금 해제된 배지가 없습니다",
    notOwned0x: "미소유(0개)",
    on: "켜짐",
    onlyAdminsCanDeleteCatalogItems: "관리자만 카탈로그 아이템을 삭제할 수 있습니다.",
    onlyAdminsCanManageSeasonalEvents: "관리자만 계절 이벤트를 관리할 수 있습니다.",
    onlyAdminsCanModifyMissions: "관리자만 미션을 수정할 수 있습니다.",
    onlyAdminsCanModifyShopItems: "관리자만 상점 아이템을 수정할 수 있습니다.",
    openKuroBuddy: "검정 버디 열기",
    outOfStockPurchaseOneFirst: "품절입니다. 먼저 검정 상점에서 하나 구매하세요.",
    owned: "소유 중",
    pet: "펫",
    pinned: "고정됨",
    pressFireShotToPreviewLive: "\"파이어 샷\"을 눌러 실시간 탄막을 미리 보세요",
    previewOnProfileCardBackdrop: "프로필 카드 배경에서 미리보기",
    previousItem: "이전 아이템",
    progress: "진행도",
    purchaseFailed: "구매 실패",
    rare: "희귀",
    readyToday: "오늘 준비 완료",
    recommend: "추천",
    removeFromShowcase: "쇼케이스에서 제거",
    rest: "휴식",
    rewardsOutfits: "보상 및 의상",
    sad: "슬픔",
    scared: "무서움",
    searchLedger: "원장 검색...",
    searchOutfitsFramesDanmakuStickers: "의상, 프레임, 탄막, 스티커 검색...",
    selectKuroMood: "검정 기분 선택:",
    serverVerified: "서버 확인됨",
    shopItemNotFound: "상점 아이템을 찾을 수 없습니다.",
    showAll: "모두 보기",
    showAllBadges: "모든 배지 보기",
    signInIsRequired: "로그인이 필요합니다.",
    signInToEarnLevel06: "로그인하고 레벨 0–6 경험치, 일일 출석 연속 기록, 미션, 일러스트 배지 34개를 받으세요.",
    signInToEquipItems: "로그인하고 아이템을 장착하세요.",
    signInToPreviewAndUnlock: "로그인하고 가상 코인으로 검정 의상, 아바타 프레임, 프로필 테마, 유틸리티 아이템을 미리 보고 잠금 해제하세요.",
    signInToTrackYourVirtual: "로그인하고 가상 코인 및 경험치 잔액을 확인하세요.",
    signInWithAnActiveAccount: "활성 계정으로 로그인해 미션을 수령하세요.",
    signInWithAnActiveAccount_2: "활성 계정으로 로그인해 일일 출석을 하세요.",
    signInWithAnActiveAccount_3: "활성 계정으로 로그인해 쇼핑하세요.",
    signInWithAnActiveAccount_4: "활성 계정으로 로그인해 유틸리티 아이템을 사용하세요.",
    sort: "정렬:",
    statusUnlocked: "상태: 잠금 해제!",
    streakFreezeCrystalWorksAutomaticallyTo: "연속 동결 크리스탈은 1일을 놓쳤을 때 자동으로 연속 기록을 보호합니다.",
    streakFreezeCrystals: "연속 동결 크리스탈",
    supportedByAllEWalletsMobile: "모든 전자지갑 및 모바일 뱅킹 지원",
    table: "표",
    tapKuroToSeeReactions: "검정을 눌러 반응을 확인하세요!",
    tapKuro: "검정을 눌러보세요!",
    tapLevel: "레벨 누르기",
    tapTakoOrPickAnExpression: "타코를 누르거나 아래에서 표정을 선택하세요!",
    theme: "테마",
    thisSeasonalEditionItemIsNo: "이 계절 한정 아이템은 더 이상 활성화되어 있지 않습니다.",
    tickle: "간지럽히기",
    timestamp: "타임스탬프",
    toggleKuroBuddyPanel: "검정 버디 패널 전환",
    totalPayment: "총 결제 금액",
    tryText: "시도",
    trySelectingAnotherMissionFilter: "다른 미션 필터를 선택해 보세요.",
    unlockThisBadgeFirstToShowcase: "먼저 이 배지를 잠금 해제해 쇼케이스에 표시하세요.",
    unlocked: "잠금 해제됨",
    upcoming: "예정",
    use: "사용",
    utilityItemNotFound: "유틸리티 아이템을 찾을 수 없습니다.",
    validFor: "유효 기간:",
    verifiedLedgerEntries: "확인된 원장 항목",
    verifyingBankIndonesiaQris: "인도네시아 은행 QRIS 확인 중...",
    viewEventMissions: "이벤트 미션 보기",
    virtualCoins: "가상 코인",
    watchVideosPostCommentsOrCheck: "동영상을 보고, 댓글을 달거나, 매일 출석해 첫 배지를 잠금 해제하세요.",
    yaaawnKuroIsTakingA5: "하아암... 검정이 5분간 낮잠을 자고 있어요... 쿨쿨",
    youAlreadyOwnThisCosmeticItem: "이미 이 꾸미기 아이템을 소유하고 있습니다.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (로컬)",
    accountCreatedPleasePersonalizeYourProfile: "계정이 생성되었습니다! 프로필을 꾸며 보세요.",
    accountEmailAddress: "계정 이메일 주소",
    accountNotFoundToComplete2fa: "2FA 확인을 완료할 계정을 찾을 수 없습니다.",
    addAnotherAccount: "다른 계정 추가",
    alreadyHaveAnAccount: "이미 계정이 있나요?",
    anErrorOccurredWhileProcessingThe: "요청을 처리하는 중 오류가 발생했습니다.",
    and: "및",
    animeFanContentCreatorOnKurotube: "검정튜브의 애니메이션 팬이자 콘텐츠 크리에이터!",
    appTheme: "앱 테마",
    appearanceLanguage: "모양 및 언어",
    available: "사용 가능",
    backToSignIn: "로그인으로 돌아가기",
    becauseKurotubeRunsOnALocal: "검정튜브가 로컬 2단계 백엔드에서 실행되므로 시뮬레이션 이메일이 다음으로 전송되었습니다 ",
    checkingAvailability: "사용 가능 여부 확인 중...",
    chooseAGoogleAccount: "Google 계정 선택",
    chooseAnActiveKurotubeAccount: "활성 검정튜브 계정 선택",
    chooseYourProfileAvatar: "프로필 아바타 선택",
    chooseYourVisualThemeAndApp: "시각 테마와 앱 언어를 선택하세요",
    closeAccountSwitcher: "계정 전환기 닫기",
    closeSignIn: "로그인 닫기",
    confirmNewPassword: "새 비밀번호 확인",
    connecting: "연결 중...",
    continue: "계속",
    continueThisAction: "이 작업 계속",
    continueToKurotubeWithOneTap: "원탭으로 검정튜브 계속하기:",
    continueWatchingAsGuest: "게스트로 계속 시청",
    continueWithThisEmail: "이 이메일로 계속",
    createAStrongNewPasswordFor: "검정튜브 계정을 위한 강력한 새 비밀번호를 만드세요",
    createKurotubeAccount: "검정튜브 계정 만들기",
    createNewAccount: "새 계정 만들기",
    creatingAccount: "계정 생성 중...",
    currentPasswordIsIncorrect: "현재 비밀번호가 올바르지 않습니다",
    darkTheme: "다크 테마",
    dateOfBirthMin13Years: "생년월일(최소 13세)",
    demoAccountsAreForInteractionSimulation: "데모 계정은 상호작용 시뮬레이션 전용이며 로그인에 사용할 수 없습니다.",
    demoAccountsCannotBeUsedTo: "데모 계정은 로그인에 사용할 수 없습니다.",
    devMailboxDevMailbox: "개발자 메일함(/dev/mailbox)",
    displayName: "표시 이름",
    emailAddress: "이메일 주소",
    emailOrUsername: "이메일 또는 사용자 이름",
    emailOrUsernameNotFound: "이메일 또는 사용자 이름을 찾을 수 없습니다",
    enterOneOfYourUnusedSingle: "사용하지 않은 일회용 복구 코드 중 하나를 입력하세요(예: ABCD-1234).",
    enterThe6DigitCodeFrom: "인증기 앱에서 6자리 코드를 입력하세요.",
    enterYourEmailOrUsername: "이메일 또는 사용자 이름을 입력하세요...",
    enterYourPassword: "비밀번호를 입력하세요...",
    enterYourRegisteredEmailToReceive: "복구 링크를 받으려면 등록된 이메일을 입력하세요",
    exampleSakuraHaruka: "예: Sakura Haruka",
    failedToResetPassword: "비밀번호 재설정 실패",
    failedToSwitchAccount: "계정 전환 실패",
    failedToSwitchProfile: "프로필 전환 실패",
    fair: "보통",
    finishEnterHome: "완료 및 홈으로 이동",
    forgotPassword: "비밀번호를 잊으셨나요?",
    forgotPassword_2: "비밀번호를 잊으셨나요?",
    googleSignInFailedPleaseTry: "Google 로그인에 실패했습니다. 다시 시도해 주세요.",
    hidePassword: "비밀번호 숨기기",
    iAgreeToKurotube: "검정튜브에 동의합니다",
    invalidAuthenticatorCode: "인증기 코드가 올바르지 않습니다.",
    invalidEmailAddressFormat: "이메일 주소 형식이 올바르지 않습니다",
    invalidOrAlreadyUsedRecoveryCode: "복구 코드가 올바르지 않거나 이미 사용되었습니다.",
    joinTheLargestCommunityOfAnime: "애니메이션 크리에이터와 시청자의 가장 큰 커뮤니티에 참여하세요",
    kidsProfile: "어린이 프로필",
    kurotubeUsersMustBeAtLeast: "검정튜브 사용자는 최소 13세 이상이어야 합니다.",
    kurotubeWillTailorVideoRecommendationsOn: "검정튜브가 홈 피드에서 동영상 추천을 맞춤 설정합니다",
    lightTheme: "라이트 테마",
    minimum8Characters: "최소 8자...",
    mustBeSignedIn: "로그인해야 합니다",
    mustBeSignedInToChange: "비밀번호를 변경하려면 로그인해야 합니다",
    mustBeSignedInToUpdate: "프로필을 업데이트하려면 로그인해야 합니다",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "새 비밀번호",
    newPasswordMustBeAtLeast: "새 비밀번호는 최소 8자 이상이어야 합니다",
    newToKurotubeCommunity: "검정튜브 커뮤니티가 처음인가요?",
    noSavedAccountsYetSignIn: "아직 저장된 계정이 없습니다. 로그인해 계정을 추가하세요.",
    openDevMailbox: "개발자 메일함 열기",
    or: "또는",
    password: "비밀번호",
    passwordConfirmationDoesNotMatch: "비밀번호 확인이 일치하지 않습니다",
    passwordMustBeAtLeast8: "비밀번호는 최소 8자 이상이어야 합니다",
    passwordResetLinkSentToDev: "비밀번호 재설정 링크가 /dev/mailbox로 전송되었습니다!",
    passwordResetTokenIsInvalidOr: "비밀번호 재설정 토큰이 올바르지 않거나 만료되었습니다.",
    passwordStrength: "비밀번호 강도:",
    passwordUpdatedPleaseSignIn: "비밀번호가 업데이트되었습니다! 로그인해 주세요.",
    pickAFavoritePresetCharacterOr: "좋아하는 기본 캐릭터를 선택하거나 직접 사진을 업로드하세요",
    pleaseEnterAValidEmailAddress: "유효한 이메일 주소를 입력해 주세요",
    pleaseEnterYourDateOfBirth: "생년월일을 입력해 주세요(연령 정책)",
    pleaseEnterYourDisplayName: "표시 이름을 입력해 주세요",
    pleaseEnterYourKurotubeAccountDetails: "검정튜브 계정 정보를 입력해 주세요.",
    pleaseEnterYourKurotubeEmailOr: "검정튜브 이메일 또는 사용자 이름을 입력해 주세요",
    pleaseEnterYourPassword: "비밀번호를 입력해 주세요",
    primaryLanguage: "기본 언어",
    profileNotFound: "프로필을 찾을 수 없습니다",
    quickSignInAsNakamaGoogle: "Nakama Google로 빠른 로그인",
    recovery: "복구",
    recoveryLinkSent: "복구 링크 전송됨!",
    registrationFailedPleaseTryAgain: "가입에 실패했습니다. 다시 시도해 주세요.",
    rememberMe: "로그인 유지",
    repeatNewPassword: "새 비밀번호 반복...",
    resetPassword: "비밀번호 재설정",
    resetTokenNotFoundPleaseCheck: "재설정 토큰을 찾을 수 없습니다. 링크를 다시 확인해 주세요.",
    savedAccounts: "저장된 계정",
    selectedAccountWasNotFound: "선택한 계정을 찾을 수 없습니다",
    showPassword: "비밀번호 표시",
    signIn: "로그인",
    signInFailedPleaseVerifyYour: "로그인에 실패했습니다. 자격 증명을 확인해 주세요.",
    signInHere: "여기서 로그인",
    signInToKurotube: "검정튜브에 로그인",
    signInWithGoogle: "Google로 로그인",
    signInWithYourKurotubeAccount: "검정튜브 계정으로 로그인해 상호작용하고, 시청 기록을 저장하고, 좋아하는 크리에이터를 응원하세요!",
    signOutOfAllAccounts: "모든 계정에서 로그아웃",
    signUp: "가입",
    signUpNow: "지금 가입",
    signedOutOfAllAccounts: "모든 계정에서 로그아웃되었습니다",
    signingIn: "로그인 중...",
    strong: "강함",
    switchAccountProfile: "계정 및 프로필 전환",
    termsOfServiceV10: "서비스 약관 v1.0",
    twoStepVerification: "2단계 인증",
    twoStepVerification2faIsRequired: "이 계정에는 2단계 인증(2FA)이 필요합니다.",
    uniqueUsername: "고유 사용자 이름",
    updating: "업데이트 중...",
    uploadCustomPhoto: "사용자 지정 사진 업로드",
    userNotFound: "사용자를 찾을 수 없습니다",
    usernameIsInvalidOrAlreadyTaken: "사용자 이름이 올바르지 않거나 이미 사용 중입니다",
    verificationFailedPleaseCheckYourCode: "확인에 실패했습니다. 코드를 확인해 주세요.",
    verificationToken: "확인 토큰",
    verificationTokenIsInvalidOrExpired: "확인 토큰이 올바르지 않거나 만료되었습니다.",
    verifySignIn: "확인 및 로그인",
    verifyUsingYourRegisteredWebauthnPasskey: "등록된 WebAuthn 패스키 또는 기기 생체 인증으로 확인하세요.",
    verifyWithPasskey: "패스키로 확인",
    verifyingPasskey: "패스키 확인 중...",
    veryStrongSecure: "매우 강함(안전)",
    veryWeak: "매우 약함",
    welcomeToKurotube: "검정튜브에 오신 것을 환영합니다!",
    whatAreYourInterests: "관심사가 무엇인가요?",
    youMustAgreeToTheKurotube: "검정튜브 서비스 약관에 동의해야 합니다.",
    yourEmailHasBeenVerifiedPlease: "이메일이 확인되었습니다! 로그인해 주세요.",
  },
  analytics: {
    activeDays: "활성 일수",
    activityIndex0100: "활동 지수(0–100)",
    additionalCountriesBreakdown: "추가 국가 분석",
    audienceAnalyticsCards: "청중 분석 카드",
    backToYourAudience: "내 청중으로 돌아가기",
    clipsCreated: "생성된 클립",
    completeBreakdown: "전체 분석",
    downloadPngCard: "PNG 카드 다운로드",
    failedToRenderKurowrappedCard: "검정랩드 카드를 렌더링하지 못했습니다.",
    favoriteChannels: "좋아하는 채널",
    hourlyViewingDensity: "시간대별 시청 밀도",
    hrs: "시간",
    index0100: "지수 0–100",
    kurowrappedCardIsReadyToShare: "검정랩드 카드를 공유할 준비가 되었습니다!",
    latestCreation: "최신 작품",
    latestRelease: "최신 출시",
    nextAudienceCard: "다음 청중 카드",
    notesSaved: "메모 저장됨",
    onThisDayMemories: "오늘의 추억",
    openFullBreakdown: "전체 분석 열기",
    peak: "최고",
    previousAudienceCard: "이전 청중 카드",
    recentActivity: "최근 활동",
    selectKurowrappedYear: "검정랩드 연도 선택",
    selected: "선택됨",
    sessionDurationDistribution: "세션 길이 분포",
    shareCard: "카드 공유",
    shares: "공유",
    swipeTapAnyCardForFull: "카드를 밀거나 눌러 전체 세부정보를 확인하세요",
    topVideosLiveStreams: "인기 동영상 및 라이브 스트림",
    topZones: "인기 존",
    totalFollowers: "총 팔로워",
    videosDays: "동영상 및 일수",
    viewCategoryDetails: "카테고리 세부정보 보기",
    viewWatchesClipsAchievementsFromThis: "이 날의 과거 시청, 클립, 업적을 확인하세요",
    watchTime: "시청 시간",
    watchTime_2: "시청 시간",
    weeklyActivityDistribution: "주간 활동 분포",
    window: "기간",
    yourAudience: "내 청중",
  },
  search: {
    allDurations: "모든 길이",
    allQualities: "모든 화질",
    allTypes: "모든 유형",
    anytime: "언제든지",
    channels: "채널",
    communityCircles: "커뮤니티 서클",
    contentChannels: "콘텐츠 및 채널",
    duration: "길이",
    episode: "에피소드",
    exploreSearchContent: "콘텐츠 탐색 및 검색",
    followers: "팔로워",
    hasSubtitlesVtt: "자막 있음(VTT)",
    highestRated: "최고 평점",
    insideVideoSubtitles: "동영상 내부(자막)",
    long10Min: "긴(10분 초과)",
    medium110Min: "중간(1–10분)",
    members: "멤버",
    mostPopular: "가장 인기",
    mostRelevant: "가장 관련성 높음",
    multiAudioDubbed: "다중 오디오 / 더빙",
    newest: "최신",
    noMatchingResults: "일치하는 결과 없음",
    quality: "화질",
    resetFilters: "필터 초기화",
    season: "시즌",
    seasons: "시즌",
    seriesSeasons: "시리즈 및 시즌",
    short1Min: "짧음(1분 미만)",
    showAllContent: "모든 콘텐츠 보기",
    sortResults: "결과 정렬",
    thisMonth: "이번 달",
    thisWeek: "이번 주",
    thisYear: "올해",
    tryDifferentKeywordsOrAdjustDuration: "다른 키워드를 시도하거나 길이, 화질, 업로드 날짜 필터를 조정하세요.",
    typeWordsOrDialogueSpokenInside: "동영상 속에서 말하는 단어나 대사를 위 검색창에 입력하면 해당 장면으로 바로 이동합니다.",
    uploadDate: "업로드 날짜",
    videoMood: "동영상 분위기",
    videos: "동영상",
    visitChannel: "채널 방문",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "활성 세션, 2FA 및 개인정보",
    allTopics: "모든 주제",
    backToHelpCenter: "도움말 센터로 돌아가기",
    clickToUploadScreenshot: "클릭해 스크린샷 업로드",
    closeTopicExplorer: "주제 탐색기 닫기",
    configurePipCaptionsDanmaku: "PiP, 자막 및 탄막 설정",
    contactUs: "문의하기",
    describeYourIssueInDetailIncluding: "문제가 발생한 시점이나 오류 메시지를 포함해 문제를 자세히 설명하세요...",
    didThisOfficialGuideHelpResolve: "이 공식 가이드가 문제 해결에 도움이 되었나요?",
    documentTableOfContents: "문서 목차",
    expandAllSteps: "모든 단계 펼치기",
    failedToSendSupportMessage: "지원 메시지 전송 실패.",
    findGuidesFor60fpsPlaybackDanmaku: "60FPS 재생, 탄막, 자막, 계정 설정, 오프라인 저장소에 대한 가이드를 찾으세요.",
    guideCategories: "가이드 카테고리",
    guideStepsCopiedToClipboard: "가이드 단계가 클립보드에 복사되었습니다.",
    guideSummary: "가이드 요약",
    guidelines: "가이드라인",
    help: "도움말",
    helpPolicySettings: "도움말 및 정책 설정",
    helpCategories: "도움말 카테고리",
    helpCenter: "도움말 센터",
    helpSettings: "도움말 설정",
    helpTopicExplorer: "도움말 주제 탐색기",
    helpTopicSearchResults: "도움말 주제 검색 결과",
    howCanWeHelp: "어떻게 도와드릴까요?",
    issueCategory: "문제 카테고리:",
    issueDescription: "문제 설명:",
    kurotubeHelpCenter: "검정튜브 도움말 센터",
    kurotubeHelpTopicExplorer: "검정튜브 도움말 주제 탐색기",
    loadingMoreTopics: "더 많은 주제 불러오는 중...",
    manageCacheResolution: "캐시 및 해상도 관리",
    maximumScreenshotSizeIs5mb: "스크린샷 최대 크기는 5MB입니다",
    noMatchingTopicsFound: "일치하는 주제를 찾을 수 없습니다",
    notHelpful: "도움이 안 됨",
    of: "/",
    officialGuide: "공식 가이드",
    officialNotesKuroteamTips: "공식 노트 및 검정팀 팁",
    officialPolicyLegalDocuments: "공식 정책 및 법적 문서",
    offlineDownloads: "오프라인 다운로드",
    openHelpTopicExplorer: "도움말 주제 탐색기 열기",
    openTopicExplorer: "주제 탐색기 열기",
    playerAudio: "플레이어 및 오디오",
    pleaseDescribeYourIssueMin8: "문제를 설명해 주세요(최소 8자)",
    pngJpgUpTo5mb: "PNG, JPG 최대 5MB",
    popular: "인기",
    popularSearches: "인기 검색어:",
    prerequisitesRequirements: "사전 조건 및 요구 사항",
    print: "인쇄",
    privacy: "개인정보",
    questionsAboutThisPolicyContactKurotube: "이 정책에 대한 질문이 있나요? 검정튜브 지원팀에 문의하세요.",
    quickJump: "빠른 이동",
    quickSelfService: "빠른 셀프 서비스",
    readGuide: "가이드 읽기",
    removeScreenshot: "스크린샷 제거",
    reportAnIssue: "문제 신고",
    screenshotAttachmentOptional: "스크린샷 첨부(선택 사항):",
    screenshotPreview: "스크린샷 미리보기",
    searchHelpTopics: "도움말 주제 검색",
    searchTopicsDanmakuSubtitlesPip: "주제 검색(탄막, 자막, PiP)...",
    selectACategoryOrSearchStep: "카테고리를 선택하거나 단계별 가이드를 검색하세요",
    sendHelpMessage: "도움말 메시지 보내기",
    sendTicketScreenshots: "티켓 및 스크린샷 보내기",
    sendingReport: "보고서 전송 중...",
    show8PopularTopics: "인기 주제 8개 보기",
    showing: "표시 중",
    stepByStepProcedure: "단계별 절차",
    stillNeedHelpSendAnIssue: "여전히 도움이 필요하신가요? 공식 검정튜브 지원팀에 문제 보고서를 보내세요.",
    supportMessageSavedTheKurotubeSupport: "지원 메시지가 저장되었습니다! 검정튜브 지원 및 관리자팀이 확인할 수 있습니다.",
    terms: "약관",
    thankYouForYourFeedback: "피드백 감사합니다!",
    thankYouForYourFeedbackOur: "피드백 감사합니다! 저희 팀이 가이드를 계속 개선하고 있습니다.",
    theHelpTopicYouAreLooking: "찾고 있는 도움말 주제가 업데이트되거나 이동되었을 수 있습니다.",
    topicNotFound: "주제를 찾을 수 없습니다",
    topics: "주제",
    topics_2: "주제",
    unableToCopyGuideRightNow: "지금 가이드를 복사할 수 없습니다.",
    viewGuide: "가이드 보기",
    yesHelpful: "네, 도움이 됨",
  },
  misc: {
    more: "...더 보기",
    clickToTestActiveStateMicro: "(활성 상태 및 미세 애니메이션을 테스트하려면 클릭)",
    noManualMeaningAdded: "(수동으로 추가된 뜻 없음)",
    you: "(나)",
    importFontsCssActive: "@import fonts.css 활성",
    msg_1ColorPaletteDesignTokens: "1. 색상 팔레트 및 디자인 토큰",
    msg_2TypographyKurofontShowcase: "2. 타이포그래피 및 검정글꼴 쇼케이스",
    msg_3TakoMascotChibiBlueOctopus: "3. 타코 마스코트(치비 파란 문어)",
    msg_4CustomSvgIconSet26: "4. 사용자 지정 SVG 아이콘 세트(26개 균일 아이콘)",
    msg_5ReusableBaseUiComponents: "5. 재사용 가능한 기본 사용자 인터페이스 구성 요소",
    msg_6DigitCodeDoesNotMatch: "6자리 코드가 일치하지 않습니다. 기기 시계가 정확한지 확인하고 다시 시도하세요.",
    accountIsRestrictedFromCreatingTime: "계정이 타임캡슐 생성이 제한되었습니다.",
    addedToPlaylist: "재생목록에 추가되었습니다!",
    additionalDetailsOptional: "추가 세부정보(선택 사항)",
    allAnimeModernColorTokensKurofont: "모든 애니메이션 모던 색상 토큰, 검정글꼴 타이포그래피, 타코 마스코트(6가지 자세), 미세 애니메이션이 있는 26개의 균일한 SVG 아이콘, 그리고 이후 단계를 위한 재사용 가능한 기본 구성 요소입니다.",
    animation: "애니메이션",
    animeVideoTitle: "애니메이션 동영상 제목",
    appLockPinMustBe4: "앱 잠금 PIN은 4~8자리여야 합니다.",
    approveSuggestion: "제안 승인",
    approved: "승인됨",
    approvedSkipSegments: "승인된 건너뛰기 구간",
    audioSyncCalibration: "오디오 동기화 보정",
    audioVolumeLevel: "오디오 볼륨 수준",
    authenticationIsRequiredForThisAction: "이 작업을 하려면 인증이 필요합니다.",
    autoCommunity: "자동 커뮤니티",
    autoSync: "자동 동기화",
    autoplayMustBeMutedMuted1: "자동 재생(음소거 필수 / muted=1)",
    autoplayNextVideo: "다음 동영상 자동 재생",
    avatarsBadgesChipsVideoCard: "아바타, 배지, 칩 및 동영상 카드:",
    backToFullEpisode: "전체 에피소드로 돌아가기",
    blockedUrl: "차단된 URL",
    browserDoesNotSupportDuetRecording: "브라우저가 듀엣 녹화를 지원하지 않습니다",
    canvas2dContextIsUnavailable: "Canvas 2D 컨텍스트를 사용할 수 없습니다",
    canvasCapturestreamIsNotSupportedIn: "이 WebView에서는 canvas.captureStream이 지원되지 않습니다",
    cardRescheduledForTomorrow1Day: "카드가 내일로 다시 예약되었습니다(1일 간격).",
    changesSavedSuccessfully: "변경 사항이 성공적으로 저장되었습니다!",
    chapterOrSkipMarkerLabelIs: "챕터 또는 건너뛰기 마커 라벨이 필요합니다.",
    chapterTitleEGMainDiscussion: "챕터 제목(예: 주요 토론)",
    checkbox: "체크박스",
    chooseOpmlXmlFile: ".opml / .xml 파일 선택",
    clear: "지우기",
    clearMailbox: "메일함 비우기",
    clipTitleIsRequired: "클립 제목이 필요합니다.",
    clipsHighlightsAreDisabledByThe: "이 동영상에서는 크리에이터가 클립 및 하이라이트를 비활성화했습니다.",
    commentsAreDisabledOnThisVideo: "이 동영상에서는 댓글이 비활성화되었습니다.",
    communityChaptersSkipMarkers: "커뮤니티 챕터 및 건너뛰기 마커",
    communityCircle: "커뮤니티 서클",
    communityContribution: "커뮤니티 기여",
    communityHighlights: "커뮤니티 하이라이트",
    communityHighlightsAreTurnedOffBy: "이 동영상에서는 크리에이터가 커뮤니티 하이라이트를 껐습니다.",
    communityTrack: "커뮤니티 트랙",
    compareTwoVideosSideBySide: "두 동영상을 나란히 비교하고 선택적으로 마스터 클럭 동기화를 사용하세요",
    configureIceStunTurn: "ICE STUN TURN 설정",
    contentCategory: "콘텐츠 카테고리",
    contentIsLoadedDirectlyFromThe: "콘텐츠는 로컬 데이터베이스에서 직접 불러옵니다. 관리자로 로그인해 동영상을 업로드하거나 데모 데이터를 시드하세요.",
    continueOpening: "계속 열기",
    continuePlayback: "재생 계속",
    continueWatchingSeries: "시리즈 계속 시청",
    contribute: "기여",
    contributeSubtitleAudioDub: "자막 / 오디오 더빙 기여",
    contributionsAreDisabledForThisVideo: "이 동영상에서는 기여가 비활성화되었습니다.",
    controlOriginal: "컨트롤(원본)",
    copyHtmlTags: "HTML 태그 복사",
    copyIframe: "Iframe 복사",
    copyJson: "JSON 복사",
    copyUrlManuallyFromTheField: "필드에서 URL을 수동으로 복사하세요.",
    createFirstClip: "첫 클립 만들기",
    createYourFavoriteMomentClipFirst: "먼저 좋아하는 순간 클립을 만들어 커뮤니티가 투표하고 하이라이트 릴을 만들 수 있게 하세요.",
    creatorCurated: "크리에이터 큐레이션",
    dataExportedToJson: "데이터가 JSON으로 내보내졌습니다",
    databaseResetToDemoData: "데이터베이스가 데모 데이터로 초기화되었습니다",
    decisionPoint: "결정 지점",
    defaultAudio: "기본 오디오",
    defaultEmbedAudioTrack: "기본 삽입 오디오 트랙",
    defaultEmbedSubtitle: "기본 삽입 자막",
    defaultMicrophone: "기본 마이크",
    describeTheContextOrTimestampOf: "문제의 맥락이나 타임스탬프를 설명하세요...",
    describeThisEpisodeOrSongLyrics: "이 에피소드나 노래 가사를 설명하세요...",
    destinationDomain: "대상 도메인",
    devMailbox: "개발자 메일함",
    disableHighlightsTab: "하이라이트 탭 비활성화",
    documentId: "문서 ID",
    documents: "문서",
    downloadQrSvg: "QR SVG 다운로드",
    dueDate: "마감일",
    dueNow: "지금 마감",
    duplicate: "복제",
    editPlaylist: "재생목록 편집",
    editVocabulary: "단어 편집",
    embedDisabledRestricted: "삽입 비활성화 / 제한됨",
    embedUrl: "삽입 URL",
    enableDefaultSubtitles: "기본 자막 활성화",
    endSec: "종료(초)",
    enterAValidPinToDisable: "앱 잠금을 비활성화하려면 유효한 PIN을 입력하세요.",
    exampleCyberSakuraEpisode01: "예: Cyber Sakura 에피소드 01...",
    exampleEnglishFansub: "예: English (Fansub)",
    experimentConfigurationSavedAndStarted: "실험 설정이 저장되고 시작되었습니다.",
    exploreRecommended: "추천 탐색",
    exported: "내보냄:",
    feedIsUnavailable: "피드를 사용할 수 없습니다.",
    feedUrl: "피드 URL",
    followYourFavoriteCreatorsSoTheir: "좋아하는 크리에이터를 팔로우하면 최신 업로드가 팔로잉 탭에 표시됩니다.",
    formInputsTextControls: "양식 입력 및 텍스트 컨트롤:",
    from: "보낸 사람:",
    gearClicked: "기어를 클릭했습니다",
    goHome: "홈으로 이동",
    heightPx: "높이(px)",
    hoverForTooltip: "툴팁을 보려면 마우스를 올려보세요",
    iceServerConfigurationPublicStunOptional: "ICE 서버 설정(공개 STUN 및 선택적 TURN)",
    iframeHtmlCode: "Iframe HTML 코드",
    importOpml20SubscriptionsWith: "OPML 2.0 구독 가져오기(미리보기 포함)",
    indexeddbIsNotSupportedInThis: "이 환경에서는 IndexedDB가 지원되지 않습니다",
    infoNotificationDisplayed: "정보 알림이 표시되었습니다!",
    interactiveDrawer: "인터랙티브 서랍",
    interactiveEventsMustHaveBetween2: "인터랙티브 이벤트는 2~4개의 선택지가 있어야 합니다.",
    internetConnectionRestored: "인터넷 연결이 복원되었습니다!",
    invalidChoice: "선택이 올바르지 않습니다.",
    invalidClipTimeRange: "클립 시간 범위가 올바르지 않습니다.",
    invalidDateTimeFormatUseYyyy: "날짜/시간 형식이 올바르지 않습니다. YYYY-MM-DDTHH:mm 형식을 사용하세요",
    invalidEventTimestamp: "이벤트 타임스탬프가 올바르지 않습니다.",
    invalidIanaTimezone: "IANA 시간대가 올바르지 않습니다.",
    invalidMoodSelection: "기분 선택이 올바르지 않습니다.",
    invalidOpmlFileOrBlockedBy: "OPML 파일이 올바르지 않거나 보안 검사에 차단되었습니다.",
    invalidSettingsValue: "설정 값이 올바르지 않습니다.",
    invalidUrlFormat: "URL 형식이 올바르지 않습니다",
    jsonCopied: "JSON이 복사되었습니다",
    kurotubeFeaturedHighlights: "검정튜브 추천 하이라이트",
    kurotubeFeedRefreshed: "검정튜브 피드가 새로고침되었습니다!",
    kurotubeMyNotesBookmarks: "검정튜브 내 메모 및 북마크",
    kurotubeNeedsCameraAndMicrophonePermission: "검정튜브는 원본 동영상과 함께 반응을 녹화하려면 카메라와 마이크 권한이 필요합니다. 녹화 버튼을 누르기 전까지 카메라는 자동으로 녹화하지 않습니다.",
    kurotubeShareLink: "검정튜브 공유 링크",
    kurotubeOriginal60fpsAnimeVideoStreaming: "검정튜브: 오리지널 60FPS 애니메이션 동영상 스트리밍",
    learning: "학습",
    leave: "나가기",
    leftPanel: "왼쪽 패널",
    less: "적게",
    lightMode: "라이트 모드",
    likedYourCommentHyperbubbleAnalogSynth: "댓글에 좋아요: \"Hyperbubble analog synth sounds amazing\"",
    link: "링크:",
    localDbRoleSimulationJsonExport: "로컬 DB, 역할 시뮬레이션 및 JSON 내보내기",
    localVerificationOrPasswordResetEmails: "로컬 확인 또는 비밀번호 재설정 이메일이 여기에 표시됩니다.",
    m: "m",
    mailboxCleared: "메일함이 비워졌습니다",
    markerAppliedDirectlyToVideo: "마커가 동영상에 직접 적용되었습니다!",
    markerApprovedMergedIntoVideo: "마커가 승인되어 동영상에 병합되었습니다!",
    masterClockSynced: "마스터 클럭: 동기화됨",
    mastered: "마스터 완료",
    meaning: "뜻",
    mediarecorderIsUnavailableInThisBrowser: "이 브라우저에서는 MediaRecorder를 사용할 수 없습니다",
    mentionedYouInACommentTakokuro: "댓글에서 당신을 언급했습니다: \"@takokuro 이 새로운 4K 50fps 프랙탈을 확인해 보세요!\"",
    micMuted: "마이크 음소거됨",
    microphonePermissionDeniedEnableRecordAudio: "마이크 권한이 거부되었습니다. 안드로이드/브라우저 설정에서 RECORD_AUDIO를 활성화하세요.",
    millisecondSyncCalibration: "밀리초 동기화 보정",
    moveHighlightDown: "하이라이트 아래로 이동",
    moveHighlightUp: "하이라이트 위로 이동",
    myNotesBookmarks: "내 메모 및 북마크",
    newPlaylistName: "새 재생목록 이름...",
    nextEp: "다음 에피소드",
    nextSlide: "다음 슬라이드",
    noDefaultSubtitle: "기본 자막 없음",
    noMatchingVocabularyFound: "일치하는 단어가 없습니다.",
    noVideoSegmentsToStitch: "이어 붙일 동영상 구간이 없습니다",
    noVideosInThisCategory: "이 카테고리에 동영상이 없습니다",
    notAuthorizedToApplyWinner: "승자를 적용할 권한이 없습니다.",
    notAuthorizedToModifyThisExperiment: "이 실험을 수정할 권한이 없습니다.",
    notAuthorizedToRollBackExperiment: "실험을 롤백할 권한이 없습니다.",
    notesExportedToJsonJson: "메모가 JSON(.json)으로 내보내졌습니다",
    notesExportedToMarkdownMd: "메모가 Markdown(.md)으로 내보내졌습니다",
    notesForCreatorOptional: "크리에이터를 위한 메모(선택 사항)",
    notification: "알림",
    now: "지금",
    oembed10EndpointResponse: "oEmbed 1.0 엔드포인트 응답",
    officialKurotubeChannel: "공식 검정튜브 채널입니다.",
    onlyAdminAccountsAreAllowedTo: "이 빠른 업로드 기능은 관리자 계정만 사용할 수 있습니다.",
    onlyScheduledTimeCapsulesCanBe: "예약된 타임캡슐만 편집할 수 있습니다.",
    onlyTheVideoCreatorCanManage: "동영상 크리에이터만 하이라이트를 관리할 수 있습니다.",
    onlyTheVideoOwnerCanCreate: "동영상 소유자만 A/B 실험을 만들 수 있습니다.",
    onlyTheVideoOwnerCanManage: "동영상 소유자만 타임라인 반응을 관리할 수 있습니다.",
    onlyTheVideoOwnerOrAdmin: "동영상 소유자 또는 관리자만 제안을 승인할 수 있습니다.",
    onlyTheVideoOwnerOrAdmin_2: "동영상 소유자 또는 관리자만 인터랙티브 이벤트를 관리할 수 있습니다.",
    oopsSomethingWentWrong: "이런! 문제가 발생했습니다",
    opml20SubscriptionImport: "OPML 2.0 구독 가져오기",
    opmlXmlContents: "OPML XML 내용",
    options: "옵션",
    originalVideo: "원본 동영상",
    pasteOpml20FileContents: "OPML 2.0 파일 내용을 여기에 붙여넣으세요(예: <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "개인 Markdown 메모 및 타임스탬프 마커가 로컬에 저장되고 검색 색인에 추가되었습니다",
    playAt: "다음에서 재생",
    playBoth: "둘 다 재생",
    playlistLinkCopied: "재생목록 링크가 복사되었습니다!",
    playlistSavedToYourLibrary: "재생목록이 내 라이브러리에 저장되었습니다",
    pleaseSelectATrackFileFirst: "먼저 트랙 파일을 선택하세요.",
    pleaseSignInFirstToReport: "콘텐츠를 신고하려면 먼저 로그인하세요.",
    previewXml: "XML 미리보기",
    previousSlide: "이전 슬라이드",
    privateFeed: "비공개 피드",
    privateOrScheduledVideosCannotBe: "비공개 또는 예약된 동영상은 삽입이나 삽입 공유를 할 수 없습니다.",
    proposeNewMarker: "새 마커 제안",
    publicFeedUrl: "공개 피드 URL",
    publicModerationApprovedContentOnly: "공개 관리 승인 콘텐츠만",
    publishReactionDuet: "반응 듀엣 게시",
    pullDownToRefreshFeed: "아래로 당겨 피드 새로고침",
    questionOrPromptTextIsRequired: "질문 또는 프롬프트 텍스트가 필요합니다.",
    reEnableHighlights: "하이라이트 다시 활성화",
    reaction: "반응",
    reactionDuetNotAllowed: "반응 듀엣이 허용되지 않습니다",
    reactionDuetPublishedWithOriginalVideo: "반응 듀엣이 원본 동영상 출처와 함께 게시되었습니다!",
    reactionDuetStudio: "반응 듀엣 스튜디오",
    reactionDuetTitle: "반응 듀엣 제목",
    reactions: "반응",
    readingRomaji: "읽기 / 로마자",
    readyToAdd: "추가할 준비 완료",
    readyToTalk: "대화할 준비 완료",
    reconnect: "다시 연결",
    reedSolomonQrCode: "Reed-Solomon QR 코드",
    refreshingVideosFromDatabase: "데이터베이스에서 동영상을 새로고침하는 중...",
    rejectSuggestion: "제안 거부",
    releaseToRefreshFeed: "놓아서 피드 새로고침",
    reportContent: "콘텐츠 신고",
    requestingCameraPermission: "카메라 권한 요청 중...",
    resetTheEntireLocalDatabaseAnd: "전체 로컬 데이터베이스를 초기화하고 데모 데이터를 다시 불러올까요?",
    restartHere: "여기서 다시 시작",
    restoreAutomaticSelection: "자동 선택 복원",
    retake: "다시 찍기",
    rightPanel: "오른쪽 패널",
    rss20Atom10: "RSS 2.0 및 Atom 1.0 피드",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom 피드는 공개 컬렉션에서만 사용할 수 있습니다",
    rtcpeerconnectionIsUnavailableInThisWebview: "이 WebView 환경에서는 RTC 피어 연결을 사용할 수 없습니다.",
    saveConfiguration: "설정 저장",
    savePlaylist: "재생목록 저장",
    saveToPlaylist: "재생목록에 저장",
    saveVocabularyFromTheVideoPlayer: "동영상 플레이어에서 단어를 저장하고, SM-2 플래시카드로 연습하고, Anki CSV 덱을 내보내세요.",
    searchLanguageEnglishIndonesia: "검색 언어(English, Indonesia, 日本語...)",
    searchMyNotes: "내 메모 검색",
    searchNoteTextBookmarkLabelsOr: "메모 텍스트, 북마크 라벨 또는 동영상 제목 검색...",
    searchWordReadingMeaning: "단어, 읽기, 뜻 검색...",
    selectADocumentToViewJson: "JSON 세부정보를 보려면 문서를 선택하세요.",
    selectAVideoToPlay: "재생할 동영상을 선택하세요",
    selectAnEmailToRead: "읽을 이메일을 선택하세요",
    selectAnOpmlFileOrPaste: "먼저 OPML 파일을 선택하거나 OPML XML 내용을 붙여넣으세요.",
    selectMicrophone: "마이크 선택",
    selectReportReason: "신고 사유 선택",
    selectRole: "역할 선택",
    shareEmbedVideo: "동영상 공유 및 삽입",
    shareLink: "링크 공유",
    sharePlaylist: "재생목록 공유",
    shareQrEmbed: "공유, QR 및 삽입",
    showAnswer: "정답 보기",
    showPlayerControls: "플레이어 컨트롤 표시",
    sideBySide: "나란히 보기",
    signInAsOwnerOrAdmin: "소유자 또는 관리자로 로그인해 제안을 검토하세요.",
    signInFirst: "먼저 로그인하세요.",
    signInForStudyMode: "학습 모드 로그인",
    signInToApplyTheExperiment: "로그인하고 실험 승자를 적용하세요.",
    signInToChooseABranch: "로그인하고 분기나 인터랙티브 퀴즈를 선택하세요.",
    signInToConfigure2faAuthenticator: "로그인하고 2FA 인증기를 설정하세요.",
    signInToConfigureVideoHighlights: "로그인하고 동영상 하이라이트를 설정하세요.",
    signInToCreateAPlaylist: "로그인하고 재생목록을 만드세요",
    signInToCreateAndPublish: "로그인하고 클립을 만들고 게시하세요.",
    signInToEditATime: "로그인하고 타임캡슐을 편집하세요.",
    signInToEnableAppLock: "로그인하고 앱 잠금을 활성화하세요.",
    signInToFollowChannels: "로그인하고 채널을 팔로우하세요.",
    signInToLikeThisVideo: "로그인하고 이 동영상에 좋아요를 누르세요.",
    signInToManageAB: "로그인하고 A/B 실험을 관리하세요.",
    signInToPostAComment: "로그인하고 댓글을 남기세요.",
    signInToReactToComments: "로그인하고 댓글에 반응하세요.",
    signInToRegisterAPasskey: "로그인하고 패스키를 등록하세요.",
    signInToRollBack: "로그인하고 롤백하세요.",
    signInToSaveToWatch: "로그인하고 나중에 볼 동영상에 저장하세요.",
    signInToScheduleATime: "로그인하고 타임캡슐을 예약하세요.",
    signInToSendDanmaku: "로그인하고 탄막을 보내세요.",
    signInToSendTimelineReactions: "로그인하고 타임라인 반응을 보내세요.",
    signInToSuggestChaptersOr: "로그인하고 챕터나 건너뛰기 마커를 제안하세요.",
    signInToUpdateExperimentStatus: "로그인하고 실험 상태를 업데이트하세요.",
    signInToVoteForThe: "로그인하고 최고의 순간에 투표하세요.",
    signInToVoteOnThis: "로그인하고 이 동영상 분위기에 투표하세요.",
    signInWithAnActiveAccount: "활성 계정으로 로그인해 반응 듀엣을 게시하세요.",
    signInWithAnActiveAccount_2: "활성 계정으로 로그인해 학습 모드 단어를 저장하세요.",
    simulatedVerificationPasswordResetEmails: "시뮬레이션된 확인 및 비밀번호 재설정 이메일",
    slider: "슬라이더",
    sm2Flashcards: "SM-2 플래시카드",
    sortVocabulary: "단어 정렬",
    speaking: "말하는 중",
    speakingReleaseToMute: "말하는 중(놓으면 음소거)",
    splitComparisonView: "분할 비교 보기",
    spoilerGuardAheadOfYourWatch: "스포일러 방지: 시청 진행도보다 앞선 내용(눌러서 표시)",
    startSec: "시작(초)",
    startAtSpecificTimeT: "특정 시간부터 시작(?t=)",
    startDuetRecording: "듀엣 녹화 시작",
    startRecommendedVideosAutomatically: "추천 동영상을 자동으로 시작",
    startSeconds: "시작 초",
    started4k60fpsPremiereWorldWildlife: "4K 60FPS 프리미어 시작: 세계 야생 동물 다큐멘터리",
    stopReviewDuet: "듀엣 중지 및 검토",
    storageFullWhileAssemblingVideoFree: "동영상을 조합하는 중 저장소가 가득 찼습니다. 로컬 공간을 비우고 다시 시도하세요.",
    studyModeStudySm2: "학습 모드(학습 및 SM-2)",
    submitContribution: "기여 제출",
    submitReport: "보고서 제출",
    submitTrackContribution: "트랙 기여 제출",
    subscribeChannel: "채널 구독",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "자막에서 수집한 단어 및 간격 반복 플래시카드",
    successToast: "성공 토스트",
    suggestChaptersSkipIntroOutroVote: "챕터를 제안하고, 인트로/아웃트로 건너뛰기를 투표하거나, 소유자로 승인하세요",
    suggestionRejected: "제안이 거부되었습니다.",
    switchTestAccount: "테스트 계정 전환",
    switchToAdminDemoAccount: "관리자 / 데모 계정으로 전환",
    tabs: "탭",
    takoMascotKawaiiModernComponents: "타코 마스코트 및 귀여운 모던 구성 요소",
    tapCardToRevealMeaningReading: "카드를 눌러 뜻, 읽기, 맥락 문장을 확인하세요",
    targetLanguage: "대상 언어",
    technicalDetails: "기술 세부정보",
    theCreatorHasDisabledCommunityContributions: "크리에이터가 이 동영상에 대한 커뮤니티 기여를 비활성화했습니다.",
    theHighlightsTabIsDisabledFor: "이 동영상에서는 하이라이트 탭이 비활성화되었습니다.",
    theOriginalCreatorDisabledReactionDuet: "원본 크리에이터가 이 동영상에 대한 반응 듀엣 권한을 비활성화했습니다.",
    theOriginalVideoCreatorDisabledReaction: "원본 동영상 크리에이터가 이 동영상에 대한 반응 듀엣 권한을 비활성화했습니다.",
    theVideoOwnerHasDisabledEmbedding: "동영상 소유자가 이 콘텐츠의 삽입을 비활성화했습니다.",
    theVotingPeriodForBestMoments: "이 동영상의 최고의 순간 투표 기간이 종료되었습니다.",
    thisDeviceBrowserDoesNotSupport: "이 기기/브라우저는 WebRTC 마이크 입력을 지원하지 않습니다.",
    thisIsAFriendlyAnimeTooltip: "이것은 친근한 애니메이션 툴팁입니다!",
    thisSideDrawerCanBeUsed: "이 사이드 서랍은 재생목록, 나중에 볼 대기열, 빠른 설정에 사용할 수 있습니다.",
    thisTotpCodeHasAlreadyBeen: "이 TOTP 코드는 이미 사용되었습니다. 다음 30초 코드를 기다리세요.",
    thisVideoIsUnavailableForEmbedding: "이 동영상은 관리 상태로 인해 삽입할 수 없습니다.",
    tied: "동점",
    timeCapsuleIsNoLongerIn: "타임캡슐이 더 이상 예약 상태가 아닙니다.",
    timeCapsuleLengthMustBe1500: "타임캡슐 길이는 1500자 이하여야 합니다.",
    timeCapsuleTextMustBe1: "타임캡슐 텍스트는 1~1500자여야 합니다.",
    timeCapsuleUnlockTimeMustBe: "타임캡슐 해제 시간은 미래여야 합니다.",
    timedOutReadingVideoMetadataOr: "동영상 메타데이터를 읽는 중 시간이 초과되었거나 파일이 손상되었습니다.",
    timelineReactionsAreDisabledByThe: "타임라인 반응은 동영상 소유자가 비활성화했습니다.",
    timingSyncNotesTranslationGlossaryOr: "타이밍 동기화 노트, 번역 용어집 또는 크레딧...",
    to: "받는 사람:",
    tokenCode: "토큰 코드",
    totpAuthenticatorIsNotActiveOn: "이 계정에서는 TOTP 인증기가 활성화되어 있지 않습니다.",
    totpCodeOrPasswordVerificationIs: "2FA를 비활성화하려면 TOTP 코드 또는 비밀번호 확인이 필요합니다.",
    trackLabel: "트랙 라벨",
    trendingTopics: "인기 주제",
    trimClipBeforePublishing: "게시하기 전에 클립 다듬기",
    tryPickingAnotherCategoryOrReset: "다른 카테고리를 선택하거나 필터를 전체로 초기화해 보세요.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (선택 사항)",
    unknownLimitedContainerMetadataInBrowser: "알 수 없음(브라우저의 제한된 컨테이너 메타데이터)",
    unlockTimeMustBeInThe: "해제 시간은 미래여야 합니다.",
    unlockingNow: "지금 해제 중",
    unmatched: "일치하지 않음",
    unrecognizedEncryptedTotpKeyFormat: "인식할 수 없는 암호화된 TOTP 키 형식입니다.",
    unsupportedPhotoFormatUsePngJpg: "지원되지 않는 사진 형식입니다. .png, .jpg, .jpeg, .heic 또는 .gif을 사용하세요.",
    unsupportedReactionEmoji: "지원되지 않는 반응 이모지입니다.",
    uploadAudioDubFileMp3Wav: "오디오 더빙 파일 업로드(.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "자막 파일 업로드(.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "녹화 중에는 헤드폰/이어폰을 사용해 원본 동영상 소리가 마이크로 다시 들어가지 않게 하세요.",
    userAvatar: "사용자 아바타",
    usesPublicStunByDefaultFor: "기본적으로 P2P용 공개 STUN을 사용합니다. 네트워크 간 엄격한 NAT 환경에서는 직접 TURN 자격 증명을 입력하세요(앱에 하드코딩하지 마세요).",
    validationGoesHere: "유효성 검사는 여기에...",
    verification: "확인",
    verifyAccount: "계정 확인",
    video: "동영상",
    videoCardClicked: "동영상 카드를 클릭했습니다!",
    videoDescriptionSynopsis: "동영상 설명 및 시놉시스",
    videoFileCouldNotBeDecoded: "브라우저 플레이어가 동영상 파일을 디코딩할 수 없었습니다.",
    videoIsUnavailableForHighlightVoting: "이 동영상은 하이라이트 투표를 할 수 없습니다.",
    videoIsUnavailableForTimeCapsules: "이 동영상은 타임캡슐을 사용할 수 없습니다.",
    videoLinkQrCode: "동영상 링크 QR 코드",
    viewAllCategories: "모든 카테고리 보기",
    viewerReactionDensityMapOnTimeline: "타임라인의 시청자 반응 밀도 지도",
    vocabulary: "단어",
    vocabularyUpdated: "단어가 업데이트되었습니다.",
    voiceRoomAccessDenied: "음성 방 접근이 거부되었습니다.",
    voteForTopMomentClipsFrom: "이 에피소드의 최고의 순간 클립에 투표해 하이라이트 릴에 표시하세요.",
    votingClosed: "투표 종료",
    votingOpen: "투표 진행 중",
    watchNow: "지금 시청",
    watchRoomVoiceChat: "시청 방 음성 채팅",
    widthPx: "너비(px)",
    word: "단어",
    youDoNotHavePermissionTo: "이 타임캡슐을 편집할 권한이 없습니다.",
    yourAccountIsRestrictedFromVoting: "계정이 투표가 제한되었습니다.",
    yourReportHasBeenSentTo: "신고가 검정튜브 관리팀에 전송되었습니다.",
    yourStoryPathMap: "내 스토리 경로 지도",
    daySun: "일",
    dayMon: "월",
    dayTue: "화",
    dayWed: "수",
    dayThu: "목",
    dayFri: "금",
    daySat: "토",
    sleepModeActiveAutoplayPaused: "취침 모드 활성화 — 자동 재생이 일시 중지되었습니다.",
    loopRecordingEmptyCors: "루프 녹화가 비어 있습니다. 동영상이 재생 중이고 CORS를 지원하는지 확인하세요.",
    noEffect: "효과 없음",
    kuroHud: "검정 HUD",
    sakuraFrame: "사쿠라 프레임",
    studioVignette: "스튜디오 비네트",
    calculating: "계산 중...",
    fileWord: "파일",
    msg_28Days: "28일",
    welcomeYourCommunity: "커뮤니티를 환영하세요",
    inviteFollowersToStartADiscussion: "바로 사용할 수 있는 스튜디오 환영 메시지를 게시해 팔로워가 토론을 시작하도록 초대하세요.",
    useTemplate: "템플릿 사용",
    pinFeaturedPost: "추천 게시물 고정",
    highlightReleaseSchedulesOrYourLatest: "커뮤니티 피드 맨 위에 출시 일정이나 최신 투표를 표시하세요.",
    managePin: "고정 관리",
    growYourCommunity: "커뮤니티 키우기",
    inviteMoreFansToJoinBy: "채널 커뮤니티 허브 링크를 공유해 더 많은 팬을 초대하세요.",
    publicCreatorOnly: "공개 - 크리에이터 전용",
    creatorOnlyPostsModeActive: "크리에이터 전용 게시물 모드 활성",
    creatorOnly: "크리에이터 전용",
    myPosts: "내 게시물",
    saveModerationSettings: "관리 설정 저장",
    promoteToModerator: "관리자로 승격",
    memberMutedFor15Minutes: "멤버가 15분간 음소거되었습니다.",
    mute15Minutes: "15분 음소거",
    notFound: "찾을 수 없음",
    noNotifications: "알림 없음",
    tapToExpand: "눌러서 펼치기",
    mentionMessageCollapsedTapToShow: "멘션(@) 메시지가 접혔습니다 - 눌러서 보기",
    kidsProfile: "+ 어린이 프로필",
    darkDefault: "다크(기본값)",
    light: "라이트",
    amoledPureBlack: "아몰레드 퓨어 블랙",
    highContrastWcagAaa: "고대비(WCAG AAA)",
    fullAnimations: "전체 애니메이션",
    reducedMotion: "모션 줄이기",
    offNoTransitions: "끔(전환 없음)",
    msg_56pxLarge: "56px(큼)",
    comfortableDefault: "편안함(기본값)",
    shortcutGuide: "단축키 \"?\" 가이드",
    smooth60fps: "부드러운 60fps",
    batterySaver: "배터리 절약",
    maxQuality: "최고 화질",
    quietHoursOff: "방해 금지 시간: 꺼짐",
    viewer: "시청자",
    incognitoOff: "시크릿 모드 꺼짐",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, 패스키, 앱 잠금 PIN 및 세션",
    preferNotToSay: "말하고 싶지 않음",
    apply: "적용",
    thatNicknameIsReservedOrDisallowed: "해당 닉네임은 예약되었거나 허용되지 않습니다.",
    saveAvatar: "아바타 저장",
    month: "월",
    standby: "대기",
    deviceSettings: "기기 설정",
    disabledAll: "모두 비활성화",
    highBetterQualityClearerImages: "높음(더 좋은 화질, 더 선명한 이미지)",
    autoRecommended: "자동(권장)",
    adjustsToGiveYouTheBest: "조건에 맞게 조정해 최상의 경험을 제공합니다",
    higherPictureQuality: "더 높은 화질",
    usesMoreData: "데이터를 더 많이 사용합니다",
    dataSaver: "데이터 절약",
    lowerPictureQuality: "더 낮은 화질",
    higherAudioQuality: "더 높은 음질",
    availableForSomeVideosWithKurotube: "일부 동영상에서 검정튜브 프리미엄과 함께 사용할 수 있습니다. 데이터를 더 많이 사용합니다.",
    usesLessData: "데이터를 덜 사용합니다",
    enableAutoPlay: "자동 재생 활성화",
    autoPlayOnWiFiData: "Wi-Fi/데이터 무료/모바일에서 자동 재생",
    default: "기본값",
    browserPictureInPictureApiIs: "브라우저의 PiP API를 사용할 수 없습니다. 대체 미니 플레이어가 계속 활성화됩니다.",
    standardMode: "표준 모드",
    autoBalanceVolumeBetweenDifferentVideos: "서로 다른 동영상 간 볼륨 자동 균형",
    highDynamicMode: "고다이내믹 모드",
    retainMoreSoundDetailsButVolume: "더 많은 사운드 세부정보를 유지하지만 볼륨이 작습니다",
    downloadVideosToSdCardNo: "동영상을 SD 카드에 다운로드(이 기기에서 이동식 SD 카드를 찾을 수 없음)",
    supporterRanksTierBadges: "서포터 랭크 및 티어 배지",
    activeViewersBuildChannelLoyaltyPoints: "활성 시청자는 검정튜브 라이브 방송 중 채널 충성도 포인트를 쌓아 상위 서포터 보드에 표시되고 채널 티어 배지를 표시합니다. 이 기능을 끄면 보드에서 랭크가 숨겨지고 티어 배지가 비활성화됩니다.",
    liveWatchExpBonus: "라이브 시청 경험치 보너스",
    yourKurotubeAccountSteadilyEarnsBonus: "검정튜브 계정은 진행 중인 라이브 스트림을 적극적으로 시청하는 동안 보너스 경험치를 꾸준히 얻습니다.",
    liveGiftStickerHighlights: "라이브 선물 및 스티커 하이라이트",
    animatedStickerMilestonesAndKurocoinSupport: "방송 중 보낸 애니메이션 스티커 마일스톤과 검정코인 지원 선물이 스트림 채팅 피드에서 강조 표시로 나타납니다.",
    copyDiagnosticInfo: "진단 정보 복사",
    submitFeedback: "피드백 제출",
    notYetCertified: "아직 인증되지 않음",
    msg_15Minutes: "15분",
    msg_30Minutes: "30분",
    msg_60Minutes: "60분",
    msg_120Minutes: "120분",
    postUnpinned: "게시물 고정이 해제되었습니다.",
    readMore: "...더 읽어보기",
    postPublishedSuccessfully: "게시물이 성공적으로 게시되었습니다!",
    showSceneStrip: "장면 스트립 표시",
    controlA: "컨트롤(A)",
    variantB: "변형 B",
    variantC: "변형 C",
    aBExperimentDraftSaved: "A/B 실험 초안이 저장되었습니다.",
    addVariantC: "+ 변형 C 추가",
    optionAExploreNorthCorridor: "옵션 A - 북쪽 복도 탐험",
    optionBReturnToMainDeck: "옵션 B - 메인 데크로 돌아가기",
    startingPreFlightQa: "출발 전 품질 검사 시작 중...",
    startPreFlightQa: "출발 전 품질 검사 시작",
    allChecksPassedWithNoWarnings: "모든 검사를 경고 없이 통과했습니다",
    requiresAudioDecodeVideoMetadata: "오디오 디코딩 + 동영상 메타데이터 필요",
    totalViews: "총 조회수",
    avgWatchTime: "평균 시청 시간",
    interactionsReactions: "상호작용 및 반응",
    channelFollowers: "채널 팔로워",
    trafficSources: "트래픽 소스",
    viewerDevices: "시청자 기기",
    estimatedRegionCountryLocale: "예상 지역 / 국가(로캘)",
    submitAppealRequest: "이의 제기 요청 제출",
    showMore: "더 보기",
    anyoneCanSearchForAndView: "누구나 검색하고 볼 수 있음",
    anyoneWithTheLinkCanView: "링크가 있는 누구나 볼 수 있음",
    onlyYouAndPeopleYouChoose: "나와 내가 선택한 사람만 볼 수 있음",
    pickADateAndTimeTo: "동영상을 공개하거나 프리미어로 만들 날짜와 시간을 선택하세요",
    private: "비공개",
    createAdd: "만들기 및 추가",
    webhookPaused: "웹훅이 일시 중지되었습니다.",
    deliveryAttemptedAndLoggedCheckEndpoint: "전달이 시도되고 기록되었습니다(상태가 재시도 중이면 엔드포인트 CORS/서버를 확인하세요).",
    usageTester: "사용량 및 테스터",
    documentation: "문서",
    neverUsed: "사용한 적 없음",
    enable: "활성화",
    sendRequest: "요청 보내기",
    localAudioReady: "로컬 오디오 준비 완료",
    cameraUnavailable: "카메라 사용 불가",
    less_2: "적게",
    notMadeForKids: "어린이용이 아님",
    practiceMode: "연습 모드",
    holdRiskyChatMessagesForReview: "위험한 채팅 메시지를 검토를 위해 보류",
    showTopFansLeaderboardDuringLive: "라이브 중 상위 팬 리더보드 표시",
    grantWatchTimeExpToViewers: "시청자에게 시청 시간 경험치 부여",
    showLiveMilestoneCelebrations: "라이브 마일스톤 축하 표시",
    permissionRequired: "권한 필요",
    reviewContributions: "기여 검토",
    commentsDanmaku: "댓글 및 탄막",
    communityPosts: "커뮤니티 게시물",
    hideComment: "댓글 숨기기",
    hideDanmaku: "탄막 숨기기",
    attachImageOptional: "이미지 첨부(선택 사항)",
    shortsVideo: "쇼츠 동영상",
    manageContent: "콘텐츠 관리",
    retentionViewsPerformance: "유지율, 조회수 및 성과",
    uploadQueue: "업로드 대기열",
    chunkedMultiPartUploads: "청크 및 다중 파트 업로드",
    premiereSchedule: "프리미어 일정",
    configureCountdownWaitingRoom: "카운트다운 및 대기실 설정",
    statusAppeals: "상태 및 이의 제기",
    policyAccountReviews: "정책 및 계정 검토",
    deviceAudio: "기기 오디오",
    addSound: "소리 추가",
    startShortsRecording: "쇼츠 녹화 시작",
    heldWiFiOnlyUploadIs: "보류됨(Wi-Fi 전용 업로드가 데이터 절약 설정에서 활성화됨)",
    auto169HdRatioDetection: "자동(16:9 HD / 비율 감지)",
    selectVideosToUpload: "업로드할 동영상 선택",
    recommendedForRegularVideosAutoShorts: "일반 동영상 및 자동 쇼츠에 권장",
    publishedDirectlyToTheKurotubeShorts: "검정튜브 쇼츠 피드에 직접 게시됨",
    groupSequentialEpisodesP1P2Etc: "연속 에피소드 그룹화(P1, P2 등)",
    watchRelatedEpisode: "관련 에피소드 시청",
    aiDisclosure: "AI 공개",
    tags: "태그",
    includesPaidPromotion: "유료 프로모션 포함",
    uploadSubtitlesOrAutoGenerate: "자막 업로드 또는 자동 생성",
    manageMultiLanguageDubbing: "다국어 더빙 관리",
    manageVideoVersions: "동영상 버전 관리",
    thumbnailsPerLanguage: "언어별 썸네일",
    manageVideoChapters: "동영상 챕터 관리",
    passedAllPreFlightQaChecks: "모든 출발 전 품질 검사 검사를 통과했습니다",
    xRayCardAdded: "엑스레이 카드가 추가되었습니다.",
    addNewXRayCard: "새 엑스레이 카드 추가",
    addXRayCard: "엑스레이 카드 추가",
    suggestionSubmittedForCommunityVotingOwner: "제안이 커뮤니티 투표 및 소유자 승인을 위해 제출되었습니다.",
    labelEGAnimeIntroEnd: "라벨(예: 애니메이션 인트로 / 엔딩 크레딧)",
    pending: "대기 중",
    removedFromPlaylist: "재생목록에서 제거됨",
    linkQr: "링크 및 QR",
    embed: "삽입",
    signInToSaveStudyVocabulary: "로그인하고 학습 단어를 저장하세요.",
    captureVocabularyLoopLine: "단어 수집 및 라인 반복",
    saveVocabularyStudyMode: "단어 저장(학습 모드)",
    moment: "순간",
    closeVocabularyForm: "단어 양식 닫기",
    loopThisLine: "이 라인 반복",
    repeatSegment: "구간 반복",
    loopActive: "반복 활성",
    loopLine: "라인 반복",
    tapAWordFromTheActive: "활성 자막에서 단어를 누르거나 직접 편집하세요:",
    wordPhrase: "단어 / 구",
    eGNakama: "예: ありがとう / nakama...",
    readingOptional: "읽기(선택 사항)",
    eGArigatou: "예: arigatou",
    meaningTranslation: "뜻 / 번역",
    eGThankYou: "예: Thank you",
    additionalNotesOptional: "추가 메모(선택 사항)",
    usageContextOrGrammarNotes: "사용 맥락이나 문법 메모...",
    openStudy: "/study 열기",
    saveToFlashcards: "플래시카드에 저장",
    signInToUseWatchLater: "로그인하고 나중에 볼 동영상을 사용하세요",
    videoLinkCopiedToClipboard: "동영상 링크가 클립보드에 복사되었습니다!",
    unableToCopyLink: "링크를 복사할 수 없습니다",
    videoHiddenFromYourRecommendations: "동영상이 내 추천에서 숨겨졌습니다",
    reportVideo: "동영상 신고",
    study: "학습",
    joinVoice: "음성 참여",
    holdPttOrVKey: "PTT(또는 V 키)를 길게 누르기",
    micActive: "마이크 활성",
    listen: "듣기",
    copyOrderNo: "주문 번호 복사",
    demoBadgeHidden: "\"DEMO\" 배지가 숨겨졌습니다.",
    startingDemoDataGeneration: "데모 데이터 생성 시작 중...",
    seeder: "시더",
    gamification: "게임화",
    allStatuses: "모든 상태",
    video_2: "동영상",
    removedVideo: "제거된 동영상",
    accountBanned: "계정이 차단되었습니다.",
    info: "정보",
    warning: "경고",
    thankYouForSupportingThisWeek: "이번 주 특별 에피소드 출시를 응원해 주셔서 감사합니다! 동영상 및 쇼츠 탭에서 비하인드 클립을 계속 확인해 주세요.",
    msg_2HoursAgo: "2시간 전",
    openAnimationCollection1BigBuck: "애니메이션 컬렉션 #1 열기 - Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "애니메이션 컬렉션 #2 열기 - Sintel 4K 판타지",
    openAnimationCollection3CaminandesLlamigos: "애니메이션 컬렉션 #3 열기 - Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "애니메이션 컬렉션 #4 열기 - Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS 빠른 모션 세로 테스트 - 높은 프레임 정밀도",
    msg_482k: "48.2천",
    msg_120FpsExtremeActionSlowMotion: "120 FPS 극한 액션 - 슬로모션 선명도",
    msg_317k: "31.7천",
    msg_3DaysAgo: "3일 전",
    verticalOceanWavesHdTropicalScenery: "세로 바다 파도 - HD 열대 풍경",
    msg_194k: "19.4천",
    msg_6DaysAgo: "6일 전",
    polls: "투표",
    writeAPostOrDiscussionFor: "이 채널에 대한 게시물이나 토론을 작성하세요...",
    joinCircle: "서클 가입",
    sendAMessageToTheChat: "채팅방에 메시지를 보내세요...",
    joinCircleToSendMessages: "메시지를 보내려면 서클에 가입하세요",
    rsvpConfirmed: "RSVP가 확인되었습니다!",
    watchPartyReminderEnabled: "시청 파티 알림이 활성화되었습니다!",
    wiFiCellular: "Wi-Fi 및 셀룰러",
    popularTopics: "인기 주제",
    yourFeedbackHasBeenNotedTo: "가이드 개선을 위해 피드백이 기록되었습니다.",
    copySteps: "단계 복사",
    collapseAllSteps: "모든 단계 접기",
    kurowrappedCardDownloaded: "검정랩드 카드가 다운로드되었습니다!",
    memoryCardDownloaded: "메모리 카드가 다운로드되었습니다.",
    clips: "클립",
    badges: "배지",
    tapArrowsToBrowseOtherDates: "화살표를 눌러 다른 날짜를 탐색하세요",
    allActive: "모두 활성",
    archive: "보관",
    personal: "개인",
    directChat: "다이렉트 채팅",
    unarchived: "보관 해제됨.",
    notes: "메모",
    note: "메모",
    importantPriority: "중요 및 우선순위",
    readyToPreview: "미리보기 준비 완료",
    buildDigest: "다이제스트 만들기",
    newVideoAlertsFromChannelsYou: "팔로우하는 채널의 새 동영상 알림, 댓글 답글, 상호작용이 여기에 실시간으로 표시됩니다.",
    setPriority: "우선순위 설정",
    markAsRead: "읽음으로 표시",
    markChannelPriority: "채널 우선순위 표시",
    unlockPrivateVault: "비공개 보관함 해제",
    offItemsRemainInThisVault: "끔: 아이템은 이 보관함 목록에 남아 있지만 메인 피드에서 계속 보입니다.",
    vaultQuickHideDisabled: "보관함 빠른 숨기기 비활성화됨",
    wellbeing: "웰빙",
    lockedByAppLockPin: "앱 잠금 PIN으로 잠김",
    playVideo: "동영상 재생",
    pauseShort: "쇼츠 일시 중지",
    youGuest: "나(게스트)",
    noShortsVideos916Yet: "쇼츠 동영상(9:16)이 아직 없습니다",
    resetFiltersToGetBackTo: "필터를 초기화해 모든 검정튜브 쇼츠를 다시 즐기세요.",
    sendFeedback: "피드백 보내기",
    masterClockFree: "마스터 클럭: 자유",
    content: "콘텐츠",
    premiere: "프리미어",
    appeals: "이의 제기",
    allDueCardsCompleted: "모든 마감 카드 완료!",
    theSm2AlgorithmHasScheduled: "SM-2 알고리즘은 숙련도를 기준으로 다음 복습 세션을 예약했습니다.",
    again: "다시",
    msg_1Day: "1일",
    hard: "어려움",
    good: "좋음",
    easy: "쉬움",
    msg_1TokensColors: "1. 토큰 및 색상",
    msg_2TypographyKurofont: "2. 타이포그래피(검정글꼴)",
    msg_3TakoMascot6Poses: "3. 타코 마스코트(6가지 자세)",
    msg_426SvgIconSet: "4. 26개 SVG 아이콘 세트",
    msg_5BaseUiComponents: "5. 기본 사용자 인터페이스 구성 요소",
    darkMode: "다크 모드",
    sensorReady: "센서 준비 완료",
    network: "네트워크",
    power: "전원",
    bedtimeModeActiveNow: "취침 모드가 지금 활성화되었습니다",
    enableBedtimeModeNowTestUi: "취침 모드 지금 활성화(사용자 인터페이스 어둡게 테스트)",
    kidsProfileAvailable: "어린이 프로필 사용 가능",
    sendRecoveryLink: "복구 링크 보내기",
    saveNewPassword: "새 비밀번호 저장",
    passwordReset: "비밀번호 재설정",
    localAccountPasswordResetRequestClick: "로컬 계정 비밀번호 재설정 요청입니다. 아래 버튼을 클릭해 비밀번호를 재설정하세요.",
    experimentConfigurationSaved: "실험 설정이 저장되었습니다.",
    videoTitleAndThumbnailRestoredTo: "동영상 제목과 썸네일이 실험 전 기준 상태로 복원되었습니다.",
    newTrackContributionPendingReview: "새 트랙 기여 검토 대기 중",
    trackContributionRejected: "트랙 기여가 거부되었습니다",
    trackContributionApproved50Exp: "트랙 기여 승인됨! (+50 경험치)",
    channelNotFound: "채널을 찾을 수 없습니다.",
    privateOrUnlistedPlaylistsAreNot: "비공개 또는 미등록 재생목록은 공개 피드를 통해 노출되지 않습니다.",
    kurotubePlaylist: "검정튜브 재생목록",
    channelNotFoundInLocalKurotube: "로컬 검정튜브 디렉토리에서 채널을 찾을 수 없습니다.",
    alreadySubscribed: "이미 구독했습니다.",
    signInToImportOpmlSubscriptions: "로그인하고 OPML 구독을 가져오세요.",
    simulatedTemporaryFailureWhileWritingSubscription: "구독을 작성하는 중 시뮬레이션된 일시적 오류가 발생했습니다.",
    channelIsNoLongerAvailable: "채널을 더 이상 사용할 수 없습니다.",
    failedToSubscribeToThisChannel: "이 채널 구독에 실패했습니다.",
    dailyCheckIn: "일일 출석",
    missionRewardClaim: "미션 보상 수령",
    highlightVote: "하이라이트 투표",
    msg_127001Local2fa: "127.0.0.1 (로컬 + 2FA)",
    verifyYourKurotubeAccount: "검정튜브 계정 확인",
    ifTheEmailIsRegisteredA: "이메일이 등록되어 있으면 받은편지함으로 재설정 링크가 전송되었습니다(/dev/mailbox 확인).",
    resetYourKurotubePassword: "검정튜브 비밀번호 재설정",
    passwordResetLinkHasBeenSent: "비밀번호 재설정 링크가 /dev/mailbox로 전송되었습니다!",
    autoSummaryHighQualityAnimeAnd: "자동 요약: 검정튜브가 제공하는 고품질 애니메이션 및 게임 콘텐츠입니다.",
    usernameMustBe330Characters: "사용자 이름은 3-30자여야 합니다(소문자, 숫자, _, ., -)",
    invalidEmailFormat: "이메일 형식이 올바르지 않습니다",
    videoTitleCannotBeEmpty: "동영상 제목은 비워 둘 수 없습니다",
    videoTitleMax100Characters: "동영상 제목은 최대 100자입니다",
    commentCannotBeEmpty: "댓글은 비워 둘 수 없습니다",
    commentMax2000Characters: "댓글은 최대 2,000자입니다",
    clipTitleIsRequired_2: "클립 제목이 필요합니다",
    clipDurationMustBeBetween5: "클립 길이는 5~60초여야 합니다",
    seriesTitleIsRequired: "시리즈 제목이 필요합니다",
    seasonTitleIsRequired: "시즌 제목이 필요합니다",
    episodeTitleAndVideoReferenceAre: "에피소드 제목과 동영상 참조가 필요합니다",
    invalidWatchlistStatus: "시청 목록 상태가 올바르지 않습니다",
    seriesRatingMustBeBetween1: "시리즈 평점은 1~10 사이여야 합니다",
    releaseScheduleMustHaveATitle: "출시 일정에는 제목과 유효한 UTC ISO 시간이 있어야 합니다",
    subtitleAudioContributionDataIsIncomplete: "자막/오디오 기여 데이터가 불완전합니다",
    contributionRequestMustIncludeVideoType: "기여 요청에는 동영상, 유형, 언어가 포함되어야 합니다",
    interactiveEventMustHaveAPrompt: "인터랙티브 이벤트에는 프롬프트와 2-4개의 선택지가 있어야 합니다",
    invalidTimelineReactionEmojiOrTimestamp: "타임라인 반응 이모지나 타임스탬프가 올바르지 않습니다",
    securityAuditLogRequiresUidAction: "보안 감사 로그에는 uid, 작업, 요약이 필요합니다.",
    sensitiveDataCannotBeStoredIn: "민감한 데이터는 감사 로그에 저장할 수 없습니다.",
    mfaCredentialsRequireOwnerUid: "MFA 자격 증명에는 소유자 uid가 필요합니다.",
    mfaSecretsPinsOrRecoveryCodes: "MFA 시크릿, PIN 또는 복구 코드는 일반 텍스트로 저장해서는 안 됩니다.",
    invalidSpoilerProgress: "스포일러 진행도가 올바르지 않습니다.",
    xRayCardRequiresVideoidAnd: "엑스레이 카드에는 videoId와 제목이 필요합니다.",
    xRayCardTimeRangeMust: "엑스레이 카드 시간 범위는 0 <= startSec < endSec를 만족해야 합니다.",
    xRaySuggestionRequiresATitle: "엑스레이 제안에는 제목이 필요합니다.",
    invalidXRaySuggestionCategory: "엑스레이 제안 카테고리가 올바르지 않습니다.",
    invalidXRaySuggestionTimeRange: "엑스레이 제안 시간 범위가 올바르지 않습니다.",
    vocabularyEntryRequiresAWordAnd: "단어 항목에는 단어와 동영상 참조가 필요합니다.",
    invalidVocabularyTimestamp: "단어 타임스탬프가 올바르지 않습니다.",
    sm2StudyCardMustLink: "SM-2 학습 카드는 단어 항목에 연결되어야 합니다.",
    sm2EaseFactorMinimumIs: "SM-2 난이도 계수 최소값은 1.3입니다.",
    invalidSm2Interval: "SM-2 간격이 올바르지 않습니다.",
    invalidPrivateVaultStructure: "비공개 보관함 구조가 올바르지 않습니다.",
    timeCapsuleRequiresVideoAuthorUnlock: "타임캡슐에는 동영상, 작성자, 해제 시간, 시간대가 필요합니다.",
    timeCapsuleContentMustBe1: "타임캡슐 내용은 1~1500자여야 합니다.",
    invalidTimeCapsuleUnlockTimeFormat: "타임캡슐 해제 시간 형식이 올바르지 않습니다.",
    invalidWatchRoomVoiceParticipantData: "시청 방 음성 참가자 데이터가 올바르지 않습니다.",
    incompleteWebrtcSignal: "WebRTC 신호가 불완전합니다.",
    aBExperimentRequiresAtLeast: "A/B 실험에는 최소 2개의 변형과 동영상 참조가 필요합니다.",
    maximum3ThumbnailVariantsAnd2: "A/B 실험당 썸네일 변형은 최대 3개, 제목 변형은 최대 2개까지입니다.",
    invalidABExperimentTelemetry: "A/B 실험 원격 측정 데이터가 올바르지 않습니다.",
    invalidABEventType: "A/B 이벤트 유형이 올바르지 않습니다.",
    invalidCommunityHighlightVote: "커뮤니티 하이라이트 투표가 올바르지 않습니다.",
    invalidVideoHighlightConfiguration: "동영상 하이라이트 설정이 올바르지 않습니다.",
    invalidHighlightMode: "하이라이트 모드가 올바르지 않습니다.",
    invalidPreFlightQaReport: "출발 전 품질 검사 보고서가 올바르지 않습니다.",
    settingsDocumentRequiresUidAndGroupid: "설정 문서에는 uid와 groupId가 필요합니다.",
    unsupportedSettingsSchemaVersion: "지원되지 않는 설정 스키마 버전입니다.",
    feedbackCategoryIsRequired: "피드백 카테고리가 필요합니다.",
    feedbackMessageMustBeBetween5: "피드백 메시지는 5~4000자여야 합니다.",
    kurotubeSecurity: "검정튜브 보안",
    newDeviceLoginDetected: "새 기기 로그인 감지됨",
    totp2faAuthenticatorEnabledOnAccount: "계정에 TOTP 2FA 인증기가 활성화되었습니다.",
    totp2faAuthenticatorDisabled: "TOTP 2FA 인증기가 비활성화되었습니다.",
    totpChallengeVerifiedSuccessfully: "TOTP 챌린지가 성공적으로 확인되었습니다.",
    msg_10NewSingleUseRecoveryCodes: "10개의 새로운 일회용 복구 코드가 생성되었습니다.",
    invalidOrAlreadyUsedRecoveryCode: "복구 코드가 올바르지 않거나 이미 사용되었습니다.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn 패스키 확인에 성공했습니다.",
    passkeyRemovedFromAccount: "패스키가 계정에서 제거되었습니다.",
    appLockDisabled: "앱 잠금이 비활성화되었습니다.",
    appLockUnlockedWithPin: "앱 잠금이 PIN으로 해제되었습니다.",
    appLockPinAttemptFailed: "앱 잠금 PIN 시도가 실패했습니다.",
    directMessage: "다이렉트 메시지",
    image: "[이미지]",
    messageDeleted: "메시지가 삭제되었습니다",
    dynamicsPost: "다이내믹스 게시물",
    postComment: "게시물 댓글",
    casualHangoutForCircleMembers: "서클 멤버를 위한 가벼운 모임",
    episodeTheoriesLoreRecommendations: "에피소드 이론, 설정 및 추천",
    yourCircleMembershipRequestHasBeen: "서클 멤버십 요청이 수락되었습니다.",
    circleRoomMessage: "서클 방 메시지",
    messageDeletedByModerator: "메시지가 관리자에 의해 삭제되었습니다",
    messageRemovedByModerator: "메시지가 관리자에 의해 제거되었습니다",
    kurotubeModeration: "검정튜브 관리",
    accountWarning: "계정 경고",
    accountSuspended: "계정 정지됨",
    kurotubeAppealsTeam: "검정튜브 이의 제기 팀",
    appealRejected: "이의 제기가 거부되었습니다",
    timeCapsule: "타임캡슐",
    timeCapsuleUnlocked: "타임캡슐 해제됨",
    videoWasRemovedOrHiddenBy: "동영상이 캡슐 해제 전에 관리 조치로 제거되거나 숨겨졌습니다.",
    videoCommentsWereDisabledByThe: "동영상의 댓글이 해제 시간이 되었을 때 크리에이터에 의해 비활성화되었습니다.",
    timelineReactions: "타임라인 반응",
    directMessage_2: "다이렉트 메시지",
    videoReaction: "동영상 반응",
    videoComment: "동영상 댓글",
    commentReaction: "댓글 반응",
    videosSavedToWatchLater: "동영상이 나중에 볼 동영상에 저장되었습니다.",
    signInToJoinWatchRoom: "로그인하고 시청 방 음성 채팅에 참여하세요.",
    yourAccountIsRestrictedFromAccessing: "계정이 음성 채팅 접근이 제한되었습니다.",
    thisPrivateCircleWatchPartyRoom: "이 비공개 서클 시청 파티 방은 서클 멤버만 접근할 수 있습니다.",
    approvedByOwner: "소유자가 승인했습니다.",
    xmlDocumentsWithExternalDoctypeEntity: "외부 DOCTYPE/ENTITY가 있는 XML 문서는 보안상 거부됩니다(XXE 방지).",
    unsafeXmlurl: "안전하지 않은 xmlUrl입니다.",
    unsafeHtmlurl: "안전하지 않은 htmlUrl입니다.",
    unrecognizedFileFormatUseAValid: "인식할 수 없는 파일 형식입니다. 유효한 JSON 또는 OPML 파일을 사용하세요.",
  },
};
