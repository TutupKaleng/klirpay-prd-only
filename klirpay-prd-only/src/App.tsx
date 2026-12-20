import { useEffect, useState } from 'react'
import { CFG, Tx, TxType, State, load, save, rp, feeFor, uid, trxNo, validate, initial } from './lib/wallet'

type Screen = 'home' | 'form' | 'confirm' | 'pin' | 'status' | 'proof' | 'history'

const Badge = ({ s }: { s: Tx['status'] }) => {
  const m = { processing: ['…', 'Diproses', 'wait'], success: ['✓', 'Berhasil', 'ok'], failed: ['✕', 'Gagal', 'bad'] }[s]
  return <span className={'badge ' + m[2]}><span aria-hidden="true">{m[0]}</span> {m[1]}</span>
}
const Row = ({ a, b, strong }: { a: string; b: string; strong?: boolean }) => (
  <div className={'row' + (strong ? ' strong' : '')}><span>{a}</span><span>{b}</span></div>
)
const name = (t: Tx) => t.counterparty.split(',')[0]

export default function App() {
  const [st, setSt] = useState<State>(load)
  const [screen, setScreen] = useState<Screen>('home')
  const [type, setType] = useState<TxType>('transfer')
  const [to, setTo] = useState('Rina Putri, 0812-3456-7890')
  const [amt, setAmt] = useState('')
  const [err, setErr] = useState('')
  const [pin, setPin] = useState('')
  const [cur, setCur] = useState<string | null>(null)
  const [banner, setBanner] = useState<{ msg: string; txId: string } | null>(null)
  const [toast, setToast] = useState('')

  useEffect(() => save(st), [st])
  const amount = parseInt(amt.replace(/\D/g, ''), 10) || 0
  const fee = feeFor(type, st.quota)
  const total = type === 'transfer' ? amount + fee : amount
  const tx = st.txs.find(t => t.id === cur)
  const pending = st.txs.find(t => t.status === 'processing')

  // Selesaikan transaksi yang masih diproses (simulasi)
  useEffect(() => {
    if (!pending) return
    const h = setTimeout(() => {
      const ok = !pending.willFail
      const who = pending.type === 'transfer' ? `Transfer ${rp(pending.amount)} ke ${name(pending)}` : `Isi saldo ${rp(pending.amount)}`
      const message = ok ? `${who} berhasil.` : `${who} gagal. Saldo tidak berkurang. Coba lagi atau ubah data.`
      setSt(s => ({
        ...s,
        balance: ok ? s.balance + (pending.type === 'topup' ? pending.amount : -pending.total) : s.balance,
        quota: ok && pending.type === 'transfer' && pending.fee === 0 ? s.quota - 1 : s.quota,
        txs: s.txs.map(t => (t.id === pending.id ? { ...t, status: ok ? 'success' : 'failed', completedAt: Date.now() } : t)),
        notifs: [{ id: uid(), txId: pending.id, message, createdAt: Date.now() }, ...s.notifs],
      }))
      setBanner({ msg: message, txId: pending.id })
    }, CFG.processMs)
    return () => clearTimeout(h)
  }, [pending?.id])

  useEffect(() => {
    if (!banner) return
    const h = setTimeout(() => setBanner(null), 5000)
    return () => clearTimeout(h)
  }, [banner])

  const start = (t: TxType) => { setType(t); setAmt(''); setErr(''); setScreen('form') }
  const next = () => {
    const e = validate(type, to, amount, st.balance, fee)
    if (e) { setErr(e); return }
    setErr(''); setScreen('confirm')
  }
  const submit = () => {
    const id = uid()
    const t: Tx = { id, no: trxNo(st.txs.length + 1), type, counterparty: type === 'transfer' ? to : 'Isi saldo (simulasi)', amount, fee, total, status: 'processing', willFail: st.failMode, createdAt: Date.now() }
    setSt(s => ({ ...s, txs: [t, ...s.txs] })); setCur(id); setPin(''); setScreen('status')
  }
  const key = (k: string) => {
    const p = k === 'Hapus' ? pin.slice(0, -1) : (pin + k).slice(0, 6)
    setPin(p)
    if (p.length === 6 && k !== 'Hapus') setTimeout(submit, 200)
  }
  const say = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2500) }
  const share = async () => {
    if (!tx) return
    const text = `Bukti transaksi ${tx.no}: ${tx.type === 'transfer' ? 'Kirim Uang' : 'Isi Saldo'} ${rp(tx.amount)}, status ${tx.status === 'success' ? 'Berhasil' : tx.status === 'failed' ? 'Gagal' : 'Diproses'}.`
    try { if (navigator.share) await navigator.share({ text }); else await navigator.clipboard.writeText(text); say('Bukti transaksi siap dibagikan.') }
    catch { say('Bukti belum bisa dibagikan. Coba lagi.') }
  }
  const open = (id: string) => { setCur(id); setScreen('proof'); setBanner(null) }
  const back = (s: Screen) => <button className="back" onClick={() => setScreen(s)} aria-label="Kembali">←</button>

  return (
    <main className="app">
      {banner && <button className="banner" role="status" onClick={() => open(banner.txId)}>{banner.msg} <u>Lihat bukti</u></button>}

      {screen === 'home' && <>
        <header><h1>KlirPay</h1></header>
        <section className="card"><p className="muted">Saldo KlirPay</p><p className="big">{rp(st.balance)}</p></section>
        <nav className="menu" aria-label="Menu transaksi">
          <button className="btn" onClick={() => start('topup')}>Isi Saldo</button>
          <button className="btn pri" onClick={() => start('transfer')}>Kirim Uang</button>
          <button className="btn" onClick={() => setScreen('history')}>Riwayat</button>
        </nav>
        <p className="muted">Kuota gratis admin: sisa {st.quota} dari {CFG.freeQuota}</p>
        {st.txs[0] && <section className="card"><p className="muted">Transaksi terakhir</p>
          <button className="link" onClick={() => open(st.txs[0].id)}>
            <Row a={st.txs[0].type === 'transfer' ? `Kirim ke ${name(st.txs[0])}` : 'Isi Saldo'} b={rp(st.txs[0].amount)} />
            <Badge s={st.txs[0].status} />
          </button></section>}
        <section className="card sim"><p className="muted">Pengaturan simulasi</p>
          <label className="check"><input type="checkbox" checked={st.failMode} onChange={e => setSt(s => ({ ...s, failMode: e.target.checked }))} /> Buat transaksi berikutnya gagal</label>
          <button className="btn small" onClick={() => { if (confirm('Reset semua data simulasi?')) { setSt(initial()); setCur(null) } }}>Reset data simulasi</button>
        </section>
      </>}

      {screen === 'form' && <>
        <header>{back('home')}<h1>{type === 'transfer' ? 'Kirim Uang' : 'Isi Saldo'}</h1></header>
        {type === 'transfer' && <div><label htmlFor="to">Penerima</label><input id="to" value={to} onChange={e => setTo(e.target.value)} /></div>}
        <div><label htmlFor="amt">Nominal (Rp)</label><input id="amt" inputMode="numeric" placeholder="Masukkan nominal" value={amt} onChange={e => setAmt(e.target.value)} aria-describedby="err" /></div>
        <div className="chips">{[25000, 50000, 100000].map(n => <button key={n} className="chip" onClick={() => { setAmt(String(n)); setErr('') }}>{n.toLocaleString('id-ID')}</button>)}</div>
        <p id="err" className="err" role="alert">{err}</p>
        <button className="btn pri" onClick={next}>Lanjut</button>
      </>}

      {screen === 'confirm' && <>
        <header>{back('form')}<h1>Konfirmasi</h1></header>
        <section className="card">
          {type === 'transfer' && <Row a="Penerima" b={to.split(',')[0]} />}
          <Row a="Nominal" b={rp(amount)} />
          <Row a="Biaya admin" b={fee === 0 ? (type === 'transfer' ? 'Rp 0 (kuota gratis)' : 'Rp 0') : rp(fee)} />
          {type === 'transfer' && <Row a="Kuota gratis admin" b={`Sisa ${Math.max(st.quota - (fee === 0 ? 1 : 0), 0)} dari ${CFG.freeQuota}`} />}
          <Row a={type === 'transfer' ? 'Total potongan' : 'Total isi saldo'} b={rp(total)} strong />
        </section>
        <p className="muted">Saldo setelah transaksi: {rp(type === 'transfer' ? st.balance - total : st.balance + amount)}</p>
        <button className="btn pri" onClick={() => { setPin(''); setScreen('pin') }}>Konfirmasi dan masukkan PIN</button>
        <button className="btn" onClick={() => setScreen('form')}>Ubah data</button>
      </>}

      {screen === 'pin' && <>
        <header>{back('confirm')}<h1>Masukkan PIN</h1></header>
        <p className="muted center">Masukkan 6 digit PIN (simulasi, angka apa saja)</p>
        <div className="dots" aria-label={`${pin.length} dari 6 digit terisi`}>{[0, 1, 2, 3, 4, 5].map(i => <span key={i} className={'dot' + (i < pin.length ? ' f' : '')} />)}</div>
        <div className="keys">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'Hapus'].map((k, i) => k ? <button key={i} className="key" onClick={() => key(k)}>{k}</button> : <span key={i} />)}</div>
      </>}

      {screen === 'status' && tx && <>
        <header><h1>Status transaksi</h1></header>
        <section className="card center" aria-live="polite">
          {tx.status === 'processing' && <div className="spin" aria-hidden="true" />}
          <Badge s={tx.status} />
          <p>{tx.status === 'processing' ? 'Mohon tunggu. Biasanya selesai kurang dari satu menit.'
            : tx.status === 'success' ? (tx.type === 'transfer' ? `Uang sudah terkirim ke ${name(tx)}.` : 'Saldo sudah bertambah.')
            : 'Transaksi gagal. Saldo tidak berkurang. Coba lagi atau ubah data.'}</p>
        </section>
        <section className="card"><Row a="Jenis" b={tx.type === 'transfer' ? 'Kirim Uang' : 'Isi Saldo'} /><Row a={tx.type === 'transfer' ? 'Total potongan' : 'Total isi saldo'} b={rp(tx.total)} /></section>
        <button className="btn pri" disabled={tx.status === 'processing'} onClick={() => setScreen('proof')}>Lihat bukti transaksi</button>
        {tx.status === 'failed' && <button className="btn" onClick={() => start(tx.type)}>Ubah data</button>}
        <button className="btn" onClick={() => setScreen('home')}>Kembali ke beranda</button>
      </>}

      {screen === 'proof' && tx && <>
        <header>{back('history')}<h1>Bukti transaksi</h1></header>
        <section className="card">
          <Row a="Status" b={tx.status === 'success' ? 'Berhasil' : tx.status === 'failed' ? 'Gagal' : 'Diproses'} strong />
          <Row a="No. transaksi" b={tx.no} />
          <Row a="Waktu" b={new Date(tx.createdAt).toLocaleString('id-ID')} />
          <Row a={tx.type === 'transfer' ? 'Penerima' : 'Jenis'} b={tx.type === 'transfer' ? name(tx) : 'Isi Saldo'} />
          <Row a="Nominal" b={rp(tx.amount)} />
          <Row a="Biaya admin" b={rp(tx.fee)} />
          <Row a={tx.type === 'transfer' ? 'Total potongan' : 'Total isi saldo'} b={rp(tx.total)} strong />
        </section>
        <button className="btn" onClick={share}>Bagikan bukti</button>
        <button className="btn pri" onClick={() => setScreen('home')}>Selesai</button>
      </>}

      {screen === 'history' && <>
        <header>{back('home')}<h1>Riwayat</h1></header>
        {st.txs.length === 0 && <p className="muted">Belum ada transaksi. Mulai dengan Isi Saldo atau Kirim Uang.</p>}
        {st.txs.map(t => (
          <button key={t.id} className="card link" onClick={() => open(t.id)}>
            <Row a={t.type === 'transfer' ? `Kirim ke ${name(t)}` : 'Isi Saldo'} b={rp(t.amount)} />
            <span className="muted">{new Date(t.createdAt).toLocaleString('id-ID')}</span> <Badge s={t.status} />
          </button>
        ))}
      </>}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  )
}
