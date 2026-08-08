import Navbar from '../../components/Navbar'

export default function SecurityDashboard() {
  return (
    <div className="min-h-screen">
      <Navbar tabs={[]} />
      <main className="max-w-5xl mx-auto px-6 py-16 flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded border border-edge flex items-center justify-center mb-4">
          <span className="mono-label text-slate-dim text-sm">\xe2\x80\xa2\xe2\x80\xa2</span>
        </div>
        <p className="mono-label text-xs text-slate-dim uppercase mb-2">Coming next</p>
        <h2 className="text-xl text-slate-light font-medium mb-2">Security console</h2>
        <p className="text-slate-mid text-sm max-w-sm">
          This role's screens are being built next \xe2\x80\x94 the Student flow is live first so the core apply \xe2\x86\x92 approve \xe2\x86\x92 scan loop can be demoed end to end.
        </p>
      </main>
    </div>
  )
}
