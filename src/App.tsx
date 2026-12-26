import { useEffect, useState } from 'react'
import { LockKeyhole, Moon, ShieldCheck, Sun, Wifi } from 'lucide-react'
import { NetworkForm } from './components/NetworkForm'
import { Customize } from './components/Customize'
import { Preview } from './components/Preview'
import type { CardOptions, Network } from './lib/wifi'

const sampleNetwork: Network = { ssid: 'Studio Guest', password: 'welcome-to-studio', security: 'WPA', hidden: false }
const blankNetwork: Network = { ...sampleNetwork, ssid: '', password: '' }
const defaults: CardOptions = { title: 'Guest WiFi', caption: 'Scan to connect', size: 176, showName: false, showPassword: false }

export default function App() {
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const [network, setNetwork] = useState<Network | null>(sampleNetwork)
  const [sample, setSample] = useState(true)
  const [options, setOptions] = useState(defaults)
  const [resetCount, setResetCount] = useState(0)
  const [message, setMessage] = useState('')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  function reset() {
    setResetCount(n => n + 1); setNetwork(null); setOptions(defaults); setSample(false); setMessage('Form and card reset.')
  }
  return <>
    <header><div className="bar"><div className="brand"><span className="brand-icon"><Wifi /></span>Yarpen Studio</div>
      <button className="theme" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun /> : <Moon />}</button></div></header>
    <main>
      <div className="intro"><h1>WiFi QR Generator<span>.</span></h1><p>Create a scannable WiFi card and share your connection in seconds.</p></div>
      <div className="workspace"><div className="controls">
        <NetworkForm key={resetCount} initial={resetCount ? blankNetwork : sampleNetwork} onReset={reset} onGenerate={value => { setNetwork(value); setSample(false); setMessage('QR code generated for ' + value.ssid + '.') }} />
        <Customize options={options} change={setOptions} />
      </div><Preview network={network} options={options} sample={sample} /></div>
      <div className="notice"><ShieldCheck /><div><strong>Private by design</strong><p>Your network details never leave this device. The QR code contains your WiFi credentials, so share it with care.</p></div></div>
      <p className="sr-only" role="status">{message}</p>
    </main>
    <footer><span><Wifi />Yarpen Studio</span><span><LockKeyhole />Processed on your device</span></footer>
  </>
}
