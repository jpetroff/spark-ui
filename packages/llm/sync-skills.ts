import fs from 'node:fs'

for (const name of fs.readdirSync('skills')) {
  const skill = 'skills/' + name
  for (const agent of ['.agents', '.claude']) {
    const dest = '../../' + agent + '/' + skill
    fs.mkdirSync(dest, { recursive: true })
    fs.copyFileSync(skill + '/SKILL.md', dest + '/SKILL.md')
  }
}
