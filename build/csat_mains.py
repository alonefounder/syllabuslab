# -*- coding: utf-8 -*-
import json, os
def subj(sid,name,paper,topics):
    s={"id":sid,"name":name,"paper":paper,"topics":[]}
    for t_i,(tname,subs) in enumerate(topics,1):
        tid=f"{sid}-t{t_i:02d}"
        s["topics"].append({"id":tid,"name":tname,"subtopics":[{"id":f"{tid}-s{k:02d}","name":x} for k,x in enumerate(subs,1)]})
    return s
CSAT=[
subj("csat-comp","Comprehension","csat",[("Reading skills",["Main idea and inference","Tone, attitude and continuation","Fact vs opinion, assumptions","Multi-statement and blank-fill sets"])]),
subj("csat-lr","Logical Reasoning & Analytical Ability","csat",[("Core logic",["Syllogisms and statement logic","Blood relations and family trees","Direction sense and seating","Coding-decoding and series","Ranking and comparisons","Cause-effect and course of action","Statement-assumption-conclusion","Venn diagrams and set puzzles","Clocks, calendars and dice"])]),
subj("csat-gma","General Mental Ability","csat",[("Applied reasoning",["Analogies and odd-one-out","Pattern and figure completion","Counting and spatial puzzles","Input-output machines"])]),
subj("csat-dmps","Decision Making & Problem Solving","csat",[("Judgement sets",["Ethical dilemma sets","Administrative decisions","Interpersonal best-response","Data-deficiency judgement"])]),
subj("csat-num","Basic Numeracy & Arithmetic","csat",[("Arithmetic core",["Number system, HCF/LCM","Percentages, profit-loss, interest","Ratio, proportion, averages","Simplification and approximation","Age problems and equations","Series and sequence counting"])]),
subj("csat-tdw","Time, Distance & Work","csat",[("Applied arithmetic",["Time and work","Speed, distance, trains","Boats and streams","Clock angles"])]),
subj("csat-geom","Geometry & Mensuration","csat",[("Geometry and mensuration",["Triangles, circles, angles","Areas and perimeters","Volumes and surface areas"])]),
subj("csat-pcp","Permutation, Combination & Probability","csat",[("Counting and chance",["Arrangements and selections","Probability basics","Dice and card questions"])]),
subj("csat-di","Data Interpretation","csat",[("Charts",["Tables, bar and line charts","Pie charts and caselets","Growth-rate reading"])]),
]
MAINS=[
subj("m-gs1","GS Paper 1","m-gs1",[("Indian culture & modern history",["Salient aspects of art, architecture, literature","Modern history: mid-18th to present stages","Freedom struggle: personalities and contributions","Post-independence consolidation and reorganisation"])]),
subj("m-gs1b","GS Paper 1 (World & Society)","m-gs1",[("World history & geography",["World history: 18th century events and redraw of boundaries","Physical geography of the world","Geophysical phenomena: earthquakes, cyclones, tsunamis","Distribution of natural resources and industries"])]),
subj("m-gs1c","GS Paper 1 (Society)","m-gs1",[("Society, population and globalisation",["Salient features of Indian society, diversity","Role of women, women's organisations, population issues","Poverty, developmental issues, urbanisation","Effects of globalisation, communalism, secularism","Regionalism and decolonisation"])]),
subj("m-gs2","GS Paper 2 (Polity & Governance)","m-gs2",[("Polity and governance",["Constitution: historical underpinnings, evolution, features","Union and states: functions, federal issues, devolution","Parliament and state legislatures: structure, conduct","Executive, judiciary: structure and functioning","RPA and electoral processes","Statutory, regulatory and quasi-judicial bodies","Government policies and implementation issues","Development processes and development industry","Welfare schemes for vulnerable sections","Social sector: health, education, human resources","Poverty and hunger issues","Governance, transparency, accountability, e-governance","Civil services role in democracy"])]),
subj("m-gs2b","GS Paper 2 (IR)","m-gs2",[("International relations",["India and its neighbourhood","Bilateral, regional and global groupings","Effect of developed/developing country policies","Diaspora and Indian diaspora contributions","International institutions and their mandates"])]),
subj("m-gs3","GS Paper 3 (Economy, Sci-Tech, Environment, Security)","m-gs3",[("Economy and infrastructure",["Growth, development and employment","Inclusive growth and issues from it","Budgeting and public finance","Major crops, cropping patterns, irrigation, storage","E-technology for farmers, agri economics","Animal rearing, food processing and value chain","Land reforms in India","Effects of liberalisation on economy, industry","Infrastructure: energy, ports, roads, airports, railways","Science and technology developments and applications","IT, space, computers, robotics, nanotech, biotech","IPR issues and awareness","Disaster and disaster management"])]),
subj("m-gs3b","GS Paper 3 (Environment & Security)","m-gs3",[("Environment and internal security",["Conservation, environmental degradation and pollution","EIA and environmental impact assessment","Linkages between development and spread of extremism","Internal security challenges and their management","Cyber security, money laundering and their links","Security forces and their mandate"])]),
subj("m-gs4","GS Paper 4 (Ethics)","m-gs4",[("Ethics and integrity",["Ethics and human interface: essence, determinants","Attitude: content, structure, function, influence","Aptitude for civil services and foundational values","Emotional intelligence: concepts and utilities","Contributions of moral thinkers and philosophers","Public/civil service values and ethics in governance","Probity in governance: accountability, codes, citizen's charter","Case studies on integrity and dilemma"])]),
subj("m-essay","Essay","m-essay",[("Essay writing",["Philosophical and abstract themes","Current-affairs anchored themes","Structure, framing and time management"])]),
]
OPTIONALS=[
subj("opt-botany","Botany (Optional)","opt",[("Paper 1: Microbiology, Plant Pathology, Cryptogams",["Virus, bacteria, plasmids and their economic role","Plant diseases: classification, epidemiology and control","Algae, fungi, lichens: classification and economic importance","Bryophytes and pteridophytes: evolution and affinities","Gymnosperms: classification and evolutionary trends"])]),
subj("opt-botany-b","Botany (Optional) P1: Angiosperms & Morphology","opt",[("Taxonomy and morphology",["Principles of taxonomy, systems of classification","Numerical taxonomy and biosystematics","Morphology and anatomy of angiosperms","Embryology: microsporogenesis, double fertilisation","Palynology and its applications"])]),
subj("opt-botany-c","Botany (Optional) P1: Physiology & Biochemistry","opt",[("Plant physiology and biochemistry",["Water relations, mineral nutrition and transport","Photosynthesis: C3, C4, CAM pathways","Respiration and ATP synthesis","Nitrogen metabolism and nitrogen cycle","Plant hormones and growth regulators","Enzymes, photosensors and photoperiodism"])]),
subj("opt-botany-d","Botany (Optional) P2: Genetics, Ecology & Applied Botany","opt",[("Genetics, ecology and applications",["Mendelian genetics, linkage, gene interactions","Molecular biology: DNA replication, transcription, translation","Plant breeding: methods, heterosis, genetic engineering","Ecology: ecosystem dynamics, phytogeography, conservation","Economic botany: food, fibre, drug and industrial plants","Cell biology: organelles, mitosis, meiosis, karyotypes"])]),
subj("opt-agri","Agriculture (Optional)","opt",[("Paper 1: Ecology, Agronomy, Horticulture",["Ecology and its relevance, agro-ecology","Cropping patterns, systems and sustainable agriculture","Weeds, pests and integrated pest management","Soil: physical, chemical properties, fertility, management","Water-use efficiency, dryland farming, watershed","Horticulture crops: production technology, post-harvest"])]),
subj("opt-agri-b","Agriculture (Optional) P2: Genetics, Economics & Extension","opt",[("Genetics, breeding and economics",["Cell structure, cell cycle, DNA and gene expression","Principles of inheritance, mutation, plant breeding","Seed technology and certification","Farm management, agri marketing and prices","Agricultural extension methods and transfer of technology"])]),
subj("opt-history","History (Optional)","opt",[("Paper 1: Ancient & Medieval",["Sources and historiography of ancient India","From Indus to Vedic to Mauryan state formation","Post-Mauryan and Gupta socio-economic patterns","Early medieval debates: feudalism and state polities","Delhi Sultanate and Vijayanagara: polity, economy","Mughal empire: administration, agrarian system"])]),
subj("opt-history-b","History (Optional) P2: Modern","opt",[("Modern India and world history",["European arrival to Company state-building","1857 revolt and colonial economy critique","National movement: Gandhian phase and aftermath","Constitutional developments and partition","World history: revolutions, world wars, decolonisation"])]),
]
ALL = []
for s in CSAT+MAINS+OPTIONALS:
    if isinstance(s, tuple): s = s[0]
    ALL.append(s)
data={"stage":"csat-mains-opt","subjects":ALL}
json.dump(data, open("/workspace/syllabuslab/build/rest.json","w"), ensure_ascii=False)
n=sum(len(t["subtopics"]) for s in ALL for t in s["topics"])
print("rest subjects",len(ALL),"subtopics",n)
