export const normalizeVoucher = (code: string): string => code.trim().toUpperCase()

export const parseVoucherCodes = (envValue?: string): string[] => {
  if (!envValue) return []
  return [...new Set(envValue.split(',').map(normalizeVoucher).filter(Boolean))]
}

export const getConfiguredVouchers = (): string[] =>
  parseVoucherCodes(import.meta.env.VITE_VOUCHER_CODES as string | undefined)

export const isValidVoucher = (code: string, list: string[] = getConfiguredVouchers()): boolean => {
  const normalized = normalizeVoucher(code)
  if (!normalized) return false
  return list.includes(normalized)
}
