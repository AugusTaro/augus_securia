export type NewsCategory =
  | '不正アクセス・情報漏洩'
  | '大規模障害・インフラ'
  | '重大脆弱性・悪用確認'
  | '脅威動向・その他';

const CATEGORY_STYLES: Record<NewsCategory, string> = {
  '不正アクセス・情報漏洩':
    'bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-900/70',
  '大規模障害・インフラ':
    'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900/70',
  '重大脆弱性・悪用確認':
    'bg-teal-50 text-teal-800 border-teal-200/80 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-900/70',
  '脅威動向・その他':
    'bg-slate-100 text-slate-700 border-slate-200/90 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
};

export function getCategoryBadgeClass(category: NewsCategory): string {
  return CATEGORY_STYLES[category] ?? CATEGORY_STYLES['脅威動向・その他'];
}
