import React from 'react'
import Image from 'next/image'
import { promises as fs } from 'fs'
import path from 'path'
import { Metadata } from 'next'
import { Quote } from 'lucide-react'

export const metadata: Metadata = {
  title: 'KUCC President',
  description: 'Current President of Kathmandu University Computer Club (KUCC)',
}

/* ---- Adjust these if your team.json uses different key names ---- */
const NAME_KEYS = ['name', 'fullName']
const ROLE_KEYS = ['role', 'position', 'title', 'designation']
const MESSAGE_KEYS = ['message', 'presidentMessage', 'quote', 'bio']
const IMAGE_KEYS = ['image', 'img', 'photo', 'href', 'src', 'avatar']

type Person = Record<string, unknown>

const pick = (o: Person, keys: string[]) => {
  for (const k of keys) if (o[k] != null && o[k] !== '') return o[k]
  return undefined
}

// Message: known keys -> any key that looks like one -> longest prose string on the person
function findMessage(o: Person): unknown {
  const known = pick(o, MESSAGE_KEYS)
  if (known) return known
  const loose = Object.entries(o).find(([k, v]) => /message|quote|note|words|speech|about|desc/i.test(k) && v)
  if (loose) return loose[1]
  const longest = Object.entries(o)
    .filter(([k, v]) => typeof v === 'string' && v.length > 60 && !IMAGE_KEYS.includes(k))
    .sort((a, b) => String(b[1]).length - String(a[1]).length)[0]
  return longest?.[1]
}

// Walk any JSON shape (array, {members: []}, {board: {...}}) and collect objects
function collect(node: unknown, out: Person[] = []): Person[] {
  if (Array.isArray(node)) node.forEach((n) => collect(n, out))
  else if (node && typeof node === 'object') {
    out.push(node as Person)
    Object.values(node).forEach((v) => collect(v, out))
  }
  return out
}

const TEAM_DIR = path.join(process.cwd(), 'public/team')

const exists = (p: string) =>
  fs.access(p).then(
    () => true,
    () => false
  )

// public/team/team.json: newest year first, so 2027 is picked up automatically
async function getLatestTeam() {
  const file = path.join(TEAM_DIR, 'team.json')
  if (!(await exists(file))) return null

  const allYears = JSON.parse(await fs.readFile(file, 'utf-8')) as Record<string, unknown>
  const years = Object.keys(allYears)
    .filter((y) => /^\d{4}$/.test(y))
    .sort((a, b) => Number(b) - Number(a))

  if (years.length === 0) return null
  const year = years[0]
  return { year, data: allYears[year] }
}

// Absolute / URL paths are used as-is. Relative ones are checked against
// public/ first, then against the year folder.
async function resolveImage(src: string, year: string) {
  if (!src) return ''
  if (/^(https?:)?\//.test(src)) return src
  const clean = src.replace(/^\.?\//, '')
  if (await exists(path.join(process.cwd(), 'public', clean))) return `/${clean}`
  return `/team/${year}/${clean}`
}

async function getPresident() {
  const team = await getLatestTeam()
  if (!team) return null

  const people = collect(team.data)

  const match =
    people.find((p) => {
      const role = String(pick(p, ROLE_KEYS) ?? '')
      return /president/i.test(role) && !/vice|vp/i.test(role)
    }) ?? people.find((p) => findMessage(p))

  if (!match) return null

  const msg = findMessage(match)
  const paragraphs = (Array.isArray(msg) ? msg : String(msg ?? '').split(/\n+/))
    .map((s) => String(s).trim())
    .filter(Boolean)

  return {
    name: String(pick(match, NAME_KEYS) ?? 'President'),
    role: `${String(pick(match, ROLE_KEYS) ?? 'President')}, KUCC Board ${team.year}`,
    year: team.year,
    image: await resolveImage(String(pick(match, IMAGE_KEYS) ?? ''), team.year),
    paragraphs,
  }
}

export default async function PresidentSection() {
  const president = await getPresident()
  if (!president) return null

  const [lead, ...rest] = president.paragraphs
  // A single long paragraph reads better as body text than as a giant lead
  const useLead = !!lead && (rest.length > 0 || lead.length < 220)
  const body = useLead ? rest : president.paragraphs

  return (
    <section id="president" className="section border-line border-t">
      <div className="wrap">
        <h2 className="text-brand mb-10 text-3xl font-semibold sm:text-4xl">Message from our President</h2>

        <article className="border-frame bg-page flex flex-col overflow-hidden border sm:flex-row sm:items-stretch">
          {/* Compact portrait: fixed width on mobile and desktop so the photo stays sharp and balanced */}
          <div className="border-line flex shrink-0 justify-center border-b p-5 sm:border-b-0 sm:border-r sm:p-6">
            <div className="relative aspect-[4/5] w-44 overflow-hidden sm:w-52 lg:w-60">
              {president.image && (
                <Image
                  src={president.image}
                  alt={`${president.name}, KUCC President`}
                  fill
                  sizes="(min-width: 1024px) 15rem, (min-width: 640px) 13rem, 11rem"
                  className="object-cover object-top"
                />
              )}
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-5 p-6 lg:p-8">
            <Quote size={32} className="text-brand shrink-0" aria-hidden />

            {useLead && (
              <p className="text-brand max-w-2xl text-xl font-semibold leading-snug sm:text-2xl">{lead}</p>
            )}

            {body.length > 0 && (
              <div className="stack max-w-2xl">
                {body.map((t, i) => (
                  <p key={i} className="fs-text text-muted-c leading-relaxed">
                    {t}
                  </p>
                ))}
              </div>
            )}

            <footer className="border-line mt-auto flex flex-col gap-0.5 border-t pt-4">
              <p className="text-brand text-xl font-semibold sm:text-2xl">{president.name}</p>
              <p className="fs-small text-muted-c">{president.role}</p>
            </footer>
          </div>
        </article>
      </div>
    </section>
  )
}