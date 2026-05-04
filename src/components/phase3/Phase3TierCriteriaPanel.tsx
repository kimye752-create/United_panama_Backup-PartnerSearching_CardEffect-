"use client";

import { useState } from "react";

interface Phase3TierCriteriaPanelProps {
  borderColor: string;
}

/** 모달 - 파트너 판단 기준 5개 항목 정의 (기본 접힘) */
export function Phase3TierCriteriaPanel({ borderColor }: Phase3TierCriteriaPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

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
        <span className="text-sm font-bold text-slate-700">📘 파트너 판단 기준 - 5개항</span>
        <span className="text-xs font-medium text-slate-500">{isOpen ? "▲ 접기" : "▼ 펼치기"}</span>
      </button>

      {isOpen ? (
        <div className="mt-2 space-y-3 rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs">
          <div>
            <div className="mb-2 font-bold text-slate-800">💰 매출 규모 (35%)</div>
            <div className="space-y-1 pl-2 text-slate-600">
              <div>
                <strong className="text-slate-800">Tier 1: USD 10억+</strong> → 100점 · Hetero, GSK, Pfizer, Roche 등 글로벌 MNC
              </div>
              <div>
                <strong className="text-slate-800">Tier 2: USD 3억 ~ 10억</strong> → 85점 · Tecnoquímicas, PiSA, Guerbet 등 중견
              </div>
              <div>
                <strong className="text-slate-800">Tier 3: USD 5천만 ~ 3억</strong> → 70점 · Unipharm 등 국가별 Top
              </div>
              <div>
                <strong className="text-slate-800">Tier 4: USD 1천만 ~ 5천만</strong> → 55점 · Medipan, Haseth 등 로컬 중견
              </div>
              <div>
                <strong className="text-slate-800">Tier 5: USD 1천만 미만</strong> → 30점 · Sequisa 등 소규모
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 font-bold text-slate-800">💊 파이프라인 (28%)</div>
            <div className="space-y-1 pl-2 text-slate-600">
              <div>
                <strong>High (85~100점)</strong>: 복합제 다수 + ATC 중복 풍부
              </div>
              <div>
                <strong>Mid-High (70~85점)</strong>: 유사 단일제 경험, 인접 카테고리
              </div>
              <div>
                <strong>Mid (55~70점)</strong>: 단일 카테고리 특화
              </div>
              <div>
                <strong>Low (30~50점)</strong>: 겹침 적음
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 font-bold text-slate-800">🏭 제조소 보유 (20%)</div>
            <div className="space-y-1 pl-2 text-slate-600">
              <div>
                <strong>직영 GMP (100점)</strong>: 자체 제조 + GMP 인증
              </div>
              <div>
                <strong>창고 허브 (70점)</strong>: ZLC · 창고 · 재수출
              </div>
              <div>
                <strong>순수 유통 (40점)</strong>: 수입→유통만
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 font-bold text-slate-800">🌐 수입 경험 (12%)</div>
            <div className="space-y-1 pl-2 text-slate-600">
              <div>
                <strong>글로벌+WHO PQ (90~100점)</strong>: 100개국+ 수출
              </div>
              <div>
                <strong>다국가 (70~85점)</strong>: 10~100개국
              </div>
              <div>
                <strong>지역 (50~70점)</strong>: LATAM 또는 인접 권역
              </div>
              <div>
                <strong>내수 (30~50점)</strong>: 파나마 단독
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 font-bold text-slate-800">🏪 약국체인 운영 (5%)</div>
            <div className="space-y-1 pl-2 text-slate-600">
              <div>
                <strong>대형 체인 (80~100점)</strong>: 100개+ 소매점
              </div>
              <div>
                <strong>중형 (50~80점)</strong>: 10~100개
              </div>
              <div>
                <strong>소형 (20~50점)</strong>: 10개 미만
              </div>
              <div>
                <strong>미보유 (0점)</strong>: B2B 전문
              </div>
            </div>
          </div>

          <div className="border-t border-blue-200 pt-2 text-[10px] text-slate-500">
            ※ 모든 매출은 USD 환산 기준 (2025년 평균 환율 적용)
          </div>
        </div>
      ) : null}
    </div>
  );
}
