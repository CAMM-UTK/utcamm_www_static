---
title: What a chemical formula can reveal about a crystal
date: '2026-04-10'
summary: A team including CAMM’s Yang Zhang built a model that predicts three material properties from a formula and lets researchers inspect the chemical patterns behind its predictions.
topics: [research]
draft: false
highlight_url: https://mrsec.org/highlights/9359-interpretable-ml-for-crystal-energy-landscapes-using-kolmogorov-arnold-networks
image:
  src: assets/news/ewkan.png
  alt: Diagram tracing a chemical formula through an element-weighting step and a neural network to a predicted
    material property.
  caption: EWKAN weights the elements in a chemical formula before predicting a property of the crystal.
  credit: Figure by Gen Zu, Ning Mao, Claudia Felser, and Yang Zhang, from CAMM’s NSF MRSEC highlight.
---

Researchers weighing a new material often know its chemical formula before they know where its atoms will sit. Gen Zu, Ning Mao, Claudia Felser, and CAMM investigator Yang Zhang asked how much they could learn at that early stage.

Their element-weighted Kolmogorov–Arnold network uses the elements in a formula and their relative amounts to estimate three quantities. Formation energy helps researchers assess stability. The band gap describes the energy separating electronic bands, and the work function measures how much energy it takes to remove an electron from a surface.

The researchers could also inspect the relationships the network learned. Elements with similar chemistry grouped together, even though the team had supplied no rules about periodic-table families. That gives researchers a way to examine why a candidate scores well before investing in a more detailed calculation.

[Read the study in *Nano Letters*](https://doi.org/10.1021/acs.nanolett.6c00039)
{.action-links}
