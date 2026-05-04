"use client";

import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { pickModalTheme } from "@/src/lib/phase3/card-theme";
import type { Partner, ProductId } from "@/src/lib/phase3/partners-data";

import { EmailPopup } from "./EmailPopup";
import { Phase3PartnerInfoGrid } from "./Phase3PartnerInfoGrid";
import { Phase3ProductMatchSection } from "./Phase3ProductMatchSection";
import { Phase3ScoreBreakdownSection } from "./Phase3ScoreBreakdownSection";
import { Phase3TierCriteriaPanel } from "./Phase3TierCriteriaPanel";

interface Phase3DetailModalProps {
  partner: Partner | null;
  currentRank: number;
  selectedProductSlug: ProductId | null;
  onClose: () => void;
}

/** partners-data 원본 — document.body 포털·z-[9999] (모달은 Phase3Container에서 dynamic ssr:false) */
export function Phase3DetailModal({
  partner,
  currentRank,
  selectedProductSlug,
  onClose,
}: Phase3DetailModalProps): ReactElement | null {
  const [isProductMatchOpen, setIsProductMatchOpen] = useState(false);
  const [emailPopupOpen, setEmailPopupOpen] = useState(false);

  useEffect(() => {
    if (partner === null) {
      return;
    }

    const handleEsc = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = originalOverflow;
    };
  }, [partner, onClose]);

  if (partner === null) {
    return null;
  }

  const theme = pickModalTheme(currentRank);

  const modalContent = (
    <div
      className="flex items-center justify-center bg-black/60 p-3"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="phase3-modal-title"
    >
      <div
        className="overflow-y-auto rounded-2xl"
        style={{
          background: theme.bodyBg,
          border: `2px solid ${theme.border}`,
          boxShadow: theme.shadow,
          maxWidth: "800px",
          width: "100%",
          maxHeight: "85vh",
        }}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between border-b p-3"
          style={{
            background: theme.headerBg,
            borderBottomColor: theme.border,
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold"
              style={{
                background: theme.badgeBg,
                color: theme.badgeText,
              }}
            >
              {theme.badge}
            </span>
            <h2 id="phase3-modal-title" className="truncate text-lg font-bold" style={{ color: theme.accent }}>
              {partner.partnerName}
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <span className="text-base font-semibold text-amber-700">PSI {String(partner.basePSI)}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="flex h-8 w-8 items-center justify-center rounded text-xl leading-none text-slate-500 hover:bg-white/50 hover:text-slate-900"
            >
              ✕
            </button>
          </div>
        </div>

        <Phase3PartnerInfoGrid
          partner={partner}
          onOpenEmail={() => {
            setEmailPopupOpen(true);
          }}
        />

        <div className="border-b border-slate-200 p-3">
          <h3 className="mb-2 text-sm font-bold text-slate-700">💡 기업 소개</h3>
          <div className="whitespace-pre-line text-sm text-slate-700">{partner.companyDescription}</div>
        </div>

        <Phase3ScoreBreakdownSection partner={partner} borderColor={theme.border} />

        <Phase3TierCriteriaPanel borderColor={theme.border} />

        <div className="p-3">
          <button
            type="button"
            onClick={() => {
              setIsProductMatchOpen((prev) => !prev);
            }}
            className="flex w-full items-center justify-between rounded-lg border bg-slate-50 p-3 transition-colors hover:bg-slate-100"
            style={{ borderColor: theme.border }}
          >
            <span className="text-sm font-bold text-slate-700">💊 8제품 매칭 상세</span>
            <span className="text-xs font-medium text-slate-500">
              {isProductMatchOpen ? "▲ 접기" : "▼ 펼치기"}
            </span>
          </button>

          {isProductMatchOpen ? (
            <div className="mt-2">
              <Phase3ProductMatchSection partner={partner} selectedProductSlug={selectedProductSlug} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {createPortal(modalContent, document.body)}
      {emailPopupOpen && partner.email !== null && partner.email !== "" ? (
        <EmailPopup
          email={partner.email}
          onClose={() => {
            setEmailPopupOpen(false);
          }}
        />
      ) : null}
    </>
  );
}
