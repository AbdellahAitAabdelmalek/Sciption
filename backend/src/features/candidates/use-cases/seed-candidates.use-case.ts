import { Inject, Injectable } from "@nestjs/common";
import { DRIZZLE_DB, DrizzleDb } from "@/infrastructure/db/drizzle.provider";
import {
  candidates,
  candidateExperiences,
} from "@/infrastructure/db/schemas/candidate-schema";

const MOCK_CANDIDATES = [
  {
    firstName: "Lucas",
    lastName: "Bernard",
    email: "lucas.bernard@email.com",
    school: "École Polytechnique",
    diploma: "Ingénieur Informatique",
    domain: "backend",
    yearsOfExperience: 7,
    tools: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Kubernetes", "Redis"],
    callNotes:
      "Très ambitieux, veut évoluer vers un rôle de tech lead dans 2 ans. Très solide sur l'architecture microservices. A géré une équipe de 3 devs chez son dernier employeur. Très bon communicant, curieux des nouvelles technos. Disponible immédiatement.",
    experiences: [
      {
        title: "Senior Backend Engineer",
        company: "PayFit",
        sector: "fintech",
        startDate: "2021-03-01",
        endDate: "2024-06-01",
        description:
          "Conception et développement de microservices en Node.js/TypeScript pour la gestion de la paie. Architecture Kafka pour le traitement asynchrone. Réduction de 40% de la latence des APIs critiques.",
      },
      {
        title: "Backend Developer",
        company: "Leboncoin",
        sector: "marketplace",
        startDate: "2018-09-01",
        endDate: "2021-02-01",
        description:
          "Développement d'APIs REST haute performance en Node.js. Mise en place du caching Redis. Gestion de plus de 10M requêtes/jour.",
      },
    ],
  },
  {
    firstName: "Sophie",
    lastName: "Martin",
    email: "sophie.martin@email.com",
    school: "HEC Paris",
    diploma: "Master Grande École",
    domain: "sales",
    yearsOfExperience: 5,
    tools: ["Salesforce", "HubSpot", "LinkedIn Sales Navigator", "Notion"],
    callNotes:
      "Profil très chasseur, aime les défis. A closé des deals à 200k€+. Excellente présence, très convaincante. Très motivée par les challenges et les environnements startup. Cherche un poste avec variable attractif. Légèrement impatiente mais c'est sa force.",
    experiences: [
      {
        title: "Account Executive",
        company: "Pennylane",
        sector: "fintech SaaS",
        startDate: "2022-01-01",
        endDate: "2024-09-01",
        description:
          "Vente de solutions SaaS comptabilité aux PME. Quota de 800k€/an atteint à 120%. Cycle de vente de 3 à 6 mois sur le segment mid-market.",
      },
      {
        title: "Business Development Representative",
        company: "Doctolib",
        sector: "healthtech",
        startDate: "2019-06-01",
        endDate: "2021-12-01",
        description:
          "Prospection et qualification des leads entrants et sortants. Génération de 150 opportunités qualifiées par trimestre. Top performer de l'équipe BDR.",
      },
    ],
  },
  {
    firstName: "Mehdi",
    lastName: "Ouali",
    email: "mehdi.ouali@email.com",
    school: "Epitech",
    diploma: "Expert en Technologies de l'Information",
    domain: "fullstack",
    yearsOfExperience: 4,
    tools: ["React", "Next.js", "Node.js", "TypeScript", "GraphQL", "AWS"],
    callNotes:
      "Profil très polyvalent, à l'aise aussi bien côté front que back. Très autonome, a monté seul plusieurs side projects. Bon niveau d'anglais. Cherche à rejoindre un produit tech ambitieux. Motivé par l'impact. Manque encore un peu de leadership.",
    experiences: [
      {
        title: "Fullstack Developer",
        company: "Alan",
        sector: "insurtech",
        startDate: "2022-06-01",
        endDate: null,
        description:
          "Développement de features produit en React/TypeScript et Node.js. Intégration de l'API GraphQL. Contribution à l'architecture du nouveau design system.",
      },
      {
        title: "Développeur Web Junior",
        company: "SNCF Connect",
        sector: "transport",
        startDate: "2020-09-01",
        endDate: "2022-05-01",
        description:
          "Développement front-end en React. Refonte de l'interface de réservation. Tests unitaires et E2E avec Cypress.",
      },
    ],
  },
  {
    firstName: "Camille",
    lastName: "Dubois",
    email: "camille.dubois@email.com",
    school: "Sciences Po Paris",
    diploma: "Master Communication et Marketing",
    domain: "marketing",
    yearsOfExperience: 6,
    tools: ["Google Analytics", "Semrush", "Hubspot", "Notion", "Figma", "Mailchimp"],
    callNotes:
      "Très créative et data-driven. A piloté des campagnes d'acquisition avec des ROI x5. Très bonne compréhension du funnel growth. Cherche un poste avec de l'autonomie et un impact direct sur le business. Excellente culture produit.",
    experiences: [
      {
        title: "Head of Marketing",
        company: "Batch",
        sector: "mobile marketing SaaS",
        startDate: "2021-04-01",
        endDate: "2024-07-01",
        description:
          "Management d'une équipe de 4 personnes. Stratégie content, SEO, campagnes paid. Croissance du trafic organique de 300% en 18 mois. Lancement de 3 campagnes d'emailing avec 45% d'open rate.",
      },
      {
        title: "Growth Marketing Manager",
        company: "Swile",
        sector: "HR tech",
        startDate: "2018-09-01",
        endDate: "2021-03-01",
        description:
          "Pilotage des campagnes d'acquisition digitale (SEA, Social Ads). Optimisation du CPA de 35%. A/B testing sur l'ensemble du tunnel de conversion.",
      },
    ],
  },
  {
    firstName: "Antoine",
    lastName: "Leroy",
    email: "antoine.leroy@email.com",
    school: "CentraleSupélec",
    diploma: "Ingénieur Génie Logiciel",
    domain: "data",
    yearsOfExperience: 5,
    tools: ["Python", "Spark", "dbt", "Snowflake", "Airflow", "SQL", "Tableau"],
    callNotes:
      "Très rigoureux, profil data engineer / analytics engineer hybride. Très à l'aise sur les pipelines de données complexes. A travaillé dans des environnements fortement réglementés (banque). Cherche à aller vers plus d'impact business côté data. Calme, réfléchi.",
    experiences: [
      {
        title: "Data Engineer",
        company: "BNP Paribas",
        sector: "banque",
        startDate: "2022-01-01",
        endDate: "2024-11-01",
        description:
          "Conception de pipelines de données en Python/Spark. Migration vers une architecture data lakehouse sur Azure. Mise en place de dbt pour la transformation des données. Réduction de 50% du temps de traitement des rapports réglementaires.",
      },
      {
        title: "Analyste Data",
        company: "Décathlon",
        sector: "retail",
        startDate: "2019-09-01",
        endDate: "2021-12-01",
        description:
          "Analyse des données de vente et de stock. Développement de dashboards Tableau pour le comité de direction. Automatisation des reportings en Python.",
      },
    ],
  },
  {
    firstName: "Inès",
    lastName: "Hamdi",
    email: "ines.hamdi@email.com",
    school: "ESCP Business School",
    diploma: "Master Management",
    domain: "product",
    yearsOfExperience: 6,
    tools: ["Jira", "Notion", "Figma", "Mixpanel", "Amplitude", "SQL"],
    callNotes:
      "Profil product manager très orienté impact utilisateur. A lancé 3 produits de 0 à 1. Très bonne capacité à travailler avec les équipes techniques. Vision long terme claire. Parle bien aux ingénieurs. Cherche une startup en hypercroissance.",
    experiences: [
      {
        title: "Senior Product Manager",
        company: "Contentsquare",
        sector: "analytics SaaS",
        startDate: "2021-09-01",
        endDate: "2024-10-01",
        description:
          "Product owner de la feature d'analyse de parcours utilisateur. Roadmap, priorisation, coordination avec 8 ingénieurs. Augmentation de 25% de l'adoption de la feature phare.",
      },
      {
        title: "Product Manager",
        company: "Back Market",
        sector: "e-commerce",
        startDate: "2018-09-01",
        endDate: "2021-08-01",
        description:
          "Gestion du product checkout et paiement. Réduction du taux d'abandon panier de 20%. Coordination avec les équipes design, engineering et data.",
      },
    ],
  },
  {
    firstName: "Thomas",
    lastName: "Girard",
    email: "thomas.girard@email.com",
    school: "42",
    diploma: "Formation 42",
    domain: "backend",
    yearsOfExperience: 3,
    tools: ["Go", "Python", "Docker", "Kubernetes", "PostgreSQL", "gRPC"],
    callNotes:
      "Autodidacte, très curieux et passionné. Montée en compétences très rapide. A contribué à des projets open source. Cherche un environnement technique exigeant où apprendre. Un peu junior sur les aspects design d'architecture mais potentiel énorme.",
    experiences: [
      {
        title: "Backend Engineer",
        company: "Qonto",
        sector: "fintech",
        startDate: "2022-09-01",
        endDate: null,
        description:
          "Développement de services en Go pour le traitement des transactions bancaires. Mise en place de tests de charge. Contribution à l'amélioration des perfs de l'API de virement.",
      },
      {
        title: "Développeur Python",
        company: "Datadog",
        sector: "monitoring SaaS",
        startDate: "2021-06-01",
        endDate: "2022-08-01",
        description:
          "Développement d'agents de collecte de métriques en Python. Optimisation des performances de collecte sur des environnements haute fréquence.",
      },
    ],
  },
  {
    firstName: "Lucie",
    lastName: "Fontaine",
    email: "lucie.fontaine@email.com",
    school: "INSEAD",
    diploma: "MBA",
    domain: "sales",
    yearsOfExperience: 9,
    tools: ["Salesforce", "Gong", "LinkedIn Sales Navigator", "Excel", "PowerBI"],
    callNotes:
      "Profil enterprise sales très expérimenté. Habitée par la performance, leadership naturel. A managé une équipe de 6 AEs. Très bonne maîtrise des cycles de vente longs (6-18 mois). Cherche un défi de construction d'une équipe sales dans une scale-up.",
    experiences: [
      {
        title: "VP Sales Europe",
        company: "Spendesk",
        sector: "fintech",
        startDate: "2020-03-01",
        endDate: "2024-06-01",
        description:
          "Management de l'équipe sales Europe (6 AEs, 2 SDRs). ARR passé de 15M€ à 50M€ sur le segment enterprise. Mise en place du playbook de vente grands comptes.",
      },
      {
        title: "Enterprise Account Executive",
        company: "Salesforce",
        sector: "CRM SaaS",
        startDate: "2015-09-01",
        endDate: "2020-02-01",
        description:
          "Vente de solutions CRM aux grandes entreprises françaises (CAC 40). Deals de 500k€ à 2M€. Quota de 2M€/an atteint à 115% en moyenne.",
      },
    ],
  },
  {
    firstName: "Romain",
    lastName: "Chevalier",
    email: "romain.chevalier@email.com",
    school: "INSA Lyon",
    diploma: "Ingénieur Systèmes Embarqués",
    domain: "devops",
    yearsOfExperience: 6,
    tools: ["Terraform", "AWS", "Kubernetes", "Helm", "Prometheus", "Grafana", "Python", "Bash"],
    callNotes:
      "Très solide sur l'infra cloud et l'automatisation. A mis en place des pratiques DevSecOps dans une banque. Calme sous pression, bon problem solver. Cherche à rejoindre une équipe plateforme dans une tech company. Très attaché aux bonnes pratiques.",
    experiences: [
      {
        title: "Senior DevOps Engineer",
        company: "Crédit Agricole",
        sector: "banque",
        startDate: "2020-09-01",
        endDate: "2024-05-01",
        description:
          "Mise en place de la plateforme Kubernetes on-premise. Déploiement de Terraform pour l'IaC. Implémentation du pipeline CI/CD pour 50+ équipes de développement. Réduction de 60% du time-to-deploy.",
      },
      {
        title: "Ingénieur Systèmes",
        company: "Thales",
        sector: "défense / aéronautique",
        startDate: "2018-09-01",
        endDate: "2020-08-01",
        description:
          "Administration des systèmes Linux critiques. Automatisation des déploiements en Ansible. Sécurisation des environnements selon les normes NATO.",
      },
    ],
  },
  {
    firstName: "Alice",
    lastName: "Moreau",
    email: "alice.moreau@email.com",
    school: "Paris Dauphine",
    diploma: "Master Finance",
    domain: "sales",
    yearsOfExperience: 3,
    tools: ["HubSpot", "Notion", "LinkedIn Sales Navigator", "Slack"],
    callNotes:
      "Profil junior mais très prometteur. Très bonne énergie, grande capacité d'apprentissage. A closé ses premiers deals de manière autonome en 3 mois. Motivée par la croissance personnelle. Cherche un mentor fort pour progresser rapidement.",
    experiences: [
      {
        title: "Account Executive",
        company: "Notion",
        sector: "SaaS productivité",
        startDate: "2022-09-01",
        endDate: "2024-08-01",
        description:
          "Vente de Notion aux PME et ETI françaises. Premier deal closé à 50k€ dès le 3ème mois. Taux de conversion pipeline de 28%.",
      },
      {
        title: "SDR",
        company: "Aircall",
        sector: "communication SaaS",
        startDate: "2021-06-01",
        endDate: "2022-08-01",
        description:
          "Prospection outbound (cold calling, LinkedIn, email). 80 appels/jour en moyenne. Génération de 60 opportunités qualifiées par mois.",
      },
    ],
  },
  {
    firstName: "Kevin",
    lastName: "Pham",
    email: "kevin.pham@email.com",
    school: "Telecom Paris",
    diploma: "Ingénieur Télécommunications",
    domain: "machine learning",
    yearsOfExperience: 5,
    tools: ["Python", "PyTorch", "scikit-learn", "Hugging Face", "MLflow", "SQL", "Docker"],
    callNotes:
      "Expert ML très solide, spécialisé NLP et computer vision. A déployé des modèles en production sur des millions d'utilisateurs. Très pédagogue, aime partager ses connaissances. Cherche à travailler sur des problèmes ML à impact réel. Peu intéressé par le management.",
    experiences: [
      {
        title: "Machine Learning Engineer",
        company: "Criteo",
        sector: "adtech",
        startDate: "2021-03-01",
        endDate: "2024-09-01",
        description:
          "Développement de modèles de recommandation publicitaire. Fine-tuning de LLMs pour la génération de créatives. Amélioration du CTR de 8% grâce à de nouveaux features. Déploiement de modèles ML en production avec MLflow.",
      },
      {
        title: "Data Scientist",
        company: "BlaBlaCar",
        sector: "transport / marketplace",
        startDate: "2019-09-01",
        endDate: "2021-02-01",
        description:
          "Modèles de détection de fraude (precision 94%). NLP pour la classification des avis utilisateurs. A/B testing de features ML.",
      },
    ],
  },
  {
    firstName: "Emma",
    lastName: "Laurent",
    email: "emma.laurent@email.com",
    school: "ESSEC Business School",
    diploma: "Master Marketing Digital",
    domain: "marketing",
    yearsOfExperience: 4,
    tools: ["Google Ads", "Meta Ads", "TikTok Ads", "Google Analytics 4", "Klaviyo", "Figma"],
    callNotes:
      "Spécialiste performance marketing, très axée ROI. A géré des budgets paid de 2M€/an. Créative et analytique à la fois. Bonne maîtrise des outils d'attribution. Cherche à évoluer vers un rôle de Head of Growth. Très proactive.",
    experiences: [
      {
        title: "Performance Marketing Manager",
        company: "Vestiaire Collective",
        sector: "e-commerce luxe",
        startDate: "2022-01-01",
        endDate: "2024-10-01",
        description:
          "Gestion des campagnes paid social (Meta, TikTok) et paid search (Google). Budget de 2M€/an. ROAS moyen de 4.2x. Lancement de la stratégie TikTok Ads ayant généré 30% des acquisitions en 6 mois.",
      },
      {
        title: "Traffic Manager",
        company: "ManoMano",
        sector: "marketplace bricolage",
        startDate: "2020-09-01",
        endDate: "2021-12-01",
        description:
          "Gestion du SEA France et Italie. Optimisation des enchères automatiques. Réduction du CPA de 22% tout en augmentant les volumes.",
      },
    ],
  },
  {
    firstName: "Julien",
    lastName: "Rousseau",
    email: "julien.rousseau@email.com",
    school: "EPITA",
    diploma: "Ingénieur Informatique",
    domain: "frontend",
    yearsOfExperience: 5,
    tools: ["React", "TypeScript", "Vue.js", "Storybook", "Tailwind CSS", "Figma", "Jest"],
    callNotes:
      "Très bon sens du détail UX/UI, code propre et bien structuré. Passionné par les design systems. A créé un design system utilisé par 20+ équipes. Bonne communication avec les designers. Cherche un produit grand public avec des millions d'utilisateurs.",
    experiences: [
      {
        title: "Senior Frontend Engineer",
        company: "Deezer",
        sector: "streaming musical",
        startDate: "2021-06-01",
        endDate: "2024-08-01",
        description:
          "Développement et maintenance du design system React utilisé par toutes les équipes produit. Migration de Vue.js vers React. Amélioration des Core Web Vitals (LCP -40%). Onboarding de nouveaux développeurs frontend.",
      },
      {
        title: "Frontend Developer",
        company: "OVHcloud",
        sector: "cloud",
        startDate: "2019-09-01",
        endDate: "2021-05-01",
        description:
          "Développement de l'interface d'administration cloud en Vue.js. Composants réutilisables, tests Cypress. Intégration avec les APIs REST OVH.",
      },
    ],
  },
  {
    firstName: "Nora",
    lastName: "Benali",
    email: "nora.benali@email.com",
    school: "EM Lyon",
    diploma: "Master Ressources Humaines",
    domain: "product",
    yearsOfExperience: 8,
    tools: ["Productboard", "Jira", "Notion", "Figma", "SQL", "Amplitude", "Miro"],
    callNotes:
      "Profil CPO en devenir, vision très claire, excellent leadership. A piloté des équipes de 15+ personnes. Très forte culture data et utilisateur. A réussi à aligner des stakeholders très différents sur une vision produit commune. Très mature pour son âge.",
    experiences: [
      {
        title: "Director of Product",
        company: "Mirakl",
        sector: "marketplace SaaS",
        startDate: "2020-01-01",
        endDate: "2024-11-01",
        description:
          "Management de 4 product managers. Définition de la roadmap produit marketplace sur le segment enterprise. Lancement de 2 nouveaux modules ayant généré 5M€ d'ARR additionnel. Organisation des OKRs produit et engineering.",
      },
      {
        title: "Product Manager",
        company: "Leboncoin",
        sector: "marketplace",
        startDate: "2016-09-01",
        endDate: "2019-12-01",
        description:
          "Product owner de la vertical immobilier. Croissance de l'engagement de 35%. Coordination de 12 ingénieurs, 2 designers et équipes marketing.",
      },
    ],
  },
  {
    firstName: "Alexandre",
    lastName: "Petit",
    email: "alexandre.petit@email.com",
    school: "INSA Lyon",
    diploma: "Ingénieur Informatique",
    domain: "CTO",
    yearsOfExperience: 18,
    tools: ["Java", "Scala", "Kubernetes", "AWS", "Terraform", "Kafka", "PostgreSQL", "Datadog"],
    callNotes:
      "CTO très structuré et process-driven, 18 ans d'expérience dont 6 ans en poste de direction tech. A managé jusqu'à 45 personnes réparties en 6 équipes produit/tech. Parcours grand groupe (Société Générale, Capgemini) → ETI → startup → scale-up. Recruteur de talents fort, a construit des orgs engineering solides de zéro. Parfois trop perfectionniste ce qui peut ralentir la prise de décision. Cherche un projet avec de la profondeur technique et un board qui comprend la tech — pas intéressé par les early-stage sans produit validé. Basé à Lyon, télétravail 3j/semaine, très attaché à ses horaires (2 enfants, 8 et 11 ans), refuse les postes full remote. Passionné d'escalade (niveau 7a), lecteur de SF, contributions open source le week-end sur des projets Kafka/streaming.",
    experiences: [
      {
        title: "CTO",
        company: "Klésia Digital",
        sector: "SaaS B2B RH",
        startDate: "2020-01-01",
        endDate: null,
        description:
          "Direction technique de la refonte complète de la plateforme SaaS RH (200k utilisateurs). Constitution et management d'une équipe de 45 personnes (6 squads). Migration AWS, mise en place de la culture engineering (ADRs, RFCs, on-call). Réduction du time-to-market de 60% en 18 mois. Budget tech de 4M€/an.",
      },
      {
        title: "VP Engineering",
        company: "Younited Credit",
        sector: "fintech",
        startDate: "2016-03-01",
        endDate: "2019-12-01",
        description:
          "Management de 20 ingénieurs. Refonte de l'architecture microservices en Java/Scala. Mise en place des pratiques CI/CD et de la culture de la qualité. Participation active aux comités de direction.",
      },
      {
        title: "Lead Engineer",
        company: "Capgemini",
        sector: "consulting IT",
        startDate: "2008-09-01",
        endDate: "2016-02-01",
        description:
          "Architecte technique sur des projets grands comptes (banque, assurance). Encadrement d'équipes de 8 à 15 développeurs. Expert Java/Spring reconnu en interne.",
      },
    ],
  },
  {
    firstName: "Yasmine",
    lastName: "Chekroud",
    email: "yasmine.chekroud@email.com",
    school: "Télécom Paris",
    diploma: "Ingénieure Data & IA",
    domain: "CTO",
    yearsOfExperience: 10,
    tools: ["Python", "Spark", "Airflow", "dbt", "Snowflake", "Kubernetes", "GCP", "MLflow", "Terraform"],
    callNotes:
      "Première CTO de l'entreprise, profil très technique issu du monde data/ML. 10 ans d'expérience dont 2 ans en poste de direction. A recruté et structuré une équipe de 12 personnes (data engineers + backend) de zéro dans un contexte série B. Prend ses décisions rapidement, parfois sans assez consulter l'équipe — axe de progression identifié. Très bonne capacité de vulgarisation tech pour les non-techs (CEO, board). Parcours startup exclusivement : early-stage → série A → série B. Basée à Paris (Marais), ouverte au full remote. Célibataire, sans enfants, très investie professionnellement mais discipline quotidienne forte (méditation matin, running). Digital nomad 1 mois/an (Lisbonne, Bali). Angel investor dans 3 startups deeptech. Cherche un board avec une vraie ambition produit, pas juste une vision cost-cutting.",
    experiences: [
      {
        title: "CTO",
        company: "Cardiawave",
        sector: "healthtech / medtech",
        startDate: "2023-01-01",
        endDate: null,
        description:
          "Direction technique d'une plateforme d'analyse prédictive pour les risques cardiovasculaires. Constitution d'une équipe data & engineering de 12 personnes. Mise en place de l'infra ML en production sur GCP. Pilotage du chantier certification CE logiciel médical.",
      },
      {
        title: "Lead Data Engineer",
        company: "Owkin",
        sector: "biotech / IA",
        startDate: "2019-06-01",
        endDate: "2022-12-01",
        description:
          "Architecture et développement des pipelines de données federated learning. Coordination avec les équipes research ML. Déploiement des modèles en production sur 15 hôpitaux partenaires.",
      },
      {
        title: "Data Engineer",
        company: "Dataiku",
        sector: "data SaaS",
        startDate: "2016-09-01",
        endDate: "2019-05-01",
        description:
          "Développement de connecteurs et de pipelines pour la plateforme Dataiku DSS. Support technique des clients grands comptes. Contribution aux modules Spark et SQL.",
      },
    ],
  },
  {
    firstName: "Marc",
    lastName: "Thibault",
    email: "marc.thibault@email.com",
    school: "ENSEEIHT Toulouse",
    diploma: "Ingénieur Réseaux et Télécommunications",
    domain: "CTO",
    yearsOfExperience: 22,
    tools: ["AWS", "Azure", "Terraform", "VMware", "Active Directory", "Ansible", "Python", "SAP"],
    callNotes:
      "CTO atypique pour une ETI industrielle : apporte une culture engineering moderne dans un environnement très traditionnel. 22 ans d'expérience dont 8 ans en poste CTO/DSI. A managé jusqu'à 80 personnes (tech + IT interne). Parcours ESN → grand groupe industriel (Airbus) → ETI familiale 1200 salariés (actuelle). Très fort pour gérer les résistances au changement et convaincre des directions générales old-school. Moins à l'aise sur les sujets IA/ML — le reconnaît clairement. Cherche stabilité et impact durable, pas une nouvelle aventure startup. Basé à Toulouse, refuse tout déménagement (famille ancrée). Marié, 3 enfants (14, 11, 8 ans), coach d'une équipe de foot U12 le samedi matin, très strict sur le pas de mails après 19h. Passionné d'histoire de l'informatique, DIY domotique, randonnée pyrénéenne.",
    experiences: [
      {
        title: "CTO / DSI",
        company: "Groupe Rieu",
        sector: "industrie agroalimentaire",
        startDate: "2018-03-01",
        endDate: null,
        description:
          "Direction de la transformation digitale d'une ETI familiale de 1200 salariés. Management de 80 personnes (DSI + équipe produit). Décommissionnement du datacenter on-premise vers Azure. Déploiement d'un ERP SAP S/4HANA. Mise en place d'une première équipe produit interne.",
      },
      {
        title: "Directeur Technique",
        company: "Airbus",
        sector: "aéronautique / défense",
        startDate: "2010-09-01",
        endDate: "2018-02-01",
        description:
          "Direction d'un département IT de 40 personnes. Pilotage de la migration des outils de simulation vers le cloud privé. Référent architecture pour les systèmes embarqués sol.",
      },
      {
        title: "Ingénieur Systèmes & Réseaux",
        company: "Sopra Steria",
        sector: "ESN",
        startDate: "2003-09-01",
        endDate: "2010-08-01",
        description:
          "Administration systèmes et réseaux pour des clients défense et aéronautique. Chef de projet sur un contrat Thales de 15 personnes.",
      },
    ],
  },
  {
    firstName: "Sarah",
    lastName: "Kowalski",
    email: "sarah.kowalski@email.com",
    school: "Université de Bordeaux",
    diploma: "Master Informatique Fondamentale",
    domain: "CTO",
    yearsOfExperience: 8,
    tools: ["Go", "React", "PostgreSQL", "Stripe API", "Docker", "GCP", "Datadog", "Notion"],
    callNotes:
      "CTO fondatrice d'une fintech B2C, 8 ans d'expérience dont 3 ans en poste. A monté une équipe de 15 personnes (10 ingénieurs, 3 designers, 2 data). Profil full-stack à l'origine, très pragmatique, code encore régulièrement sur les sujets critiques. Très bonne intuition produit en plus de la tech. Mère solo de deux enfants (6 et 9 ans), s'organise avec une extrême rigueur — réunions uniquement 9h-17h, refus des déplacements pro de plus de 2 nuits. Basée à Bordeaux, télétravail natif pour toute son équipe. Cherche à lever une série B et scaler l'équipe tech x3 en 18 mois. Passionnée de permaculture, tient un potager, course à pied le matin avant les enfants.",
    experiences: [
      {
        title: "CTO & Co-fondatrice",
        company: "Finary",
        sector: "fintech / gestion patrimoniale",
        startDate: "2021-06-01",
        endDate: null,
        description:
          "Co-fondatrice et CTO d'une app de gestion de patrimoine (100k utilisateurs). Architecture Go/React sur GCP. Constitution et management d'une équipe de 15 personnes. Levée de série A de 10M€ (2023). Pilotage de la conformité RGPD et PSD2.",
      },
      {
        title: "Senior Software Engineer",
        company: "PayPlug",
        sector: "fintech / paiement",
        startDate: "2018-01-01",
        endDate: "2021-05-01",
        description:
          "Développement des APIs de paiement en Go. Intégration des réseaux CB/Mastercard/Visa. Référente technique sur la sécurité PCI-DSS.",
      },
      {
        title: "Développeuse Web",
        company: "Bordeaux Métropole",
        sector: "secteur public",
        startDate: "2016-09-01",
        endDate: "2017-12-01",
        description:
          "Développement d'applications internes de gestion urbaine. Stack PHP/React.",
      },
    ],
  },
  {
    firstName: "Damien",
    lastName: "Nguyen",
    email: "damien.nguyen@email.com",
    school: "EPITA",
    diploma: "Ingénieur Informatique",
    domain: "CTO",
    yearsOfExperience: 12,
    tools: ["Swift", "Kotlin", "React Native", "Node.js", "Firebase", "AWS", "Amplitude", "Figma"],
    callNotes:
      "CTO mobile-first, ex-lead iOS passé par les US (San Francisco 4 ans). 12 ans d'expérience dont 4 ans en poste CTO. A managé une équipe de 30 personnes avec une forte culture produit. Très à l'aise sur les sujets de performance mobile et expérience utilisateur. Parle couramment anglais (niveau natif). Bilingue français-vietnamien. Basé Paris 11e, mari d'une architecte, sans enfants pour l'instant. Très présent sur la scène tech parisienne (speaker Droidcon, dotSwift). Passionné de photographie argentique et de cuisine asiatique fusion. Cherche un projet B2C ambitieux avec une dimension internationale.",
    experiences: [
      {
        title: "CTO",
        company: "Joko",
        sector: "fintech / cashback",
        startDate: "2021-03-01",
        endDate: null,
        description:
          "Direction technique d'une app mobile de cashback (500k utilisateurs actifs). Management de 30 personnes. Architecture React Native + Node.js. Passage de 0 à 500k users en 18 mois. Mise en place de la culture engineering (RFC, on-call, incident review).",
      },
      {
        title: "Lead iOS Engineer",
        company: "Lyft",
        sector: "mobilité / ride-sharing",
        startDate: "2017-01-01",
        endDate: "2021-02-01",
        description:
          "Lead de l'équipe iOS Maps & Navigation (12 ingénieurs). San Francisco. Refonte complète du module de navigation temps réel. Amélioration du rating app store de 3.8 à 4.6.",
      },
      {
        title: "Développeur iOS",
        company: "Deezer",
        sector: "streaming musical",
        startDate: "2013-09-01",
        endDate: "2016-12-01",
        description:
          "Développement de l'application iOS Deezer. Optimisation des performances de streaming audio. Intégration CarPlay.",
      },
    ],
  },
  {
    firstName: "Claire",
    lastName: "Mercier",
    email: "claire.mercier@email.com",
    school: "Université Paris-Saclay",
    diploma: "Master Cybersécurité & Cryptographie",
    domain: "CTO",
    yearsOfExperience: 15,
    tools: ["Rust", "C++", "OpenSSL", "Kubernetes", "AWS", "Vault", "Splunk", "SIEM"],
    callNotes:
      "CTO issue d'un background cybersécurité rare à ce niveau. 15 ans d'expérience dont 5 ans en poste. A managé 25 personnes dans un contexte très réglementé (santé + banque). Profil très rigoureux sur la sécurité by design — parfois perçue comme frein par les équipes produit, le reconnaît et travaille dessus. Excellente communicante avec les RSSI et les directions juridiques. 100% remote depuis 2020, basée à Nantes. Mariée, 1 enfant (4 ans). Pratique l'aviron en compétition régionale. Impliquée dans des associations de promotion des femmes dans la tech (mentor chez Women In Tech). Cherche un poste où la sécurité est un avantage compétitif, pas une contrainte.",
    experiences: [
      {
        title: "CTO",
        company: "Zama",
        sector: "cybersécurité / cryptographie homomorphe",
        startDate: "2020-04-01",
        endDate: null,
        description:
          "Direction technique d'une startup deeptech spécialisée en chiffrement homomorphe. Management de 25 ingénieurs (cryptographes, Rust engineers). Pilotage de la R&D et des publications académiques. Levée série A de 8M€.",
      },
      {
        title: "Head of Security Engineering",
        company: "Doctolib",
        sector: "healthtech",
        startDate: "2016-01-01",
        endDate: "2020-03-01",
        description:
          "Mise en place de la politique de sécurité de la plateforme santé (données HDS). Management d'une équipe de 8 security engineers. Certification HDS et conformité RGPD.",
      },
      {
        title: "Ingénieure Sécurité",
        company: "ANSSI",
        sector: "sécurité nationale",
        startDate: "2010-09-01",
        endDate: "2015-12-01",
        description:
          "Audits de sécurité sur des systèmes d'information critiques. Développement d'outils d'analyse de vulnérabilités en C/Python. Participation aux travaux de normalisation cryptographique.",
      },
    ],
  },
  {
    firstName: "Omar",
    lastName: "Bensalem",
    email: "omar.bensalem@email.com",
    school: "Station F / Y Combinator Alumni",
    diploma: "Bachelor Informatique (Université de Tunis)",
    domain: "CTO",
    yearsOfExperience: 5,
    tools: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "AWS", "OpenAI API", "LangChain"],
    callNotes:
      "Très jeune CTO (29 ans), co-fondateur, profil self-taught complété par Y Combinator W23. 5 ans d'expérience dont 2 ans en poste. A managé une équipe de 8 personnes. Extrêmement rapide d'exécution, culture du shipping permanent. Startup en hyper-croissance sur l'IA générative B2B. Basé entre Paris et Berlin (double bureau). Célibataire, très peu de barrières sur le temps de travail mais très organisé. Père algérien, mère tunisienne — parle arabe, français, anglais couramment. Passionné de football (supporter OM), gaming compétitif le soir. Profil à surveiller : fort potentiel mais manque encore de profondeur sur les sujets architecture distribuée et management d'équipes > 20 personnes.",
    experiences: [
      {
        title: "CTO & Co-fondateur",
        company: "Dust",
        sector: "IA générative B2B / SaaS",
        startDate: "2023-01-01",
        endDate: null,
        description:
          "Co-fondateur et CTO d'une plateforme d'agents IA pour les entreprises. 8 ingénieurs. Architecture Python/FastAPI + LLM orchestration. 200 clients enterprise en 12 mois. YC W23.",
      },
      {
        title: "Software Engineer",
        company: "Alan",
        sector: "insurtech",
        startDate: "2021-03-01",
        endDate: "2022-12-01",
        description:
          "Développement de la plateforme de gestion des remboursements. Python/React. Fort impact sur les performances des APIs critiques.",
      },
      {
        title: "Freelance Developer",
        company: "Indépendant",
        sector: "divers",
        startDate: "2019-06-01",
        endDate: "2021-02-01",
        description:
          "Développement d'applications web et mobile pour des startups françaises et tunisiennes. 15+ projets livrés.",
      },
    ],
  },
  {
    firstName: "Hélène",
    lastName: "Vasseur",
    email: "helene.vasseur@email.com",
    school: "École Normale Supérieure",
    diploma: "Agrégation Mathématiques + Master Informatique",
    domain: "CTO",
    yearsOfExperience: 14,
    tools: ["Go", "C++", "Kubernetes", "Spanner", "BigQuery", "gRPC", "Borg", "Python"],
    callNotes:
      "Ex-Google (SRE puis Staff SWE, 7 ans à Mountain View et Paris). Retour en France en 2022 pour raisons familiales. 14 ans d'expérience dont 2 ans en poste CTO. A managé 60 personnes dans une scale-up. Standards d'ingénierie très élevés — peut parfois décourager des profils moins solides. Excellente sur la fiabilité et la scalabilité des systèmes. Très connue dans la communauté tech française (conférences, articles). Mariée, 2 enfants (6 et 3 ans), époux chercheur INRIA à Saclay. Basée en région parisienne (Versailles). Pratique la voile et l'escalade. Cherche un environnement où elle peut hisser le niveau tech d'une équipe entière.",
    experiences: [
      {
        title: "CTO",
        company: "Pennylane",
        sector: "fintech SaaS / comptabilité",
        startDate: "2022-09-01",
        endDate: null,
        description:
          "Direction technique de la plateforme comptable SaaS. Management de 60 ingénieurs. Mise en place des pratiques SRE (SLOs, error budgets). Refonte de l'architecture distribuée pour supporter x10 de volume.",
      },
      {
        title: "Staff Software Engineer / Tech Lead",
        company: "Google",
        sector: "big tech",
        startDate: "2015-06-01",
        endDate: "2022-08-01",
        description:
          "Tech lead sur Google Payments (Mountain View puis Paris). Systèmes distribuées à l'échelle mondiale. Mentoring de 10+ ingénieurs juniors. Auteure de 3 design docs adoptés à l'échelle Google.",
      },
      {
        title: "Software Engineer",
        company: "Google",
        sector: "big tech",
        startDate: "2011-09-01",
        endDate: "2015-05-01",
        description:
          "Développement sur la stack SRE Google (monitoring, alerting). Contribution au projet Borg (précurseur de Kubernetes).",
      },
    ],
  },
  {
    firstName: "Fabrice",
    lastName: "Renard",
    email: "fabrice.renard@email.com",
    school: "ENST (Télécom Paris)",
    diploma: "Ingénieur Télécommunications",
    domain: "CTO",
    yearsOfExperience: 20,
    tools: ["Java", "C", "OpenStack", "NFV", "5G core", "AWS", "Docker", "JIRA", "SAFe"],
    callNotes:
      "CTO grand groupe telecom, 20 ans d'expérience dont 10 ans en poste direction. A managé jusqu'à 200 personnes (équipes tech + SI + réseaux). Profil corporate très expérimenté, très fort sur la gouvernance et la gestion de budgets tech > 20M€/an. Moins agile sur les sujets startup/produit, le reconnaît volontiers. Expert des enjeux réglementaires telecom (ARCEP, sécurité nationale). Basé Paris 8e, déplacements fréquents Europe. Marié, 4 enfants, délègue beaucoup à la maison. Golf le week-end, membre d'un club de réflexion sur la souveraineté numérique. Cherche un rôle de transformation digitale dans un grand groupe ou une ETI, pas une startup.",
    experiences: [
      {
        title: "CTO / Directeur Technique",
        company: "Bouygues Telecom",
        sector: "télécommunications",
        startDate: "2017-01-01",
        endDate: null,
        description:
          "Direction technique du réseau et des SI (200 personnes). Déploiement du réseau 5G France. Pilotage du programme de cloudification du coeur de réseau (NFV/OpenStack). Budget tech de 25M€/an.",
      },
      {
        title: "Directeur Architecture & Innovation",
        company: "Orange",
        sector: "télécommunications",
        startDate: "2010-01-01",
        endDate: "2016-12-01",
        description:
          "Direction de l'architecture réseau LTE/4G. Management de 60 ingénieurs réseaux. Coordination avec les équipes R&D et les fournisseurs (Ericsson, Nokia).",
      },
      {
        title: "Ingénieur Réseaux Senior",
        company: "France Télécom",
        sector: "télécommunications",
        startDate: "2004-09-01",
        endDate: "2009-12-01",
        description:
          "Conception et déploiement des infrastructures réseau cœur. Expert protocoles signalisation SS7 et SIP.",
      },
    ],
  },
  {
    firstName: "Priya",
    lastName: "Sharma",
    email: "priya.sharma@email.com",
    school: "IIT Bombay + INSEAD",
    diploma: "Computer Science + MBA",
    domain: "CTO",
    yearsOfExperience: 9,
    tools: ["Python", "Django", "React", "PostgreSQL", "AWS", "Mixpanel", "Intercom", "Notion"],
    callNotes:
      "CTO et co-fondatrice d'une startup edtech, profil hybride tech/business très rare. 9 ans d'expérience dont 3 ans en poste. A managé une équipe de 8 personnes dans un contexte de ressources limitées (bootstrapped puis pré-seed). Née en Inde, arrivée en France en 2015 via l'INSEAD. Parle hindi, anglais, français couramment. Basée à Nantes. Mariée à un Français, 1 enfant (2 ans). Cherche à lever sa première ronde pour scaler l'équipe. Très forte sur le product-market fit et la relation client. Pratique le yoga Iyengar 4x/semaine, impliquée dans la communauté indienne de Nantes.",
    experiences: [
      {
        title: "CTO & Co-fondatrice",
        company: "Skoli",
        sector: "edtech / formation professionnelle",
        startDate: "2022-01-01",
        endDate: null,
        description:
          "CTO d'une plateforme de formation professionnelle adaptative (IA). 8 personnes. Architecture Django/React. 5000 apprenants actifs, taux de complétion de 78% (vs 15% marché). Bootstrapped puis pré-seed de 500k€.",
      },
      {
        title: "Product Manager",
        company: "Withings",
        sector: "healthtech / wearables",
        startDate: "2019-03-01",
        endDate: "2021-12-01",
        description:
          "PM sur les applications mobile santé. Coordination avec les équipes hardware et software. Lancement de 2 features majeures (sleep tracking, ECG).",
      },
      {
        title: "Software Engineer",
        company: "Tata Consultancy Services",
        sector: "consulting IT",
        startDate: "2015-09-01",
        endDate: "2018-12-01",
        description:
          "Développement de solutions enterprise en Python/Java pour des clients européens. Mission longue durée en France (client bancaire).",
      },
    ],
  },
  {
    firstName: "Edouard",
    lastName: "Lamarche",
    email: "edouard.lamarche@email.com",
    school: "Sciences Po + autodidacte",
    diploma: "Master Affaires Publiques",
    domain: "CTO",
    yearsOfExperience: 16,
    tools: ["Ruby on Rails", "React", "PostgreSQL", "Heroku", "AWS", "Stripe", "Segment", "dbt"],
    callNotes:
      "Profil atypique : Sciences Po de formation, CTO autodidacte qui a fondé 3 startups (dont 1 exit en 2018, 1 pivot, 1 en cours). 16 ans d'expérience entrepreneuriale dont toujours en poste CTO. Très fort sur le go-to-market et la vision business en plus de la tech. Parfois trop CEO dans sa posture, doit apprendre à laisser de l'autonomie technique à son équipe. A managé de 5 à 35 personnes selon les phases. Basé Paris 10e. Divorcé, 1 enfant en garde alternée. Passionné de jazz (pianiste amateur), cinéma d'auteur, lectures d'économie comportementale. Cherche un associé technique fort pour ne plus être seul tech de haut niveau.",
    experiences: [
      {
        title: "CTO & Co-fondateur",
        company: "Openeat",
        sector: "foodtech / marketplace restaurants",
        startDate: "2020-06-01",
        endDate: null,
        description:
          "CTO d'une marketplace de réservation et commande en restaurants. 18 personnes. Architecture Ruby on Rails + React. 1500 restaurants partenaires. Levée seed de 3M€.",
      },
      {
        title: "CTO & Fondateur",
        company: "Tapster",
        sector: "retail tech",
        startDate: "2015-01-01",
        endDate: "2019-11-01",
        description:
          "Fondateur et CTO d'une solution de paiement mobile en magasin. Exit acquis par une ETI du retail pour 4.5M€. Equipe de 12 personnes au pic.",
      },
      {
        title: "CTO & Co-fondateur",
        company: "Wineandco",
        sector: "e-commerce vin",
        startDate: "2008-03-01",
        endDate: "2014-12-01",
        description:
          "Premier CTO de la startup. Stack Ruby on Rails. Passage de 0 à 200k clients. Pivot vers B2B entreprises en 2013.",
      },
    ],
  },
  {
    firstName: "Amandine",
    lastName: "Roussel",
    email: "amandine.roussel@email.com",
    school: "Polytechnique",
    diploma: "Ingénieure + Master MVA (ML)",
    domain: "CTO",
    yearsOfExperience: 11,
    tools: ["Python", "Scala", "Spark", "Kubernetes", "GCP", "Kafka", "dbt", "Terraform"],
    callNotes:
      "CTO d'une licorne française, 11 ans d'expérience dont 3 ans en poste. A managé jusqu'à 120 personnes (engineering + data + platform). Profil extrêmement rigoureux et analytique, issu du ML. Très forte sur la scalabilité des systèmes et la data platform. Leadership très inspirant, très peu de turn-over dans son équipe. Parle lors de conférences européennes sur la data (Data Council, dotScale). Basée à Paris 15e. En couple, sans enfants par choix. Pratique le triathlon (finisher Ironman 70.3). Cherche à accompagner une startup au stade suivant (IPO ou exit stratégique).",
    experiences: [
      {
        title: "CTO",
        company: "Mirakl",
        sector: "marketplace SaaS",
        startDate: "2022-01-01",
        endDate: null,
        description:
          "Direction technique de la plateforme marketplace SaaS (licorne valorisée 3.5Md€). Management de 120 personnes. Refonte complète de la data platform en Spark/GCP. Passage à 500M€ de GMV annuel.",
      },
      {
        title: "VP Engineering - Data Platform",
        company: "Criteo",
        sector: "adtech",
        startDate: "2018-06-01",
        endDate: "2021-12-01",
        description:
          "Direction de la plateforme data (50 ingénieurs). Architecture Kafka + Spark traitant 40Md d'événements/jour. Mise en place de la gouvernance des données.",
      },
      {
        title: "Data Scientist / ML Engineer",
        company: "Criteo",
        sector: "adtech",
        startDate: "2013-09-01",
        endDate: "2018-05-01",
        description:
          "Développement des modèles de recommandation publicitaire. Recherche appliquée et déploiement en production.",
      },
    ],
  },
  {
    firstName: "Nicolas",
    lastName: "Ferreira",
    email: "nicolas.ferreira@email.com",
    school: "Université Paris 6 (Sorbonne)",
    diploma: "Master Informatique Systèmes & Applications",
    domain: "CTO",
    yearsOfExperience: 13,
    tools: ["C++", "Unity", "Unreal Engine", "AWS GameLift", "Redis", "Node.js", "Kafka", "Elasticsearch"],
    callNotes:
      "CTO B2C grand public issu du gaming, profil rare. 13 ans d'expérience dont 4 ans en poste. A managé 35 personnes. Expert sur les systèmes temps réel, la haute disponibilité et les pics de charge massifs (millions de connexions simultanées). Très fort sur la culture engineering et le recrutement de profils passionnés. Portugais de naissance, naturalisé français. Parle portugais, français, anglais, espagnol. Basé Montpellier, full remote pour l'équipe. Marié, 3 enfants. Passionné de jeux de société compétitifs, BJJ (ceinture bleue). Cherche un défi B2C avec des contraintes techniques extrêmes.",
    experiences: [
      {
        title: "CTO",
        company: "Betclic",
        sector: "paris sportifs / gaming",
        startDate: "2021-01-01",
        endDate: null,
        description:
          "Direction technique de la plateforme de paris sportifs (5M utilisateurs). Management de 35 ingénieurs. Architecture haute disponibilité gérant 2M connexions simultanées lors des événements sportifs majeurs. Refonte du moteur de cotes en temps réel.",
      },
      {
        title: "Lead Backend Engineer",
        company: "Ubisoft",
        sector: "jeux vidéo",
        startDate: "2016-01-01",
        endDate: "2020-12-01",
        description:
          "Lead technique sur les serveurs online de Rainbow Six Siege (50M joueurs). Systèmes de matchmaking et anti-cheat. Optimisation des performances serveur.",
      },
      {
        title: "Backend Engineer",
        company: "Gameloft",
        sector: "jeux vidéo mobile",
        startDate: "2011-09-01",
        endDate: "2015-12-01",
        description:
          "Développement de backends multi-joueurs en C++/Node.js. Gestion des leaderboards et systèmes sociaux pour des jeux à 10M+ joueurs.",
      },
    ],
  },
  {
    firstName: "Laetitia",
    lastName: "Bonnet",
    email: "laetitia.bonnet@email.com",
    school: "HEC Paris + ENS Lyon",
    diploma: "MBA + Licence Mathématiques",
    domain: "CTO",
    yearsOfExperience: 7,
    tools: ["Python", "React", "PostgreSQL", "AWS", "Terraform", "Notion", "Linear", "Figma"],
    callNotes:
      "Profil atypique : ex-consultante senior McKinsey (5 ans) reconvertie en ingénieure puis CTO en 7 ans. Formation intensive (bootcamp Le Wagon puis autodidacte intense). Combinaison rare stratégie business + exécution tech. Très forte sur l'alignement tech/business et la communication avec les investisseurs. Parfois perçue comme trop théorique par les équipes terrain — y travaille activement. A managé 20 personnes. Basée Paris 6e. Mariée à un médecin, 1 enfant (1 an). Cherche un rôle où la tech est au service d'une mission à impact. Impliquée dans le mouvement Tech For Good. Pratique la natation en compétition masters.",
    experiences: [
      {
        title: "CTO",
        company: "Luko",
        sector: "insurtech",
        startDate: "2022-04-01",
        endDate: null,
        description:
          "Direction technique de l'assurance habitation nouvelle génération (300k assurés). Management de 20 ingénieurs. Refonte de la plateforme de gestion des sinistres. Pilotage de la conformité ACPR.",
      },
      {
        title: "Software Engineer → Tech Lead",
        company: "Vestiaire Collective",
        sector: "e-commerce luxe",
        startDate: "2019-01-01",
        endDate: "2022-03-01",
        description:
          "Reconversion tech confirmée. Développement full-stack Python/React. Promotion tech lead en 18 mois. Lead sur la refonte du système de recommandation.",
      },
      {
        title: "Senior Associate",
        company: "McKinsey & Company",
        sector: "conseil en stratégie",
        startDate: "2014-09-01",
        endDate: "2018-12-01",
        description:
          "Missions de transformation digitale pour des groupes du CAC40. Spécialisation retail et supply chain. Management de 3 consultants juniors.",
      },
    ],
  },
  {
    firstName: "Sebastien",
    lastName: "Gilles",
    email: "sebastien.gilles@email.com",
    school: "ENSTA Paris",
    diploma: "Ingénieur Systèmes Complexes",
    domain: "CTO",
    yearsOfExperience: 19,
    tools: ["C", "Python", "SCADA", "IEC 61850", "Linux embarqué", "Docker", "Azure", "Ansible"],
    callNotes:
      "CTO dans l'énergie, expert des infrastructures critiques et des systèmes industriels. 19 ans d'expérience dont 7 ans en poste. A managé 40 personnes dans des contextes très réglementés (RTE, EDF). Profil extrêmement rigoureux sur la sécurité et la fiabilité — zéro tolérance pour les raccourcis. Peu à l'aise avec la culture move-fast des startups. Très fort sur les sujets OT/IT convergence et cybersécurité industrielle. Basé Grenoble, refuse de déménager. Marié, 2 enfants adolescents. Passionné de montagne (alpinisme, ski de randonnée), radioamateur (licence F4). Cherche des défis de transformation digitale dans les infrastructures critiques ou l'industrie.",
    experiences: [
      {
        title: "CTO",
        company: "Grenoble Alpes Métropole - Direction Numérique",
        sector: "énergie / smart city",
        startDate: "2019-06-01",
        endDate: null,
        description:
          "Direction technique de la transformation numérique d'une métropole de 450k habitants. Supervision des systèmes SCADA eau et énergie. Management de 40 ingénieurs et techniciens. Déploiement du réseau IoT LoRaWAN.",
      },
      {
        title: "Responsable Architecture Systèmes",
        company: "RTE (Réseau de Transport d'Électricité)",
        sector: "énergie / infrastructure critique",
        startDate: "2012-09-01",
        endDate: "2019-05-01",
        description:
          "Architecture des systèmes de supervision du réseau électrique haute tension. Certification IEC 62351 sécurité. Management de 15 ingénieurs systèmes.",
      },
      {
        title: "Ingénieur Systèmes Embarqués",
        company: "Schneider Electric",
        sector: "industrie / automatisation",
        startDate: "2005-09-01",
        endDate: "2012-08-01",
        description:
          "Développement de firmware pour automates industriels (PLC). Certifications IEC 61131. Déploiements sur sites industriels Europe et Moyen-Orient.",
      },
    ],
  },
  {
    firstName: "Justine",
    lastName: "Park",
    email: "justine.park@email.com",
    school: "INSA Lyon",
    diploma: "Ingénieure Génie Civil + Formation Data (Centrale)",
    domain: "CTO",
    yearsOfExperience: 6,
    tools: ["Python", "FastAPI", "React", "PostgreSQL", "GCP", "dbt", "Metabase", "Notion"],
    callNotes:
      "CTO d'une greentech, profil ingénieure génie civil reconvertie data/software. 6 ans d'expérience dont 1 an et demi en poste. A managé 10 personnes. Très forte conviction sur l'impact environnemental de la tech — refuse des opportunités dans des secteurs qu'elle juge incompatibles avec ses valeurs. Profil authentique et inspirant pour recruter des talents engagés. Encore en montée en puissance sur les sujets architecture distribuée et scalabilité. Basée Lyon, télétravail 2j/semaine. Pacsée, sans enfants. Végane, milite dans des asso écologistes. Cycliste quotidienne, pratique le trail en montagne. Cherche à accélérer la croissance de sa startup avec une levée série A.",
    experiences: [
      {
        title: "CTO & Co-fondatrice",
        company: "Deepki",
        sector: "proptech / greentech",
        startDate: "2024-01-01",
        endDate: null,
        description:
          "CTO d'une plateforme de pilotage de la performance énergétique des bâtiments. 10 ingénieurs. Architecture Python/React sur GCP. 300 bâtiments managés, 35% de réduction consommation mesurée.",
      },
      {
        title: "Data Engineer",
        company: "Engie",
        sector: "énergie",
        startDate: "2021-06-01",
        endDate: "2023-12-01",
        description:
          "Développement des pipelines de données de consommation énergétique. Modèles prédictifs de consommation en Python. Tableaux de bord Metabase pour les gestionnaires de patrimoine immobilier.",
      },
      {
        title: "Ingénieure Bâtiment",
        company: "Bouygues Construction",
        sector: "BTP",
        startDate: "2018-09-01",
        endDate: "2021-05-01",
        description:
          "Ingénieure structure sur des chantiers de construction. Modélisation BIM. Sensibilisation aux enjeux énergétiques du bâtiment.",
      },
    ],
  },
  {
    firstName: "Frederic",
    lastName: "Morel",
    email: "frederic.morel@email.com",
    school: "École Polytechnique",
    diploma: "Ingénieur + Doctorat Systèmes Distribués",
    domain: "CTO",
    yearsOfExperience: 25,
    tools: ["C++", "Java", "Erlang", "Kubernetes", "AWS", "Kafka", "Cassandra", "InfluxDB"],
    callNotes:
      "CTO vétéran, 25 ans d'expérience dont 12 ans en poste C-level. A managé des équipes jusqu'à 300 personnes. Pionnier du cloud en France (a monté la première infra AWS d'une entreprise française en 2008). Cherche aujourd'hui un rôle de board advisor ou CTO à temps partiel — ne veut plus être dans l'opérationnel quotidien. Peut être très précieux pour structurer une organisation tech qui grandit vite. Basé entre Paris et Lisbonne (6 mois/6 mois depuis 2023). Divorcé, 2 grands enfants autonomes. Passionné de voile hauturière (traversée Atlantique 2x), d'oenologie, de philosophie des sciences. Prix Syntec Innovation 2015.",
    experiences: [
      {
        title: "CTO",
        company: "OVHcloud",
        sector: "cloud / infrastructure",
        startDate: "2015-01-01",
        endDate: "2023-06-01",
        description:
          "CTO du 3ème cloud provider européen. Management de 300 ingénieurs. Développement de la plateforme cloud public (compute, storage, network). 30 datacenters, 1.5M serveurs sous gestion.",
      },
      {
        title: "CTO",
        company: "Dailymotion",
        sector: "vidéo / streaming",
        startDate: "2009-01-01",
        endDate: "2014-12-01",
        description:
          "CTO de la plateforme vidéo (400M vues/mois). Architecture distribuée Erlang/C++. Scalabilité x20 en 5 ans. Intégration après acquisition par Vivendi.",
      },
      {
        title: "Directeur R&D",
        company: "Bull (Atos)",
        sector: "informatique / HPC",
        startDate: "2000-09-01",
        endDate: "2008-12-01",
        description:
          "Direction R&D sur les supercalculateurs et systèmes distribués. Management de 50 chercheurs ingénieurs. Collaboration avec le CEA et l'INRIA.",
      },
    ],
  },
  {
    firstName: "Aminata",
    lastName: "Diallo",
    email: "aminata.diallo@email.com",
    school: "Université Cheikh Anta Diop (Dakar) + Master Sorbonne",
    diploma: "Licence Mathématiques-Informatique + Master IA",
    domain: "CTO",
    yearsOfExperience: 11,
    tools: ["Python", "Node.js", "React", "PostgreSQL", "AWS", "Twilio", "Stripe", "Airflow"],
    callNotes:
      "CTO d'une scale-up fintech panafricaine basée à Paris, première femme CTO de l'entreprise. 11 ans d'expérience dont 3 ans en poste. A managé 25 personnes réparties entre Paris, Dakar et Lagos (équipes distribuées multi-fuseaux horaires). Experte des contraintes tech propres aux marchés africains (connectivité dégradée, paiements mobiles, mobile-first). Très forte leadership, modèle pour les femmes dans la tech. Parle wolof, français, anglais. Basée Paris 18e. Mariée, 2 enfants. Impliquée dans l'initiative AfrikaCodeWeek et mentor pour des étudiants subsahariens. Cuisine sénégalaise le dimanche, danseuse de sabar. Cherche à renforcer son équipe pour l'expansion vers l'Afrique anglophone.",
    experiences: [
      {
        title: "CTO",
        company: "Wave Mobile Money",
        sector: "fintech / mobile money",
        startDate: "2022-01-01",
        endDate: null,
        description:
          "Direction technique d'une plateforme de transfert d'argent mobile (Sénégal, Côte d'Ivoire, Mali). 25 ingénieurs à Paris, Dakar et Lagos. Architecture distribuée Node.js/Python. 3M transactions/jour. Intégration avec 15 opérateurs mobile money africains.",
      },
      {
        title: "Senior Software Engineer → Tech Lead",
        company: "Jumia",
        sector: "e-commerce Afrique",
        startDate: "2018-03-01",
        endDate: "2021-12-01",
        description:
          "Développement de la plateforme e-commerce panafricaine (Nigeria, Kenya, Maroc). Lead technique sur l'équipe paiements. Gestion des contraintes de connectivité mobile.",
      },
      {
        title: "Développeuse Backend",
        company: "Orange Money",
        sector: "telco / fintech",
        startDate: "2013-09-01",
        endDate: "2018-02-01",
        description:
          "Développement des APIs de mobile money pour l'Afrique subsaharienne. Python/Java. Intégration des systèmes de compensation interbancaire.",
      },
    ],
  },
  {
    firstName: "Gregoire",
    lastName: "Lamy",
    email: "gregoire.lamy@email.com",
    school: "Université Lyon 1",
    diploma: "Licence Pro Développement Web",
    domain: "CTO",
    yearsOfExperience: 14,
    tools: ["TypeScript", "Node.js", "React", "GraphQL", "PostgreSQL", "GitHub Actions", "Linear", "Notion"],
    callNotes:
      "CTO très orienté culture engineering et developer experience — connu dans la communauté tech pour ses articles sur la qualité de code et les organisations d'ingénierie. 14 ans d'expérience dont 4 ans en poste. Autodidacte (pas de grande école), ce qui le rend très attaché à la méritocratie technique. A managé 40 personnes. Très fort sur le recrutement et la rétention (turn-over < 5% dans son équipe). Cherche à construire 'the best place to be an engineer'. Basé Rennes, full remote natif. Pacsé, 1 enfant. Contributeur OSS actif (10k étoiles sur ses projets GitHub). Podcaster tech (600 épisodes, 50k auditeurs). Passionné de musique électronique et de synthèse modulaire.",
    experiences: [
      {
        title: "CTO",
        company: "Malt",
        sector: "marketplace freelance",
        startDate: "2021-06-01",
        endDate: null,
        description:
          "CTO de la marketplace freelance européenne leader. Management de 40 ingénieurs. Mise en place de la culture engineering (RFC process, engineering principles, developer experience). Passage de 20 à 40 ingénieurs sans dégradation de la vitesse d'exécution.",
      },
      {
        title: "Engineering Manager → Head of Engineering",
        company: "Algolia",
        sector: "search SaaS",
        startDate: "2017-01-01",
        endDate: "2021-05-01",
        description:
          "Management de 3 équipes engineering (15 personnes). Mise en place des practices developer experience. Contribution à la culture engineering reconnue d'Algolia.",
      },
      {
        title: "Senior Developer",
        company: "Meetic",
        sector: "dating / e-commerce",
        startDate: "2010-09-01",
        endDate: "2016-12-01",
        description:
          "Développement fullstack de la plateforme de rencontres. Référent technique JavaScript/Node.js. Mentoring des développeurs juniors.",
      },
    ],
  },
  {
    firstName: "Thibault",
    lastName: "Sanchez",
    email: "thibault.sanchez@email.com",
    school: "KEDGE Business School",
    diploma: "Master Innovation & Entrepreneuriat",
    domain: "CTO",
    yearsOfExperience: 10,
    tools: ["Python", "React", "Node.js", "PostgreSQL", "AWS", "Figma", "Amplitude", "Linear"],
    callNotes:
      "CTO issu du monde produit — ex-CPO devenu CTO après une formation intensive en engineering. Profil unique qui réconcilie vision produit et exécution technique. 10 ans d'expérience dont 2 ans en poste CTO (après 5 ans de CPO). A managé 30 personnes (tech + design + data). Très fort sur l'alignement roadmap/architecture et la communication board. Encore en apprentissage sur les sujets d'infrastructure avancée — s'entoure de profils techniques très solides. Basé Bordeaux, déplacements Paris réguliers. Marié, 2 enfants (5 et 8 ans). Passionné de surf (niveau intermédiaire), cuisine basque, lecture de biographies d'entrepreneurs. Cherche une boîte en série B/C où la collaboration tech/produit est un enjeu stratégique.",
    experiences: [
      {
        title: "CTO",
        company: "Swile",
        sector: "HR tech / avantages salariés",
        startDate: "2023-03-01",
        endDate: null,
        description:
          "CTO de la scale-up des avantages salariés. Management de 30 personnes (engineering + design + data). Alignement de la roadmap tech avec la stratégie d'expansion Europe. Réduction du time-to-market de 40% en réorganisant en squads autonomes.",
      },
      {
        title: "CPO (Chief Product Officer)",
        company: "Swile",
        sector: "HR tech",
        startDate: "2020-01-01",
        endDate: "2023-02-01",
        description:
          "Chief Product Officer. Définition de la vision produit et management de 12 PMs. Lancement du produit en Espagne et Italie. Croissance de 150k à 500k utilisateurs actifs.",
      },
      {
        title: "Senior Product Manager",
        company: "BlaBlaCar",
        sector: "transport / marketplace",
        startDate: "2016-09-01",
        endDate: "2019-12-01",
        description:
          "PM sur les features de paiement et de confiance (vérification identité, avis). Coordination de 8 ingénieurs. Réduction de la fraude de 30% via de nouveaux signaux comportementaux.",
      },
    ],
  },
  {
    firstName: "Baptiste",
    lastName: "Dupont",
    email: "baptiste.dupont@email.com",
    school: "Grenoble INP",
    diploma: "Ingénieur Génie Industriel",
    domain: "backend",
    yearsOfExperience: 10,
    tools: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Docker", "AWS", "Elasticsearch"],
    callNotes:
      "Très expérimenté, profil staff engineer. Excellente vision technique long terme. A conçu des architectures distribuées traitant des millions d'événements/jour. Leadership technique reconnu par ses pairs. Un peu conservateur sur les nouvelles technos mais très fiable.",
    experiences: [
      {
        title: "Staff Backend Engineer",
        company: "Société Générale",
        sector: "banque",
        startDate: "2019-06-01",
        endDate: "2024-10-01",
        description:
          "Conception de l'architecture événementielle en Kafka pour le processing des transactions. Leadership technique sur 3 équipes. Migration vers le cloud AWS. Référent architecture pour 200+ développeurs.",
      },
      {
        title: "Senior Java Developer",
        company: "Capgemini",
        sector: "consulting IT",
        startDate: "2014-09-01",
        endDate: "2019-05-01",
        description:
          "Développement de solutions Java/Spring pour des clients grands comptes (assurance, banque, télécoms). Architecte technique sur un projet de 30 personnes pour un assureur.",
      },
    ],
  },
];

@Injectable()
export class SeedCandidatesUseCase {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  async execute(): Promise<{ seeded: number }> {
    await this.db.delete(candidateExperiences);
    await this.db.delete(candidates);

    let count = 0;
    for (const mock of MOCK_CANDIDATES) {
      const [inserted] = await this.db
        .insert(candidates)
        .values({
          firstName: mock.firstName,
          lastName: mock.lastName,
          email: mock.email,
          school: mock.school,
          diploma: mock.diploma,
          domain: mock.domain,
          yearsOfExperience: mock.yearsOfExperience,
          tools: mock.tools,
          callNotes: mock.callNotes,
        })
        .returning({ id: candidates.id });

      for (const exp of mock.experiences) {
        await this.db.insert(candidateExperiences).values({
          candidateId: inserted.id,
          title: exp.title,
          company: exp.company,
          sector: exp.sector,
          startDate: exp.startDate,
          endDate: exp.endDate ?? null,
          description: exp.description,
        });
      }
      count++;
    }

    return { seeded: count };
  }
}
