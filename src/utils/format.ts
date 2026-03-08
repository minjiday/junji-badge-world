export function formatCurrency(amount: number) {
  return `${Math.round(amount).toLocaleString('ko-KR')}원`;
}

export function formatCount(value: number, suffix = '회') {
  return `${value.toLocaleString('ko-KR')}${suffix}`;
}
