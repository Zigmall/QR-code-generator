import { useState, type FormEvent } from 'react'
import { ChevronDown, Eye, EyeOff, KeyRound, LockKeyhole, QrCode, RotateCcw, SlidersHorizontal, Wifi } from 'lucide-react'
import { validate, type Network, type Security } from '../lib/wifi'

interface Props {
  initial: Network
  onGenerate: (network: Network) => void
  onReset: () => void
}

export function NetworkForm({ initial, onGenerate, onReset }: Props) {
  const [values, setValues] = useState(initial)
  const [visible, setVisible] = useState(false)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  function update<K extends keyof Network>(key: K, value: Network[K]) {
    const next = { ...values, [key]: value }
    setValues(next)
    if (Object.keys(errors).length) setErrors(validate(next))
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const issues = validate(values)
    setErrors(issues)
    const first = issues.ssid ? 'ssid' : issues.password ? 'password' : null
    if (first) document.getElementById(first)?.focus()
    else onGenerate({ ...values, password: values.security === 'nopass' ? '' : values.password })
  }

  return <section className="panel settings">
    <h2><span className="icon-tile"><SlidersHorizontal /></span>Network settings</h2>
    <form onSubmit={submit} noValidate autoComplete="off">
      <label htmlFor="ssid">Network name <span>(SSID)</span></label>
      <div className="field"><Wifi /><input id="ssid" placeholder="Enter network name" value={values.ssid} onChange={e => update('ssid', e.target.value)} aria-invalid={!!errors.ssid} aria-describedby={errors.ssid ? 'ssid-error' : undefined} /></div>
      {errors.ssid && <small id="ssid-error" role="alert">{errors.ssid}</small>}
      <label htmlFor="security">Security type</label>
      <div className="field"><LockKeyhole /><select id="security" value={values.security} onChange={e => update('security', e.target.value as Security)}>
        <option value="WPA">WPA / WPA2</option>
        <option value="WPA2/WPA3">WPA2 / WPA3 Personal</option>
        <option value="WEP">WEP</option>
        <option value="nopass">Open network</option>
      </select><ChevronDown className="trailing" /></div>
      {values.security !== 'nopass' && <><label htmlFor="password">WiFi password</label>
        <div className="field"><KeyRound /><input id="password" autoComplete="off" type={visible ? 'text' : 'password'} placeholder="Enter WiFi password" value={values.password} onChange={e => update('password', e.target.value)} aria-invalid={!!errors.password} aria-describedby={errors.password ? 'password-error' : undefined} />
          <button type="button" className="eye" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff /> : <Eye />}</button></div>
        {errors.password && <small id="password-error" role="alert">{errors.password}</small>}</>}
      <label className="check"><input type="checkbox" checked={values.hidden} onChange={e => update('hidden', e.target.checked)} />Hidden network</label>
      <div className="form-actions"><button className="primary" type="submit"><QrCode />Generate QR Code</button>
        <button type="button" onClick={onReset}><RotateCcw />Reset</button></div>
    </form>
  </section>
}
