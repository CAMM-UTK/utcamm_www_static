---
title: Software
url: /software.html
menu_group: Research
layout: software
organization:
  heading: CAMM on GitHub
  link:
    label: Browse CAMM-UTK on GitHub
    url: https://github.com/CAMM-UTK
  image:
    src: assets/wp-content/uploads/0a37c7c2-b3ff-481f-b1e2-17d8d6c58806.png
    alt: A red curve follows calculated interaction energies as the distance between a helium atom and a benzene molecule increases.
  caption: 'How strongly does benzene attract a helium atom? The [study notebooks](https://github.com/DelMaestroGroup/papers-code-HeBenzene) show how the team compared models with quantum chemistry calculations. Figure by Shahzad Akram and colleagues, CAMM.'
projects:
  heading: Open-source projects
  introduction: CAMM researchers contribute to these tools for modeling magnetic materials, quantum fluids and molecular interactions.
  items:
    - name: Sunny.jl
      description: 'With Sunny.jl, researchers can model how spins interact in a magnetic crystal and compare the predicted signal with neutron scattering measurements. CAMM investigator Steve Johnston coauthored the [paper describing the Julia package](https://joss.theoj.org/papers/10.21105/joss.08138).'
      repository: https://github.com/SunnySuite/Sunny.jl
    - name: pimc
      description: 'The Del Maestro group’s C++ code uses path integral Monte Carlo to simulate interacting bosons, including helium-4 atoms. Researchers can vary the temperature or geometry and calculate properties such as the density of a confined quantum fluid.'
      repository: https://github.com/DelMaestroGroup/pimc
    - name: HeBz
      description: 'This Python library calculates the interaction energy of a helium atom at any position around a benzene molecule. It lets researchers compare four models, including a Gaussian process model developed by the Del Maestro and Vogiatzis groups at UT.'
      repository: https://github.com/paulsphys/HeBz
---

CAMM researchers share the analysis code and Jupyter notebooks behind their papers, along with tutorials for working with materials data. The center’s [publication repository template](https://github.com/CAMM-UTK/papers-code-template) gives authors a starting point for sharing the scripts that produce their figures.
