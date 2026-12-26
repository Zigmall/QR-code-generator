import { useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { CodeXml, Download, Image, Printer, ScanLine, Smartphone, Wifi } from 'lucide-react'
import { wifiPayload, type Network, type CardOptions } from '../lib/wifi'
import { exportQr } from '../lib/exportQr'

export function Preview({ network, options, sample }: { network: Network | null, options: CardOptions, sample: boolean }) {
  const qr = useRef<SVGSVGElement>(null)
  const [error, setError] = useState('')
  async function download(format: 'png' | 'svg') {
    if (!qr.current) return
    try { await exportQr(qr.current, format, options.size); setError('') }
    catch { setError('Download failed. Please try again.') }
  }
  return <section className="panel preview">
    <div className="preview-heading"><h2><span className="icon-tile"><ScanLine /></span>Card preview</h2><span className="status"><i />{sample ? 'Sample' : network ? 'Ready' : 'Empty'}</span></div>
    <div className="stage"><div className="waves top" /><div className="waves bottom" />
      {network ? <article className="ticket">
        <div className="ticket-body"><div className="access"><Wifi size={16} /> WIFI ACCESS</div>
          <h3>{options.title}</h3>
          <QRCodeSVG ref={qr} value={wifiPayload(network)} size={options.size} level="M" marginSize={4} fgColor="#102d29" bgColor="#ffffff" title="WiFi connection QR code" />
          {options.showName && <p className="credentials">Network: {network.ssid}</p>}
          {options.showPassword && network.security !== 'nopass' && <p className="credentials">Password: {network.password}</p>}
        </div>
        {options.caption && <div className="ticket-foot"><Smartphone /><span>{options.caption}</span></div>}
      </article> : <div className="empty"><ScanLine /><p>Generate a QR code to preview your card.</p></div>}
    </div>
    <h3 className="export-label"><Download /> Export card</h3>
    <div className="exports"><button disabled={!network} onClick={() => download('png')}><Image />PNG</button><button disabled={!network} onClick={() => download('svg')}><CodeXml />SVG</button><button disabled={!network} onClick={() => window.print()}><Printer />Print</button></div>
    {error && <small role="alert">{error}</small>}
  </section>
}
