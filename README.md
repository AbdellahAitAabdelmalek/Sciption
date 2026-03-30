# Scipion — Candidats de seed & fonctionnement du RAG

## Qu'est-ce que le RAG ?

Le **RAG (Retrieval-Augmented Generation)** est une technique d'IA qui améliore les réponses d'un LLM en lui fournissant des informations contextuelles récupérées dynamiquement depuis une base de données.

Dans Scipion, le RAG fonctionne ainsi :

1. **Ingestion** — les profils candidats (expériences, notes d'appel, compétences) sont transformés en vecteurs numériques (embeddings) via OpenAI, puis stockés dans PostgreSQL avec l'extension `pgvector`.
2. **Recherche sémantique** — quand un recruteur tape une requête en langage naturel (ex: *"CTO avec expérience fintech et management d'équipe > 20 personnes"*), la requête est elle aussi transformée en vecteur.
3. **Similarité vectorielle** — les candidats dont les embeddings sont les plus proches du vecteur de la requête sont retournés, même si les mots exacts ne correspondent pas.
4. **Génération** — les profils les plus pertinents sont injectés dans le contexte du LLM qui peut alors formuler une réponse enrichie et contextuelle.

Cela permet de faire des recherches sur le **sens** plutôt que sur les mots-clés, et de trouver des profils pertinents même avec des formulations imprécises.

---

## Candidats de seed

### Profils Techniques

| # | Nom | Domaine | Expérience | École | Outils |
|---|-----|---------|-----------|-------|--------|
| 1 | Lucas Bernard | Backend | 7 ans | École Polytechnique | Node.js, TypeScript, PostgreSQL, Docker, Kubernetes, Redis |
| 2 | Mehdi Ouali | Fullstack | 4 ans | Epitech | React, Next.js, Node.js, TypeScript, GraphQL, AWS |
| 3 | Antoine Leroy | Data | 5 ans | CentraleSupélec | Python, Spark, dbt, Snowflake, Airflow, SQL, Tableau |
| 4 | Thomas Girard | Backend | 3 ans | 42 | Go, Python, Docker, Kubernetes, PostgreSQL, gRPC |
| 5 | Kevin Pham | Machine Learning | 5 ans | Telecom Paris | Python, PyTorch, scikit-learn, Hugging Face, MLflow, Docker |
| 6 | Julien Rousseau | Frontend | 5 ans | EPITA | React, TypeScript, Vue.js, Storybook, Tailwind CSS, Figma, Jest |
| 7 | Romain Chevalier | DevOps | 6 ans | INSA Lyon | Terraform, AWS, Kubernetes, Helm, Prometheus, Grafana, Python |
| 8 | Baptiste Dupont | Backend | 10 ans | Grenoble INP | Java, Spring Boot, Kafka, PostgreSQL, Docker, AWS, Elasticsearch |

---

### Profils Business

| # | Nom | Domaine | Expérience | École | Outils |
|---|-----|---------|-----------|-------|--------|
| 9 | Sophie Martin | Sales | 5 ans | HEC Paris | Salesforce, HubSpot, LinkedIn Sales Navigator, Notion |
| 10 | Camille Dubois | Marketing | 6 ans | Sciences Po Paris | Google Analytics, Semrush, HubSpot, Notion, Figma, Mailchimp |
| 11 | Inès Hamdi | Product | 6 ans | ESCP Business School | Jira, Notion, Figma, Mixpanel, Amplitude, SQL |
| 12 | Lucie Fontaine | Sales | 9 ans | INSEAD | Salesforce, Gong, LinkedIn Sales Navigator, Excel, PowerBI |
| 13 | Alice Moreau | Sales | 3 ans | Paris Dauphine | HubSpot, Notion, LinkedIn Sales Navigator, Slack |
| 14 | Emma Laurent | Marketing | 4 ans | ESSEC Business School | Google Ads, Meta Ads, TikTok Ads, Google Analytics 4, Klaviyo, Figma |
| 15 | Nora Benali | Product | 8 ans | EM Lyon | Productboard, Jira, Notion, Figma, SQL, Amplitude, Miro |

---

### Profils CTO / Direction Technique

| # | Nom | Expérience | École | Outils |
|---|-----|-----------|-------|--------|
| 16 | Alexandre Petit | 18 ans | INSA Lyon | Java, Scala, Kubernetes, AWS, Terraform, Kafka, PostgreSQL, Datadog |
| 17 | Yasmine Chekroud | 10 ans | Télécom Paris | Python, Spark, Airflow, dbt, Snowflake, Kubernetes, GCP, MLflow |
| 18 | Marc Thibault | 22 ans | ENSEEIHT Toulouse | AWS, Azure, Terraform, VMware, Active Directory, Ansible, Python, SAP |
| 19 | Sarah Kowalski | 8 ans | Université de Bordeaux | Go, React, PostgreSQL, Stripe API, Docker, GCP, Datadog, Notion |
| 20 | Damien Nguyen | 12 ans | EPITA | Swift, Kotlin, React Native, Node.js, Firebase, AWS, Amplitude, Figma |
| 21 | Claire Mercier | 15 ans | Université Paris-Saclay | Rust, C++, OpenSSL, Kubernetes, AWS, Vault, Splunk, SIEM |
| 22 | Omar Bensalem | 5 ans | Station F / YC Alumni | Python, FastAPI, React, PostgreSQL, Redis, AWS, OpenAI API, LangChain |
| 23 | Hélène Vasseur | 14 ans | École Normale Supérieure | Go, C++, Kubernetes, Spanner, BigQuery, gRPC, Borg, Python |
| 24 | Fabrice Renard | 20 ans | ENST (Télécom Paris) | Java, C, OpenStack, NFV, 5G core, AWS, Docker, JIRA, SAFe |
| 25 | Priya Sharma | 9 ans | IIT Bombay + INSEAD | Python, Django, React, PostgreSQL, AWS, Mixpanel, Intercom, Notion |
| 26 | Edouard Lamarche | 16 ans | Sciences Po (autodidacte) | Ruby on Rails, React, PostgreSQL, Heroku, AWS, Stripe, Segment, dbt |
| 27 | Amandine Roussel | 11 ans | Polytechnique | Python, Scala, Spark, Kubernetes, GCP, Kafka, dbt, Terraform |
| 28 | Nicolas Ferreira | 13 ans | Université Paris 6 | C++, Unity, Unreal Engine, AWS GameLift, Redis, Node.js, Kafka |
| 29 | Laetitia Bonnet | 7 ans | HEC Paris + ENS Lyon | Python, React, PostgreSQL, AWS, Terraform, Notion, Linear, Figma |
| 30 | Sebastien Gilles | 19 ans | ENSTA Paris | C, Python, SCADA, IEC 61850, Linux embarqué, Docker, Azure, Ansible |
| 31 | Justine Park | 6 ans | INSA Lyon | Python, FastAPI, React, PostgreSQL, GCP, dbt, Metabase, Notion |
| 32 | Frederic Morel | 25 ans | École Polytechnique | C++, Java, Erlang, Kubernetes, AWS, Kafka, Cassandra, InfluxDB |
| 33 | Aminata Diallo | 11 ans | Université Cheikh Anta Diop + Sorbonne | Python, Node.js, React, PostgreSQL, AWS, Twilio, Stripe, Airflow |
| 34 | Gregoire Lamy | 14 ans | Université Lyon 1 | TypeScript, Node.js, React, GraphQL, PostgreSQL, GitHub Actions, Linear |
| 35 | Thibault Sanchez | 10 ans | KEDGE Business School | Python, React, Node.js, PostgreSQL, AWS, Figma, Amplitude, Linear |

---

## Fiches détaillées

### Lucas Bernard — Senior Backend Engineer
- **Email :** lucas.bernard@email.com
- **École :** École Polytechnique — Ingénieur Informatique
- **Domaine :** Backend · 7 ans d'expérience
- **Outils :** Node.js, TypeScript, PostgreSQL, Docker, Kubernetes, Redis
- **Notes :** Très ambitieux, veut évoluer vers un rôle de tech lead dans 2 ans. Très solide sur l'architecture microservices. A géré une équipe de 3 devs. Très bon communicant. Disponible immédiatement.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Senior Backend Engineer | PayFit | Fintech | mars 2021 – juin 2024 |
| Backend Developer | Leboncoin | Marketplace | sept. 2018 – févr. 2021 |

---

### Mehdi Ouali — Fullstack Developer
- **Email :** mehdi.ouali@email.com
- **École :** Epitech — Expert en Technologies de l'Information
- **Domaine :** Fullstack · 4 ans d'expérience
- **Outils :** React, Next.js, Node.js, TypeScript, GraphQL, AWS
- **Notes :** Profil très polyvalent. Très autonome, a monté plusieurs side projects. Bon niveau d'anglais. Motivé par l'impact. Manque encore un peu de leadership.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Fullstack Developer | Alan | Insurtech | juin 2022 – présent |
| Développeur Web Junior | SNCF Connect | Transport | sept. 2020 – mai 2022 |

---

### Antoine Leroy — Data Engineer
- **Email :** antoine.leroy@email.com
- **École :** CentraleSupélec — Ingénieur Génie Logiciel
- **Domaine :** Data · 5 ans d'expérience
- **Outils :** Python, Spark, dbt, Snowflake, Airflow, SQL, Tableau
- **Notes :** Très rigoureux, profil data engineer / analytics engineer hybride. A travaillé dans des environnements fortement réglementés (banque). Cherche plus d'impact business.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Data Engineer | BNP Paribas | Banque | janv. 2022 – nov. 2024 |
| Analyste Data | Décathlon | Retail | sept. 2019 – déc. 2021 |

---

### Thomas Girard — Backend Engineer
- **Email :** thomas.girard@email.com
- **École :** 42 — Formation 42
- **Domaine :** Backend · 3 ans d'expérience
- **Outils :** Go, Python, Docker, Kubernetes, PostgreSQL, gRPC
- **Notes :** Autodidacte, très curieux et passionné. Montée en compétences très rapide. A contribué à des projets open source. Potentiel énorme.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Backend Engineer | Qonto | Fintech | sept. 2022 – présent |
| Développeur Python | Datadog | Monitoring SaaS | juin 2021 – août 2022 |

---

### Kevin Pham — Machine Learning Engineer
- **Email :** kevin.pham@email.com
- **École :** Telecom Paris — Ingénieur Télécommunications
- **Domaine :** Machine Learning · 5 ans d'expérience
- **Outils :** Python, PyTorch, scikit-learn, Hugging Face, MLflow, SQL, Docker
- **Notes :** Expert ML spécialisé NLP et computer vision. A déployé des modèles en production sur des millions d'utilisateurs. Très pédagogue. Peu intéressé par le management.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Machine Learning Engineer | Criteo | Adtech | mars 2021 – sept. 2024 |
| Data Scientist | BlaBlaCar | Transport / Marketplace | sept. 2019 – févr. 2021 |

---

### Julien Rousseau — Senior Frontend Engineer
- **Email :** julien.rousseau@email.com
- **École :** EPITA — Ingénieur Informatique
- **Domaine :** Frontend · 5 ans d'expérience
- **Outils :** React, TypeScript, Vue.js, Storybook, Tailwind CSS, Figma, Jest
- **Notes :** Très bon sens du détail UX/UI. Passionné par les design systems. A créé un design system utilisé par 20+ équipes. Cherche un produit grand public avec des millions d'utilisateurs.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Senior Frontend Engineer | Deezer | Streaming Musical | juin 2021 – août 2024 |
| Frontend Developer | OVHcloud | Cloud | sept. 2019 – mai 2021 |

---

### Romain Chevalier — Senior DevOps Engineer
- **Email :** romain.chevalier@email.com
- **École :** INSA Lyon — Ingénieur Systèmes Embarqués
- **Domaine :** DevOps · 6 ans d'expérience
- **Outils :** Terraform, AWS, Kubernetes, Helm, Prometheus, Grafana, Python, Bash
- **Notes :** Très solide sur l'infra cloud et l'automatisation. A mis en place des pratiques DevSecOps dans une banque. Cherche à rejoindre une équipe plateforme dans une tech company.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Senior DevOps Engineer | Crédit Agricole | Banque | sept. 2020 – mai 2024 |
| Ingénieur Systèmes | Thales | Défense / Aéronautique | sept. 2018 – août 2020 |

---

### Baptiste Dupont — Staff Backend Engineer
- **Email :** baptiste.dupont@email.com
- **École :** Grenoble INP — Ingénieur Génie Industriel
- **Domaine :** Backend · 10 ans d'expérience
- **Outils :** Java, Spring Boot, Kafka, PostgreSQL, Docker, AWS, Elasticsearch
- **Notes :** Très expérimenté, profil staff engineer. Excellente vision technique long terme. A conçu des architectures distribuées traitant des millions d'événements/jour. Un peu conservateur sur les nouvelles technos mais très fiable.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Staff Backend Engineer | Société Générale | Banque | juin 2019 – oct. 2024 |
| Senior Java Developer | Capgemini | Consulting IT | sept. 2014 – mai 2019 |

---

### Sophie Martin — Account Executive
- **Email :** sophie.martin@email.com
- **École :** HEC Paris — Master Grande École
- **Domaine :** Sales · 5 ans d'expérience
- **Outils :** Salesforce, HubSpot, LinkedIn Sales Navigator, Notion
- **Notes :** Profil très chasseur. A closé des deals à 200k€+. Excellente présence. Très motivée par les challenges startup. Cherche un poste avec variable attractif.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Account Executive | Pennylane | Fintech SaaS | janv. 2022 – sept. 2024 |
| Business Development Representative | Doctolib | Healthtech | juin 2019 – déc. 2021 |

---

### Camille Dubois — Head of Marketing
- **Email :** camille.dubois@email.com
- **École :** Sciences Po Paris — Master Communication et Marketing
- **Domaine :** Marketing · 6 ans d'expérience
- **Outils :** Google Analytics, Semrush, HubSpot, Notion, Figma, Mailchimp
- **Notes :** Très créative et data-driven. A piloté des campagnes avec ROI x5. Cherche un poste avec autonomie et impact direct. Excellente culture produit.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Head of Marketing | Batch | Mobile Marketing SaaS | avr. 2021 – juil. 2024 |
| Growth Marketing Manager | Swile | HR Tech | sept. 2018 – mars 2021 |

---

### Inès Hamdi — Senior Product Manager
- **Email :** ines.hamdi@email.com
- **École :** ESCP Business School — Master Management
- **Domaine :** Product · 6 ans d'expérience
- **Outils :** Jira, Notion, Figma, Mixpanel, Amplitude, SQL
- **Notes :** PM très orienté impact utilisateur. A lancé 3 produits de 0 à 1. Parle bien aux ingénieurs. Cherche une startup en hypercroissance.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Senior Product Manager | Contentsquare | Analytics SaaS | sept. 2021 – oct. 2024 |
| Product Manager | Back Market | E-commerce | sept. 2018 – août 2021 |

---

### Lucie Fontaine — VP Sales
- **Email :** lucie.fontaine@email.com
- **École :** INSEAD — MBA
- **Domaine :** Sales · 9 ans d'expérience
- **Outils :** Salesforce, Gong, LinkedIn Sales Navigator, Excel, PowerBI
- **Notes :** Profil enterprise sales très expérimenté. A managé une équipe de 6 AEs. Très bonne maîtrise des cycles de vente longs (6-18 mois). Cherche à construire une équipe sales dans une scale-up.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| VP Sales Europe | Spendesk | Fintech | mars 2020 – juin 2024 |
| Enterprise Account Executive | Salesforce | CRM SaaS | sept. 2015 – févr. 2020 |

---

### Alice Moreau — Account Executive
- **Email :** alice.moreau@email.com
- **École :** Paris Dauphine — Master Finance
- **Domaine :** Sales · 3 ans d'expérience
- **Outils :** HubSpot, Notion, LinkedIn Sales Navigator, Slack
- **Notes :** Profil junior mais très prometteur. Grande capacité d'apprentissage. A closé ses premiers deals de manière autonome en 3 mois. Cherche un mentor fort.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Account Executive | Notion | SaaS Productivité | sept. 2022 – août 2024 |
| SDR | Aircall | Communication SaaS | juin 2021 – août 2022 |

---

### Emma Laurent — Performance Marketing Manager
- **Email :** emma.laurent@email.com
- **École :** ESSEC Business School — Master Marketing Digital
- **Domaine :** Marketing · 4 ans d'expérience
- **Outils :** Google Ads, Meta Ads, TikTok Ads, Google Analytics 4, Klaviyo, Figma
- **Notes :** Spécialiste performance marketing. A géré des budgets paid de 2M€/an. Cherche à évoluer vers un rôle de Head of Growth.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Performance Marketing Manager | Vestiaire Collective | E-commerce Luxe | janv. 2022 – oct. 2024 |
| Traffic Manager | ManoMano | Marketplace Bricolage | sept. 2020 – déc. 2021 |

---

### Nora Benali — Director of Product
- **Email :** nora.benali@email.com
- **École :** EM Lyon — Master Ressources Humaines
- **Domaine :** Product · 8 ans d'expérience
- **Outils :** Productboard, Jira, Notion, Figma, SQL, Amplitude, Miro
- **Notes :** Profil CPO en devenir. Très forte culture data et utilisateur. A piloté des équipes de 15+ personnes. Très mature pour son âge.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| Director of Product | Mirakl | Marketplace SaaS | janv. 2020 – nov. 2024 |
| Product Manager | Leboncoin | Marketplace | sept. 2016 – déc. 2019 |

---

### Alexandre Petit — CTO
- **Email :** alexandre.petit@email.com
- **École :** INSA Lyon — Ingénieur Informatique
- **Domaine :** CTO · 18 ans d'expérience
- **Outils :** Java, Scala, Kubernetes, AWS, Terraform, Kafka, PostgreSQL, Datadog
- **Notes :** CTO très structuré et process-driven. A managé jusqu'à 45 personnes en 6 équipes. Parcours grand groupe → ETI → startup → scale-up. Basé Lyon, télétravail 3j/semaine, refuse les postes full remote.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Klésia Digital | SaaS B2B RH | janv. 2020 – présent |
| VP Engineering | Younited Credit | Fintech | mars 2016 – déc. 2019 |
| Lead Engineer | Capgemini | Consulting IT | sept. 2008 – févr. 2016 |

---

### Yasmine Chekroud — CTO
- **Email :** yasmine.chekroud@email.com
- **École :** Télécom Paris — Ingénieure Data & IA
- **Domaine :** CTO · 10 ans d'expérience
- **Outils :** Python, Spark, Airflow, dbt, Snowflake, Kubernetes, GCP, MLflow, Terraform
- **Notes :** Première CTO de l'entreprise, profil issu du monde data/ML. A recruté une équipe de 12 personnes en contexte série B. Digital nomad 1 mois/an. Cherche un board avec une vraie ambition produit.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Cardiawave | Healthtech / Medtech | janv. 2023 – présent |
| Lead Data Engineer | Owkin | Biotech / IA | juin 2019 – déc. 2022 |
| Data Engineer | Dataiku | Data SaaS | sept. 2016 – mai 2019 |

---

### Marc Thibault — CTO / DSI
- **Email :** marc.thibault@email.com
- **École :** ENSEEIHT Toulouse — Ingénieur Réseaux et Télécommunications
- **Domaine :** CTO · 22 ans d'expérience
- **Outils :** AWS, Azure, Terraform, VMware, Active Directory, Ansible, Python, SAP
- **Notes :** CTO atypique pour une ETI industrielle. A managé jusqu'à 80 personnes. Très fort pour gérer les résistances au changement. Basé à Toulouse, refuse tout déménagement. Cherche stabilité et impact durable.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO / DSI | Groupe Rieu | Industrie Agroalimentaire | mars 2018 – présent |
| Directeur Technique | Airbus | Aéronautique / Défense | sept. 2010 – févr. 2018 |
| Ingénieur Systèmes & Réseaux | Sopra Steria | ESN | sept. 2003 – août 2010 |

---

### Sarah Kowalski — CTO & Co-fondatrice
- **Email :** sarah.kowalski@email.com
- **École :** Université de Bordeaux — Master Informatique Fondamentale
- **Domaine :** CTO · 8 ans d'expérience
- **Outils :** Go, React, PostgreSQL, Stripe API, Docker, GCP, Datadog, Notion
- **Notes :** CTO fondatrice d'une fintech B2C. Profil full-stack pragmatique, code encore régulièrement. Très bonne intuition produit. Basée à Bordeaux, télétravail natif. Cherche à lever une série B.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO & Co-fondatrice | Finary | Fintech / Gestion patrimoniale | juin 2021 – présent |
| Senior Software Engineer | PayPlug | Fintech / Paiement | janv. 2018 – mai 2021 |
| Développeuse Web | Bordeaux Métropole | Secteur public | sept. 2016 – déc. 2017 |

---

### Damien Nguyen — CTO
- **Email :** damien.nguyen@email.com
- **École :** EPITA — Ingénieur Informatique
- **Domaine :** CTO · 12 ans d'expérience
- **Outils :** Swift, Kotlin, React Native, Node.js, Firebase, AWS, Amplitude, Figma
- **Notes :** CTO mobile-first, ex-lead iOS passé par San Francisco 4 ans. Très à l'aise sur la performance mobile et l'UX. Speaker Droidcon, dotSwift. Cherche un projet B2C ambitieux avec une dimension internationale.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Joko | Fintech / Cashback | mars 2021 – présent |
| Lead iOS Engineer | Lyft | Mobilité / Ride-sharing | janv. 2017 – févr. 2021 |
| Développeur iOS | Deezer | Streaming Musical | sept. 2013 – déc. 2016 |

---

### Claire Mercier — CTO
- **Email :** claire.mercier@email.com
- **École :** Université Paris-Saclay — Master Cybersécurité & Cryptographie
- **Domaine :** CTO · 15 ans d'expérience
- **Outils :** Rust, C++, OpenSSL, Kubernetes, AWS, Vault, Splunk, SIEM
- **Notes :** CTO issue d'un background cybersécurité rare. Très rigoureuse sur la sécurité by design. 100% remote depuis 2020, basée à Nantes. Mentor chez Women In Tech.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Zama | Cybersécurité / Cryptographie homomorphe | avr. 2020 – présent |
| Head of Security Engineering | Doctolib | Healthtech | janv. 2016 – mars 2020 |
| Ingénieure Sécurité | ANSSI | Sécurité nationale | sept. 2010 – déc. 2015 |

---

### Omar Bensalem — CTO & Co-fondateur
- **Email :** omar.bensalem@email.com
- **École :** Station F / Y Combinator Alumni — Bachelor Informatique
- **Domaine :** CTO · 5 ans d'expérience
- **Outils :** Python, FastAPI, React, PostgreSQL, Redis, AWS, OpenAI API, LangChain
- **Notes :** Très jeune CTO (29 ans), self-taught complété par YC W23. Extrêmement rapide d'exécution, culture du shipping permanent. Startup en hyper-croissance sur l'IA générative B2B. Fort potentiel.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO & Co-fondateur | Dust | IA Générative B2B / SaaS | janv. 2023 – présent |
| Software Engineer | Alan | Insurtech | mars 2021 – déc. 2022 |
| Freelance Developer | Indépendant | Divers | juin 2019 – févr. 2021 |

---

### Hélène Vasseur — CTO
- **Email :** helene.vasseur@email.com
- **École :** École Normale Supérieure — Agrégation Mathématiques + Master Informatique
- **Domaine :** CTO · 14 ans d'expérience
- **Outils :** Go, C++, Kubernetes, Spanner, BigQuery, gRPC, Borg, Python
- **Notes :** Ex-Google (SRE puis Staff SWE, 7 ans à Mountain View et Paris). Standards d'ingénierie très élevés. Très connue dans la communauté tech française. Cherche un environnement où elle peut hisser le niveau tech d'une équipe entière.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Pennylane | Fintech SaaS / Comptabilité | sept. 2022 – présent |
| Staff Software Engineer / Tech Lead | Google | Big Tech | juin 2015 – août 2022 |
| Software Engineer | Google | Big Tech | sept. 2011 – mai 2015 |

---

### Fabrice Renard — CTO / Directeur Technique
- **Email :** fabrice.renard@email.com
- **École :** ENST (Télécom Paris) — Ingénieur Télécommunications
- **Domaine :** CTO · 20 ans d'expérience
- **Outils :** Java, C, OpenStack, NFV, 5G core, AWS, Docker, JIRA, SAFe
- **Notes :** CTO grand groupe telecom. A managé jusqu'à 200 personnes. Très fort sur la gouvernance et les budgets tech > 20M€/an. Expert enjeux réglementaires telecom. Cherche un rôle de transformation digitale dans un grand groupe.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO / Directeur Technique | Bouygues Telecom | Télécommunications | janv. 2017 – présent |
| Directeur Architecture & Innovation | Orange | Télécommunications | janv. 2010 – déc. 2016 |
| Ingénieur Réseaux Senior | France Télécom | Télécommunications | sept. 2004 – déc. 2009 |

---

### Priya Sharma — CTO & Co-fondatrice
- **Email :** priya.sharma@email.com
- **École :** IIT Bombay + INSEAD — Computer Science + MBA
- **Domaine :** CTO · 9 ans d'expérience
- **Outils :** Python, Django, React, PostgreSQL, AWS, Mixpanel, Intercom, Notion
- **Notes :** Profil hybride tech/business très rare. Née en Inde, arrivée en France via l'INSEAD. Basée à Nantes. Très forte sur le product-market fit et la relation client. Cherche à lever sa première ronde.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO & Co-fondatrice | Skoli | Edtech / Formation professionnelle | janv. 2022 – présent |
| Product Manager | Withings | Healthtech / Wearables | mars 2019 – déc. 2021 |
| Software Engineer | Tata Consultancy Services | Consulting IT | sept. 2015 – déc. 2018 |

---

### Edouard Lamarche — CTO & Co-fondateur
- **Email :** edouard.lamarche@email.com
- **École :** Sciences Po (autodidacte) — Master Affaires Publiques
- **Domaine :** CTO · 16 ans d'expérience
- **Outils :** Ruby on Rails, React, PostgreSQL, Heroku, AWS, Stripe, Segment, dbt
- **Notes :** Profil atypique : Sciences Po de formation, CTO autodidacte. A fondé 3 startups dont 1 exit. Très fort sur le go-to-market et la vision business. Cherche un associé technique fort.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO & Co-fondateur | Openeat | Foodtech / Marketplace restaurants | juin 2020 – présent |
| CTO & Fondateur | Tapster | Retail Tech | janv. 2015 – nov. 2019 |
| CTO & Co-fondateur | Wineandco | E-commerce Vin | mars 2008 – déc. 2014 |

---

### Amandine Roussel — CTO
- **Email :** amandine.roussel@email.com
- **École :** Polytechnique — Ingénieure + Master MVA (ML)
- **Domaine :** CTO · 11 ans d'expérience
- **Outils :** Python, Scala, Spark, Kubernetes, GCP, Kafka, dbt, Terraform
- **Notes :** CTO d'une licorne française. A managé jusqu'à 120 personnes. Profil extrêmement rigoureux issu du ML. Leadership très inspirant, très peu de turn-over. Speaker Data Council, dotScale. Finisher Ironman 70.3.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Mirakl | Marketplace SaaS | janv. 2022 – présent |
| VP Engineering - Data Platform | Criteo | Adtech | juin 2018 – déc. 2021 |
| Data Scientist / ML Engineer | Criteo | Adtech | sept. 2013 – mai 2018 |

---

### Nicolas Ferreira — CTO
- **Email :** nicolas.ferreira@email.com
- **École :** Université Paris 6 (Sorbonne) — Master Informatique Systèmes & Applications
- **Domaine :** CTO · 13 ans d'expérience
- **Outils :** C++, Unity, Unreal Engine, AWS GameLift, Redis, Node.js, Kafka, Elasticsearch
- **Notes :** CTO B2C grand public issu du gaming. Expert systèmes temps réel et haute disponibilité (millions de connexions simultanées). Basé Montpellier, full remote pour l'équipe. Cherche un défi B2C avec des contraintes techniques extrêmes.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Betclic | Paris sportifs / Gaming | janv. 2021 – présent |
| Lead Backend Engineer | Ubisoft | Jeux vidéo | janv. 2016 – déc. 2020 |
| Backend Engineer | Gameloft | Jeux vidéo mobile | sept. 2011 – déc. 2015 |

---

### Laetitia Bonnet — CTO
- **Email :** laetitia.bonnet@email.com
- **École :** HEC Paris + ENS Lyon — MBA + Licence Mathématiques
- **Domaine :** CTO · 7 ans d'expérience
- **Outils :** Python, React, PostgreSQL, AWS, Terraform, Notion, Linear, Figma
- **Notes :** Ex-consultante McKinsey reconvertie en ingénieure puis CTO. Combinaison rare stratégie business + exécution tech. Très forte sur l'alignement tech/business. Impliquée dans le mouvement Tech For Good.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Luko | Insurtech | avr. 2022 – présent |
| Software Engineer → Tech Lead | Vestiaire Collective | E-commerce Luxe | janv. 2019 – mars 2022 |
| Senior Associate | McKinsey & Company | Conseil en stratégie | sept. 2014 – déc. 2018 |

---

### Sebastien Gilles — CTO
- **Email :** sebastien.gilles@email.com
- **École :** ENSTA Paris — Ingénieur Systèmes Complexes
- **Domaine :** CTO · 19 ans d'expérience
- **Outils :** C, Python, SCADA, IEC 61850, Linux embarqué, Docker, Azure, Ansible
- **Notes :** CTO expert des infrastructures critiques et des systèmes industriels. Très rigoureux sur la sécurité et la fiabilité. Expert OT/IT convergence et cybersécurité industrielle. Basé Grenoble, refuse de déménager.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Grenoble Alpes Métropole | Énergie / Smart City | juin 2019 – présent |
| Responsable Architecture Systèmes | RTE | Énergie / Infrastructure critique | sept. 2012 – mai 2019 |
| Ingénieur Systèmes Embarqués | Schneider Electric | Industrie / Automatisation | sept. 2005 – août 2012 |

---

### Justine Park — CTO & Co-fondatrice
- **Email :** justine.park@email.com
- **École :** INSA Lyon — Ingénieure Génie Civil + Formation Data (Centrale)
- **Domaine :** CTO · 6 ans d'expérience
- **Outils :** Python, FastAPI, React, PostgreSQL, GCP, dbt, Metabase, Notion
- **Notes :** CTO d'une greentech, profil ingénieure génie civil reconvertie data/software. Très forte conviction sur l'impact environnemental de la tech. Encore en montée en puissance sur les sujets architecture distribuée. Basée Lyon. Cherche à lever une série A.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO & Co-fondatrice | Deepki | Proptech / Greentech | janv. 2024 – présent |
| Data Engineer | Engie | Énergie | juin 2021 – déc. 2023 |
| Ingénieure Bâtiment | Bouygues Construction | BTP | sept. 2018 – mai 2021 |

---

### Frederic Morel — CTO
- **Email :** frederic.morel@email.com
- **École :** École Polytechnique — Ingénieur + Doctorat Systèmes Distribués
- **Domaine :** CTO · 25 ans d'expérience
- **Outils :** C++, Java, Erlang, Kubernetes, AWS, Kafka, Cassandra, InfluxDB
- **Notes :** CTO vétéran, pionnier du cloud en France (première infra AWS d'une entreprise française en 2008). A managé des équipes jusqu'à 300 personnes. Cherche aujourd'hui un rôle de board advisor ou CTO à temps partiel. Basé entre Paris et Lisbonne.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | OVHcloud | Cloud / Infrastructure | janv. 2015 – juin 2023 |
| CTO | Dailymotion | Vidéo / Streaming | janv. 2009 – déc. 2014 |
| Directeur R&D | Bull (Atos) | Informatique / HPC | sept. 2000 – déc. 2008 |

---

### Aminata Diallo — CTO
- **Email :** aminata.diallo@email.com
- **École :** Université Cheikh Anta Diop (Dakar) + Master Sorbonne — Licence Mathématiques-Informatique + Master IA
- **Domaine :** CTO · 11 ans d'expérience
- **Outils :** Python, Node.js, React, PostgreSQL, AWS, Twilio, Stripe, Airflow
- **Notes :** Première femme CTO de la structure. Experte des contraintes tech propres aux marchés africains. A managé 25 personnes réparties entre Paris, Dakar et Lagos. Parle wolof, français, anglais. Impliquée dans AfrikaCodeWeek.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Wave Mobile Money | Fintech / Mobile Money | janv. 2022 – présent |
| Senior Software Engineer → Tech Lead | Jumia | E-commerce Afrique | mars 2018 – déc. 2021 |
| Développeuse Backend | Orange Money | Telco / Fintech | sept. 2013 – févr. 2018 |

---

### Gregoire Lamy — CTO
- **Email :** gregoire.lamy@email.com
- **École :** Université Lyon 1 — Licence Pro Développement Web
- **Domaine :** CTO · 14 ans d'expérience
- **Outils :** TypeScript, Node.js, React, GraphQL, PostgreSQL, GitHub Actions, Linear, Notion
- **Notes :** CTO très orienté culture engineering et developer experience. Autodidacte (pas de grande école), attaché à la méritocratie technique. A managé 40 personnes avec un turn-over < 5%. Podcaster tech (600 épisodes, 50k auditeurs). Contributeur OSS actif.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Malt | Marketplace Freelance | juin 2021 – présent |
| Engineering Manager → Head of Engineering | Algolia | Search SaaS | janv. 2017 – mai 2021 |
| Senior Developer | Meetic | Dating / E-commerce | sept. 2010 – déc. 2016 |

---

### Thibault Sanchez — CTO
- **Email :** thibault.sanchez@email.com
- **École :** KEDGE Business School — Master Innovation & Entrepreneuriat
- **Domaine :** CTO · 10 ans d'expérience
- **Outils :** Python, React, Node.js, PostgreSQL, AWS, Figma, Amplitude, Linear
- **Notes :** CTO issu du monde produit — ex-CPO devenu CTO après une formation intensive en engineering. Profil unique qui réconcilie vision produit et exécution technique. A managé 30 personnes (tech + design + data). Basé Bordeaux. Cherche une boîte en série B/C.

| Poste | Entreprise | Secteur | Période |
|-------|-----------|---------|---------|
| CTO | Swile | HR Tech / Avantages salariés | mars 2023 – présent |
| CPO (Chief Product Officer) | Swile | HR Tech | janv. 2020 – févr. 2023 |
| Senior Product Manager | BlaBlaCar | Transport / Marketplace | sept. 2016 – déc. 2019 |
