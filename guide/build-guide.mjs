/**
 * Génère la source YAML des compendiums du guide (src/packs/guide, guide complet réservé au MJ, et src/packs/guide-joueurs, pages utiles aux joueurs)
 * à partir des pages HTML de guide/html/fr/.
 * Dans les pages, `@@page:<fichier>@@` devient un lien vers la page du guide, et `@@img:<nom>@@` le chemin de la capture assets/guide/<nom>.webp.
 * Les identifiants sont fixes pour que les liens et les mises à jour restent stables : `npm run guide`, puis `npm run YMLtoLDB` (Foundry fermé).
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "fs"
import yaml from "js-yaml"

const SYSTEM_ID = "dangerousgary"

/** Pages du guide : fichier HTML, identifiant de page, titre */
const PAGES = {
  introduction: { id: "nU5S7qoXnx7VCATH", title: "Introduction" },
  options: { id: "B5mvayI7qCFZcDBz", title: "Réglages" },
  personnage: { id: "AjSC5t5kjsmsNFZq", title: "Le Personnage" },
  classes: { id: "mdWehQH6tzWz2xyA", title: "Classes, talents et artefacts" },
  rencontre: { id: "01Y5Jr6ZBUXkRBYz", title: "La Rencontre" },
  jets: { id: "H6d2D2QVYtF1Kwbx", title: "Jets et messages" },
  combat: { id: "EDrxwaqLnf5XCESY", title: "Combat et macros" },
}

/**
 * Les deux guides : le guide complet, réservé au MJ, et le guide des joueurs, limité aux pages qui les concernent.
 * Chacun a son compendium et son journal à identifiant fixe ; les pages gardent leurs identifiants dans les deux.
 * Dans les pages, `<!--mj-->…<!--/mj-->` n'est gardé que dans le guide complet, `<!--joueurs-->…<!--/joueurs-->` que dans le guide des joueurs.
 */
const GUIDES = [
  { pack: "guide", audience: "mj", journalId: "tlbfAE79HHg82HaN", name: "Guide du système (MJ)", file: "Guide_du_systeme", pages: ["introduction", "options", "personnage", "classes", "rencontre", "jets", "combat"] },
  { pack: "guide-joueurs", audience: "joueurs", journalId: "GuideJoueursDG01", name: "Guide du système", file: "Guide_du_systeme_joueurs", pages: ["personnage", "classes", "jets", "combat"] },
]

let missing = 0

const imagePath = (name) => {
  const path = `assets/guide/${name}.webp`
  if (!existsSync(path)) {
    console.warn(`Image absente : ${path}`)
    missing++
  }
  return `systems/${SYSTEM_ID}/${path}`
}

for (const guide of GUIDES) {
  // Lien vers une page du même guide ; une page absente de ce guide (guide des joueurs) devient son seul titre, en gras
  const pageLink = (file) => {
    const page = PAGES[file]
    if (!page) throw new Error(`Page inconnue : ${file}`)
    if (!guide.pages.includes(file)) return `<strong>${page.title}</strong>`
    return `@UUID[Compendium.${SYSTEM_ID}.${guide.pack}.JournalEntry.${guide.journalId}.JournalEntryPage.${page.id}]{${page.title}}`
  }

  const pages = guide.pages.map((file, index) => {
    const page = PAGES[file]
    const content = readFileSync(`guide/html/fr/${file}.html`, "utf-8")
      .replace(/<!--(mj|joueurs)-->([\s\S]*?)<!--\/\1-->/g, (_, audience, text) => (audience === guide.audience ? text : ""))
      .replace(/@@page:([a-z]+)@@/g, (_, target) => pageLink(target))
      .replace(/@@img:([a-z0-9-]+)@@/g, (_, name) => imagePath(name))
      .trimEnd()
    return {
      _id: page.id,
      name: page.title,
      type: "text",
      title: { show: false, level: 1 },
      image: {},
      text: { format: 1, content },
      video: { controls: true, volume: 0.5 },
      src: null,
      system: {},
      sort: (index + 1) * 100000,
      ownership: { default: -1 },
      flags: {},
      _key: `!journal.pages!${guide.journalId}.${page.id}`,
    }
  })

  const journal = {
    _id: guide.journalId,
    name: guide.name,
    pages,
    folder: null,
    sort: 0,
    ownership: { default: 0 },
    flags: {},
    _key: `!journal!${guide.journalId}`,
  }

  const dir = `src/packs/${guide.pack}`
  if (existsSync(dir)) for (const f of readdirSync(dir)) rmSync(`${dir}/${f}`)
  mkdirSync(dir, { recursive: true })
  const fileName = `${dir}/journal_${guide.file}_${guide.journalId}.yml`
  writeFileSync(fileName, yaml.dump(journal, { lineWidth: -1, noRefs: true }))
  console.log(`${fileName} : ${pages.length} pages`)
}
if (missing) console.warn(`${missing} image(s) absente(s)`)
