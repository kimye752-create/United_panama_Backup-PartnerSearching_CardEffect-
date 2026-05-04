"use client";

import { motion } from "framer-motion";
import { Fragment, useState } from "react";

import { pickCardPalette } from "@/src/lib/phase3/card-theme";
import type { PartnerWithDynamicPsi } from "@/src/lib/phase3/psi-calculator";
import { getPartnerWebsiteHref } from "@/src/lib/phase3/website-url";
import { formatPanamaAddress, formatPartnerName } from "@/src/logic/phase3/phase3_partner_card_formatters";

import { EmailPopup } from "./EmailPopup";
import { PsiRingGauge } from "./PsiRingGauge";

interface Phase3PartnerCardProps {
  partner: PartnerWithDynamicPsi;
  /** 동적 정렬 후 화면 순위(1~10) — 카탈로그 rank와 별개 */
  currentRank: number;
  onClick: () => void;
}

/** 회사명 길이·줄바꿈에 따른 동적 폰트 크기 */
function getPartnerNameFontSize(name: string): string {
  const cleaned = name.replace(/,?\s*S\.?A\.?$/iu, "").trim();
  const hasLineBreak = cleaned.length > 18 && cleaned.includes(" ");

  if (hasLineBreak) {
    return "20px";
  }
  if (cleaned.length > 14) {
    return "22px";
  }
  return "26px";
}

function rankPrefix(currentRank: number): string {
  if (currentRank > 0 && currentRank <= 5) {
    return "🏅 ";
  }
  if (currentRank > 5 && currentRank <= 10) {
    return "🥈 ";
  }
  return "";
}

/** Top10 카드 — LayoutGroup용 layoutId, currentRank 기준 골드/실버 */
export function Phase3PartnerCard({ partner, currentRank, onClick }: Phase3PartnerCardProps) {
  const meta = partner.partner_meta;
  const [emailPopupOpen, setEmailPopupOpen] = useState(false);

  if (meta === undefined) {
    return null;
  }

  const palette = pickCardPalette(currentRank);
  const homeCountry = meta.countryName;
  const panamaAddress = formatPanamaAddress(meta.address);
  const websiteHref = getPartnerWebsiteHref(meta.website);

  return (
    <Fragment>
      <motion.button
        type="button"
        layout
        layoutId={`p3-card-${partner.partner_id}`}
        transition={{ layout: { duration: 0.4, ease: "easeOut" } }}
        onClick={onClick}
        className="w-full cursor-pointer rounded-xl text-left focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
        style={{ aspectRatio: "1 / 1.4" }}
        whileHover={{ scale: 1.02 }}
      >
        <div
          className="flex h-full w-full flex-col overflow-hidden rounded-xl border-[1.5px] p-[14px]"
          style={{
            background: palette.bg,
            borderColor: palette.border,
          }}
        >
          <div className="mb-[6px]" style={{ color: palette.subText }}>
            <span className="text-[11px] font-medium">
              {rankPrefix(currentRank)}#{String(currentRank)} · 본사 {homeCountry}
            </span>
          </div>

          <div className="min-h-[50px]">
            <div
              className="mb-[3px] font-medium leading-[1.1] tracking-tight whitespace-pre-line"
              style={{
                color: palette.mainText,
                fontSize: getPartnerNameFontSize(meta.partnerName),
              }}
            >
              {formatPartnerName(meta.partnerName)}
            </div>
            <div className="text-[11px]" style={{ color: palette.subText }}>
              {meta.groupName !== null ? meta.groupName.replace(/\s*\([^)]*\)/u, "") : ""}
            </div>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center">
            <PsiRingGauge
              value={partner.dynamic_psi}
              mainText={palette.mainText}
              subText={palette.subText}
              bgColor={palette.gaugeBg}
              fillColor={palette.gaugeFill}
            />
          </div>

          <div className="mb-[6px] text-[12px] font-medium leading-[1.45]" style={{ color: palette.mainText }}>
            <div className="mb-[3px]">
              📍 {panamaAddress}
            </div>
            <div className="line-clamp-1 text-[11px] font-normal" style={{ color: palette.bodyText }}>
              {meta.oneLineIntro}
            </div>
          </div>

          <div
            className="flex items-center justify-between border-t pt-[6px]"
            style={{ borderColor: palette.divider }}
          >
            <span className="text-[10.5px] font-medium" style={{ color: palette.subText }}>
              상세 →
            </span>
            <div className="flex gap-[10px]">
              {meta.email !== null && meta.email !== "" ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEmailPopupOpen(true);
                  }}
                  className="text-[18px] leading-none hover:opacity-70"
                  title="이메일 보기"
                >
                  ✉
                </button>
              ) : null}
              {websiteHref !== null ? (
                <a
                  href={websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="text-[18px] leading-none hover:opacity-70"
                  title={websiteHref}
                >
                  🌐
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.button>

      {emailPopupOpen && meta.email !== null && meta.email !== "" ? (
        <EmailPopup
          email={meta.email}
          onClose={() => {
            setEmailPopupOpen(false);
          }}
        />
      ) : null}
    </Fragment>
  );
}
