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

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Réalisation de l’application, évaluation et conclusion</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:6px"><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:10px 14px;"><p style="font-weight:700;font-size:.9rem;color:#1e1b4b;margin:0 0 4px">Réalisation de l’application</p><div style="font-size:.72rem;color:#374151;line-height:1.55"><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Vue d’ensemble et architecture</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Le jumeau numérique, cœur de l’application</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Le modèle de propagation du feu</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Les moyens et la lutte</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Les règles d’aide à la décision</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Les sources de données et l’IA</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Déroulement d’une intervention</div></div></div><div style="background:rgba(180,83,9,0.07);border:1px solid rgba(180,83,9,0.30);border-top:4px solid #b45309;border-radius:12px;padding:10px 14px;"><p style="font-weight:700;font-size:.9rem;color:#1e1b4b;margin:0 0 4px">Évaluation et résultats</p><div style="font-size:.72rem;color:#374151;line-height:1.55"><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Démarche d’évaluation</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Confrontation au feu de Koudiat Tifour</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Comparaison des deux plans</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Détection par image et risque du jour</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Vérification des exigences</div></div></div><div style="background:rgba(159,18,57,0.07);border:1px solid rgba(159,18,57,0.30);border-top:4px solid #9f1239;border-radius:12px;padding:10px 14px;"><p style="font-weight:700;font-size:.9rem;color:#1e1b4b;margin:0 0 4px">Conclusion et perspectives</p><div style="font-size:.72rem;color:#374151;line-height:1.55"><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Limites de nos résultats</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Prochaines étapes</div><div style="padding-left:12px;text-indent:-12px;margin-bottom:4px">▪ Conclusion générale</div></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Vue d’ensemble de l’application

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">L’utilisateur prend la place du décideur</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:18px;align-items:flex-start"><img src="/sim/ecran_f2.jpg" style="width:540px;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><div style="flex:1;display:flex;flex-direction:column;gap:10px"><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:10px 14px;"><p style="font-weight:700;font-size:.88rem;color:#1e1b4b;margin:0 0 4px">Simuler</p><p style="font-size:.72rem;color:#374151;line-height:1.5;margin:0">Huit scénarios. On reçoit les alertes, on examine les propositions, on décide.</p></div><div style="background:rgba(180,83,9,0.07);border:1px solid rgba(180,83,9,0.30);border-top:4px solid #b45309;border-radius:12px;padding:10px 14px;"><p style="font-weight:700;font-size:.88rem;color:#b45309;margin:0 0 4px">Feu réel</p><p style="font-size:.72rem;color:#374151;line-height:1.5;margin:0">Le feu d’août 2022, reconstitué par calcul puis comparé aux satellites.</p></div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.80),rgba(76,29,149,0.80));border-radius:12px;padding:12px 14px"><p style="font-weight:700;font-size:.88rem;color:#fff;margin:0 0 4px">L’humain décide</p><p style="font-size:.72rem;color:#e9d5ff;margin:0;line-height:1.5">Aucune unité ne part sans validation.</p></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## De la donnée à l’action

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">En six étapes</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 12px 1fr 12px 1fr 12px 1fr;gap:0;align-items:stretch"><div style="background:rgba(3,105,161,0.07);border:1px solid rgba(3,105,161,0.30);border-top:4px solid #0369a1;border-radius:10px;padding:7px 10px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:5px"><span style="display:inline-flex;width:18px;height:18px;border-radius:50%;background:#0369a1;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><span style="font-weight:700;font-size:.74rem;color:#1e1b4b">Collecte</span></div><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><img src="/icones/satellite_v.png" style="height:20px;width:20px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#1e1b4b;line-height:1.2">NASA FIRMS</div><div style="font-size:.6rem;color:#6b7280;line-height:1.2">Points chauds</div></div></div><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><img src="/icones/camera_v.png" style="height:20px;width:20px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#1e1b4b;line-height:1.2">Photos</div><div style="font-size:.6rem;color:#6b7280;line-height:1.2">Drone, tour de guet</div></div></div><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><img src="/icones/cloudsun_v.png" style="height:20px;width:20px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#1e1b4b;line-height:1.2">Open-Meteo</div><div style="font-size:.6rem;color:#6b7280;line-height:1.2">Vent, température</div></div></div></div><div style="align-self:center;text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:rgba(6,95,70,0.07);border:1px solid rgba(6,95,70,0.30);border-top:4px solid #065f46;border-radius:10px;padding:7px 10px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:5px"><span style="display:inline-flex;width:18px;height:18px;border-radius:50%;background:#065f46;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><span style="font-weight:700;font-size:.74rem;color:#1e1b4b">Analyse</span></div><img src="/sim/yolo_flammes.png" style="width:100%;height:62px;object-fit:cover;border-radius:6px;margin-bottom:4px" /><p style="font-size:.62rem;color:#374151;line-height:1.5;margin:0">YOLO : flammes et fumées<br/>Indice FWI : risque du jour</p></div><div style="align-self:center;text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:10px;padding:7px 10px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:5px"><span style="display:inline-flex;width:18px;height:18px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><span style="font-weight:700;font-size:.74rem;color:#1e1b4b">Jumeau et simulation</span></div><img src="/sim/copie_feu.jpg" style="width:100%;height:62px;object-fit:cover;border-radius:6px;margin-bottom:4px" /><p style="font-size:.62rem;color:#374151;line-height:1.5;margin:0">Copie du feu, corrigée<br/>Prévision sur 90 minutes</p></div><div style="align-self:center;text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:rgba(180,83,9,0.07);border:1px solid rgba(180,83,9,0.30);border-top:4px solid #b45309;border-radius:10px;padding:7px 10px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:5px"><span style="display:inline-flex;width:18px;height:18px;border-radius:50%;background:#b45309;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span><span style="font-weight:700;font-size:.74rem;color:#1e1b4b">Aide à la décision</span></div><img src="/sim/gravite_besoin.png" style="width:100%;height:62px;object-fit:cover;border-radius:6px;margin-bottom:4px" /><p style="font-size:.62rem;color:#374151;line-height:1.5;margin:0">Gravité, besoin, pression<br/>Unités et niveau proposés</p></div></div><div style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;margin-top:10px"><div style="background:rgba(159,18,57,0.06);border:1px solid rgba(159,18,57,0.30);border-top:4px solid #9f1239;border-radius:10px;padding:7px 10px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:6px"><span style="display:inline-flex;width:18px;height:18px;border-radius:50%;background:#9f1239;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">5</span><span style="font-weight:700;font-size:.74rem;color:#1e1b4b">Engagement des secours, après validation humaine</span></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px"><div style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:2px"><img src="/icones/truck_v.png" style="height:20px;width:20px;flex:none" /></div><div style="font-weight:700;font-size:.72rem;color:#0369a1">N1</div><div style="font-size:.58rem;color:#374151;line-height:1.25">VPI, Protection civile</div></div><div style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:2px"><img src="/icones/plane_v.png" style="height:20px;width:20px;flex:none" /></div><div style="font-weight:700;font-size:.72rem;color:#b45309">N2</div><div style="font-size:.58rem;color:#374151;line-height:1.25">+ Canadair, Forces Aux.</div></div><div style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:2px"><img src="/icones/peoplegroup_v.png" style="height:20px;width:20px;flex:none" /></div><div style="font-weight:700;font-size:.72rem;color:#6d28d9">N3</div><div style="font-size:.58rem;color:#374151;line-height:1.25">+ Turbo Thrush, FAR</div></div><div style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:2px"><img src="/icones/planeup_v.png" style="height:20px;width:20px;flex:none" /></div><div style="font-weight:700;font-size:.72rem;color:#dc2626">N4</div><div style="font-size:.58rem;color:#374151;line-height:1.25">+ Avions internationaux</div></div></div></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:10px;padding:7px 10px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:6px"><span style="display:inline-flex;width:18px;height:18px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">6</span><span style="font-weight:700;font-size:.74rem;color:#1e1b4b">Résultats mesurés</span></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px"><div><div style="font-weight:800;font-size:1.05rem;color:#6d28d9;line-height:1.1">17,8 / 19</div><div style="font-size:.6rem;color:#374151;line-height:1.3">zones du feu réel atteintes</div></div><div><div style="font-weight:800;font-size:1.05rem;color:#6d28d9;line-height:1.1">8 sur 8</div><div style="font-size:.6rem;color:#374151;line-height:1.3">scénarios avec moins de surface brûlée</div></div><div><div style="font-weight:800;font-size:1.05rem;color:#6d28d9;line-height:1.1">88 %</div><div style="font-size:.6rem;color:#374151;line-height:1.3">des photos de flammes donnent l’alerte</div></div></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Architecture technique

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Des sources externes à la décision humaine</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 160px;gap:14px"><div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px 8px"><div style="background:#0369a1;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/camera_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">Photo</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Drone ou tour de guet</div></div></div><div style="background:#0369a1;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/satellite_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">NASA FIRMS</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Points chauds</div></div></div><div style="background:#0369a1;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/cloudsun_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">Open-Meteo</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Vent, température</div></div></div><div style="text-align:center;color:#6d28d9;font-size:.8rem;line-height:.9">↓</div><div style="text-align:center;color:#6d28d9;font-size:.8rem;line-height:.9">↓</div><div style="text-align:center;color:#6d28d9;font-size:.8rem;line-height:.9">↓</div><div style="background:#065f46;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/eye_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">YOLO11n</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Flammes et fumées</div></div></div><div style="background:#065f46;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/locationdot_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">Détections</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Position sur la carte</div></div></div><div style="background:#065f46;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/gaugehigh_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">Météo et risque</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Vent, indice FWI</div></div></div></div><div style="display:grid;grid-template-columns:2fr 1fr;gap:6px 8px;margin-top:2px"><div style="grid-column:1/3;text-align:center;color:#6d28d9;font-size:.8rem;line-height:.9">↓</div><div style="background:#6d28d9;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/cube_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">Jumeau numérique</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Foyers connus, unités, météo</div></div></div><div style="background:#1e1b4b;border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/gears_w.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#fff;line-height:1.2">Moteur</div><div style="font-size:.58rem;color:rgba(255,255,255,.85);line-height:1.2">Simule le feu</div></div></div></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px 8px;margin-top:2px"><div style="text-align:center;color:#6d28d9;font-size:.8rem;line-height:.9">↓</div><div></div><div></div><div style="background:rgba(109,40,217,0.08);border:1px solid rgba(109,40,217,0.35);border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/scalebalanced_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#1e1b4b;line-height:1.2">Aide à la décision</div><div style="font-size:.58rem;color:#4b5563;line-height:1.2">Unités et niveau</div></div></div><div style="background:rgba(109,40,217,0.08);border:1px solid rgba(109,40,217,0.35);border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/usercheck_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#1e1b4b;line-height:1.2">Décideur</div><div style="font-size:.58rem;color:#4b5563;line-height:1.2">Valide ou refuse</div></div></div><div style="background:rgba(109,40,217,0.08);border:1px solid rgba(109,40,217,0.35);border-radius:8px;padding:5px 9px;display:flex;align-items:center;gap:8px"><img src="/icones/truck_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.7rem;color:#1e1b4b;line-height:1.2">Unités N1 à N4</div><div style="font-size:.58rem;color:#4b5563;line-height:1.2">Combattent le feu</div></div></div></div><p style="font-size:.6rem;color:#374151;margin:8px 0 0"><strong style="color:#6d28d9">Cycle</strong> : les unités agissent sur le feu, puis le jumeau est mis à jour.</p></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:10px 14px;padding:8px 10px;align-self:start"><p style="font-weight:700;font-size:.8rem;color:#1e1b4b;margin:0 0 4px">Technologies</p><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><img src="/icones/js_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.68rem;color:#1e1b4b;line-height:1.15">JavaScript</div><div style="font-size:.56rem;color:#6b7280;line-height:1.15">Moteur et décision</div></div></div><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><img src="/icones/cubes_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.68rem;color:#1e1b4b;line-height:1.15">Three.js</div><div style="font-size:.56rem;color:#6b7280;line-height:1.15">Carte en 3D</div></div></div><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><img src="/icones/brain_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.68rem;color:#1e1b4b;line-height:1.15">ONNX Runtime</div><div style="font-size:.56rem;color:#6b7280;line-height:1.15">YOLO dans le navigateur</div></div></div><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><img src="/icones/python_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.68rem;color:#1e1b4b;line-height:1.15">Python</div><div style="font-size:.56rem;color:#6b7280;line-height:1.15">Serveur local pour la NASA</div></div></div><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><img src="/icones/nodejs_v.png" style="height:18px;width:18px;flex:none" /><div><div style="font-weight:700;font-size:.68rem;color:#1e1b4b;line-height:1.15">Node.js</div><div style="font-size:.56rem;color:#6b7280;line-height:1.15">Simulations en série</div></div></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Du modèle à la décision

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Quatre mots à ne pas confondre</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 14px 1fr 14px 1fr 14px 1fr;align-items:center;margin-top:6px"><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;min-height:190px"><div style="margin-bottom:8px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span></div><p style="font-weight:700;font-size:.95rem;color:#1e1b4b;margin:0 0 6px">Modèle</p><p style="font-size:.74rem;color:#374151;margin:0;line-height:1.5">Les règles qui disent comment le feu avance</p><p style="font-size:.72rem;color:#6d28d9;font-style:italic;margin:auto 0 0">La recette</p></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;min-height:190px"><div style="margin-bottom:8px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span></div><p style="font-weight:700;font-size:.95rem;color:#1e1b4b;margin:0 0 6px">Moteur</p><p style="font-size:.74rem;color:#374151;margin:0;line-height:1.5">Le programme qui applique ces règles</p><p style="font-size:.72rem;color:#6d28d9;font-style:italic;margin:auto 0 0">Le cuisinier</p></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;min-height:190px"><div style="margin-bottom:8px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span></div><p style="font-weight:700;font-size:.95rem;color:#1e1b4b;margin:0 0 6px">Simulation</p><p style="font-size:.74rem;color:#374151;margin:0;line-height:1.5">L’exécution, qui montre le feu évoluer</p><p style="font-size:.72rem;color:#6d28d9;font-style:italic;margin:auto 0 0">Le plat préparé</p></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.85),rgba(76,29,149,0.85));border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;min-height:190px"><div style="margin-bottom:8px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#4c1d95;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span></div><p style="font-weight:700;font-size:.95rem;color:#fff;margin:0 0 6px">Jumeau numérique</p><p style="font-size:.74rem;color:#e9d5ff;margin:0;line-height:1.5">La copie du feu, corrigée par le terrain</p><p style="font-size:.72rem;color:#ddd6fe;font-style:italic;margin:auto 0 0">Le point sur un GPS</p></div></div><p style="font-size:.78rem;color:#374151;margin:16px 0 0">Le jumeau utilise le <strong>même moteur</strong> pour avancer entre deux informations du terrain.</p>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## La place du jumeau dans la chaîne

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Une boucle, du feu jusqu’à la décision</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 24px 1fr 24px 1fr;row-gap:6px;align-items:center;margin-top:4px"><div style="background:linear-gradient(135deg,rgba(30,27,75,0.92),rgba(30,27,75,0.80));border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><span style="font-weight:700;font-size:.85rem;color:#fff">Terrain</span></div><p style="font-size:.72rem;color:#c7d2fe;margin:0;line-height:1.4">Le feu et les unités</p></div><div style="text-align:center;color:#6d28d9;font-weight:700;font-size:1rem">→</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Signalements</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">Appel, photo YOLO, points NASA</p></div><div style="text-align:center;color:#6d28d9;font-weight:700;font-size:1rem">→</div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.85),rgba(76,29,149,0.85));border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#4c1d95;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><span style="font-weight:700;font-size:.85rem;color:#fff">Jumeau numérique</span></div><p style="font-size:.72rem;color:#e9d5ff;margin:0;line-height:1.4">Foyers connus, unités, météo</p></div><div style="text-align:center;color:#6d28d9;font-weight:700;font-size:1rem">↑</div><div></div><div></div><div></div><div style="text-align:center;color:#6d28d9;font-weight:700;font-size:1rem">↓</div><div style="background:linear-gradient(135deg,rgba(30,27,75,0.92),rgba(30,27,75,0.80));border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">6</span><span style="font-weight:700;font-size:.85rem;color:#fff">Humain</span></div><p style="font-size:.72rem;color:#c7d2fe;margin:0;line-height:1.4">Valide, modifie ou refuse</p></div><div style="text-align:center;color:#6d28d9;font-weight:700;font-size:1rem">←</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">5</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Aide à la décision</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">Propose des unités et un niveau</p></div><div style="text-align:center;color:#6d28d9;font-weight:700;font-size:1rem">←</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Simulation du futur</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">Une copie avance de 90 min</p></div></div><p style="font-size:.7rem;color:#6b7280;margin:6px 0 0;text-align:left">↑ Les unités agissent sur le terrain.</p><p style="font-size:.78rem;color:#374151;margin:8px 0 0"><strong style="color:#6d28d9">Recalage</strong> : le jumeau est corrigé avec le terrain à chaque signalement, puis toutes les 20 minutes.</p>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Comment le jumeau vit

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Le jumeau est une copie du feu, corrigée par le terrain</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:20px;align-items:flex-start"><div style="width:440px;flex:none"><img src="/sim/panne_reseau.jpg" style="width:440px;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="font-size:.64rem;color:#374151;margin:6px 0 0;line-height:1.4"><strong>Panne de réseau (F7).</strong> En rose : 21,8 ha brûlés que le jumeau ignore. Il n’en connaît que 1,5.</p></div><div style="flex:1;padding-top:4px"><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Il naît</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Un feu est signalé : le jumeau le connaît.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Il avance</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Le moteur fait évoluer le feu.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#b45309;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Il est recalé</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Le terrain le corrige à chaque signalement, puis toutes les 20 minutes.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Il se projette</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Des copies avancent dans le temps pour prévoir.</p></div></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Le modèle de propagation du feu

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Le feu avance de case en case, avec une part de hasard</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:28px;align-items:flex-start"><div style="width:270px;flex:none"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px"><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#1f2937;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#1f2937;border-radius:2px;aspect-ratio:1"></div><div style="background:#1f2937;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#1f2937;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#ea580c;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div><div style="background:#c4b5fd;border-radius:2px;aspect-ratio:1"></div></div><div style="margin-top:8px"><span style="display:inline-flex;align-items:center;gap:4px;margin-right:12px;font-size:.62rem;color:#374151"><span style="width:10px;height:10px;background:#c4b5fd;border-radius:2px;display:inline-block"></span>Végétation intacte</span><span style="display:inline-flex;align-items:center;gap:4px;margin-right:12px;font-size:.62rem;color:#374151"><span style="width:10px;height:10px;background:#ea580c;border-radius:2px;display:inline-block"></span>En feu</span><span style="display:inline-flex;align-items:center;gap:4px;margin-right:12px;font-size:.62rem;color:#374151"><span style="width:10px;height:10px;background:#1f2937;border-radius:2px;display:inline-block"></span>Brûlé</span></div></div><div style="flex:1;padding-top:2px"><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Le vent</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Il pousse le feu dans sa direction.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">La pente</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Le feu monte plus facilement qu’il ne descend.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#065f46;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">La végétation</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">La forêt brûle le mieux, la mer arrête le feu.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#b45309;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">La sécheresse</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Un air chaud et sec favorise le feu.</p></div></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.25);border-radius:10px;padding:8px 12px;font-size:.7rem;color:#374151;line-height:1.5;margin-top:6px">Cases de 50 m, pas d’une minute. Le modèle donne des <strong>avenirs possibles</strong>, pas une certitude.</div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## La simulation du feu

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Le feu simulé, minute par minute</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px"><div><img src="/sim/feu_1428.jpg" style="width:100%;height:150px;object-fit:cover;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="margin:6px 0 8px;font-size:.78rem;color:#374151"><strong style="color:#9f1239;font-size:.88rem">14 h 28</strong>  4,8 ha brûlés</p><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.82rem;color:#1e1b4b;margin:0 0 4px">Faire avancer le jumeau</p><p style="font-size:.68rem;color:#374151;line-height:1.5;margin:0">Entre deux informations du terrain</p></div></div><div><img src="/sim/feu_1508.jpg" style="width:100%;height:150px;object-fit:cover;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="margin:6px 0 8px;font-size:.78rem;color:#374151"><strong style="color:#9f1239;font-size:.88rem">15 h 08</strong>  17 ha brûlés</p><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.82rem;color:#1e1b4b;margin:0 0 4px">Comparer des choix</p><p style="font-size:.68rem;color:#374151;line-height:1.5;margin:0">Trois futurs sur 90 minutes par niveau</p></div></div><div><img src="/sim/feu_1601.jpg" style="width:100%;height:150px;object-fit:cover;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="margin:6px 0 8px;font-size:.78rem;color:#374151"><strong style="color:#9f1239;font-size:.88rem">16 h 01</strong>  61 ha brûlés</p><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.82rem;color:#1e1b4b;margin:0 0 4px">Vérifier le modèle</p><p style="font-size:.68rem;color:#374151;line-height:1.5;margin:0">40 simulations du feu de 2022</p></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Les moyens et la lutte

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Dix-huit unités, appelées selon le niveau d’intervention</p></div>

<div style="min-height:340px">
<table style="width:100%;border-collapse:collapse;font-size:.72rem;color:#374151;border-radius:10px;overflow:hidden"><thead><tr style="background:linear-gradient(135deg,rgba(76,29,149,0.9),rgba(109,40,217,0.9))"><th style="text-align:left;padding:6px 10px;font-size:.68rem;color:#e9d5ff;font-weight:700">Niveau</th><th style="text-align:left;padding:6px 10px;font-size:.68rem;color:#e9d5ff;font-weight:700">Unité</th><th style="text-align:left;padding:6px 10px;font-size:.68rem;color:#e9d5ff;font-weight:700">Nombre</th><th style="text-align:left;padding:6px 10px;font-size:.68rem;color:#e9d5ff;font-weight:700">Force</th><th style="text-align:left;padding:6px 10px;font-size:.68rem;color:#e9d5ff;font-weight:700">Délai</th><th style="text-align:left;padding:6px 10px;font-size:.68rem;color:#e9d5ff;font-weight:700">Condition</th></tr></thead><tbody><tr style="background:transparent;border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:5px 10px"><span style="background:#0369a1;color:#fff;border-radius:6px;padding:1px 8px;font-size:.66rem;font-weight:700">N1</span></td><td style="padding:5px 10px;font-weight:600;color:#1e1b4b">VPI de l’ANEF</td><td style="padding:5px 10px">4</td><td style="padding:5px 10px">1</td><td style="padding:5px 10px">6 min</td><td style="padding:5px 10px">Route praticable</td></tr><tr style="background:rgba(109,40,217,0.05);border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:5px 10px"><span style="background:#0369a1;color:#fff;border-radius:6px;padding:1px 8px;font-size:.66rem;font-weight:700">N1</span></td><td style="padding:5px 10px;font-weight:600;color:#1e1b4b">Protection civile</td><td style="padding:5px 10px">2</td><td style="padding:5px 10px">2</td><td style="padding:5px 10px">8 min</td><td style="padding:5px 10px">Route praticable</td></tr><tr style="background:transparent;border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:5px 10px"><span style="background:#b45309;color:#fff;border-radius:6px;padding:1px 8px;font-size:.66rem;font-weight:700">N2</span></td><td style="padding:5px 10px;font-weight:600;color:#1e1b4b">Forces Auxiliaires</td><td style="padding:5px 10px">2</td><td style="padding:5px 10px">1</td><td style="padding:5px 10px">25 min</td><td style="padding:5px 10px">Arrivée à pied</td></tr><tr style="background:rgba(109,40,217,0.05);border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:5px 10px"><span style="background:#b45309;color:#fff;border-radius:6px;padding:1px 8px;font-size:.66rem;font-weight:700">N2</span></td><td style="padding:5px 10px;font-weight:600;color:#1e1b4b">Canadair CL415</td><td style="padding:5px 10px">3</td><td style="padding:5px 10px">7</td><td style="padding:5px 10px">45 min</td><td style="padding:5px 10px">Jour, vent max. 65 km/h</td></tr><tr style="background:transparent;border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:5px 10px"><span style="background:#6d28d9;color:#fff;border-radius:6px;padding:1px 8px;font-size:.66rem;font-weight:700">N3</span></td><td style="padding:5px 10px;font-weight:600;color:#1e1b4b">Turbo Thrush</td><td style="padding:5px 10px">2</td><td style="padding:5px 10px">4</td><td style="padding:5px 10px">25 min</td><td style="padding:5px 10px">Jour, vent max. 55 km/h</td></tr><tr style="background:rgba(109,40,217,0.05);border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:5px 10px"><span style="background:#6d28d9;color:#fff;border-radius:6px;padding:1px 8px;font-size:.66rem;font-weight:700">N3</span></td><td style="padding:5px 10px;font-weight:600;color:#1e1b4b">Forces Armées Royales</td><td style="padding:5px 10px">3</td><td style="padding:5px 10px">2</td><td style="padding:5px 10px">55 min</td><td style="padding:5px 10px">Route praticable</td></tr><tr style="background:transparent;border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:5px 10px"><span style="background:#dc2626;color:#fff;border-radius:6px;padding:1px 8px;font-size:.66rem;font-weight:700">N4</span></td><td style="padding:5px 10px;font-weight:600;color:#1e1b4b">Avions internationaux</td><td style="padding:5px 10px">2</td><td style="padding:5px 10px">7</td><td style="padding:5px 10px">180 min</td><td style="padding:5px 10px">Jour, vent max. 65 km/h</td></tr></tbody></table><p style="font-size:.62rem;color:#6b7280;margin:8px 0 0"><strong>Force</strong> : capacité à éteindre. <strong>Délai</strong> : préparation avant le départ. Ces valeurs sont des hypothèses du projet.</p>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## L’engagement d’une unité

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">De l’alerte au retour</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 20px 1fr 20px 1fr;row-gap:10px;align-items:center;margin-top:6px"><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Niveau déclenché</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">N1 à N4 ouvre l’accès aux unités</p></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Proposition</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">Unité libre et capable d’arriver</p></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.85),rgba(76,29,149,0.85));border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#4c1d95;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><span style="font-weight:700;font-size:.85rem;color:#fff">Validation</span></div><p style="font-size:.72rem;color:#e9d5ff;margin:0;line-height:1.4">Le décideur donne son accord</p></div><div></div><div></div><div></div><div></div><div style="text-align:center;color:#6d28d9;font-weight:700">↓</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">6</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Libération</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">Foyer éteint : l’unité redevient disponible</p></div><div style="text-align:center;color:#6d28d9;font-weight:700">←</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">5</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Lutte</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">Éteint d’abord le front récent, moins vite si le vent est fort</p></div><div style="text-align:center;color:#6d28d9;font-weight:700">←</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span><span style="font-weight:700;font-size:.85rem;color:#1e1b4b">Préparation et trajet</span></div><p style="font-size:.72rem;color:#374151;margin:0;line-height:1.4">Délai, puis chemin le plus rapide par la route ou par les airs</p></div></div><p style="font-size:.78rem;color:#374151;margin:14px 0 0"><strong style="color:#6d28d9">Trois outils manuels</strong> : tracer un pare-feu, ordonner un largage d’eau, couper une route.</p>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Proposition des unités

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Le foyer le plus grave reçoit les moyens en premier</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:24px;align-items:flex-start"><img src="/sim/proposition.png" style="height:330px;border-radius:10px;border:1px solid rgba(109,40,217,0.3);flex:none" /><div style="flex:1;padding-top:6px"><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Classer les foyers</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Gravité de 1 à 3 : vent ou taille du front, habitations proches.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Estimer ce qui manque</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Le besoin du foyer, moins les forces déjà envoyées.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Choisir les plus rapides</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Des unités libres, autorisées à ce niveau et capables d’arriver.</p></div></div><div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#b45309;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span><div><p style="font-weight:700;font-size:.85rem;color:#1e1b4b;margin:0">Demander l’accord</p><p style="font-size:.72rem;color:#374151;margin:2px 0 0;line-height:1.45">Le décideur valide, retire une unité ou rejette.</p></div></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Anticipation et choix du niveau

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Avant de changer de niveau, on simule 90 minutes</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:22px;align-items:flex-start"><img src="/sim/choix_niveau.png" style="width:230px;height:330px;object-fit:cover;object-position:top;border-radius:10px;border:1px solid rgba(109,40,217,0.3);flex:none" /><div style="flex:1"><p style="font-weight:700;font-size:.82rem;color:#1e1b4b;margin:0 0 12px">Surface brûlée prévue après 90 minutes, à 14 h 30</p><div style="position:relative"><div style="position:absolute;left:104px;right:0;top:0;bottom:22px"><div style="position:absolute;inset:0"><div style="position:absolute;left:0.0%;top:0;bottom:0;border-left:1px dashed rgba(109,40,217,0.25)"></div><div style="position:absolute;left:33.3%;top:0;bottom:0;border-left:1px dashed rgba(109,40,217,0.25)"></div><div style="position:absolute;left:66.7%;top:0;bottom:0;border-left:1px dashed rgba(109,40,217,0.25)"></div><div style="position:absolute;left:100.0%;top:0;bottom:0;border-left:1px dashed rgba(109,40,217,0.25)"></div></div></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><div style="width:92px;font-size:.7rem;color:#374151;flex:none">Rester en N1</div><div style="position:relative;flex:1;height:28px"><div style="position:absolute;left:40.0%;width:36.7%;height:100%;background:#0369a1;border-radius:6px;color:#fff;font-weight:700;font-size:.7rem;display:flex;align-items:center;justify-content:center">57 à 68 ha</div></div></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><div style="width:92px;font-size:.7rem;color:#374151;flex:none">Passer en N2</div><div style="position:relative;flex:1;height:28px"><div style="position:absolute;left:30.0%;width:46.7%;height:100%;background:#b45309;border-radius:6px;color:#fff;font-weight:700;font-size:.7rem;display:flex;align-items:center;justify-content:center">54 à 68 ha</div></div></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><div style="width:92px;font-size:.7rem;color:#374151;flex:none">Passer en N3</div><div style="position:relative;flex:1;height:28px"><div style="position:absolute;left:20.0%;width:70.0%;height:100%;background:#6d28d9;border-radius:6px;color:#fff;font-weight:700;font-size:.7rem;display:flex;align-items:center;justify-content:center">51 à 72 ha</div></div></div><div style="position:relative;height:14px;margin-left:102px"><span style="position:absolute;left:0.0%;transform:translateX(-50%);font-size:.6rem;color:#6b7280;white-space:nowrap">45 ha</span><span style="position:absolute;left:33.3%;transform:translateX(-50%);font-size:.6rem;color:#6b7280;white-space:nowrap">55 ha</span><span style="position:absolute;left:66.7%;transform:translateX(-50%);font-size:.6rem;color:#6b7280;white-space:nowrap">65 ha</span><span style="position:absolute;left:100.0%;transform:translateX(-50%);font-size:.6rem;color:#6b7280;white-space:nowrap">75 ha</span></div></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.25);border-radius:10px;padding:8px 12px;font-size:.7rem;color:#374151;line-height:1.5;margin-top:14px"><strong style="color:#6d28d9">Une fourchette, pas un chiffre unique.</strong> Trois futurs sont simulés par choix. Quand les fourchettes se recouvrent, l’écart entre les choix reste incertain.</div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Les sources de données et l’IA

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Trois sources externes informent le système</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px"><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:8px;overflow:hidden"><img src="/sim/yolo_fumee.png" style="width:100%;height:150px;object-fit:cover;border-radius:8px;object-position:center" /><p style="font-weight:700;font-size:.9rem;color:#1e1b4b;margin:8px 4px 3px">YOLO</p><p style="font-size:.7rem;color:#374151;margin:0 4px 4px;line-height:1.45">Encadre flammes et fumées. Le pourcentage est une <strong>confiance</strong>, pas un risque.</p></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:8px;overflow:hidden"><img src="/sim/nasa_liste.png" style="width:100%;height:150px;object-fit:cover;border-radius:8px;object-position:top" /><p style="font-weight:700;font-size:.9rem;color:#1e1b4b;margin:8px 4px 3px">NASA FIRMS</p><p style="font-size:.7rem;color:#374151;margin:0 4px 4px;line-height:1.45">Donne les points chauds vus par satellite, quelques fois par jour.</p></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-radius:12px;padding:8px;overflow:hidden"><img src="/sim/boussole.png" style="width:100%;height:150px;object-fit:cover;border-radius:8px;object-position:center" /><p style="font-weight:700;font-size:.9rem;color:#1e1b4b;margin:8px 4px 3px">Open-Meteo</p><p style="font-size:.7rem;color:#374151;margin:0 4px 4px;line-height:1.45">Fournit vent, température, humidité et pluie, en direct ou en archive.</p></div></div><p style="font-size:.55rem;color:#6b7280;margin:8px 0 0">Photo : HPWREN, Californie. Points : archive NASA FIRMS, août 2022.</p>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Déroulement d’une intervention

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Démonstration : le scénario F2, vent fort en forêt</p></div>

<div style="min-height:340px">
<div style="display:flex;justify-content:space-between;gap:10px"><div style="text-align:center"><img src="/sim/f2_1400.jpg" style="height:262px;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="margin:6px 0 0;font-size:.74rem;color:#374151;line-height:1.3"><strong style="color:#9f1239;font-size:.85rem">14 h 00</strong><br/>On lance le scénario</p></div><div style="text-align:center"><img src="/sim/f2_1410.jpg" style="height:262px;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="margin:6px 0 0;font-size:.74rem;color:#374151;line-height:1.3"><strong style="color:#9f1239;font-size:.85rem">14 h 10</strong><br/>Trois unités proposées</p></div><div style="text-align:center"><img src="/sim/f2_1430.jpg" style="height:262px;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="margin:6px 0 0;font-size:.74rem;color:#374151;line-height:1.3"><strong style="color:#9f1239;font-size:.85rem">14 h 30</strong><br/>Moyens bientôt dépassés</p></div><div style="text-align:center"><img src="/sim/f2_1637.jpg" style="height:262px;border-radius:10px;border:1px solid rgba(109,40,217,0.3)" /><p style="margin:6px 0 0;font-size:.74rem;color:#374151;line-height:1.3"><strong style="color:#9f1239;font-size:.85rem">16 h 37</strong><br/>Niveau N4, 18 unités</p></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Démarche d’évaluation

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Trois questions pour évaluer notre travail</p></div>

<div style="min-height:340px">
<div style="display:flex;align-items:center;gap:14px;background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-left:5px solid #6d28d9;border-radius:12px;padding:12px 16px;margin-bottom:12px"><span style="display:inline-flex;width:28px;height:28px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><div style="flex:1"><p style="font-weight:700;font-size:.92rem;color:#1e1b4b;margin:0">Le feu simulé ressemble-t-il à un vrai feu ?</p><p style="font-size:.7rem;color:#6b7280;margin:2px 0 0">Comparaison avec 19 détections satellite d’août 2022</p></div><div style="font-weight:700;font-size:.9rem;color:#6d28d9;text-align:right">40 simulations</div></div><div style="display:flex;align-items:center;gap:14px;background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-left:5px solid #6d28d9;border-radius:12px;padding:12px 16px;margin-bottom:12px"><span style="display:inline-flex;width:28px;height:28px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><div style="flex:1"><p style="font-weight:700;font-size:.92rem;color:#1e1b4b;margin:0">Notre plan fait-il mieux qu’une réaction simple ?</p><p style="font-size:.7rem;color:#6b7280;margin:2px 0 0">Deux plans dans les mêmes conditions, sur huit scénarios</p></div><div style="font-weight:700;font-size:.9rem;color:#6d28d9;text-align:right">200 essais par scénario</div></div><div style="display:flex;align-items:center;gap:14px;background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-left:5px solid #6d28d9;border-radius:12px;padding:12px 16px;margin-bottom:12px"><span style="display:inline-flex;width:28px;height:28px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><div style="flex:1"><p style="font-weight:700;font-size:.92rem;color:#1e1b4b;margin:0">Peut-on se fier à l’IA ?</p><p style="font-size:.7rem;color:#6b7280;margin:2px 0 0">Images jamais vues pendant l’entraînement</p></div><div style="font-weight:700;font-size:.9rem;color:#6d28d9;text-align:right">310 images de test</div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Confrontation au feu de Koudiat Tifour

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Le modèle retrouve où va le feu réel</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:22px;align-items:flex-start"><div style="width:520px;flex:none"><img src="/sim/zones_brulees.png" style="width:520px;border-radius:10px;border:1px solid rgba(109,40,217,0.3);background:#fff" /><p style="font-size:.6rem;color:#6b7280;margin:5px 0 0">Zones brûlées sur 40 simulations. Symboles blancs : détections satellite.</p></div><div style="flex:1"><div style="font-weight:800;font-size:2.1rem;color:#6d28d9;line-height:1">17,8 / 19</div><p style="font-size:.72rem;color:#374151;margin:2px 0 14px;line-height:1.4">zones vues par satellite atteintes, en moyenne</p><div style="font-weight:800;font-size:2.1rem;color:#b45309;line-height:1">40</div><p style="font-size:.72rem;color:#374151;margin:2px 0 14px;line-height:1.4">simulations, avec la météo réelle d’août 2022</p><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.25);border-radius:10px;padding:8px 12px;font-size:.7rem;color:#374151;line-height:1.5;">Le modèle sert à <strong>comparer des décisions</strong>, pas à prédire un nombre d’hectares.</div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Confrontation au feu de Koudiat Tifour

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Si on change la direction du vent, le modèle se trompe</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:24px;align-items:flex-start"><div style="flex:1"><p style="font-weight:700;font-size:.78rem;color:#1e1b4b;text-align:center;margin:0 0 6px">Zones atteintes sur 19, selon la rotation du vent</p><div style="display:flex;align-items:flex-end;gap:6px;height:215px;border-bottom:1px solid #9ca3af"><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">17,8</span><div style="width:70%;height:190px;background:#6d28d9;border-radius:5px 5px 0 0"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">12,0</span><div style="width:70%;height:128px;background:#c4b5fd;border-radius:5px 5px 0 0"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">6,2</span><div style="width:70%;height:66px;background:#c4b5fd;border-radius:5px 5px 0 0"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">4,2</span><div style="width:70%;height:45px;background:#c4b5fd;border-radius:5px 5px 0 0"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">2,1</span><div style="width:70%;height:22px;background:#c4b5fd;border-radius:5px 5px 0 0"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">2,1</span><div style="width:70%;height:22px;background:#c4b5fd;border-radius:5px 5px 0 0"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">2,6</span><div style="width:70%;height:28px;background:#c4b5fd;border-radius:5px 5px 0 0"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.64rem;color:#374151;margin-bottom:2px">6,1</span><div style="width:70%;height:65px;background:#c4b5fd;border-radius:5px 5px 0 0"></div></div></div><div style="display:flex;gap:6px"><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">Vent réel</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">+45°</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">+90°</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">+135°</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">+180°</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">+225°</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">+270°</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:4px">+315°</div></div></div><div style="width:230px;flex:none"><p style="font-weight:700;font-size:.8rem;color:#1e1b4b;margin:0">Vent réel</p><div style="font-weight:800;font-size:1.6rem;color:#6d28d9;line-height:1.1;margin-bottom:12px">17,8 zones</div><p style="font-weight:700;font-size:.8rem;color:#1e1b4b;margin:0">Vent opposé</p><div style="font-weight:800;font-size:1.6rem;color:#9f1239;line-height:1.1;margin-bottom:12px">2,1 zones</div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.25);border-radius:10px;padding:8px 12px;font-size:.7rem;color:#374151;line-height:1.5;">La direction réelle n’a pas été réglée : elle vient de l’archive météo. C’est pourtant la <strong>meilleure des huit</strong>.</div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Comparaison des deux plans

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Notre plan réduit la surface brûlée dans les huit scénarios</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:22px;align-items:flex-start"><div style="flex:1"><p style="font-weight:700;font-size:.78rem;color:#1e1b4b;text-align:center;margin:0 0 6px">Surface brûlée moyenne, en hectares</p><div style="display:flex;border-bottom:1px solid #9ca3af;padding-bottom:0"><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">17</span><div style="width:18px;height:4px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">3</span><div style="width:18px;height:2px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F1</div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">378</span><div style="width:18px;height:98px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">287</span><div style="width:18px;height:74px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F2</div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">456</span><div style="width:18px;height:118px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">293</span><div style="width:18px;height:76px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F3</div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">204</span><div style="width:18px;height:53px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">44</span><div style="width:18px;height:11px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F4</div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">112</span><div style="width:18px;height:29px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">34</span><div style="width:18px;height:9px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F5</div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">213</span><div style="width:18px;height:55px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">37</span><div style="width:18px;height:10px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F6</div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">292</span><div style="width:18px;height:75px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">164</span><div style="width:18px;height:42px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F7</div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center"><div style="display:flex;align-items:flex-end;gap:3px;height:215px"><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6b7280">774</span><div style="width:18px;height:200px;background:#9ca3af;border-radius:3px 3px 0 0"></div></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.52rem;color:#6d28d9;font-weight:700">738</span><div style="width:18px;height:191px;background:#6d28d9;border-radius:3px 3px 0 0"></div></div></div><div style="font-size:.64rem;color:#374151;margin-top:4px;font-weight:600">F8</div></div></div><div style="display:flex;justify-content:center;gap:18px;margin-top:8px;font-size:.66rem;color:#374151"><span><span style="display:inline-block;width:10px;height:10px;background:#9ca3af;border-radius:2px;margin-right:4px"></span>Plan A : réaction simple</span><span><span style="display:inline-block;width:10px;height:10px;background:#6d28d9;border-radius:2px;margin-right:4px"></span>Plan B : RescueNet</span></div></div><div style="width:230px;flex:none;display:flex;flex-direction:column;gap:10px"><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.85rem;color:#6d28d9;margin:0 0 4px">F4, F5, F6</p><p style="font-size:.68rem;color:#374151;line-height:1.5;margin:0">70 à 83 % de surface en moins : le feu est encore rattrapable.</p></div><div style="background:rgba(159,18,57,0.07);border:1px solid rgba(159,18,57,0.30);border-top:4px solid #9f1239;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.85rem;color:#9f1239;margin:0 0 4px">F8</p><p style="font-size:.68rem;color:#374151;line-height:1.5;margin:0">5 % seulement : deux grands feux et un vent de 44 km/h.</p></div><div style="background:rgba(180,83,9,0.07);border:1px solid rgba(180,83,9,0.30);border-top:4px solid #b45309;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.85rem;color:#b45309;margin:0 0 4px">D’où vient le gain ?</p><p style="font-size:.68rem;color:#374151;line-height:1.5;margin:0">Surtout de moyens adaptés à la gravité. L’anticipation ajoute moins.</p></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Évaluation de la détection et du risque

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">L’IA aide à détecter un feu, mais ne suffit pas seule</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:24px;align-items:flex-start"><div style="flex:1"><p style="font-weight:700;font-size:.78rem;color:#1e1b4b;text-align:center;margin:0 0 6px">Part des images où YOLO donne l’alerte</p><div style="display:flex;align-items:flex-end;gap:14px;height:205px;border-bottom:1px solid #9ca3af"><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.74rem;font-weight:700;color:#374151;margin-bottom:3px">88 %</span><div style="width:60%;height:185px;background:#6d28d9;border-radius:6px 6px 0 0;min-height:2px"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.74rem;font-weight:700;color:#374151;margin-bottom:3px">72 %</span><div style="width:60%;height:151px;background:#6d28d9;border-radius:6px 6px 0 0;min-height:2px"></div></div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-size:.74rem;font-weight:700;color:#374151;margin-bottom:3px">0 %</span><div style="width:60%;height:0px;background:#6d28d9;border-radius:6px 6px 0 0;min-height:2px"></div></div></div><div style="display:flex;gap:14px"><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:5px">Flammes (90 images)</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:5px">Fumée (130 images)</div><div style="flex:1;text-align:center;font-size:.62rem;color:#374151;margin-top:5px">Sans fumée (90 images)</div></div></div><div style="width:300px;flex:none;display:flex;flex-direction:column;gap:10px"><div style="background:rgba(6,95,70,0.07);border:1px solid rgba(6,95,70,0.30);border-top:4px solid #065f46;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.85rem;color:#065f46;margin:0 0 4px">Point fort</p><p style="font-size:.7rem;color:#374151;line-height:1.5;margin:0">Aucune fausse alerte sur les 90 images sans fumée.</p></div><div style="background:rgba(159,18,57,0.07);border:1px solid rgba(159,18,57,0.30);border-top:4px solid #9f1239;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.85rem;color:#9f1239;margin:0 0 4px">Point faible</p><p style="font-size:.7rem;color:#374151;line-height:1.5;margin:0">Environ une image de fumée sur quatre est manquée. Aucune image de drone n’a été testée.</p></div><div style="background:rgba(180,83,9,0.07);border:1px solid rgba(180,83,9,0.30);border-top:4px solid #b45309;border-radius:12px;padding:10px 14px;padding:8px 12px"><p style="font-weight:700;font-size:.85rem;color:#b45309;margin:0 0 4px">Risque du jour</p><p style="font-size:.7rem;color:#374151;line-height:1.5;margin:0">Un indice météo classique fait aussi bien que notre modèle appris. L’IA n’apporte donc rien ici.</p></div></div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Vérification des exigences

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Dix exigences sur quatorze sont satisfaites</p></div>

<div style="min-height:340px">
<div style="display:flex;gap:26px;align-items:flex-start"><div style="width:250px;flex:none"><div style="font-weight:800;font-size:2.6rem;color:#6d28d9;line-height:1">10 / 14</div><p style="font-size:.72rem;color:#374151;margin:4px 0 14px;line-height:1.4">exigences satisfaites, dont une avec des limites (la propagation)</p><div style="display:grid;grid-template-columns:repeat(7,22px);gap:7px;margin-bottom:12px"><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#047857;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#d97706;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#d97706;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#d97706;display:inline-block"></span><span style="width:22px;height:22px;border-radius:50%;background:#9ca3af;display:inline-block"></span></div><div style="display:flex;align-items:center;gap:6px;font-size:.66rem;color:#374151;margin-bottom:3px"><span style="width:10px;height:10px;border-radius:50%;background:#047857;display:inline-block"></span>Satisfaite</div><div style="display:flex;align-items:center;gap:6px;font-size:.66rem;color:#374151;margin-bottom:3px"><span style="width:10px;height:10px;border-radius:50%;background:#d97706;display:inline-block"></span>Partielle</div><div style="display:flex;align-items:center;gap:6px;font-size:.66rem;color:#374151;margin-bottom:3px"><span style="width:10px;height:10px;border-radius:50%;background:#9ca3af;display:inline-block"></span>Démonstration</div></div><table style="flex:1;border-collapse:collapse;font-size:.72rem;color:#374151;border-radius:10px;overflow:hidden"><thead><tr style="background:linear-gradient(135deg,rgba(76,29,149,0.9),rgba(109,40,217,0.9))"><th style="text-align:left;padding:6px 10px;color:#e9d5ff;font-size:.68rem">Exigence incomplète</th><th style="text-align:left;padding:6px 10px;color:#e9d5ff;font-size:.68rem">Ce qui manque</th></tr></thead><tbody><tr style="border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:8px 10px;font-weight:700;color:#1e1b4b">Qualité des informations</td><td style="padding:8px 10px">Les lacunes ne sont signalées que pendant une panne</td></tr><tr style="border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:8px 10px;font-weight:700;color:#1e1b4b">Niveaux N1 à N4</td><td style="padding:8px 10px">L’application ne propose pas de redescendre</td></tr><tr style="border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:8px 10px;font-weight:700;color:#1e1b4b">Traçabilité</td><td style="padding:8px 10px">Le journal disparaît à la fermeture</td></tr><tr style="border-bottom:1px solid rgba(109,40,217,0.15)"><td style="padding:8px 10px;font-weight:700;color:#1e1b4b">Contrôle des accès</td><td style="padding:8px 10px">Le rôle se choisit sans mot de passe</td></tr></tbody></table></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Conclusion et perspectives

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">Ce que nos résultats ne prouvent pas encore</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 26px 1fr;margin-bottom:6px"><p style="font-weight:700;font-size:.8rem;color:#9f1239;margin:0">Limite</p><div></div><p style="font-weight:700;font-size:.8rem;color:#6d28d9;margin:0">Prochaine étape</p></div><div style="display:grid;grid-template-columns:1fr 26px 1fr;align-items:center;margin-bottom:10px"><div style="display:flex;align-items:center;gap:10px;background:rgba(159,18,57,0.06);border:1px solid rgba(159,18,57,0.30);border-radius:10px;padding:9px 12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#9f1239;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><span style="font-size:.76rem;color:#1e1b4b;line-height:1.35">Un seul feu réel, qui a aussi servi au réglage</span></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.85),rgba(76,29,149,0.85));border-radius:10px;padding:9px 14px;font-size:.76rem;color:#fff;line-height:1.35;display:flex;align-items:center;min-height:42px">Tester d’autres feux du Rif, sans nouveau réglage</div></div><div style="display:grid;grid-template-columns:1fr 26px 1fr;align-items:center;margin-bottom:10px"><div style="display:flex;align-items:center;gap:10px;background:rgba(159,18,57,0.06);border:1px solid rgba(159,18,57,0.30);border-radius:10px;padding:9px 12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#9f1239;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><span style="font-size:.76rem;color:#1e1b4b;line-height:1.35">Capacités et délais des unités supposés</span></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.85),rgba(76,29,149,0.85));border-radius:10px;padding:9px 14px;font-size:.76rem;color:#fff;line-height:1.35;display:flex;align-items:center;min-height:42px">Les faire valider par la Protection civile et l’ANEF</div></div><div style="display:grid;grid-template-columns:1fr 26px 1fr;align-items:center;margin-bottom:10px"><div style="display:flex;align-items:center;gap:10px;background:rgba(159,18,57,0.06);border:1px solid rgba(159,18,57,0.30);border-radius:10px;padding:9px 12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#9f1239;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><span style="font-size:.76rem;color:#1e1b4b;line-height:1.35">Aucune image de drone testée</span></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.85),rgba(76,29,149,0.85));border-radius:10px;padding:9px 14px;font-size:.76rem;color:#fff;line-height:1.35;display:flex;align-items:center;min-height:42px">Réunir et annoter des images marocaines</div></div><div style="display:grid;grid-template-columns:1fr 26px 1fr;align-items:center;margin-bottom:10px"><div style="display:flex;align-items:center;gap:10px;background:rgba(159,18,57,0.06);border:1px solid rgba(159,18,57,0.30);border-radius:10px;padding:9px 12px"><span style="display:inline-flex;width:24px;height:24px;border-radius:50%;background:#9f1239;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">4</span><span style="font-size:.76rem;color:#1e1b4b;line-height:1.35">Terrain simulé dans le prototype</span></div><div style="text-align:center;color:#6d28d9;font-weight:700">→</div><div style="background:linear-gradient(135deg,rgba(109,40,217,0.85),rgba(76,29,149,0.85));border-radius:10px;padding:9px 14px;font-size:.76rem;color:#fff;line-height:1.35;display:flex;align-items:center;min-height:42px">Le remplacer par des observations réelles</div></div>
</div>

<BarBottom title="École Nationale Supérieure des Mines de Rabat">
  <Item text="Simulation et conclusion"></Item>
  <SlideCurrentNo /> / <SlidesTotal />
</BarBottom>

---
layout: intro
---

## Conclusion générale

<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;margin-top:6px"><div style="background:linear-gradient(135deg,rgba(159,18,57,0.75),rgba(76,5,25,0.75));border-radius:10px;padding:6px 18px"><span style="color:#fecdd3;font-size:0.7rem;font-weight:700;letter-spacing:3px">PARTIE V</span></div><p style="color:#374151;font-size:0.88rem;margin:0">RescueNet éclaire la décision, l’humain décide</p></div>

<div style="min-height:340px">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:20px"><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:20px 22px;min-height:190px"><span style="display:inline-flex;width:30px;height:30px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">1</span><p style="font-weight:700;font-size:1.15rem;color:#1e1b4b;margin:12px 0 8px">Réalisation</p><p style="font-size:.88rem;color:#374151;margin:0;line-height:1.55">Une chaîne complète, de l’alerte à la décision, autour d’un jumeau numérique</p></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:20px 22px;min-height:190px"><span style="display:inline-flex;width:30px;height:30px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">2</span><p style="font-weight:700;font-size:1.15rem;color:#1e1b4b;margin:12px 0 8px">Validation</p><p style="font-size:.88rem;color:#374151;margin:0;line-height:1.55">17,8 zones sur 19 retrouvées avec la météo réelle de 2022</p></div><div style="background:rgba(109,40,217,0.07);border:1px solid rgba(109,40,217,0.30);border-top:4px solid #6d28d9;border-radius:12px;padding:20px 22px;min-height:190px"><span style="display:inline-flex;width:30px;height:30px;border-radius:50%;background:#6d28d9;color:#fff;font-size:.68rem;font-weight:700;align-items:center;justify-content:center;flex:none">3</span><p style="font-weight:700;font-size:1.15rem;color:#1e1b4b;margin:12px 0 8px">Apport</p><p style="font-size:.88rem;color:#374151;margin:0;line-height:1.55">Moins de surface brûlée dans les huit scénarios simulés</p></div></div>
</div>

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
