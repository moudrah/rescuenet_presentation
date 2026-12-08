---
theme: ./
layout: cover
title: RescueNet X.0 — Jumeau numérique et aide à la décision pour les feux de forêt
favicon: /LOGO_MINES-RABAT.png
author: Groupe 5
toc: false
presenter: false
download: false
---

<div class="flex flex-col h-full justify-between">

  <div class="flex justify-between items-center px-6 mb-2">
    <img src="/enim.png" style="height:3.6rem" />
    <img src="/LOGO_MINES-RABAT.png" style="height:4.6rem" />
  </div>

  <div class="flex flex-col items-center text-center px-8">
    <div style="background:linear-gradient(135deg,#6d28d9,#4c1d95);border-radius:16px;padding:2px 24px;margin-bottom:16px;display:inline-block">
      <span style="color:#e9d5ff;font-size:0.7rem;font-weight:700;letter-spacing:4px">Modélisation des systèmes · SysML · 2026–2027</span>
    </div>
    <h1 style="font-size:2.2rem;font-weight:800;line-height:1.3;color:#1e1b4b">RescueNet X.0</h1>
    <p style="font-size:1.05rem;opacity:0.7;margin-top:10px;line-height:1.5">Jumeau numérique et aide à la décision<br/>pour la gestion des feux de forêt (plan ORSEC)</p>
  </div>

  <div style="height:2px;background:linear-gradient(to right,transparent,#6d28d9,transparent);margin:0 48px"></div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:0 20px">
    <div style="background:rgba(109,40,217,0.08);border-left:3px solid #6d28d9;border-radius:8px;padding:12px 20px">
      <p style="font-size:0.65rem;font-weight:700;letter-spacing:3px;color:#6d28d9;margin-bottom:6px">ENCADRÉ PAR</p>
      <p style="font-weight:600;font-size:0.95rem;color:#1e1b4b">Pr Meryem GALLAB</p>
      <p style="font-size:0.75rem;color:#6b7280;margin-top:4px">ENSMR · ISIP · Groupe 5</p>
    </div>
    <div style="background:rgba(109,40,217,0.08);border-left:3px solid #6d28d9;border-radius:8px;padding:12px 20px">
      <p style="font-size:0.65rem;font-weight:700;letter-spacing:3px;color:#6d28d9;margin-bottom:6px">PRÉSENTÉ PAR</p>
      <p style="font-weight:600;font-size:0.85rem;color:#1e1b4b;line-height:1.7">RAHMANI Mouad<br/>EL OUSSAIDI Jalal<br/>BOUAZZAOUI Salma<br/><span style="opacity:0.45">[4e membre du groupe]</span></p>
    </div>
  </div>

</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: center
---

# Contexte
<h3> Un feu de forêt mobilise plusieurs acteurs</h3>

<br/>

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px">

  <div style="background:linear-gradient(135deg,rgba(109,40,217,0.08),rgba(109,40,217,0.03));border:1px solid rgba(109,40,217,0.28);border-radius:12px;padding:16px" v-click="1">
    <p style="font-weight:700;font-size:0.85rem;color:#1e1b4b;margin:0 0 10px">Sources d'information</p>
    <div style="font-size:0.76rem;color:#374151;line-height:1.65">Témoins, postes-vigies, <strong>autorité locale</strong>, météo, drone et base des moyens : ils signalent le feu et décrivent la situation.</div>
  </div>

  <div style="background:linear-gradient(135deg,rgba(217,119,6,0.08),rgba(217,119,6,0.03));border:1px solid rgba(217,119,6,0.28);border-radius:12px;padding:16px" v-click="2">
    <p style="font-weight:700;font-size:0.85rem;color:#1e1b4b;margin:0 0 10px">Intervention</p>
    <div style="font-size:0.76rem;color:#374151;line-height:1.65"><strong>ANEF</strong>, Protection civile, Gendarmerie Royale, Forces Auxiliaires, Forces Royales Air et FAR : chacun agit à son niveau de la procédure.</div>
  </div>

  <div style="background:linear-gradient(135deg,rgba(220,38,38,0.08),rgba(220,38,38,0.03));border:1px solid rgba(220,38,38,0.28);border-radius:12px;padding:16px" v-click="3">
    <p style="font-weight:700;font-size:0.85rem;color:#1e1b4b;margin:0 0 10px">Décision et veille</p>
    <div style="font-size:0.76rem;color:#374151;line-height:1.65">Le <strong>gouverneur</strong> décide, dans le cadre du <strong>plan ORSEC</strong>. Le centre de veille et de coordination (CVC) suit la situation au niveau national.</div>
  </div>

</div>

<div style="background:rgba(109,40,217,0.05);border:1px solid rgba(109,40,217,0.2);border-radius:10px;padding:12px 18px;font-size:0.8rem;color:#374151;line-height:1.6;text-align:justify" v-click="4">
Un incendie de grande ampleur naît le plus souvent d'un <strong>simple départ de feu</strong>. L'enjeu est de le détecter tôt et d'anticiper le dépassement des moyens locaux, pour passer au bon moment d'une intervention locale à une <strong>coordination de crise</strong>.
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Chiffres clés — Feux de forêt au Maroc

<div style="margin-bottom:10px">
  <div style="background:rgba(220,38,38,0.12);border:1px solid rgba(220,38,38,0.35);border-radius:8px;padding:5px 14px;display:inline-block;margin-bottom:6px">
    <span style="font-size:0.68rem;font-weight:800;color:#dc2626;letter-spacing:3px">MAROC · STRATÉGIE NATIONALE 2020-2030</span>
  </div>
</div>

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:14px">

  <div style="background:linear-gradient(135deg,#065f46,#022c22);border-radius:12px;padding:16px;text-align:center;color:white" v-click>
    <p style="font-size:1.55rem;font-weight:800;margin:0;line-height:1">≈ 9 M ha</p>
    <p style="font-size:0.62rem;font-weight:700;letter-spacing:2px;margin:6px 0 4px;opacity:0.9">ESPACES FORESTIERS</p>
    <p style="font-size:0.7rem;opacity:0.8;margin:0">Surface couverte par les forêts marocaines</p>
  </div>

  <div style="background:linear-gradient(135deg,#dc2626,#b91c1c);border-radius:12px;padding:16px;text-align:center;color:white" v-click>
    <p style="font-size:1.55rem;font-weight:800;margin:0;line-height:1">300–460</p>
    <p style="font-size:0.62rem;font-weight:700;letter-spacing:2px;margin:6px 0 4px;opacity:0.9">DÉPARTS DE FEU PAR AN</p>
    <p style="font-size:0.7rem;opacity:0.8;margin:0">Selon les indicateurs de la Stratégie</p>
  </div>

  <div style="background:linear-gradient(135deg,#b45309,#78350f);border-radius:12px;padding:16px;text-align:center;color:white" v-click>
    <p style="font-size:1.55rem;font-weight:800;margin:0;line-height:1">≈ 3 000 ha</p>
    <p style="font-size:0.62rem;font-weight:700;letter-spacing:2px;margin:6px 0 4px;opacity:0.9">BRÛLÉS PAR AN</p>
    <p style="font-size:0.7rem;opacity:0.8;margin:0">Superficie moyenne parcourue par le feu</p>
  </div>

  <div style="background:linear-gradient(135deg,#6d28d9,#4c1d95);border-radius:12px;padding:16px;text-align:center;color:white" v-click>
    <p style="font-size:1.55rem;font-weight:800;margin:0;line-height:1">73 % | 90 %</p>
    <p style="font-size:0.62rem;font-weight:700;letter-spacing:2px;margin:6px 0 4px;opacity:0.9">JUIN À SEPTEMBRE</p>
    <p style="font-size:0.7rem;opacity:0.8;margin:0">Part des départs | part des surfaces</p>
  </div>

</div>

<div style="background:rgba(109,40,217,0.05);border:1px solid rgba(109,40,217,0.2);border-radius:10px;padding:10px 18px;font-size:0.8rem;color:#374151;line-height:1.6" v-click>
Le risque est <strong>concentré dans la saison estivale</strong> : les moyens de lutte doivent y être coordonnés rapidement.
</div>

<p style="font-size:0.62rem;opacity:0.55;margin-top:10px">Source : Stratégie nationale 2020-2030 de la lutte contre les feux de forêt au Maroc.</p>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Pourquoi la coordination est difficile

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px">

  <div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Interdépendance</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Une unité engagée sur un feu n'est plus disponible pour un autre ; le vent agit sur le feu et sur l'usage des moyens aériens.</p>
  </div>

  <div style="background:rgba(217,119,6,0.07);border:1px solid rgba(217,119,6,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Rétroaction</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Certaines boucles aggravent la situation (vent, propagation), d'autres la corrigent (montée en puissance, jumeau numérique).</p>
  </div>

  <div style="background:rgba(3,105,161,0.07);border:1px solid rgba(3,105,161,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Émergence</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Des règles locales simples produisent un front de feu et une saturation des moyens qu'on ne peut pas prévoir à la main.</p>
  </div>

  <div style="background:rgba(220,38,38,0.07);border:1px solid rgba(220,38,38,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Effets de seuil et cascade</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Quand les moyens du niveau en cours sont dépassés, le système bascule brusquement vers le niveau suivant.</p>
  </div>

  <div style="background:rgba(6,95,70,0.07);border:1px solid rgba(6,95,70,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Incertitude et délais</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">L'information est incomplète, parfois fausse et toujours en retard ; la cause du feu est inconnue dans 95 % des cas.</p>
  </div>

  <div style="background:rgba(159,18,57,0.07);border:1px solid rgba(159,18,57,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Adaptation</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Le système change de comportement : modes de fonctionnement, niveaux N1 à N4, repli en cas de panne.</p>
  </div>

</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Problématique et objectif

<br/>

<div style="background:linear-gradient(135deg,#6d28d9,#4c1d95);border-radius:12px;padding:16px 22px;margin-bottom:16px" v-click>
  <div style="color:#e9d5ff;font-size:0.7rem;font-weight:900;letter-spacing:3px;margin-bottom:8px">PROBLÉMATIQUE</div>
  <div style="color:white;font-size:0.95rem;line-height:1.6">Comment modéliser un système de coordination des moyens de lutte contre les feux de forêt qui, grâce à un <strong>jumeau numérique</strong> alimenté en temps réel, accompagne la montée en puissance d'un incendie et éclaire la décision de l'autorité ?</div>
</div>

<div style="background:rgba(109,40,217,0.05);border:1px solid rgba(109,40,217,0.2);border-radius:10px;padding:16px 22px" v-click>
  <div style="color:#6d28d9;font-size:0.7rem;font-weight:900;letter-spacing:3px;margin-bottom:8px">OBJECTIF</div>
  <div style="color:#374151;font-size:0.88rem;line-height:1.7;text-align:justify">Modéliser <strong>RescueNet X.0</strong>, un système d'aide à la décision qui recommande et explique sans jamais se substituer à l'autorité : le <strong>gouverneur garde la décision finale</strong>. Il s'appuie sur une copie virtuelle de la situation, mise à jour à chaque nouvelle information, pour prévoir l'évolution du feu et proposer des scénarios de mobilisation.</div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Plan de la Présentation

<br/>

<div class="grid grid-cols-3 gap-4">

<div style="background: linear-gradient(135deg,#6d28d9,#4c1d95); border-radius: 12px; padding: 14px;" v-click="1">
  <div style="color: #e9d5ff; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE I</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Introduction</div>
  <div style="color: #e9d5ff; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Contexte et chiffres clés</div>
    <div>→ Complexité de la coordination</div>
    <div>→ Problématique et objectif</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,#b45309,#78350f); border-radius: 12px; padding: 14px;" v-click="2">
  <div style="color: #fde68a; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE II</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Exigences</div>
  <div style="color: #fde68a; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Diagramme d'exigences</div>
    <div>→ Besoins, contraintes, vérification</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,#0369a1,#1e3a5f); border-radius: 12px; padding: 14px;" v-click="3">
  <div style="color: #bae6fd; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE III</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Structure</div>
  <div style="color: #bae6fd; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Diagramme de contexte</div>
    <div>→ Cas d'utilisation</div>
    <div>→ Blocs (BDD) et blocs internes (IBD)</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,#065f46,#022c22); border-radius: 12px; padding: 14px;" v-click="4">
  <div style="color: #6ee7b7; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE IV</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Comportement</div>
  <div style="color: #6ee7b7; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Diagramme d'activités</div>
    <div>→ Diagramme de séquence</div>
    <div>→ Diagramme d'états-transitions</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,#9f1239,#4c0519); border-radius: 12px; padding: 14px;" v-click="5">
  <div style="color: #fecdd3; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE V</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Simulation et conclusion</div>
  <div style="color: #fecdd3; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Simulation et validation</div>
    <div>→ Conclusion et perspectives</div>
  </div>
</div>

</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Plan"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme d'exigences (1/2) — Besoins fonctionnels

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#b45309,#78350f);border-radius:10px;padding:6px 18px"><span style="color:#fde68a;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE II</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Ce que le système doit faire : 17 besoins fonctionnels (EF)</p></div>

<div style="border:2px dashed rgba(180,83,9,0.45);background:rgba(180,83,9,0.04);border-radius:12px;height:255px;display:flex;align-items:center;justify-content:center;text-align:center">
  <p style="font-size:0.8rem;color:#92400e;margin:0;line-height:1.6">Diagramme d'exigences SysML<br/><strong>besoins fonctionnels EF-01 à EF-18</strong>, regroupés par contenance (⊕)<br/><span style='opacity:0.6'>Image à insérer : <code>public/exigences-1.png</code></span></p>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Exigences"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme d'exigences (2/2) — Contraintes et ENF

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#b45309,#78350f);border-radius:10px;padding:6px 18px"><span style="color:#fde68a;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE II</span></div><p style="color:#374151;font-size:0.88rem;margin:0">6 contraintes (C), 9 besoins non fonctionnels (ENF) et leurs liens</p></div>

<div style="display:grid;grid-template-columns:2fr 1fr;gap:16px">

<div style="border:2px dashed rgba(180,83,9,0.45);background:rgba(180,83,9,0.04);border-radius:12px;height:230px;display:flex;align-items:center;justify-content:center;text-align:center">
  <p style="font-size:0.8rem;color:#92400e;margin:0;line-height:1.6">Diagramme d'exigences SysML<br/><strong>contraintes C et besoins non fonctionnels ENF</strong><br/><span style='opacity:0.6'>Image à insérer : <code>public/exigences-2.png</code></span></p>
</div>

<div style="display:flex;flex-direction:column;gap:6px;font-size:0.7rem;color:#374151;line-height:1.45">
  <div style="background:rgba(180,83,9,0.07);border-left:3px solid #b45309;border-radius:6px;padding:6px 10px"><strong>⊕ contenance</strong> : une exigence contient des sous-exigences</div>
  <div style="background:rgba(180,83,9,0.07);border-left:3px solid #b45309;border-radius:6px;padding:6px 10px"><strong>«refine»</strong> : précise une exigence (valeurs chiffrées)</div>
  <div style="background:rgba(180,83,9,0.07);border-left:3px solid #b45309;border-radius:6px;padding:6px 10px"><strong>«deriveReqt»</strong> : une exigence découle d'une autre</div>
  <div style="background:rgba(180,83,9,0.07);border-left:3px solid #b45309;border-radius:6px;padding:6px 10px"><strong>«verify»</strong> : un scénario (F1 à F8) vérifie l'exigence</div>
</div>

</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Exigences"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de contexte

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#0369a1,#1e3a5f);border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Système et acteurs externes</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de cas d'utilisation

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#0369a1,#1e3a5f);border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Ce que chaque acteur attend du système</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de définition de blocs (BDD)

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#0369a1,#1e3a5f);border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Les 7 modules de RescueNet X.0</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de blocs internes (IBD)

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#0369a1,#1e3a5f);border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Jumeau numérique et flux entre modules</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme d'activités

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#065f46,#022c22);border-radius:10px;padding:6px 18px"><span style="color:#6ee7b7;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE IV</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Processus d'intervention</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Comportement"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de séquence

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#065f46,#022c22);border-radius:10px;padding:6px 18px"><span style="color:#6ee7b7;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE IV</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Signalement, simulation et décision</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Comportement"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme d'états-transitions

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#065f46,#022c22);border-radius:10px;padding:6px 18px"><span style="color:#6ee7b7;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE IV</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Niveaux N1 à N4 et mode dégradé</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Comportement"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Simulation et validation

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#9f1239,#4c0519);border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Carte du scénario F6 et scénarios F1 à F8</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Conclusion et perspectives

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,#9f1239,#4c0519);border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Synthèse des diagrammes</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
class: "text-center"
---

# Merci pour votre attention

<br/>
**Des questions ?**

<br/>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>
