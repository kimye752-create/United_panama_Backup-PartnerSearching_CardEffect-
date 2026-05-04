/**
 * Phase3 카드·모달 공통 테마 — Top5(골드) / 6~10위(실버) / 그 외(중립)
 * Phase3PartnerCard / Phase3DetailModal 공통 사용.
 */

export interface Phase3CardPalette {
  bg: string;
  border: string;
  badgeBg: string;
  badgeText: string;
  mainText: string;
  subText: string;
  bodyText: string;
  gaugeBg: string;
  gaugeFill: string;
  divider: string;
}

export const GOLD_PALETTE: Phase3CardPalette = {
  bg: "#FAEEDA",
  border: "#EF9F27",
  badgeBg: "#BA7517",
  badgeText: "#FAEEDA",
  mainText: "#000000",
  subText: "#854F0B",
  bodyText: "#633806",
  gaugeBg: "rgba(132, 79, 11, 0.2)",
  gaugeFill: "#BA7517",
  divider: "rgba(132, 79, 11, 0.3)",
} as const;

export const SILVER_PALETTE: Phase3CardPalette = {
  bg: "#EDEAE0",
  border: "#7D7B74",
  badgeBg: "#3A3936",
  badgeText: "#F5F2EA",
  mainText: "#000000",
  subText: "#54524E",
  bodyText: "#6B6964",
  gaugeBg: "rgba(60, 58, 54, 0.15)",
  gaugeFill: "#3A3936",
  divider: "rgba(60, 58, 54, 0.3)",
} as const;

export interface Phase3ModalTheme {
  bodyBg: string;
  headerBg: string;
  border: string;
  shadow: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  accent: string;
}

export const TOP5_MODAL_THEME: Omit<Phase3ModalTheme, "badge"> = {
  bodyBg: "#FFFFFF",
  headerBg: "#FAEEDA",
  border: "#BA7517",
  shadow: "0 20px 60px rgba(186, 117, 23, 0.25)",
  badgeBg: "#BA7517",
  badgeText: "#FAEEDA",
  accent: "#412402",
} as const;

export const RANK_MODAL_THEME: Omit<Phase3ModalTheme, "badge"> = {
  bodyBg: "#FFFFFF",
  headerBg: "#D3D1C7",
  border: "#5F5E5A",
  shadow: "0 20px 60px rgba(44, 44, 42, 0.25)",
  badgeBg: "#2C2C2A",
  badgeText: "#F1EFE8",
  accent: "#2C2C2A",
} as const;

export const NEUTRAL_MODAL_THEME: Omit<Phase3ModalTheme, "badge"> = {
  bodyBg: "#FFFFFF",
  headerBg: "#F8FAFC",
  border: "#CBD5E1",
  shadow: "0 20px 60px rgba(15, 23, 42, 0.15)",
  badgeBg: "#64748B",
  badgeText: "#FFFFFF",
  accent: "#475569",
} as const;

/** 카드용 팔레트 — Top5는 골드, 6~10위는 실버. 그 외는 실버 폴백. */
export function pickCardPalette(currentRank: number): Phase3CardPalette {
  return currentRank > 0 && currentRank <= 5 ? GOLD_PALETTE : SILVER_PALETTE;
}

/** 모달용 테마 — Top5 골드, 6~10위 실버, 그 외 중립 */
export function pickModalTheme(currentRank: number): Phase3ModalTheme {
  if (currentRank > 0 && currentRank <= 5) {
    return { ...TOP5_MODAL_THEME, badge: "🏅 TOP5" };
  }
  if (currentRank > 0 && currentRank <= 10) {
    return { ...RANK_MODAL_THEME, badge: `🥈 #${String(currentRank)}` };
  }
  return { ...NEUTRAL_MODAL_THEME, badge: `#${String(currentRank)}` };
}
