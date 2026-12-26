import test from 'node:test'
import assert from 'node:assert/strict'
import { validate, wifiPayload, type Network } from '../src/lib/wifi.ts'

const network: Network = { ssid: 'NetworkName', password: 'Password', hidden: false, security: 'WPA' }

test('encodes a WPA network', () => {
  assert.equal(wifiPayload(network), 'WIFI:T:WPA;S:NetworkName;P:Password;H:false;;')
})

test('encodes WPA2/WPA3 Personal transition mode and requires a password', () => {
  const mixed: Network = { ...network, security: 'WPA2/WPA3' }
  assert.equal(wifiPayload(mixed), 'WIFI:T:WPA;S:NetworkName;P:Password;H:false;;')
  assert.ok(validate({ ...mixed, password: '' }).password)
})

test('escapes reserved characters in both fields and preserves Unicode', () => {
  const value = 'Łódź\\;,:"'
  const encoded = 'Łódź\\\\\\;\\,\\:\\"'
  assert.equal(wifiPayload({ ssid: value, password: value, security: 'WEP', hidden: true }),
    'WIFI:T:WEP;S:' + encoded + ';P:' + encoded + ';H:true;;')
})

test('excludes credentials from open networks', () => {
  assert.equal(wifiPayload({ ...network, security: 'nopass' }), 'WIFI:T:nopass;S:NetworkName;H:false;;')
  assert.deepEqual(validate({ ...network, password: '', security: 'nopass' }), {})
})

test('validates required fields and counts bytes', () => {
  assert.ok(validate({ ...network, ssid: ' ' }).ssid)
  assert.ok(validate({ ...network, password: '' }).password)
  assert.ok(validate({ ...network, ssid: 'é'.repeat(17) }).ssid)
  assert.deepEqual(validate({ ...network, ssid: 'é'.repeat(16) }), {})
  assert.ok(validate({ ...network, password: 'a'.repeat(65) }).password)
})
