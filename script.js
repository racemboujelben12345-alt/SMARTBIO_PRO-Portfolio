"use strict";

const translations = {
  fr: {
    pageTitle:"SMARTBIO_PRO | Biomedical Research & Engineering", pageDescription:"Portfolio de recherche et développement biomédical : biomarqueurs optiques, qualité des images, traçabilité des références et audits de données.",
    skip:"Aller au contenu",navProject:"Projet",navMethod:"Méthodologie",navArchitecture:"Architecture",navDemo:"Démo",navEvidence:"État scientifique",navContact:"Contact",
    heroEyebrow:"INGÉNIERIE BIOMÉDICALE · RECHERCHE & DÉVELOPPEMENT",heroTitle:"La rigueur des données avant l’interprétation biologique.",
    heroDescription:"Un prototype de recherche explorant l’analyse optique sur smartphone pour l’hémoglobine et la bilirubine. La démarche place la qualité des images, la traçabilité des références et la séparation des patients au cœur du processus.",
    heroCtaPrimary:"Explorer le projet",heroCtaSecondary:"Consulter les preuves",disclaimer:"Prototype de recherche — non destiné au diagnostic médical.",visualCaption:"Une chaîne de contrôle documentée, de l’image à l’évaluation.",signalQuality:"Contrôle qualité",signalRequired:"CONDITION",signalRoi:"Revue des ROI",signalChecked:"À VÉRIFIER",signalProvenance:"Référence",signalTraceable:"TRAÇABILITÉ",
    metricOne:"Axes de recherche distincts",metricTwo:"Images dans l’audit NeoJaundice",metricThree:"ROI contrôlées géométriquement",metricCaveat:"Indicateurs d’audit de structure et de préparation des données — pas des métriques de performance clinique.",
    projectEyebrow:"PRÉSENTATION DU PROJET",projectTitle:"Un environnement de recherche conçu autour de la qualité et de la traçabilité.",projectIntro:"SMARTBIO_PRO structure les étapes nécessaires à l’étude d’images biomédicales acquises par smartphone. L’objectif n’est pas de produire une promesse diagnostique, mais de rendre les contrôles, les limites et les décisions méthodologiques explicites.",
    projectStatement:"Une donnée n’est exploitable que si son origine, sa qualité et son contexte de mesure peuvent être examinés.",axisHbTitle:"Hémoglobine (Hb)",axisHbText:"Branche de recherche dédiée, avec ses propres données, références et contrôles.",axisBilTitle:"Bilirubine",axisBilText:"Branche de recherche distincte, sans mélange avec les données de l’axe Hb.",separation:"Les deux axes conservent des jeux de données et des protocoles séparés.",
    methodEyebrow:"MÉTHODOLOGIE",methodTitle:"Une chaîne de contrôle avant toute modélisation.",methodIntro:"Les contrôles critiques sont traités comme des conditions d’entrée. Lorsqu’une information essentielle manque, le processus doit le signaler au lieu de la supposer.",
    step1Title:"Acquisition",step1Text:"Examiner les informations disponibles sur l’image et ses conditions d’acquisition.",step1Output:"Métadonnées d’acquisition",step2Title:"Qualité image",step2Text:"Contrôler les critères de qualité avant d’autoriser l’exploitation de l’image.",step2Output:"Décision qualité",step3Title:"Régions d’intérêt",step3Text:"Définir les ROI et vérifier leur cohérence géométrique et leur contexte.",step3Output:"ROI contrôlées",step4Title:"Provenance",step4Text:"Vérifier la traçabilité de la mesure de référence, sa méthode et son lien avec le patient.",step4Output:"Référence traçable",step5Title:"Séparation",step5Text:"Séparer les patients entre les partitions pour limiter les fuites de données.",step5Output:"Partitions patient-disjointes",
    gateTitle:"Principe fail-closed",gateText:"Une condition critique non satisfaite entraîne un statut de revue ou de blocage. Les valeurs manquantes ne sont pas remplacées par des hypothèses ou une imputation silencieuse.",
    architectureEyebrow:"ARCHITECTURE LOGICIELLE",architectureTitle:"Des composants distincts, avec des responsabilités identifiables.",architectureIntro:"Une architecture orientée application, orchestration et outils de recherche. Le schéma décrit les rôles des composants, pas une affirmation que chaque flux est actuellement opérationnel.",mobileRole:"Interface mobile et consultation des informations de recherche.",request:"REQUÊTE",apiRole:"Couche de services applicatifs et d’orchestration des demandes.",processing:"TRAITEMENT",pythonRole:"Outils de recherche, contrôles qualité, ROI et audits de données.",supabaseBoundary:"Composant backend associé à la configuration du projet. Le stockage opérationnel des données patients et le transfert de fichiers ne sont pas revendiqués dans cette version publique.",boundaryTag:"PÉRIMÈTRE À CONFIRMER",architectureFootnote:"Aucune donnée patient ni image de dataset n’est hébergée dans ce site Portfolio.",
    demoEyebrow:"DÉMONSTRATION DU PROJET",
    demoTitle:"Découvrez SMARTBIO_PRO en action.",
    demoIntro:"Une présentation visuelle de l’interface et du parcours de recherche. Cette démonstration illustre le prototype, sans constituer une preuve de validation clinique.",
    demoCaption:"Démonstration du prototype de recherche — non destiné au diagnostic médical.",
    videoUnsupported:"Votre navigateur ne prend pas en charge la lecture vidéo.",
    evidenceEyebrow:"ÉTAT SCIENTIFIQUE",evidenceTitle:"Présenter les audits, sans confondre structure et validation.",evidenceIntro:"Les éléments ci-dessous décrivent l’état documenté des jeux de données et de leur préparation. Ils ne constituent pas des résultats de performance d’un modèle.",developmentOnly:"Développement uniquement",neoImages:"images / lignes auditées",neoPatients:"patients identifiés",neoPerPatient:"images par patient",audit:"AUDIT",neoAudit:"Séparation patient-disjointe préparée pour les travaux de développement.",limitation:"LIMITE",neoLimit:"Les identifiants de mesure de référence sont absents et plusieurs métadonnées de méthode et d’acquisition restent insuffisantes. Aucune validation quantitative n’est établie.",yakImages:"images examinées",yakPatients:"identifiants associés",yakRoi:"ROI vérifiées géométriquement",yakAudit:"Les boîtes ROI du sidecar ont fait l’objet de contrôles géométriques.",yakLimit:"La traçabilité des mesures de référence et les métadonnées d’acquisition nécessaires à une évaluation quantitative complète ne sont pas réunies.",pending:"Validation en attente",sewaText:"Des éléments d’intégration logicielle existent. Les exigences de provenance et d’acquisition doivent toutefois être satisfaites avant toute conclusion de validation quantitative.",
    matrixTitle:"NIVEAUX DE PREUVE",matrixStatus:"ÉTAT DOCUMENTÉ",matrixSoftware:"Développement logiciel",matrixPresent:"Composants développés",matrixStructure:"Audits structurels",matrixAudited:"Contrôles documentés",matrixQuant:"Validation quantitative",matrixNotEstablished:"Non établie",matrixClinical:"Validation clinique",matrixNotPerformed:"Non réalisée",boundaryTitle:"Limite d’interprétation.",boundaryText:"SMARTBIO_PRO est un prototype de recherche. Aucune performance diagnostique, validation clinique ou capacité à remplacer une mesure médicale de référence n’est revendiquée.",
    principlesEyebrow:"PRINCIPES D’INGÉNIERIE",principlesTitle:"Des garde-fous intégrés à la démarche.",principle1Title:"Séparation des axes",principle1Text:"Aucune fusion des jeux de données Hb et bilirubine.",principle2Title:"Séparation patient",principle2Text:"Les partitions sont définies au niveau patient lorsque les identifiants le permettent.",principle3Title:"Traçabilité explicite",principle3Text:"La provenance des cibles et des acquisitions fait partie des conditions d’évaluation.",principle4Title:"Pas d’imputation silencieuse",principle4Text:"Les informations critiques manquantes restent signalées comme manquantes.",
    contactEyebrow:"ÉCHANGER / CONSULTER",contactTitle:"La transparence scientifique fait partie du produit.",contactText:"Consulter le dépôt Portfolio pour suivre la présentation publique et les évolutions documentées du projet.",contactButton:"Voir le dépôt GitHub",footerDescription:"Portfolio indépendant de recherche et développement biomédical.",footerScope:"Présentation publique · Code source principal non publié ici",backTop:"Retour en haut ↑"
  },
  en: {
    pageTitle:"SMARTBIO_PRO | Biomedical Research & Engineering", pageDescription:"Biomedical research and development portfolio: optical biomarkers, image quality, reference traceability and data audits.",
    skip:"Skip to content",navProject:"Project",navMethod:"Methodology",navArchitecture:"Architecture",navDemo:"Demo",navEvidence:"Research status",navContact:"Contact",
    heroEyebrow:"BIOMEDICAL ENGINEERING · RESEARCH & DEVELOPMENT",heroTitle:"Data integrity before biological interpretation.",
    heroDescription:"A research prototype exploring smartphone-based optical analysis for hemoglobin and bilirubin. Image quality, reference traceability and patient-level separation are central to the workflow.",
    heroCtaPrimary:"Explore the project",heroCtaSecondary:"Review the evidence",disclaimer:"Research prototype — not intended for medical diagnosis.",visualCaption:"A documented control chain, from image intake to evaluation.",signalQuality:"Quality gate",signalRequired:"REQUIRED",signalRoi:"ROI review",signalChecked:"REVIEW",signalProvenance:"Reference trail",signalTraceable:"TRACEABILITY",
    metricOne:"Separate research tracks",metricTwo:"Images in NeoJaundice audit",metricThree:"Geometrically checked ROIs",metricCaveat:"Structural audit and data-readiness indicators — not clinical performance metrics.",
    projectEyebrow:"PROJECT OVERVIEW",projectTitle:"A research environment built around data quality and traceability.",projectIntro:"SMARTBIO_PRO structures the steps required to study smartphone-acquired biomedical images. The goal is not to make a diagnostic promise, but to make controls, limitations and methodological decisions explicit.",
    projectStatement:"A data point is only usable when its origin, quality and measurement context can be examined.",axisHbTitle:"Hemoglobin (Hb)",axisHbText:"A dedicated research track with its own data, references and controls.",axisBilTitle:"Bilirubin",axisBilText:"A separate research track, with no mixing of data from the Hb workstream.",separation:"Both tracks retain separate datasets and protocols.",
    methodEyebrow:"METHODOLOGY",methodTitle:"A control pipeline before any modelling.",methodIntro:"Critical checks are treated as entry conditions. When essential information is missing, the workflow should report it rather than assume it.",
    step1Title:"Acquisition",step1Text:"Review the available image information and its acquisition conditions.",step1Output:"Acquisition metadata",step2Title:"Image quality",step2Text:"Check quality criteria before allowing an image to be used.",step2Output:"Quality decision",step3Title:"Regions of interest",step3Text:"Define ROIs and verify their geometric consistency and context.",step3Output:"Checked ROIs",step4Title:"Provenance",step4Text:"Check traceability of the reference measurement, its method and its link to the patient.",step4Output:"Traceable reference",step5Title:"Patient separation",step5Text:"Separate patients across partitions to reduce data leakage.",step5Output:"Patient-disjoint partitions",
    gateTitle:"Fail-closed principle",gateText:"An unmet critical condition triggers a review or blocked status. Missing values are not replaced by assumptions or silent imputation.",
    architectureEyebrow:"SOFTWARE ARCHITECTURE",architectureTitle:"Distinct components with identifiable responsibilities.",architectureIntro:"An application, orchestration and research-tool architecture. The diagram describes component roles; it does not claim that every flow is currently operational.",mobileRole:"Mobile interface and research information views.",request:"REQUEST",apiRole:"Application services and request orchestration layer.",processing:"PROCESSING",pythonRole:"Research tools, quality checks, ROIs and data audits.",supabaseBoundary:"Backend component associated with the project configuration. Operational patient-data storage and file transfer are not claimed in this public version.",boundaryTag:"SCOPE TO CONFIRM",architectureFootnote:"No patient data or dataset images are hosted on this Portfolio website.",
    demoEyebrow:"PROJECT DEMONSTRATION",
    demoTitle:"Explore SMARTBIO_PRO in action.",
    demoIntro:"A visual walkthrough of the interface and research workflow. This demonstration presents the prototype and does not establish clinical validation.",
    demoCaption:"Research prototype demonstration — not intended for medical diagnosis.",
    videoUnsupported:"Your browser does not support HTML video playback.",
    evidenceEyebrow:"RESEARCH STATUS",evidenceTitle:"Report audits without confusing structure with validation.",evidenceIntro:"The items below describe the documented state of the datasets and their preparation. They are not model-performance results.",developmentOnly:"Development only",neoImages:"audited images / rows",neoPatients:"identified patients",neoPerPatient:"images per patient",audit:"AUDIT",neoAudit:"A patient-disjoint split was prepared for development work.",limitation:"LIMITATION",neoLimit:"Reference measurement identifiers are absent and several method and acquisition metadata fields remain insufficient. Quantitative validation has not been established.",yakImages:"images reviewed",yakPatients:"associated identifiers",yakRoi:"geometrically checked ROIs",yakAudit:"ROI boxes in the sidecar underwent geometric checks.",yakLimit:"Reference-measurement traceability and acquisition metadata required for a complete quantitative evaluation are not yet available.",pending:"Validation pending",sewaText:"Software integration elements are present. Provenance and acquisition requirements must still be met before any quantitative-validation conclusion can be made.",
    matrixTitle:"EVIDENCE LEVELS",matrixStatus:"DOCUMENTED STATUS",matrixSoftware:"Software development",matrixPresent:"Components developed",matrixStructure:"Structural audits",matrixAudited:"Checks documented",matrixQuant:"Quantitative validation",matrixNotEstablished:"Not established",matrixClinical:"Clinical validation",matrixNotPerformed:"Not performed",boundaryTitle:"Interpretation boundary.",boundaryText:"SMARTBIO_PRO is a research prototype. No diagnostic performance, clinical validation or ability to replace a medical reference measurement is claimed.",
    principlesEyebrow:"ENGINEERING PRINCIPLES",principlesTitle:"Safeguards built into the workflow.",principle1Title:"Separate research tracks",principle1Text:"The Hb and bilirubin datasets are not merged.",principle2Title:"Patient-level separation",principle2Text:"Partitions are defined at patient level when identifiers allow it.",principle3Title:"Explicit traceability",principle3Text:"Target and acquisition provenance are part of the evaluation requirements.",principle4Title:"No silent imputation",principle4Text:"Missing critical information remains explicitly marked as missing.",
    contactEyebrow:"CONNECT / EXPLORE",contactTitle:"Scientific transparency is part of the product.",contactText:"Visit the Portfolio repository for the public project overview and documented updates.",contactButton:"View GitHub repository",footerDescription:"Independent biomedical research and development portfolio.",footerScope:"Public overview · Main source code is not published here",backTop:"Back to top ↑"
  }
};

const languageToggle=document.getElementById("languageToggle");
const menuToggle=document.getElementById("menuToggle");
const primaryNav=document.getElementById("primaryNav");
let currentLanguage="fr";

function setLanguage(language){
  currentLanguage=language;
  document.documentElement.lang=language;
  document.title=translations[language].pageTitle;
  const descriptionMeta=document.querySelector('meta[name="description"]');
  if(descriptionMeta) descriptionMeta.content=translations[language].pageDescription;
  document.querySelectorAll("[data-i18n]").forEach((element)=>{
    const translated=translations[language][element.dataset.i18n];
    if(translated) element.textContent=translated;
  });
  languageToggle.textContent=language==="fr"?"EN":"FR";
  languageToggle.setAttribute("aria-label",language==="fr"?"Switch to English":"Passer en français");
}
languageToggle?.addEventListener("click",()=>setLanguage(currentLanguage==="fr"?"en":"fr"));

menuToggle?.addEventListener("click",()=>{
  const expanded=menuToggle.getAttribute("aria-expanded")==="true";
  menuToggle.setAttribute("aria-expanded",String(!expanded));
  primaryNav?.classList.toggle("is-open",!expanded);
  menuToggle.setAttribute("aria-label",expanded?"Ouvrir le menu":"Fermer le menu");
});
primaryNav?.querySelectorAll("a").forEach((link)=>link.addEventListener("click",()=>{
  primaryNav.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded","false");
  menuToggle?.setAttribute("aria-label","Ouvrir le menu");
}));

const yearElement=document.getElementById("year");
if(yearElement) yearElement.textContent=String(new Date().getFullYear());

const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver((entries,instance)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");instance.unobserve(entry.target);}
    });
  },{threshold:.12});
  revealItems.forEach((item)=>observer.observe(item));
}else{
  revealItems.forEach((item)=>item.classList.add("is-visible"));
}


// Accessible navigation, reading progress and back-to-top utility.
const progressBar=document.createElement("div");
progressBar.className="reading-progress";
progressBar.setAttribute("aria-hidden","true");
document.body.prepend(progressBar);

const backToTop=document.createElement("button");
backToTop.className="back-to-top";
backToTop.type="button";
backToTop.textContent="↑";
backToTop.setAttribute("aria-label","Retour en haut de page");
document.body.append(backToTop);

function updateScrollUI(){
  const scrollable=document.documentElement.scrollHeight-window.innerHeight;
  const progress=scrollable>0?window.scrollY/scrollable:0;
  progressBar.style.transform="scaleX("+Math.min(1,Math.max(0,progress))+")";
  backToTop.classList.toggle("is-visible",window.scrollY>650);
}
window.addEventListener("scroll",updateScrollUI,{passive:true});
window.addEventListener("resize",updateScrollUI);
updateScrollUI();

backToTop.addEventListener("click",()=>{
  window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
});

document.addEventListener("keydown",(event)=>{
  if(event.key==="Escape" && primaryNav?.classList.contains("is-open")){
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded","false");
    menuToggle?.setAttribute("aria-label","Ouvrir le menu");
    menuToggle?.focus();
  }
});
document.addEventListener("click",(event)=>{
  if(primaryNav?.classList.contains("is-open") &&
     !event.target.closest(".nav-shell")){
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded","false");
    menuToggle?.setAttribute("aria-label","Ouvrir le menu");
  }
});

const sectionLinks=[...document.querySelectorAll('.primary-nav a[href^="#"]')];
const observedSections=sectionLinks
  .map((link)=>document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
if("IntersectionObserver" in window && observedSections.length){
  const sectionObserver=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        sectionLinks.forEach((link)=>{
          const active=link.getAttribute("href")==="#"+entry.target.id;
          if(active) link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  },{rootMargin:"-25% 0px -62% 0px",threshold:0});
  observedSections.forEach((section)=>sectionObserver.observe(section));
}
