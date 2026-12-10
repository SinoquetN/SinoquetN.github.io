/*
  ARTICLES DE LA PAGE VEILLE
  --------------------------
  Pour ajouter un article : copie un bloc { ... } entier (avec la virgule finale),
  colle-le juste en dessous de la ligne "window.VEILLE_ARTICLES = [", puis modifie le texte.
  L'ordre n'a pas d'importance : la page trie les articles par date, du plus récent au plus ancien.

  Champs :
    titre    : titre de l'article
    source   : nom du site (IT-Connect, CERT-FR...)
    date     : AAAA-MM-JJ  (exemple : 2026-11-21)
    url      : lien de l'article (commence par https://)
    resume   : résumé en 2 à 4 phrases, avec tes mots
    interet  : ce que tu en retiens pour ton métier
  Facultatif :
    noteTexte + noteUrl : une ligne de plus avec un lien

  Attention : garde les guillemets " autour des textes, et n'écris pas de guillemet " à
  l'intérieur d'un texte (utilise « » ou ').
*/
window.VEILLE_ARTICLES = [
  {
    "titre": "Patch Tuesday de décembre 2026 : environ 1 300 failles corrigées, mais pas la zero-day Exchange",
    "source": "SecurityWeek",
    "date": "2026-12-08",
    "url": "https://securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day",
    "resume": "Microsoft a corrigé 1 329 CVE selon SecurityWeek (le décompte varie d'une source à l'autre), dont 811 pour Windows. Aucune des failles corrigées ce mois-ci ne semble exploitée, mais deux ont été divulguées avant le correctif : Windows Narrator (CVE-2026-135312) et Entra Connect (CVE-2026-20961). La zero-day Exchange exploitée n'est, elle, pas corrigée.",
    "interet": "Planifier le déploiement des correctifs, en testant d'abord sur un groupe pilote, et vérifier les mises à jour d'Entra Connect si la synchronisation Active Directory est utilisée."
  },
  {
    "titre": "Exchange Server : zero-day CVE-2026-145693 exploitée dans Outlook Web Access, sans correctif",
    "source": "CERT-FR",
    "date": "2026-12-07",
    "url": "https://www.cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-019/",
    "resume": "Une faille XSS permet à un attaquant non authentifié d'exécuter du code dans la session d'un utilisateur qui ouvre un courriel piégé dans Outlook Web Access. Elle touche Exchange Server Subscription Edition, et Exchange 2016 et 2019 (hors support) sont considérés comme vulnérables. Microsoft la dit activement exploitée et annonce un correctif sans date.",
    "interet": "Vérifier que la mesure d'atténuation d'urgence d'Exchange est bien appliquée et surveiller l'annonce du correctif."
  },
  {
    "titre": "NemesIIS : faille critique CVE-2026-142748 dans .NET Framework, avec tentatives d'exploitation",
    "source": "CERT-FR",
    "date": "2026-12-09",
    "url": "https://www.cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-020/",
    "resume": "Un attaquant non authentifié peut exécuter du code à distance sur un serveur Windows qui exécute ASP.NET (IIS). Des codes d'exploitation publics existent et le CERT-FR a observé des tentatives d'exploitation. Les correctifs Microsoft ont été publiés le 8 décembre.",
    "interet": "Mettre à jour .NET Framework sur les serveurs web, puis rechercher dans les journaux IIS la signature publiée par le CERT-FR."
  },
  {
    "titre": "Multiples vulnérabilités dans les produits F5, dont deux exploitées (CERTFR-2026-AVI-1712)",
    "source": "CERT-FR",
    "date": "2026-12-09",
    "url": "https://www.cert.cyber.gouv.fr/avis/CERTFR-2026-AVI-1712",
    "resume": "L'avis recense 13 CVE dans des produits F5 (BIG-IP, NGINX, F5 WAF for NGINX). F5 signale que deux d'entre elles, CVE-2026-145717 et CVE-2026-144435, sont activement exploitées et publie des indicateurs de compromission dans son bulletin K000163963. Les risques vont du déni de service à l'exécution de code à distance.",
    "interet": "Identifier les produits F5 et NGINX en place, appliquer les correctifs des bulletins F5 et contrôler les indicateurs de compromission."
  },
  {
    "titre": "Fortinet : faille critique exploitée dans l'interface d'administration de FortiManager",
    "source": "Clubic",
    "date": "2026-12-10",
    "url": "https://www.clubic.com/actualite-643735-fortinet-une-nouvelle-faille-critique-exploitee-pour-contourner-l-authentification-de-son-outil-d-administration-reseau.html",
    "resume": "La faille CVE-2026-147577 (CVSS 9,6) permet de contourner l'authentification de l'interface web de FortiManager et FortiAnalyzer, avec exécution de commandes à distance. Fortinet confirme une exploitation sur FortiManager. Les versions 8.0.1, 8.0.2 et 7.6.8 sont touchées, les correctifs sont 8.0.3 et 7.6.9.",
    "interet": "Mettre à jour, ou restreindre l'accès à l'interface d'administration à des adresses IP autorisées, et chercher des traces d'intrusion même après correction.",
    "noteTexte": "Source secondaire : l'avis du constructeur (FG-IR-26-290) n'a pas pu être ouvert.",
    "noteUrl": "https://www.clubic.com/actualite-643735-fortinet-une-nouvelle-faille-critique-exploitee-pour-contourner-l-authentification-de-son-outil-d-administration-reseau.html"
  },
  {
    "titre": "Rapport rançongiciels d'octobre 2026 : 953 victimes, 81 groupes",
    "source": "Breachsense",
    "date": "2026-11-01",
    "url": "https://www.breachsense.com/ransomware-reports/october-2026/",
    "resume": "953 entreprises ont été revendiquées sur des sites de fuite en octobre 2026, soit 21 % de plus qu'en septembre. Les groupes les plus actifs sont TheGentlemen (135 victimes) et Qilin (110). La santé est le premier secteur touché pour le cinquième mois consécutif et les États-Unis concentrent 42,8 % des victimes.",
    "interet": "Les sauvegardes testées et le plan de continuité d'activité restent les premières protections contre un rançongiciel."
  },
  {
    "titre": "Patch Tuesday d'octobre 2026 : 1 407 failles corrigées, dont trois zero-day",
    "source": "IT-Connect",
    "date": "2026-10-14",
    "url": "https://www.it-connect.fr/patch-tuesday-octobre-2026-recapitulatif/",
    "resume": "Microsoft a corrigé 1 407 failles le 13 octobre 2026, dont trois zero-day. Windows Server est concerné : une faille critique d'exécution de code à distance touche les services de domaine Active Directory (CVE-2026-70229) et une faille de type use-after-free notée 9,8 touche le serveur DHCP (CVE-2026-96934). Les éditions Windows Server 2012 et 2012 R2 arrivent en fin de programme de mises à jour étendues.",
    "interet": "Active Directory et DHCP sont des services centraux : les correctifs doivent être testés puis déployés rapidement."
  },
  {
    "titre": "Avis de sécurité Proxmox PSA-2026-00036-1 « Zapscape »",
    "source": "Forum Proxmox",
    "date": "2026-08-10",
    "url": "https://forum.proxmox.com/threads/proxmox-virtual-environment-security-advisories.149331/post-853201",
    "resume": "Faille de l'hyperviseur KVM (CVE-2026-64561) permettant à une machine virtuelle invitée de s'échapper vers l'hôte, avec la virtualisation imbriquée sur x86_64. Elle est corrigée dans les noyaux proxmox-kernel 7.0.14-9-pve et 6.8.12-40-pve.",
    "interet": "Il faut mettre à jour le noyau de l'hôte, pas seulement les machines virtuelles."
  },
  {
    "titre": "Retard de NIS2 : l'Anssi en attente de ses pouvoirs de gendarme",
    "source": "Banque des Territoires",
    "date": "2026-07-09",
    "url": "https://www.banquedesterritoires.fr/retard-de-nis2-lanssi-en-attente-de-ses-pouvoirs-de-gendarme",
    "noteTexte": "Vérifier l'état de la transposition sur la page officielle de l'ANSSI.",
    "noteUrl": "https://cyber.gouv.fr/la-directive-nis-2",
    "resume": "La France n'avait pas transposé la directive NIS2 à l'échéance du 17 octobre 2024 et la Commission européenne a saisi la CJUE. L'ANSSI ne peut aujourd'hui réguler qu'environ 300 opérateurs d'importance vitale, contre environ 20 000 entités avec NIS2.",
    "interet": "NIS2 élargira les obligations de sécurité à de nombreuses organisations, dont des collectivités."
  },
  {
    "titre": "Multiples vulnérabilités dans les produits Cisco (CERTFR-2026-AVI-0772)",
    "source": "CERT-FR",
    "date": "2026-06-18",
    "url": "https://db.gcve.eu/vuln/certfr-2026-avi-0772",
    "resume": "Plusieurs failles dans Cisco Identity Services Engine (ISE et ISE-PIC) permettent l'exécution de code à distance. Cisco annonçait un correctif, la version 3.5 Patch 4, pour août 2026. Le lien mène à une copie de l'avis.",
    "interet": "Les équipements d'authentification réseau sont des cibles de choix : suivre les bulletins de l'éditeur."
  },
  {
    "titre": "Windows Server : la faille Netlogon CVE-2026-41089 est exploitée",
    "source": "IT-Connect",
    "date": "2026-06-02",
    "url": "https://www.it-connect.fr/windows-server-cve-2026-41089-cette-faille-critique-dans-netlogon-est-exploitee/",
    "resume": "Faille critique (CVSS 9,8) d'exécution de code à distance sans authentification, qui touche Windows Server 2012 à 2025. Le correctif est inclus dans les mises à jour cumulatives de mai 2026.",
    "interet": "Les contrôleurs de domaine doivent être mis à jour en priorité."
  }
];
