/** Compendium du guide des joueurs et page « Classes, talents et artefacts » (identifiants fixes, guide/build-guide.mjs) */
const PLAYER_GUIDE_PACK = "dangerousgary.guide-joueurs"
const CLASSES_GUIDE_PAGE = "mdWehQH6tzWz2xyA"

/**
 * Page de journal du système : dans le guide des joueurs, la page des classes suit le réglage « Classes et Talents »,
 * comme l'onglet de la fiche. Réglage désactivé, un joueur n'y a aucun droit (absente de la table des matières, liens refusés) ;
 * le MJ la voit toujours. Les autres pages et journaux gardent le calcul de Foundry.
 */
export default class DangerousGaryJournalEntryPage extends foundry.documents.JournalEntryPage {
  /** @inheritDoc */
  getUserLevel(user) {
    user ||= game.user
    if (this.id === CLASSES_GUIDE_PAGE && this.compendium?.collection === PLAYER_GUIDE_PACK && !user.isGM && !classesEnabled()) {
      return CONST.DOCUMENT_OWNERSHIP_LEVELS.NONE
    }
    return super.getUserLevel(user)
  }
}

/**
 * Le réglage « Classes et Talents » est-il actif ? Faux tant que les réglages du monde ne sont pas chargés.
 * @returns {boolean}
 */
function classesEnabled() {
  try {
    return game.settings.get("dangerousgary", "enableClasses")
  } catch {
    return false
  }
}
