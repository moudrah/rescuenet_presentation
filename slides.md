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

<div class="flex flex-col h-full" style="justify-content:flex-start">

  <div class="flex justify-center" style="margin-top:-18px;margin-bottom:18px">
    <img src="/enim.png" style="height:6.5rem" />
  </div>

  <div class="flex flex-col items-center text-center px-2" style="margin-bottom:20px">
    <div style="background:linear-gradient(135deg,rgba(109,40,217,0.75),rgba(76,29,149,0.75));border-radius:16px;padding:2px 22px;margin-bottom:10px;display:inline-block">
      <span style="color:#e9d5ff;font-size:0.58rem;font-weight:700;letter-spacing:3px">Modélisation des systèmes 2026-2027</span>
    </div>
    <h1 style="font-size:1.7rem;font-weight:800;line-height:1.3;color:#1e1b4b;margin:0">RescueNet X.0</h1>
    <p style="font-size:0.85rem;opacity:0.7;margin-top:6px;line-height:1.5">Jumeau numérique et aide à la décision<br/>pour la gestion des feux de forêt (plan ORSEC)</p>
  </div>

  <div style="height:2px;background:linear-gradient(to right,transparent,#6d28d9,transparent);margin:0 48px 20px"></div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:0 24px">
    <div style="background:rgba(109,40,217,0.08);border-left:3px solid #6d28d9;border-radius:8px;padding:8px 16px">
      <p style="font-size:0.55rem;font-weight:700;letter-spacing:3px;color:#6d28d9;margin:0 0 4px">ENCADRÉ PAR</p>
      <p style="font-weight:600;font-size:0.8rem;color:#1e1b4b;margin:0">Pr Meryem GALLAB</p>
    </div>
    <div style="background:rgba(109,40,217,0.08);border-left:3px solid #6d28d9;border-radius:8px;padding:8px 16px">
      <p style="font-size:0.55rem;font-weight:700;letter-spacing:3px;color:#6d28d9;margin:0 0 4px">PRÉSENTÉ PAR</p>
      <p style="font-weight:600;font-size:0.68rem;color:#1e1b4b;line-height:1.4;margin:0">BOUAZZAOUI Salma<br/>RAHMANI Mouad<br/>EL OUSSAIDI Jalal<br/>DALILLI ESSAKALI Mouad<br/>OUBERKA Ahmed</p>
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

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:16px">

  <div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:14px 16px" v-click="1">
    <p style="font-weight:700;font-size:0.9rem;color:#1e1b4b;margin:0 0 10px">Sources d'information</p>
    <div style="font-size:0.76rem;color:#374151;line-height:1.7">
      <div style="padding-left:12px;text-indent:-12px">▪ <strong>Appel d'urgence</strong> (témoin, riverain)</div>
      <div style="padding-left:12px;text-indent:-12px">▪ <strong>Remontées du terrain</strong> (autorité locale)</div>
      <div style="padding-left:12px;text-indent:-12px">▪ <strong>Météo</strong> : vent, température, humidité</div>
      <div style="padding-left:12px;text-indent:-12px">▪ <strong>situation de la logistique</strong> : position, disponibilité</div>
    </div>
  </div>

  <div style="background:rgba(217,119,6,0.07);border:1px solid rgba(217,119,6,0.30);border-top:4px solid #b45309;border-radius:12px;padding:14px 16px" v-click="2">
    <p style="font-weight:700;font-size:0.9rem;color:#1e1b4b;margin:0 0 10px">Intervention par niveau</p>
    <div style="font-size:0.76rem;color:#374151;line-height:1.7">
      <div style="display:flex;gap:8px;align-items:baseline;margin-bottom:2px"><span style="background:rgba(217,119,6,0.22);color:#5b4630;font-weight:700;font-size:0.66rem;border-radius:6px;padding:0 6px;flex:none">N1</span><span>ANEF (VPI), Protection civile</span></div>
      <div style="display:flex;gap:8px;align-items:baseline;margin-bottom:2px"><span style="background:rgba(217,119,6,0.22);color:#5b4630;font-weight:700;font-size:0.66rem;border-radius:6px;padding:0 6px;flex:none">N2</span><span>Turbo Thrush (Gendarmerie Royale), Forces Auxiliaires</span></div>
      <div style="display:flex;gap:8px;align-items:baseline;margin-bottom:2px"><span style="background:rgba(217,119,6,0.22);color:#5b4630;font-weight:700;font-size:0.66rem;border-radius:6px;padding:0 6px;flex:none">N3</span><span>CL415 (Forces Royales Air), FAR</span></div>
      <div style="display:flex;gap:8px;align-items:baseline;margin-bottom:2px"><span style="background:rgba(217,119,6,0.22);color:#5b4630;font-weight:700;font-size:0.66rem;border-radius:6px;padding:0 6px;flex:none">N4</span><span>Assistance internationale</span></div>
    </div>
  </div>

  <div style="background:rgba(220,38,38,0.07);border:1px solid rgba(220,38,38,0.30);border-top:4px solid #dc2626;border-radius:12px;padding:14px 16px" v-click="3">
    <p style="font-weight:700;font-size:0.9rem;color:#1e1b4b;margin:0 0 10px">Décision et veille</p>
    <div style="font-size:0.76rem;color:#374151;line-height:1.7">
      <div style="padding-left:12px;text-indent:-12px">▪ <strong>Gouverneur</strong> : décide, préside le poste de site</div>
      <div style="padding-left:12px;text-indent:-12px">▪ <strong>Cellule de crise</strong>, plan ORSEC</div>
      <div style="padding-left:12px;text-indent:-12px">▪ <strong>CVC</strong> (ministère de l'Intérieur) : suivi national, renforts nationaux ou internationaux</div>
    </div>
  </div>

</div>

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px" v-click="4">

  <div style="background:rgba(109,40,217,0.10);border:1px solid rgba(109,40,217,0.32);border-radius:12px;padding:12px;text-align:center">
    <p style="font-size:1.6rem;font-weight:800;margin:0;line-height:1;color:#4d4373">4</p>
    <p style="font-size:0.6rem;font-weight:700;letter-spacing:2px;margin:6px 0 0;color:#4b5563">SOURCES D'INFORMATION</p>
  </div>
  <div style="background:rgba(217,119,6,0.10);border:1px solid rgba(217,119,6,0.32);border-radius:12px;padding:12px;text-align:center">
    <p style="font-size:1.6rem;font-weight:800;margin:0;line-height:1;color:#5b4630">4</p>
    <p style="font-size:0.6rem;font-weight:700;letter-spacing:2px;margin:6px 0 0;color:#4b5563">NIVEAUX D'INTERVENTION</p>
  </div>
  <div style="background:rgba(220,38,38,0.07);border:1px solid rgba(220,38,38,0.30);border-radius:12px;padding:12px;text-align:center">
    <p style="font-size:1.6rem;font-weight:800;margin:0;line-height:1;color:#dc2626">48 h</p>
    <p style="font-size:0.6rem;font-weight:700;letter-spacing:2px;margin:6px 0 0;color:#4b5563">DE VEILLE AVANT LEVÉE DU POSTE</p>
  </div>

</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Statistiques des feux de forêt au Maroc

<div style="margin-bottom:10px">
  <div style="background:rgba(220,38,38,0.12);border:1px solid rgba(220,38,38,0.35);border-radius:8px;padding:4px 14px;display:inline-block">
    <span style="font-size:0.62rem;font-weight:800;color:#dc2626;letter-spacing:3px">BILANS ANNUELS 2023 · 2024 · 2025 (ANEF)</span>
  </div>
</div>

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:12px">

  <div style="background:linear-gradient(135deg,rgba(180,83,9,0.75),rgba(120,53,15,0.75));border-radius:12px;padding:14px 16px;color:white" v-click="1">
    <p style="font-size:0.75rem;font-weight:800;letter-spacing:3px;color:#fde68a;margin:0 0 10px">2023</p>
    <p style="font-size:1.7rem;font-weight:800;margin:0;line-height:1">466</p>
    <p style="font-size:0.58rem;font-weight:700;letter-spacing:2px;margin:4px 0 10px;opacity:0.9">INCENDIES DE FORÊT</p>
    <p style="font-size:1.7rem;font-weight:800;margin:0;line-height:1">6 426 <span style="font-size:0.9rem">ha</span></p>
    <p style="font-size:0.58rem;font-weight:700;letter-spacing:2px;margin:4px 0 8px;opacity:0.9">SUPERFICIE PARCOURUE</p>
    <div style="height:7px;background:rgba(255,255,255,0.25);border-radius:4px"><div style="height:7px;width:100%;background:white;border-radius:4px"></div></div>
    <p style="font-size:0.62rem;margin:8px 0 0;opacity:0.85">≈ 14 ha brûlés par incendie</p>
  </div>
  <div style="background:linear-gradient(135deg,rgba(6,95,70,0.75),rgba(2,44,34,0.75));border-radius:12px;padding:14px 16px;color:white" v-click="2">
    <p style="font-size:0.75rem;font-weight:800;letter-spacing:3px;color:#6ee7b7;margin:0 0 10px">2024</p>
    <p style="font-size:1.7rem;font-weight:800;margin:0;line-height:1">382</p>
    <p style="font-size:0.58rem;font-weight:700;letter-spacing:2px;margin:4px 0 10px;opacity:0.9">INCENDIES DE FORÊT</p>
    <p style="font-size:1.7rem;font-weight:800;margin:0;line-height:1">874 <span style="font-size:0.9rem">ha</span></p>
    <p style="font-size:0.58rem;font-weight:700;letter-spacing:2px;margin:4px 0 8px;opacity:0.9">SUPERFICIE PARCOURUE</p>
    <div style="height:7px;background:rgba(255,255,255,0.25);border-radius:4px"><div style="height:7px;width:14%;background:white;border-radius:4px"></div></div>
    <p style="font-size:0.62rem;margin:8px 0 0;opacity:0.85">≈ 2,3 ha brûlés par incendie</p>
  </div>
  <div style="background:linear-gradient(135deg,rgba(109,40,217,0.75),rgba(76,29,149,0.75));border-radius:12px;padding:14px 16px;color:white" v-click="3">
    <p style="font-size:0.75rem;font-weight:800;letter-spacing:3px;color:#e9d5ff;margin:0 0 10px">2025</p>
    <p style="font-size:1.7rem;font-weight:800;margin:0;line-height:1">418</p>
    <p style="font-size:0.58rem;font-weight:700;letter-spacing:2px;margin:4px 0 10px;opacity:0.9">INCENDIES DE FORÊT</p>
    <p style="font-size:1.7rem;font-weight:800;margin:0;line-height:1">1 728 <span style="font-size:0.9rem">ha</span></p>
    <p style="font-size:0.58rem;font-weight:700;letter-spacing:2px;margin:4px 0 8px;opacity:0.9">SUPERFICIE PARCOURUE</p>
    <div style="height:7px;background:rgba(255,255,255,0.25);border-radius:4px"><div style="height:7px;width:27%;background:white;border-radius:4px"></div></div>
    <p style="font-size:0.62rem;margin:8px 0 0;opacity:0.85">≈ 4,1 ha brûlés par incendie</p>
  </div>
</div>

<div style="background:rgba(109,40,217,0.05);border:1px solid rgba(109,40,217,0.2);border-radius:10px;padding:8px 16px;font-size:0.74rem;color:#374151;line-height:1.55" v-click="4">
Le nombre de départs reste stable (<strong>382 à 466 par an</strong>), mais la surface brûlée varie fortement (<strong>de 874 à 6 426 ha</strong>) d'une année à l'autre. En 2025, <strong>94 %</strong> des feux ont été contenus à moins de 5 ha, et la région <strong>Tanger-Tétouan-Al Hoceima</strong> concentre 40 % des départs.
</div>

<p style="font-size:0.55rem;opacity:0.6;margin-top:8px;line-height:1.5">Source : ANEF</p>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Pourquoi la coordination est complexe

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px">

  <div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Interdépendance</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Une unité engagée sur un feu n'est plus disponible pour un autre ; le vent agit sur le feu et sur l'usage des moyens aériens.</p>
  </div>

  <div style="background:rgba(217,119,6,0.07);border:1px solid rgba(217,119,6,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Rétroaction</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Certaines boucles aggravent la situation (vent, propagation), d'autres la corrigent (montée en puissance).</p>
  </div>

  <div style="background:rgba(3,105,161,0.07);border:1px solid rgba(3,105,161,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Émergence</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Des règles locales simples produisent un front de feu et une saturation des moyens qu'on ne peut pas prévoir à la main.</p>
  </div>

  <div style="background:rgba(220,38,38,0.07);border:1px solid rgba(220,38,38,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Effets de seuil et cascade</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Quand les moyens du niveau en cours sont dépassés, le système bascule brusquement vers le niveau suivant sans predictions.</p>
  </div>

  <div style="background:rgba(6,95,70,0.07);border:1px solid rgba(6,95,70,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Incertitude et délais</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">L'information est incomplète, parfois fausse et toujours en retard ; la cause du feu est inconnue dans 95 % des cas.</p>
  </div>

  <div style="background:rgba(159,18,57,0.07);border:1px solid rgba(159,18,57,0.28);border-radius:10px;padding:12px 14px" v-click>
    <p style="font-weight:700;font-size:0.82rem;color:#1e1b4b;margin:0 0 6px">Adaptation</p>
    <p style="font-size:0.7rem;color:#374151;line-height:1.5;margin:0">Le système change de comportement : modes de fonctionnement, niveaux N1 à N4</p>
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

<div style="background:linear-gradient(135deg,rgba(109,40,217,0.75),rgba(76,29,149,0.75));border-radius:12px;padding:16px 22px;margin-bottom:16px" v-click>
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

<div style="background: linear-gradient(135deg,rgba(109,40,217,0.75),rgba(76,29,149,0.75)); border-radius: 12px; padding: 14px;" v-click="1">
  <div style="color: #e9d5ff; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE I</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Introduction</div>
  <div style="color: #e9d5ff; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Plan ORSEC et feux de forêt</div>
    <div>→ les 4 niveaux expliqués</div>
    <div>→ La gestion operationnelle des incendies</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,rgba(180,83,9,0.75),rgba(120,53,15,0.75)); border-radius: 12px; padding: 14px;" v-click="2">
  <div style="color: #fde68a; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE II</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Exigences</div>
  <div style="color: #fde68a; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Diagramme d'exigences</div>
    <div>→ Besoins, contraintes, vérification</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,rgba(3,105,161,0.75),rgba(30,58,95,0.75)); border-radius: 12px; padding: 14px;" v-click="3">
  <div style="color: #bae6fd; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE III</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Structure</div>
  <div style="color: #bae6fd; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Diagramme de contexte</div>
    <div>→ Blocs (BDD) et blocs internes (IBD)</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,rgba(6,95,70,0.75),rgba(2,44,34,0.75)); border-radius: 12px; padding: 14px;" v-click="4">
  <div style="color: #6ee7b7; font-size: 0.75rem; font-weight: 900; letter-spacing: 3px; margin-bottom: 6px;">PARTIE IV</div>
  <div style="color: white; font-size: 0.95rem; font-weight: 700; margin-bottom: 10px;text-align:center">Comportement</div>
  <div style="color: #6ee7b7; font-size: 0.75rem; line-height: 1.7;">
    <div>→ Diagramme de cas d'utilisation</div>
    <div>→ Diagramme de séquence</div>
    <div>→ Diagramme d'activités</div>
    <div>→ Diagramme d'états-transitions</div>
  </div>
</div>

<div style="background: linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75)); border-radius: 12px; padding: 14px;" v-click="5">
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

## Introduction

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(3,105,161,0.75),rgba(30,58,95,0.75));border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE I</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Système et acteurs externes</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Le plan ORSEC

<p style="font-size:0.85rem;color:#6b7280;margin:0 0 12px">Organisation des secours en cas de catastrophe, et lien avec les feux de forêt</p>

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">

  <div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:14px 16px" v-click="1">
    <p style="font-weight:700;font-size:0.9rem;color:#1e1b4b;margin:0 0 10px">Qu'est-ce que c'est ?</p>
    <div style="font-size:0.72rem;color:#374151;line-height:1.6">
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ <strong>Document administratif</strong> de planification des secours en cas de catastrophe</div>
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Établi à l'échelon de <strong>chaque préfecture et province</strong>, sous la responsabilité du <strong>gouverneur</strong></div>
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Fixe à l'avance l'<strong>organisation du commandement</strong> des secours et du sauvetage de la population et des biens</div>
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Premier plan en <strong>1966</strong>, refonte en <strong>1982</strong></div>
    </div>
  </div>

  <div style="background:rgba(217,119,6,0.07);border:1px solid rgba(217,119,6,0.30);border-top:4px solid #b45309;border-radius:12px;padding:14px 16px" v-click="2">
    <p style="font-weight:700;font-size:0.9rem;color:#1e1b4b;margin:0 0 10px">Comment fonctionne-t-il ?</p>
    <div style="font-size:0.72rem;color:#374151;line-height:1.6">
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Le gouverneur reçoit des premiers intervenants (Protection civile, police, gendarmerie) la <strong>nature et l'ampleur</strong> de l'événement, puis <strong>décide de déclencher ou non</strong> le plan</div>
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Un <strong>poste de commandement opérationnel</strong>, près du sinistre, réunit les chefs des <strong>six services ORSEC</strong> et dirige les secours</div>
    </div>
  </div>

  <div style="background:rgba(220,38,38,0.07);border:1px solid rgba(220,38,38,0.30);border-top:4px solid #dc2626;border-radius:12px;padding:14px 16px" v-click="3">
    <p style="font-weight:700;font-size:0.9rem;color:#1e1b4b;margin:0 0 10px">Lien avec les feux de forêt</p>
    <div style="font-size:0.72rem;color:#374151;line-height:1.6">
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Un plan annexe, <strong>FOREC</strong>, prévoit les secours en cas d'<strong>incendie dans les forêts et récoltes</strong></div>
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Parmi les six services : <strong>sauvetage, déblaiement et lutte contre le feu</strong></div>
      <div style="padding-left:12px;text-indent:-12px;margin-bottom:5px">▪ Dans RescueNet X.0, le <strong>gouverneur</strong> décide de mobiliser les renforts et préside le poste de site : le système l'aide à décider, sans se substituer à lui</div>
    </div>
  </div>

</div>

<p style="font-size:0.55rem;opacity:0.6;margin-top:10px;line-height:1.5">Sources : Direction générale de la Protection civile, « Planification des secours et gestion des risques » (Royaume du Maroc) ; présentation DGPC pour l'OCDE (2017) ; cahier des charges RescueNet X.0, § 7.</p>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

<ZoomCanvas
  src="/schema_organisationnel_secours.png"
  :ratio="1.2151"
  :step="$clicks"
  :steps="[
    [0, 0, 1, 1],
    [0.05, 0, 1, 0.46],
    [0, 0.36, 1, 0.67],
    [0, 0.56, 1, 1.05],
    [0, 0, 1, 1]
  ]"
  :captions="[
    'Procédure d\'intervention contre les feux de forêt, 4 niveaux (adaptée de la procédure ANEF)',
    'Alerte via la DPEF, puis niveau 1 : le DEF et la Protection civile avec les véhicules de première intervention',
    'Niveau 2 : groupement aérien de la Gendarmerie et Forces Auxiliaires',
    'Niveaux 3 et 4 : Canadairs, C130H, FAR, PC de site (gouverneur), coopération internationale',
    'Vue d\'ensemble'
  ]"
/>
<span v-click="4"></span>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

<ZoomCanvas
  src="/poste_commandement.jpg"
  :ratio="1.6222"
  :step="$clicks"
  :steps="[
    [0, 0, 1, 1],
    [0.2, 0, 0.8, 0.37],
    [0, 0.40, 0.46, 1.04],
    [0.47, 0.40, 1, 0.98],
    [0, 0, 1, 1]
  ]"
  :captions="[
    'Organisation du poste de commandement de site (source : ANEF)',
    'Le gouverneur dirige les opérations ; la Protection civile commande les interventions au PC de site',
    'Section des opérations : lutte terrestre, transmission et lutte aérienne',
    'Planification (DEF : cartographie, végétation, comportement du feu, accès, points d\'eau) et logistique (province)',
    'Vue d\'ensemble'
  ]"
/>
<span v-click="4"></span>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Introduction"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme d'exigences

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(3,105,161,0.75),rgba(30,58,95,0.75));border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE II</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Besoins - contrainres</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

<ZoomCanvas
  src="/exigences.jpg"
  :ratio="1.5099"
  :step="$clicks"
  :steps="[
    [0, 0, 1, 1],
    [0.015, 0.12, 0.48, 0.50],
    [0.015, 0.48, 0.48, 0.90],
    [0.42, 0.12, 0.99, 0.58],
    [0.42, 0.52, 0.99, 0.98],
    [0, 0, 1, 1]
  ]"
  :captions="[
    'Diagramme d\'exigences SysML : 1 racine, 3 familles (6 C, 17 EF, 9 ENF)',
    'Contraintes et besoins fonctionnels : montée en puissance, signalement, sources, carte',
    'Contraintes : réseaux, données, calendrier ; mode dégradé et météo',
    'Synthèse et décision ; besoins non fonctionnels',
    'Affectation, scénarios, jumeau, détection ; performance et «refine»',
    'Vue d\'ensemble'
  ]"
/>
<span v-click="5"></span>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Exigences"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de contexte

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(3,105,161,0.75),rgba(30,58,95,0.75));border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Système et acteurs externes</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de cas d'utilisation

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(3,105,161,0.75),rgba(30,58,95,0.75));border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Ce que chaque acteur attend du système</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de définition de blocs (BDD)

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(3,105,161,0.75),rgba(30,58,95,0.75));border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Les 7 modules de RescueNet X.0</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de blocs internes (IBD)

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(3,105,161,0.75),rgba(30,58,95,0.75));border-radius:10px;padding:6px 18px"><span style="color:#bae6fd;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE III</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Jumeau numérique et flux entre modules</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Structure"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme d'activités

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(6,95,70,0.75),rgba(2,44,34,0.75));border-radius:10px;padding:6px 18px"><span style="color:#6ee7b7;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE IV</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Processus d'intervention</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Comportement"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

<div v-show="$clicks < 6 || $clicks >= 10">
<ZoomCanvas
  src="/activite_general.png"
  :ratio="0.8809"
  :step="$clicks <= 5 ? $clicks : ($clicks <= 9 ? 5 : $clicks - 4)"
  :steps="[
    [0, 0, 1, 1.07],
    [0, 0.07, 0.43, 0.24],
    [0.15, 0.25, 0.46, 0.41],
    [0.17, 0.36, 0.56, 0.53],
    [0.42, 0.53, 1, 0.79],
    [0.62, 0.55, 0.95, 0.78],
    [0.41, 0.72, 0.8, 1],
    [0, 0, 1, 1.07]
  ]"
  :captions="[
    'Diagramme d\'activités : intervention feu de forêt avec jumeau numérique',
    'Collecte continue : données centralisées et nettoyées en temps réel',
    'En parallèle : météo (API) et images de drone, puis persistance en base',
    'Le jumeau se met à jour, évalue la situation et propose un ajustement',
    'Le gouverneur examine, puis valide (N1 à N3) ou propose le niveau 4',
    'Appliquer sur le terrain : détaillé dans le diagramme suivant',
    'Retour : le jumeau évalue l\'évolution ; feu non maîtrisé, nouvelle proposition',
    'Vue d\'ensemble'
  ]"
/>
</div>

<div v-show="$clicks >= 6 && $clicks <= 9">
<ZoomCanvas
  src="/activite_terrain.png"
  :ratio="1.9481"
  :step="$clicks - 6"
  :steps="[
    [0, 0, 1, 1.07],
    [0, 0.12, 0.5, 0.78],
    [0.37, 0.30, 0.73, 0.78],
    [0.62, 0.30, 1, 0.78]
  ]"
  :captions="[
    'Appliquer sur le terrain : le type d\'ajustement validé oriente l\'action',
    'Monter ou engager : niveau cible N1, N2 ou N3 et moyens correspondants',
    'Renforcer, maintenir ou alléger : sans changer de niveau',
    'Rétrograder : retirer les moyens de N3 ou de N2'
  ]"
/>
</div>
<span v-click="11"></span>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Comportement"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme de séquence

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(6,95,70,0.75),rgba(2,44,34,0.75));border-radius:10px;padding:6px 18px"><span style="color:#6ee7b7;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE IV</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Signalement, simulation et décision</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Comportement"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Diagramme d'états-transitions

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(6,95,70,0.75),rgba(2,44,34,0.75));border-radius:10px;padding:6px 18px"><span style="color:#6ee7b7;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE IV</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Niveaux N1 à N4 et mode dégradé</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Comportement"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Simulation et validation

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Carte du scénario F6 et scénarios F1 à F8</p></div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Conclusion et perspectives

<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;margin-top:8px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Synthèse des diagrammes</p></div>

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
