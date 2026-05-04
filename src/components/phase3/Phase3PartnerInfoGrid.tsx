"use client";

import type { ReactElement } from "react";

import type { Partner } from "@/src/lib/phase3/partners-data";
import { getPartnerWebsiteHref } from "@/src/lib/phase3/website-url";

interface Phase3PartnerInfoGridProps {
  partner: Partner;
  onOpenEmail: () => void;
}

/** 파트너 적합 판정 표시용 — 맨 앞·맨 끝 Tier 표기 제거 */
function stripTierPrefix(text: string): string {
  return text
    .replace(/^Tier\s+\d+\s*[\(·.]?\s*/i, "")
    .replace(/\s*\(Tier\s+\d+\)\s*$/i, "")
    .trim();
}

function InfoRow({
  icon,
  label,
  value,
  isLink,
  href,
}: {
  icon: string;
  label: string;
  value: string | null;
  isLink?: boolean;
  href?: string | null;
}): ReactElement {
  return (
    <div className="flex items-start gap-2">
      <span className="shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-xs text-slate-500">{label}</div>
        {isLink === true && href !== null && href !== undefined && href !== "" ? (
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className="break-all text-blue-600 hover:underline"
          >
            {value !== null && value !== "" ? value : "정보 없음"}
          </a>
        ) : (
          <div className="break-all text-slate-700">{value !== null && value !== "" ? value : "정보 없음"}</div>
        )}
      </div>
    </div>
  );
}

function FactorRow({ icon, label, value }: { icon: string; label: string; value: string }): ReactElement {
  return (
    <div className="flex items-start gap-2">
      <span className="shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-xs text-slate-500">{label}</div>
        <div className="text-slate-700">{value}</div>
      </div>
    </div>
  );
}

/** 모달 - 좌(기본정보) + 우(파트너 적합 판정) 그리드 */
export function Phase3PartnerInfoGrid({ partner, onOpenEmail }: Phase3PartnerInfoGridProps): ReactElement {
  const websiteHref = getPartnerWebsiteHref(partner.website);
  const factors = partner.fiveFactorsDescription;

  return (
    <div className="grid border-b border-slate-200 max-md:grid-cols-1 md:grid-cols-2">
      <div className="border-slate-200 p-3 max-md:border-b md:border-r">
        <h3 className="mb-2 text-sm font-bold text-slate-700">🏢 기본 정보</h3>
        <div className="space-y-2 text-sm">
          <InfoRow icon="📍" label="소재지" value={partner.address} />
          <div className="flex items-start gap-2">
            <span className="shrink-0">✉</span>
            <div className="min-w-0 flex-1">
              <div className="text-xs text-slate-500">이메일</div>
              {partner.email !== null && partner.email !== "" ? (
                <button
                  type="button"
                  onClick={onOpenEmail}
                  className="text-sm text-blue-600 hover:underline"
                >
                  이메일 보기
                </button>
              ) : (
                <div className="break-all text-slate-700">정보 없음</div>
              )}
            </div>
          </div>
          <InfoRow icon="📞" label="연락처" value={partner.phone} />
          <InfoRow
            icon="🌐"
            label="웹사이트"
            value={websiteHref}
            isLink={websiteHref !== null}
            href={websiteHref}
          />
          <InfoRow icon="📋" label="MINSA" value={partner.minsaLicense} />
        </div>
      </div>

      <div className="p-3">
        <h3 className="mb-2 text-sm font-bold text-slate-700">📊 파트너 적합 판정</h3>
        <div className="space-y-2 text-sm">
          <FactorRow icon="💰" label="매출규모" value={stripTierPrefix(factors.revenue)} />
          <FactorRow icon="🏭" label="제조소 보유" value={stripTierPrefix(factors.manufacturing)} />
          <FactorRow icon="💊" label="약국체인 운영" value={stripTierPrefix(factors.pharmacyChain)} />
          <FactorRow icon="📦" label="파이프라인" value={stripTierPrefix(factors.pipeline)} />
          <FactorRow icon="🌍" label="수입 경험" value={stripTierPrefix(factors.importExperience)} />
        </div>
      </div>
    </div>
  );
}
