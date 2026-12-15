---
title: Data management plan
url: /data-management-plan.html
menu_group: Research
branch: data.html
layout: data-management-plan
breadcrumbs:
  - label: Research
    url: 80-research.html
  - label: Data
    url: data.html
---

## Responsibilities and reporting {#responsibilities}

CAMM team leads will manage the data and other products their teams generate. At weekly Interdisciplinary Research Group (IRG) meetings, teams will review data management and software documentation alongside progress on software development.

The principal investigator (PI) and co-principal investigators will oversee the plan. Each project progress report will describe the team’s work on data management. The final report will include a full inventory of research products, their status and their availability.

## Research products {#research-products}

- **Documentation and educational materials** include user guides, developer notes, lessons learned, best practices, lecture videos and training modules.
- **Simulation and analysis software** includes quantum Monte Carlo codes, accelerated semiclassical solvers for differential equations, and scripts or Jupyter notebooks for analyzing experimental and simulation results.
- **Machine learning software and trained models** will use toolkits such as TensorFlow, PyTorch and Flux.jl, as well as custom tools written in Python and Julia.
- **Research data** include neutron scattering, scanning tunneling microscopy and angle-resolved photoemission spectroscopy (ARPES) measurements, as well as simulations of engineered quantum systems. Teams will also retain experimental or simulated data used to validate software, model training and validation datasets, and hyperparameters generated during training.
- **Publications and presentations** include papers, talks and posters.
- **Intellectual property** may include new algorithms, methods, experimental protocols and synthesis techniques.
- **Project evaluation data** are also covered by the plan.

## Formats, metadata and workflows {#formats-and-metadata}

- **Documents and videos.** Store educational materials and user documentation in formats such as PDF, Markdown or LaTeX. Use common video formats such as MPEG or MKV for educational modules and quick-start videos. Keep publications, presentations and posters in plain text or common document formats.
- **Software and models.** Store open-source code as plain text alongside build and installation scripts, maintenance utilities and analysis tools. Publish documentation on websites or in repositories as plain text, HTML or documentation generated with tools such as Documenter.jl, Sphinx or Doxygen. Use common model formats such as ONNX and platforms such as MLflow.
- **Dataset descriptions.** Create metadata when data are collected or produced. Use the 15 Dublin Core elements — title, creator, subject, description, publisher, contributor, date, type, format, identifier, source, language, relation, coverage and rights. Define the minimum information needed to interpret each type of dataset.
- **Provenance and reproducibility.** Individual researchers will annotate analyzed data and convert them to nonproprietary formats such as ASCII text before central storage and archiving. Record transformations such as preprocessing and computational steps such as model training and testing. Archive the data and scripts needed to rerun the analysis from raw data through statistical analysis, model simulations and the figures in a paper.

## Access and sharing {#access-and-sharing}

**Educational materials and code.** CAMM will tag educational materials on its website so readers can find them. The center will maintain complete document revision histories in its repository on UT’s self-hosted enterprise GitHub instance. Open-source software development will preserve the development history and allow teams to work on the same code concurrently. The public repository and project home page will let users ask for help, report issues, suggest changes and contribute documentation or code. [Visit CAMM on GitHub](https://github.com/CAMM-UTK).

**Research data.** Teams will deposit all research data in Zenodo with tags and metadata. Zenodo assigns digital object identifiers (DOIs) and keeps copies in geographically distributed storage for long-term access. CAMM will maintain a list of repository locations on its website. Each research publication will cite the DOI of its associated dataset. [Browse CAMM datasets and sharing tools](data.html).

**Large numerical datasets.** When storing numerical output is impractical, archive the source code and explicit instructions for regenerating the dataset. Include compiler flags, input files, parameters and random seeds.

## Reuse, licensing and publication {#reuse-and-publication}

**Software.** The center’s standard software license will be the three-clause BSD license (Modified BSD). It allows redistribution for any purpose, including proprietary commercial use, provided the copyright notices and license disclaimers are retained. Contributors’ names may be used to endorse derived work only with specific permission. Teams may release derivative works under a proprietary license if they meet the CAMM license requirements.

**Datasets and intellectual property.** CAMM will offer datasets under the Creative Commons Attribution-ShareAlike license unless specific dissemination or privacy concerns apply. Universities and investigators will retain their appropriate intellectual property rights, including copyright and patent rights.

**Manuscripts.** When a research task is complete, team leads and their teams will prepare manuscripts for peer-reviewed journals or conference proceedings. They will provide full access through online repositories such as arXiv within **90 days of acceptance or delivery**, as applicable, unless the journal prohibits repository posting. Teams will make reasonable efforts to choose venues that permit repository access.

**Presentations, education and outreach.** The center will publish slides from invited talks and conference presentations on its website. It will also make education and outreach materials available through the website and online repositories, including video modules and presentation slides that contain no programmatic information. Public educational materials will exclude actual records of user activity to protect confidentiality.

## Archiving and final review {#archiving}

The PIs will manage the archival life cycle and retention policy. At the end of the project, CAMM will archive all software and documents on Netlib, a repository mirrored at sites around the world.

At least **90 days before the award expires**, the PI will check the contents and number of datasets released, the availability and format of each dataset, public access to documentation, the accuracy of data citations and the integrity of the data.

For the history of the archive, see J. Dongarra and colleagues in *IEEE Annals of the History of Computing* 30 (2008), pp. 30–41. [Netlib and NA-Net: Building a Scientific Computing Community](https://doi.org/10.1109/MAHC.2008.29).
