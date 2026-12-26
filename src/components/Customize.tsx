import { ChevronDown, Palette } from 'lucide-react'
import type { CardOptions } from '../lib/wifi'

export function Customize({ options, change }: { options: CardOptions, change: (value: CardOptions) => void }) {
  return <details className="panel customize">
    <summary><span className="icon-tile"><Palette /></span><span>Customize card</span><ChevronDown className="arrow" /></summary>
    <div className="custom-fields">
      <label>Card title<input maxLength={70} value={options.title} onChange={e => change({ ...options, title: e.target.value })} /></label>
      <label>Text below QR code<input maxLength={150} value={options.caption} onChange={e => change({ ...options, caption: e.target.value })} /></label>
      <label>QR code size<select value={options.size} onChange={e => change({ ...options, size: Number(e.target.value) })}>
        <option value={144}>Small</option><option value={176}>Medium</option><option value={212}>Large</option>
      </select></label>
      <label className="check"><input type="checkbox" checked={options.showName} onChange={e => change({ ...options, showName: e.target.checked })} />Show network name on card</label>
      <label className="check"><input type="checkbox" checked={options.showPassword} onChange={e => change({ ...options, showPassword: e.target.checked })} />Show password on card</label>
    </div>
  </details>
}
