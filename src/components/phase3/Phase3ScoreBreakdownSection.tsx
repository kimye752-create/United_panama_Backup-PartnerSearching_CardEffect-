"use client";

import { useState } from "react";

import type { Partner } from "@/src/lib/phase3/partners-data";

interface Phase3ScoreBreakdownSectionProps {
  partner: Partner;
  borderColor: string;
}

interface ScoreRow {
  label: string;
  value: number;
  weight: number;
  qualitative: string;
}

function buildScoreRows(partner: Partner): ScoreRow[] {
  return [
    {
      label: "매출규모 (Revenue)",
      value: partner.revenueScore,
      weight: 0.35,
      qualitative: partner.fiveFactorsDescription.revenue,
    },
    {
      label: "파이프라인 (Pipeline)",
      value: partner.pipelineAvgScore,
      weight: 0.28,
      qualitative: partner.fiveFactorsDescription.pipeline,
    },
    {
      label: "제조소 보유 (Manufacturing)",
      value: partner.manufacturingScore,
      weight: 0.2,
      qualitative: partner.fiveFactorsDescription.manufacturing,
    },
    {
      label: "수입 경험 (Import Exp.)",
      value: partner.importExperienceScore,
      weight: 0.12,
      qualitative: partner.fiveFactorsDescription.importExperience,
    },
    {
      label: "약국체인 운영 (Pharmacy)",
      value: partner.pharmacyChainScore,
      weight: 0.05,
      qualitative: partner.fiveFactorsDescription.pharmacyChain,
    },
  ];
}

/** 모달 - 점수 산출 내역 (기본 펼침) */
export function Phase3ScoreBreakdownSection({ partner, borderColor }: Phase3ScoreBreakdownSectionProps) {
  const [isOpen, setIsOpen] = useState(true);
  const scores = buildScoreRows(partner);

  return (
    <div className="border-b border-slate-200 px-3 pb-3">
      <button
        type="button"
        onClick={() => {
          setIsOpen((v) => !v);
        }}
        className="flex w-full items-center justify-between rounded-lg border bg-slate-50 p-3 transition-colors hover:bg-slate-100"
        style={{ borderColor }}
      >
        <span className="text-sm font-bold text-slate-700">📊 점수 산출 내역</span>
        <span className="text-xs font-medium text-slate-500">{isOpen ? "▲ 접기" : "▼ 펼치기"}</span>
      </button>

      {isOpen ? (
        <div className="mt-2">
          <div className="mb-3 rounded border border-slate-200 bg-white p-3 font-mono text-xs">
            <div className="space-y-1.5">
              {scores.map((s) => (
                <div key={s.label} className="space-y-1 border-b border-slate-100 pb-2 last:border-0">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-slate-900 font-semibold">{s.label}</span>
                    <span className="shrink-0 text-right font-mono text-xs">
                      <span className="font-medium text-slate-900">
                        {String(s.value)}점 × {(s.weight * 100).toFixed(0)}% ={" "}
                      </span>
                      <strong className="font-bold text-amber-700">{(s.value * s.weight).toFixed(1)}</strong>
                    </span>
                  </div>
                  <div className="pl-1 text-[11px] font-medium text-slate-700">{s.qualitative}</div>
                </div>
              ))}
              <div className="my-2 border-t border-slate-300" />
              <div className="flex justify-between font-bold text-slate-900">
                <span>총점 (PSI)</span>
                <span className="text-base text-amber-700">{String(partner.basePSI)}</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
