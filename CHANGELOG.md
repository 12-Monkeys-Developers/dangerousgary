# 1.5.3

- Amélioration de la traduction espagnole par @markirian

# 1.5.2

- Traduction espagnole de l'interface (fiches, tchat, réglages, suivi de combat) ; les compendiums (talents, guides) restent en français

# 1.5.1

- Fiches Personnage et Rencontre : quand la fenêtre est plus haute que l'écran (1920×1080 avec mise à l'échelle Windows, par exemple), son contenu défile avec une barre de défilement au lieu d'être coupé
- Statistiques : comptage anonyme des mondes actifs. Au chargement du monde par le MJ, le système envoie une clé aléatoire propre au monde et les versions de Foundry et du système, rien d'autre

# 1.5.0

- Guide : le compendium du guide complet, réservé au MJ, s'appelle désormais « Guide du système (MJ) » ; un nouveau compendium « Guide du système », ouvert à tous en lecture, ne garde que les pages utiles aux joueurs (le Personnage, Classes, talents et artefacts, Jets et messages, Combat et macros), sans les passages destinés au MJ ; la page des classes n'y est visible des joueurs que si le réglage « Classes et Talents » est actif, comme les passages des autres pages qui parlent des classes, des talents et des artefacts
- Repos : la pause et les repos demandent une confirmation dans une fenêtre, depuis la fiche comme depuis une macro
- Tchat : la carte d'une sauvegarde de classe affiche « Sauvegarde de classe » sur une ligne et la caractéristique avec sa valeur sur la suivante ; le résultat du jet ne se coupe plus sur deux lignes
- Technique : l'utilisation d'une capacité d'artefact devient une méthode publique de l'acteur, actor.useArtefactCapacity(itemId, capacityKey), utilisée par la fiche de personnage et utilisable par les modules (HUD…)
- Onglet Classes et Talents : chaque classe a une icône, l'objet de son représentant dans le livre à la couleur de sa robe ; le libellé « Talents » disparaît, les talents sont en retrait sous le nom de leur classe, et le dé de chaque talent est aligné sous la valeur du niveau
- L'onglet et le réglage « Classe et talents » s'appellent désormais « Classes et Talents »
- Onglet Équipement : l'infobulle de description d'un équipement ou d'un artefact, et celle d'un artefact inutilisable, s'affichent au-dessus de la ligne
- Onglet Équipement : un équipement ou un artefact qui a sa propre image (autre que l'image par défaut) l'affiche en icône devant son nom (pour un artefact, elle remplace la gemme) ; un clic sur l'icône, ou sur la gemme d'un artefact sans image, ouvre la fiche de l'objet
- Fiches Personnage, Rencontre et d'objet (équipement, attaque, talent, artefact) : en mode Lecture, un clic sur le portrait ou l'image l'ouvre en grand (fenêtre d'image de Foundry, partageable par le MJ) ; on ne le change qu'en mode Écriture
- Fiches Personnage, Rencontre et d'objet (artefact, équipement, attaque, talent) : le portrait ou l'image de l'en-tête garde ses proportions au lieu d'être écrasé dans le carré

# 1.4.4

- Artefacts : un artefact peut être une arme (formule de dégâts et dommages critiques, dé dans sa ligne de l'onglet Équipement, glissable dans la barre de macros) ; une capacité peut infliger des dégâts (formule par capacité, dé à côté de la main quand elle est débloquée)
- Formules de dégâts : elles acceptent les caractéristiques du lanceur, @for, @dex, @vol (actuelles) et @formax, @dexmax, @volmax (maxima), par exemple ceil(@vol/2)
- Onglet Classe et talents : en mode Lecture, seules les classes où le personnage a des niveaux sont affichées (un message remplace la grille s'il n'en a aucune) ; en mode édition, toutes les classes restent affichées pour pouvoir y déposer des talents

# 1.4.3

- Onglet Équipement : un artefact grisé (aucune classe nécessaire possédée) l'explique en infobulle : « Vous ne possédez aucune des classes nécessaires à l'usage de l'artefact »
- Onglet Équipement : les artefacts s'affichent sur deux colonnes, comme les équipements
- Osmose : la case « Dans un Donjon » est visible même décochée (cadre rouge sur fond clair)
- Onglet Équipement : un équipement ou un artefact ne se dépose qu'en mode édition ; en mode édition, les boutons Équiper et dégâts laissent la place à Éditer et Supprimer ; la suppression demande une confirmation (fenêtre standard de Foundry)
- Suppression d'un talent ou d'un équipement : le MJ supprime sans confirmation par Maj+Clic, rappelé dans l'infobulle du bouton
- Classe et talents : en mode édition, un talent n'affiche plus que ses boutons Éditer et Supprimer, avec une infobulle chacun ; la suppression d'un talent demande une confirmation (fenêtre standard de Foundry)
- Talents spéciaux (\*) : la règle (utilisable hors de son tour ou en plus d'une autre action, un seul par round) est rappelée en infobulle sur la case Spécial de la fiche Talent et en tête de l'infobulle d'un talent spécial dans l'onglet Classe et talents
- Classe et talents : un talent de niveau X ne peut être déposé que si le personnage a déjà un talent de chaque niveau inférieur dans la même classe ; sinon un avertissement s'affiche
- Classe et talents : le niveau d'une classe n'est plus modifiable à la main ; il est seulement affiché et suit le nombre de talents de la classe déposés sur la fiche
- Assassin : nouveau compendium « Talents (MJ) », réservé au MJ, avec un dossier Assassin et les 9 talents de la classe (livre de base p. 102-103). Sur la fiche, le bloc Assassin disparaît : la classe s'affiche en dixième position de l'onglet Classe et talents, pour le MJ seul et seulement si un talent d'Assassin a été déposé, sous la forme « Assassin (X) » avec X la valeur de sa sauvegarde (moyenne inférieure des maxima de FOR, DEX et VOL, rappelée en infobulle) ; le niveau suit le nombre de talents déposés

# 1.4.2

- Release technique : mise à jour de la CI

# 1.4.1

- Osmose : un personnage dont la case « Dans un Donjon » est cochée porte une pastille violette avec l'icône de donjon en haut à droite de son token
- Repos : les quatre repos (Pause, Repos, Repos sécurisé, Repos médicalisé) quittent le menu de la barre de titre pour quatre icônes dans l'en-tête de la fiche de personnage, glissables dans la barre de macros ; chaque repos est annoncé dans le tchat avec les PV et caractéristiques avant et après
- Santé : une caractéristique tombée à 0 pose son état (Force → Mort et combattant vaincu, Dextérité → Paralysé, Volonté → Inconscient), retiré quand elle remonte au-dessus de 0 ; une sauvegarde de Force ratée après des dégâts qui entament la Force pose l'état Inconscient (choc) ; la sauvegarde de Force est aussi proposée après l'échec d'un talent, les dégâts supplémentaires d'un effet spécial et les dégâts d'un effet continu
- Osmose : un clic sur le mot Osmose (onglet Classe et talents) lance la sauvegarde d'Osmose ; ratée, une case de la jauge est cochée et la carte indique l'Atout d'Osmose de la classe la plus haute, ou la Disparition si les trois cases l'étaient déjà
- Osmose : nouvelle case « Donjon » après la jauge (signalée dans l'en-tête de la fiche) ; dans un Donjon, la sauvegarde de classe d'un talent reçoit un bonus de +3 par case cochée, et un 1 sur une sauvegarde fait proposer la sauvegarde d'Osmose par un bouton sur la carte du tchat

# 1.4.0

- Ciblage : un jet de dégâts lancé avec des tokens ciblés applique les dégâts à chaque cible (armure déduite, armure équipée pour un personnage), les dégâts qui débordent des PV étant retirés de la Force ; la carte du tchat liste les cibles et propose la sauvegarde de Force. Les joueurs ne voient que les dégâts infligés à une rencontre, le MJ voit son armure et les dégâts réels
- Nouveau réglage « Dévoiler les capacités des artefacts » (désactivé par défaut) : sans lui, un joueur ne voit plus que les capacités dont son personnage a le niveau requis, les autres étant masquées
- Fiche de personnage, onglet Équipement : l'infobulle d'un artefact affiche sa description puis ses capacités avec leur niveau requis ; sans le réglage « Dévoiler les capacités des artefacts », un joueur n'y voit que les capacités accessibles, et seules les classes nécessaires dont il atteint le niveau sont affichées (sur la fiche de personnage comme sur la fiche de l'artefact)
- Classe Assassin native, réservée aux PNJ et au MJ : bloc dédié, talents embarqués, sauvegarde calculée sur la moyenne arrondie à l’inférieur des maxima de FOR/DEX/VOL, jets et macros privés MJ. Les joueurs ne voient pas la classe sur les talents ni les artefacts ; un transfert de propriété vers un joueur est bloqué tant que ces données subsistent.
- Rencontre : une attaque avec des dégâts peut être glissée dans la barre de macros (Clic : jet de dégâts, Maj+Clic : options) ; la macro s'applique au token sélectionné de cette rencontre
- Attaques des rencontres : cases « Dommages critiques » (dé explosif) et « Ignore l'armure », et effets spéciaux déclenchés par le résultat du dé de dégâts ou à chaque coup (dégâts supplémentaires, perte de FOR/DEX/VOL, sauvegarde pour l'éviter, texte libre) ; la carte de dégâts les applique à la cible ou propose la sauvegarde
- États : le système propose sa propre liste d'états sur le HUD des tokens ; Contraint, Étourdi, Ralenti et Aveugle rendent les attaques contraintes, Exalté les rend exaltées, Malchance fait lancer deux dés aux sauvegardes en gardant le pire
- Tchat : la carte d'une sauvegarde de classe (Maj+Clic sur une caractéristique, talent) l'indique dans son libellé, au lieu de la seule infobulle
- Fiches Personnage et Rencontre : le nom n'est modifiable qu'en mode Écriture, de même que l'armure d'une rencontre ; un talent ne peut être déposé sur un personnage qu'en mode Écriture
- Rencontre : cadre « Défenses » — attaques contre elle contraintes ou exaltées, dégâts reçus divisés par deux ou lancés avec deux dés en gardant le plus bas, aura de terreur (attaques contraintes pour les donjexeurs dont le niveau le plus élevé ne dépasse pas l'aura) ; ces défenses s'appliquent au jet de dégâts quand la rencontre est ciblée
- Effets continus : un effet spécial d'attaque peut être coché « chaque round » (dégâts, perte de FOR/DEX/VOL ou d'XP) ; il est posé sur la cible, affiché sur son token et sa fiche, et proposé au MJ à chaque changement de round sur une carte de tchat (Appliquer / Mettre fin à l'effet). Une rencontre peut aussi avoir une régénération de PV par round
- Suivi de combat : le bouton « A joué » est le dernier des boutons d'un combattant ; un joueur peut marquer son combattant comme ayant joué mais ne peut plus l'annuler, le MJ change l'état de tous librement
- Suivi de combat : les boutons Tour précédent et Tour suivant sont retirés ; le bouton Round suivant n'est cliquable que lorsque tous les combattants (hors vaincus) ont joué ; un clic du MJ sur un combattant sélectionne son token, centre la vue et en fait le combattant actif
- Correction : sur la fiche d'un artefact, le bouton d'édition de la description d'une capacité était coupé ou recouvrait le texte
- Correction : dans le suivi de combat, les infobulles des boutons Masquer, Vaincu, Ping et Centrer affichaient leur clé au lieu de leur traduction (clés renommées en V14) ; le bouton « A joué » n'était plus affiché aux joueurs
- Fiches : le texte indicatif d'un champ de formule vide (« formule, ex. 1d6 ») est en italique et estompé, pour ne plus être confondu avec une valeur saisie

# 1.3.8

- Guide du système : nouveau compendium « Guide du système » (7 pages illustrées : réglages, personnage, classes et artefacts, rencontre, jets, combat et macros), réservé au MJ par défaut
- Correction : l'utilisation d'une capacité d'artefact depuis la fiche de personnage ne faisait rien (identifiant de l'artefact absent du bouton)
- Compatibilité : Foundry VTT V14 uniquement
- Visibilité des jets selon le mode choisi dans le tchat via l'API V14 (`core.rollMode` est déprécié)
- Suivi de combat : le libellé du bouton « A joué » est traduit (anglais : « Has acted »)

# 1.3.7

- Fiches items (Équipement, Attaque, Talent, Artefact) : le nom n'est modifiable qu'en mode Écriture
- Correction de l'infobulle de description des attaques (Rencontre), des items et des talents (Personnage) : une description contenant un jet (ex. `[[/r 1d6]]`) ou un lien ne s'affiche plus dans le nom
- Technique : fins de ligne LF dans tout le dépôt (`.gitattributes`, `.editorconfig`)

# 1.3.6

- Release technique : correction de l'url du manifeste

# 1.3.5

- Ajoute le support de Foundry V14
- Personnage, onglet Talents, drop d'un talent : message d'avertissement si le talent est déjà possédé
- Personnage, onglet Talents : ajout de la scrollbar verticale

# 1.3.0

- Artefacts : nouveau type d'item avec capacités utilisables et message dédié dans le chat
- Mise à jour automatique du niveau de classe lors de l'ajout ou la suppression d'un talent
- Slider Lecture/Écriture sur les fiches items (Équipement, Attaque, Talent, Artefact)
- Slider Lecture/Écriture sur les fiches actors (Personnage, Rencontre)
- Drag-and-drop d'un talent vers la hotbar : crée une macro de jet de sauvegarde de classe

# 1.2.0

- Combat tracker : les combattants qui ont déjà joué sont automatiquement placés après ceux qui n'ont pas encore joué (bouton "A joué" pour le MJ et les owners)
- Combat tracker : au début de chaque round, les PJ sont classés par dextérité décroissante
- Combat tracker : le drag-and-drop reste disponible pour réordonner librement pendant le round
- Combat tracker : les combattants ayant joué sont visuellement atténués (opacité réduite)
- Attaques contraintes et exaltées : Shift+Clic sur le dé de dégâts pour choisir le type d'attaque (contrainte = 1d4, exaltée = dégâts max)
- Macro hotbar arme : Shift+Clic ouvre le dialogue d'options de dégâts
- Zone de saisie libre "Équipement divers" sous la liste d'items dans l'onglet Équipement
- Shift+Clic sur une caractéristique (fiche personnage) : jet de classe (valeur max)
- Drag-and-drop des caractéristiques vers la hotbar (Clic : jet normal, Shift+Clic : jet de classe)
- Infobulle dans le chat précisant le type de sauvegarde (caractéristique ou classe)
- Correction de l'affichage des items en mode sombre : labels, listes déroulantes et champs de saisie désormais lisibles sur les fiches Talent, Équipement et Attaque

# 1.1.1

- Release officielle
- Un équipement de type Arme peut être ajouté à la hotbar : il permet de lancer les dégâts
- Prise en compte du thème Sombre
- Grid : 1,5m par défaut

# 1.1.0

- Combat tracker personnalisé avec initiative de groupe (PJ puis PNJ) et réordonnancement par drag-and-drop
- Ajout des dégâts critiques sur les armes (dés explosifs) avec indicateur visuel dans le chat et l'inventaire
- Ajout de la catégorie d'arme avec pré-remplissage automatique des dégâts et du critique
- Nouveau sous-type d'équipement : Artefact (disponible si l'option Classes & Talents est activée)
- Perte de PV (et de FOR si insuffisant) en cas d'échec d'un jet de talent, avec indication dans le chat

# 1.0.0

- Première version beta
