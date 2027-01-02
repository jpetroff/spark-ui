import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { assertPublishable, publicRegistryUrl } from './release-scan.ts'

test('release builds accept only a public registry URL', () => {
  const coder = process.env.CODER_AGENT_URL
  process.env.CODER_AGENT_URL = 'https://coder.company.example'
  try {
    assert.equal(publicRegistryUrl('https://ui.example.com/r/'), 'https://ui.example.com/r')
    for (const value of [
      undefined,
      '',
      'not a url',
      'http://ui.example.com/r',
      'https://localhost:5173/r',
      'https://192.168.1.5/r',
      'https://[::1]/r',
      'https://registry.intranet/r',
      'https://5173--main--ui--me.coder.company.example/r',
      'https://ui.example.com',
    ])
      assert.throws(() => publicRegistryUrl(value), /REGISTRY_BASE_URL/, String(value))
  } finally {
    if (coder === undefined) delete process.env.CODER_AGENT_URL
    else process.env.CODER_AGENT_URL = coder
  }
})

test('the release scan reports private details by file', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'spark-release-'))
  try {
    fs.mkdirSync(path.join(dir, 'r'))
    fs.writeFileSync(path.join(dir, 'index.html'), '<a href="https://ui.example.com">Docs</a>')
    assert.equal(assertPublishable(dir), 1)
    fs.writeFileSync(path.join(dir, 'r/a.json'), '{"homepage":"https://dev.host.intranet"}')
    fs.writeFileSync(path.join(dir, 'core.123'), '')
    assert.throws(
      () => assertPublishable(dir),
      (error: Error) =>
        error.message.includes('r/a.json: contains internal hostname') &&
        error.message.includes('core.123: forbidden file'),
    )
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
