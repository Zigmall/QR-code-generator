export type Security = 'WPA' | 'WEP' | 'nopass'
export interface Network {
  ssid: string
  password: string
  security: Security
  hidden: boolean
}

export interface CardOptions {
  title: string
  caption: string
  size: number
  showName: boolean
  showPassword: boolean
}

export function validate(network: Network) {
  const errors: Partial<Record<'ssid' | 'password', string>> = {}
  if (!network.ssid.trim()) errors.ssid = 'Enter a network name.'
  else if (new TextEncoder().encode(network.ssid).length > 32) errors.ssid = 'Use a network name of 32 bytes or fewer.'
  if (network.security !== 'nopass' && !network.password) errors.password = 'Enter the WiFi password.'
  else if (network.security !== 'nopass' && new TextEncoder().encode(network.password).length > 64) errors.password = 'Use a password of 64 bytes or fewer.'
  return errors
}

function escapeField(value: string) {
  return value.replace(/[\\;,:"]/g, character => '\\' + character)
}

export function wifiPayload(network: Network) {
  const password = network.security === 'nopass' ? '' : 'P:' + escapeField(network.password) + ';'
  return 'WIFI:T:' + network.security + ';S:' + escapeField(network.ssid) + ';' + password + 'H:' + network.hidden + ';;'
}
