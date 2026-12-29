#!/usr/bin/env node
// Llena este repo desde gabrielneuman.com: lee el índice público de skills
// (/.well-known/agent-skills/index.json), baja el SKILL.md y el pruebas.md de
// cada agente de /agentes/, revisa la huella sha256 del SKILL.md, borra los que
// ya no están en el sitio y rehace la tabla del README.
// Sin dependencias. Lo corre el workflow «Sincronizar con el sitio» cada mañana.
// Uso: node scripts/sincronizar.mjs [--sitio https://www.gabrielneuman.com]
import { createHash } from 'node:crypto'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const i = process.argv.indexOf('--sitio')
const SITIO = (i > -1 ? process.argv[i + 1] : 'https://www.gabrielneuman.com').replace(/\/$/, '')
const UTM = '?utm_source=github&utm_medium=skills&utm_campaign=agentes'
const RAIZ = new URL('..', import.meta.url).pathname
const SKILLS = join(RAIZ, 'skills')

async function traer(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'gneuman-agentes-sync' } })
  if (!r.ok) throw new Error(`${url} contestó ${r.status}`)
  return r.text()
}

const indice = JSON.parse(await traer(`${SITIO}/.well-known/agent-skills/index.json`))
const agentes = (indice.skills ?? []).filter((s) => new URL(s.url).pathname.startsWith('/agentes/'))
if (agentes.length < 10) throw new Error(`El índice trae ${agentes.length} agentes; esperaba 10 o más. No toco nada.`)

mkdirSync(SKILLS, { recursive: true })
const filas = []
for (const a of agentes) {
  if (!/^[a-z0-9-]+$/.test(a.name)) throw new Error(`Nombre raro en el índice: ${a.name}`)
  const skill = await traer(a.url)
  const huella = 'sha256:' + createHash('sha256').update(skill).digest('hex')
  if (a.digest && a.digest !== huella) throw new Error(`${a.name}: la huella no coincide con el índice`)
  const dir = join(SKILLS, a.name)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'SKILL.md'), skill)
  try {
    writeFileSync(join(dir, 'pruebas.md'), await traer(a.url.replace(/SKILL\.md$/, 'pruebas.md')))
  } catch {
    rmSync(join(dir, 'pruebas.md'), { force: true })
  }
  const titulo = skill.match(/^# (.+)$/m)?.[1]?.trim() ?? a.name
  const para = (a.description ?? '').split(/ Úsal[ao] /)[0].replace(/\|/g, '\\|').trim()
  filas.push(`| [${titulo}](skills/${a.name}/SKILL.md) | ${para} | [Página](${SITIO}/agentes/${a.name}/${UTM}) |`)
}

const vivos = new Set(agentes.map((a) => a.name))
for (const d of readdirSync(SKILLS)) if (!vivos.has(d)) rmSync(join(SKILLS, d), { recursive: true, force: true })

const readme = join(RAIZ, 'README.md')
const base = existsSync(readme) ? readFileSync(readme, 'utf8') : ''
const ini = '<!-- agentes:inicio (lo genera scripts/sincronizar.mjs; no editar a mano) -->'
const fin = '<!-- agentes:fin -->'
const tabla = `${ini}\n\n| Agente | Para qué | En el sitio |\n|---|---|---|\n${filas.join('\n')}\n\n${fin}`
if (!base.includes(ini)) throw new Error('El README no tiene las marcas de la tabla de agentes.')
const nuevo = base
  .replace(base.slice(base.indexOf(ini), base.indexOf(fin) + fin.length), () => tabla)
  .replace(/\*\*\d+ agentes\*\*/, `**${agentes.length} agentes**`)
writeFileSync(readme, nuevo)
console.log(`${agentes.length} agentes sincronizados desde ${SITIO}`)
