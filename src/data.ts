export type ModuleSection = {
  id: string;
  title: string;
};

export type Chapter = {
  id: string;
  title: string;
  sections?: ModuleSection[];
};

export type Part = {
  id: string;
  title: string;
  chapters?: Chapter[];
  sections?: ModuleSection[];
};

export type Subject = {
  id: string;
  name: string;
  parts: Part[];
};

export const ecoData: Subject = {
  id: 'eco',
  name: 'Économie',
  parts: [
    {
      id: 'eco-p1',
      title: 'PARTIE I : LA CROISSANCE ÉCONOMIQUE ET SES FACTEURS',
      chapters: [
        {
          id: 'eco-p1-c1',
          title: 'Chapitre 1: La croissance économique',
          sections: [
            { id: 'eco-p1-c1-s1', title: 'Section 1 : Définition et mesure de la croissance' },
            { id: 'eco-p1-c1-s2', title: "Section 2 : L'irrégularité de la croissance" }
          ]
        },
        {
          id: 'eco-p1-c2',
          title: 'Chapitre 2: Les facteurs de la croissance économique',
          sections: [
            { id: 'eco-p1-c2-s1', title: 'Section 1 : La contribution du travail à la croissance économique' },
            { id: 'eco-p1-c2-s2', title: "Section 2 : La contribution de l'investissement à la croissance économique" },
            { id: 'eco-p1-c2-s3', title: 'Section 3 : La contribution des échanges extérieurs de biens et services à la croissance économique' }
          ]
        }
      ]
    },
    {
      id: 'eco-p2',
      title: 'PARTIE II : LES MUTATIONS DES STRUCTURES ÉCONOMIQUES',
      chapters: [
        {
          id: 'eco-p2-c1',
          title: 'Chapitre 1 : Les mutations des structures de la production',
          sections: [
            { id: 'eco-p2-c1-s1', title: 'Section 1 : Les modifications de la répartition sectorielle' },
            { id: 'eco-p2-c1-s2', title: "Section 2 : L'évolution des techniques de production" },
            { id: 'eco-p2-c1-s3', title: 'Section 3 : La concentration des entreprises' }
          ]
        },
        {
          id: 'eco-p2-c2',
          title: 'Chapitre 2 : Les mutations de la consommation',
          sections: [
            { id: 'eco-p2-c2-s1', title: "Section 1 : L'amélioration du niveau de vie" },
            { id: 'eco-p2-c2-s2', title: "Section 2 : L'évolution de la structure de la consommation" },
            { id: 'eco-p2-c2-s3', title: 'Section 3 : Les transformations des modes de vie' }
          ]
        }
      ]
    },
    {
      id: 'eco-p3',
      title: 'PARTIE III : LE DÉVELOPPEMENT DURABLE',
      chapters: [
        {
          id: 'eco-p3-c1',
          title: 'Chapitre 1 : Les coûts de la croissance',
          sections: [
            { id: 'eco-p3-c1-s1', title: 'Section 1 : Les coûts socio-économiques' },
            { id: 'eco-p3-c1-s2', title: 'Section 2 : Les coûts environnementaux' }
          ]
        },
        {
          id: 'eco-p3-c2',
          title: 'Chapitre 2 : Le développement durable',
          sections: [
            { id: 'eco-p3-c2-s1', title: 'Section 1 : Notion de développement durable' },
            { id: 'eco-p3-c2-s2', title: 'Section 2 : Les composantes du développement durable' },
            { id: 'eco-p3-c2-s3', title: 'Section 3 : Les indicateurs du développement durable' }
          ]
        }
      ]
    },
    {
      id: 'eco-p4',
      title: 'PARTIE IV : LA MONDIALISATION ET SES ENJEUX',
      chapters: [
        {
          id: 'eco-p4-c1',
          title: 'Chapitre 1 : Les échanges internationaux de biens et services et leur évolution',
          sections: [
            { id: 'eco-p4-c1-s1', title: 'Section 1 : Présentation des échanges internationaux de biens et services' },
            { id: 'eco-p4-c1-s2', title: "Section 2 : L'essor des échanges internationaux de biens et services" }
          ]
        },
        {
          id: 'eco-p4-c2',
          title: "Chapitre 2 : L'évolution de la structure des échanges internationaux de biens et services",
          sections: [
            { id: 'eco-p4-c2-s1', title: "Section 1 : L'évolution de la structure des échanges internationaux par produit" },
            { id: 'eco-p4-c2-s2', title: 'Section 2 : Le développement du commerce interbranche et intrabranche' },
            { id: 'eco-p4-c2-s3', title: 'Section 3 : La division internationale du travail' },
            { id: 'eco-p4-c2-s4', title: "Section 4 : L'évolution de la structure géographique des échanges mondiaux" }
          ]
        },
        {
          id: 'eco-p4-c3',
          title: 'Chapitre 3 : Les firmes multinationales',
          sections: [
            { id: 'eco-p4-c3-s1', title: 'Section 1 : Notion de firme multinationale' },
            { id: 'eco-p4-c3-s2', title: 'Section 2 : Les différentes formes de filiales' },
            { id: 'eco-p4-c3-s3', title: 'Section 3 : Le développement des échanges intrafirmes' },
            { id: 'eco-p4-c3-s4', title: 'Section 4 : Les mobiles de la multinationalisation' },
            { id: 'eco-p4-c3-s5', title: "Section 5 : Les effets de la multinationalisation sur le pays d'origine et le pays d'accueil" }
          ]
        }
      ]
    }
  ]
};

export const gestionData: Subject = {
  id: 'gestion',
  name: 'Gestion',
  parts: [
    {
      id: 'gest-p1',
      title: 'Chapitre 1 : Module évaluation-consolidation',
      chapters: [
        {
          id: 'gest-p1-c1',
          title: 'I – Notions comptables',
          sections: [
            { id: 'gest-p1-c1-1', title: '1- Sensibilisation' },
            { id: 'gest-p1-c1-2', title: '2- Synthèse (La comptabilité source d\'informations, l\'enregistrement dans les comptes, le principe de la partie double, les emplois et les ressources définitifs)' },
            { id: 'gest-p1-c1-3', title: '3- À retenir' },
            { id: 'gest-p1-c1-4', title: '4- Évaluation' }
          ]
        },
        {
          id: 'gest-p1-c2',
          title: 'II – Etablissement du bilan',
          sections: [
            { id: 'gest-p1-c2-1', title: '1- Sensibilisation' },
            { id: 'gest-p1-c2-2', title: '2- Synthèse (Le bilan comptable, L\'analyse du bilan)' },
            { id: 'gest-p1-c2-3', title: '3- À retenir' },
            { id: 'gest-p1-c2-4', title: '4- Évaluation' }
          ]
        },
        {
          id: 'gest-p1-c3',
          title: 'III – La structure de l\'entreprise et l\'interdépendance des fonctions',
          sections: [
            { id: 'gest-p1-c3-1', title: '1- Sensibilisation' },
            { id: 'gest-p1-c3-2', title: '2- Synthèse' },
            { id: 'gest-p1-c3-3', title: '3- À retenir' },
            { id: 'gest-p1-c3-4', title: '4- Évaluation' }
          ]
        },
        {
          id: 'gest-p1-c4',
          title: 'IV – Le système d\'information : notions',
          sections: [
            { id: 'gest-p1-c4-1', title: '1- Sensibilisation' },
            { id: 'gest-p1-c4-2', title: '2- Synthèse' },
            { id: 'gest-p1-c4-3', title: '3- À retenir' },
            { id: 'gest-p1-c4-4', title: '4- Évaluation' }
          ]
        }
      ]
    },
    {
      id: 'gest-p2',
      title: 'Chapitre 2 : Gestion de l\'approvisionnement',
      chapters: [
        {
          id: 'gest-p2-c1',
          title: 'I – La gestion comptable des stocks',
          sections: [
            { id: 'gest-p2-c1-1', title: '1- Sensibilisation' },
            { id: 'gest-p2-c1-2', title: '2- Synthèse (Méthodes CUMP, PEPS, DEPS)' },
            { id: 'gest-p2-c1-3', title: '3- À retenir' },
            { id: 'gest-p2-c1-4', title: '4- Évaluation' }
          ]
        },
        {
          id: 'gest-p2-c2',
          title: 'II – L\'analyse de l\'évolution du stock',
          sections: [
            { id: 'gest-p2-c2-1', title: '1- Sensibilisation' },
            { id: 'gest-p2-c2-2', title: '2- Synthèse' },
            { id: 'gest-p2-c2-3', title: '3- À retenir' },
            { id: 'gest-p2-c2-4', title: '4- Évaluation' }
          ]
        },
        {
          id: 'gest-p2-c3',
          title: 'III – La gestion prévisionnelle des stocks',
          sections: [
            { id: 'gest-p2-c3-1', title: '1- Sensibilisation' },
            { id: 'gest-p2-c3-2', title: '2- Synthèse' },
            { id: 'gest-p2-c3-3', title: '3- À retenir' },
            { id: 'gest-p2-c3-4', title: '4- Évaluation' }
          ]
        }
      ]
    },
    {
      id: 'gest-p3',
      title: 'Chapitre 3 : Gestion de la production',
      chapters: [
        {
          id: 'gest-p3-c1',
          title: 'I – Le calcul des coûts',
          sections: [
            { id: 'gest-p3-c1-1', title: 'A- Les coûts complets' },
            { id: 'gest-p3-c1-2', title: 'B- Les coûts partiels' }
          ]
        },
        {
          id: 'gest-p3-c2',
          title: 'II – Le choix des quantités à fabriquer',
          sections: [
            { id: 'gest-p3-c2-1', title: '1- Sensibilisation et Synthèse' },
            { id: 'gest-p3-c2-2', title: '2- À retenir et Évaluation' }
          ]
        },
        {
          id: 'gest-p3-c3',
          title: 'III – La comparaison entre les prévisions et les réalisations',
          sections: [
            { id: 'gest-p3-c3-1', title: 'Le calcul et l\'analyse des écarts' }
          ]
        },
        {
          id: 'gest-p3-c4',
          title: 'IV – Le lot économique',
          sections: [
            { id: 'gest-p3-c4-1', title: 'Lot économique: Sensibilisation, Synthèse, Évaluation' }
          ]
        }
      ]
    },
    {
      id: 'gest-p4',
      title: 'Chapitre 4 : Gestion commerciale',
      chapters: [
        {
          id: 'gest-p4-c1',
          title: 'I – L\'étude de marché',
          sections: [
            { id: 'gest-p4-c1-1', title: '1- Sensibilisation et Synthèse (Environnement, consommateur, concurrence, distribution)' },
            { id: 'gest-p4-c1-2', title: '2- À retenir et Évaluation' }
          ]
        },
        {
          id: 'gest-p4-c2',
          title: 'II – La provocation des ventes',
          sections: [
            { id: 'gest-p4-c2-1', title: '1- Sensibilisation' },
            { id: 'gest-p4-c2-2', title: '2- Synthèse (La segmentation, Le ciblage, La politique commerciale)' },
            { id: 'gest-p4-c2-3', title: '3- À retenir et Évaluation' }
          ]
        },
        {
          id: 'gest-p4-c3',
          title: 'III – L\'exécution et le suivi des ventes',
          sections: [
            { id: 'gest-p4-c3-1', title: 'Exécution et suivi des ventes: Sensibilisation, Synthèse, Évaluation' }
          ]
        }
      ]
    },
    {
      id: 'gest-p5',
      title: 'Chapitre 5 : Gestion des Ressources Humaines',
      chapters: [
        {
          id: 'gest-p5-c1',
          title: 'I – Les besoins en personnel',
          sections: [
            { id: 'gest-p5-c1-a', title: 'Besoins, Écarts et Actions' }
          ]
        },
        {
          id: 'gest-p5-c2',
          title: 'II – Le recrutement',
          sections: [
            { id: 'gest-p5-c2-a', title: 'Choix du mode de recrutement et Exemples' }
          ]
        },
        {
          id: 'gest-p5-c3',
          title: 'III – La formation du personnel',
          sections: [
            { id: 'gest-p5-c3-a', title: 'Formation et coût de la formation' }
          ]
        },
        {
          id: 'gest-p5-c4',
          title: 'IV – La rémunération du personnel',
          sections: [
            { id: 'gest-p5-c4-a', title: 'Rémunération du personnel' }
          ]
        }
      ]
    },
    {
      id: 'gest-p6',
      title: 'Chapitre 6 : Gestion financière',
      chapters: [
        {
          id: 'gest-p6-c1',
          title: 'I – Le financement du cycle d\'investissement',
          sections: [
            { id: 'gest-p6-c1-a', title: 'A- Les sources de financement des investissements' },
            { id: 'gest-p6-c1-b', title: 'B- Le choix d\'investissement (VAN, Délai de récupération)' },
            { id: 'gest-p6-c1-c', title: 'C- Le choix du mode de financement' }
          ]
        },
        {
          id: 'gest-p6-c2',
          title: 'II – Le financement du cycle d\'exploitation',
          sections: [
            { id: 'gest-p6-c2-a', title: 'A- Les besoins en fonds de roulement' },
            { id: 'gest-p6-c2-b', title: 'B- Les sources de financement de l\'exploitation' }
          ]
        },
        {
          id: 'gest-p6-c3',
          title: 'III – Adaptation des ressources aux besoins financiers',
          sections: [
            { id: 'gest-p6-c3-a', title: 'A- Analyse fonctionnelle du bilan (FDR, Ratios)' },
            { id: 'gest-p6-c3-b', title: 'B- Le tableau de financement' }
          ]
        },
        {
          id: 'gest-p6-c4',
          title: 'IV– Plan, Programmes, Budgets',
          sections: [
            { id: 'gest-p6-c4-a', title: 'La démarche budgétaire et la gestion prévisionnelle de trésorerie' }
          ]
        }
      ]
    }
  ]
};

export const mathData: Subject = {
  id: 'math',
  name: 'Mathématiques',
  parts: [
    {
      id: 'math-all',
      title: 'Programme de Mathématiques',
      chapters: [
        {
          id: 'math-c1',
          title: 'Chapitre I : Limites et continuité',
          sections: [{ id: 'math-c1-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c2',
          title: 'Chapitre II : Dérivation - Primitives',
          sections: [{ id: 'math-c2-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c3',
          title: 'Chapitre III : Etude de fonctions',
          sections: [{ id: 'math-c3-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c4',
          title: 'Chapitre IV : Fonction Logarithme Népérien et Fonctions exponentielles',
          sections: [{ id: 'math-c4-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c5',
          title: 'Chapitre V : Intégrale d\'une fonction continue',
          sections: [{ id: 'math-c5-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c6',
          title: 'Chapitre VI : Suites réelles',
          sections: [{ id: 'math-c6-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c7',
          title: 'Chapitre VII : Matrices et systèmes',
          sections: [{ id: 'math-c7-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c8',
          title: 'Chapitre VIII : Statistiques',
          sections: [{ id: 'math-c8-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c9',
          title: 'Chapitre IX : Probabilités',
          sections: [{ id: 'math-c9-all', title: 'Contenu complet du cours' }]
        },
        {
          id: 'math-c10',
          title: 'Chapitre X : Les graphes',
          sections: [{ id: 'math-c10-all', title: 'Contenu complet du cours' }]
        }
      ]
    }
  ]
};

export const subjects: Subject[] = [ecoData, gestionData, mathData];
