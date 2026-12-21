// Aturan simulasi (lihat PRD bagian "Aturan Simulasi"). Semua nilai hanya contoh.
export const CFG = { initialBalance: 250000, min: 1000, freeQuota: 5, fee: 1000, processMs: 2500 }

export type TxStatus = 'processing' | 'success' | 'failed'
export type TxType = 'topup' | 'transfer'
export interface Tx {
  id: string; no: string; type: TxType; counterparty: string
  amount: number; fee: number; total: number
  status: TxStatus; willFail: boolean; createdAt: number; completedAt?: number
}
export interface Notif { id: string; txId: string; message: string; createdAt: number }
export interface State { balance: number; quota: number; txs: Tx[]; notifs: Notif[]; failMode: boolean }

const KEY = 'klirpay-state'
export const initial = (): State => ({ balance: CFG.initialBalance, quota: CFG.freeQuota, txs: [], notifs: [], failMode: false })
export const load = (): State => {
  try { const r = localStorage.getItem(KEY); return r ? { ...initial(), ...JSON.parse(r) } : initial() } catch { return initial() }
}
export const save = (s: State) => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* abaikan */ } }

export const rp = (n: number) => 'Rp ' + n.toLocaleString('id-ID')
export const uid = () => Math.random().toString(36).slice(2, 8).toUpperCase()
export const trxNo = (n: number) => `KLR-${String(n).padStart(4, '0')}`
// Biaya admin hanya untuk Kirim Uang, dan hanya setelah kuota gratis habis.
export const feeFor = (type: TxType, quota: number) => (type === 'transfer' && quota <= 0 ? CFG.fee : 0)

export function validate(type: TxType, to: string, amount: number, balance: number, fee: number): string {
  if (type === 'transfer' && !to.trim()) return 'Isi penerima terlebih dahulu.'
  if (!amount || amount < CFG.min) return `Nominal minimal ${rp(CFG.min)}. Masukkan nominal yang benar.`
  if (type === 'transfer' && amount + fee > balance) return `Nominal melebihi saldo ${rp(balance)}. Kurangi nominal atau isi saldo dulu.`
  return ''
}
