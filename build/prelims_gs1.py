# -*- coding: utf-8 -*-
import json, os
GS1 = [
("hist-anc","Ancient India",[
 ("Prehistoric & early cultures",["Prehistoric cultures: palaeolithic to neolithic","Megalithic cultures and south Indian iron age"]),
 ("Indus Valley Civilisation",["Extent and major sites (Harappa, Mohenjodaro, Dholavira, Lothal)","Town planning, drainage and architecture","Seals, script, trade and contacts","Society, economy and religion","Decline theories"]),
 ("Vedic age",["Early Vedic society and polity","Later Vedic changes: varna, ashrama","Vedic economy and technology","Vedic literature: Vedas, Brahmanas, Upanishads"]),
 ("New religious movements",["Jainism: tirthankaras, sects, spread","Buddhism: origins, councils, texts","Buddhist sects: Hinayana, Mahayana, Vajrayana","Ajivikas and other sects"]),
 ("Mahajanapadas & Magadha",["Sixteen mahajanapadas","Rise of Magadha: Bimbisara to Nandas","Alexander's invasion and effects","Nanda-Mauryan transition"]),
 ("Mauryan empire",["Chandragupta and Kautilya's Arthashastra","Ashoka: dhamma, edicts and inscriptions","Mauryan administration and economy","Mauryan art and architecture","Decline of the Mauryas"]),
 ("Post-Mauryan period",["Sungas, Kanvas and Indo-Greeks","Kushanas and Kanishka","Satavahanas of the Deccan","Indo-Roman trade","Gandhara, Mathura and Amaravati schools"]),
 ("Sangam age & far south",["Sangam literature and society","Cheras, Cholas and Pandyas","Trade: ports, Roman contacts","Kalabhras and transition"]),
 ("Gupta & post-Gupta",["Gupta polity, economy and society","Gupta art, literature and science","Harshavardhana and Xuanzang's account","Pallavas, Chalukyas and Pandyas","Land grants and feudal debate"]),
 ("Early medieval India",["Rajputs, Palas, Pratiharas and Rashtrakutas","Cholas: local self-government, navy, temple economy","Tripartite struggle and regional politics","Arab and Turkish contacts before 1206"]),
]),
("hist-med","Medieval India",[
 ("Delhi Sultanate",["Slave dynasty and Iltutmish","Khalji reforms and Alauddin's market control","Tughlaq experiments and Firoz Shah","Sayyids and Lodis","Administration: iqta, central and provincial set-up","Economy, currency and agrarian policy","Society: urbanisation, slavery, women"]),
 ("Regional kingdoms",["Vijayanagara and Bahmani kingdoms","Krishnadevaraya and Hampi","Gujarat, Malwa, Jaunpur, Bengal","Rajasthan: Mewar and Marwar","Kashmir, Odisha and Assam"]),
 ("Bhakti & Sufi movements",["Saints of north India: Kabir, Nanak, Ravidas","Vaishnavite bhakti: Chaitanya, Vallabhacharya","Sufi orders: Chishti, Suhrawardi","Sikhism: Gurus and Adi Granth"]),
 ("Mughal empire",["Babur and Humayun","Sher Shah's administration","Akbar: conquests, rajput and religious policy","Mansabdari and jagirdari","Jahangir and Shah Jahan: architecture, economy","Aurangzeb: expansion and challenges","Later Mughals and decline","Mughal administration and economy","Art and architecture of the Mughals"]),
 ("Marathas & 18th century",["Shivaji and swaraj","Maratha confederacy: Peshwas, Scindias, Holkars","Anglo-Maratha struggle","18th century successor states: Awadh, Bengal, Hyderabad, Mysore"]),
 ("Medieval economy & society",["Agriculture and irrigation","Trade, markets and ports","Sufi-bhakti social impact","Education and science"]),
]),
("hist-mod","Modern India",[
 ("Company expansion",["Arrival of Europeans: Portuguese to French","Carnatic wars and Plassey-Buxar","Subsidiary alliance and Doctrine of Lapse","Conquest of Sind, Punjab, Burma, Assam"]),
 ("Colonial economy",["Land revenue: Permanent Settlement, Ryotwari, Mahalwari","Deindustrialisation and drain of wealth","Commercialisation of agriculture and famines","Railways, currency and colonial finance","Rise of modern industry and labour"]),
 ("Revolt of 1857",["Causes: political, economic, socio-religious, military","Spread, leaders and suppression","Consequences: Crown rule, army reorganisation","Reactions of princely states and people"]),
 ("Socio-religious reform",["Brahmo Samaj and Raja Rammohan Roy","Prarthana Samaj, Ranade, Gokhale","Arya Samaj and Dayananda","Ramakrishna-Vivekananda and Theosophy","Aligarh movement and Muslim awakening","Caste movements: Phule, Narayana Guru, Periyar","Women's question and social legislation"]),
 ("National movement to 1919",["Pre-Congress associations and rise of nationalism","Formation of INC and Moderate politics","Economic critique: Naoroji, R C Dutt","Extremists: Lal-Bal-Pal","Swadeshi movement after Bengal partition","Revolutionary nationalism: phase one","Morley-Minto reforms and separate electorates","Ghadar, Home Rule Leagues and Lucknow Pact"]),
 ("Gandhian era",["Gandhi in South Africa; early satyagrahas: Champaran, Ahmedabad, Kheda","Rowlatt Act and Jallianwala Bagh","Khilafat and Non-Cooperation movement","Swarajists and constructive programme","Simon Commission and Nehru Report","Lahore session and Purna Swaraj","Civil Disobedience and Salt March","Round Table Conferences and Communal Award","Congress ministries 1937-39","Quit India movement","Subhas Bose, INA and the final push","Cripps Mission, Cabinet Mission and Wavell plan","Mountbatten plan and Partition","Integration of princely states"]),
 ("Constitutional developments",["Acts of 1773-1858: Company to Crown","Indian Councils Acts 1861-1909","Government of India Act 1919","Government of India Act 1935 and federation","Interim government and Constituent Assembly"]),
 ("Movements below the top",["Peasant movements: Champaran to Telangana","Tribal revolts: Santhal, Munda, Rampa","Working class and trade union movement","Communist movement and INA trials","States' peoples movements and Raja-mundary question"]),
]),
("art-culture","Art & Culture",[
 ("Architecture",["Stupa, vihara and chaitya architecture","Temple styles: Nagara, Dravida, Vesara","Indo-Islamic architecture: Sultanate to provincial","Mughal architecture and gardens","Colonial architecture: Indo-Saracenic"]),
 ("Sculpture",["Gandhara, Mathura and Amaravati schools","Bronzes: Chola Nataraja and others","Rock-cut traditions: Ellora, Elephanta, Mahabalipuram"]),
 ("Painting",["Ajanta murals and Bagh caves","Pala and early miniature schools","Mughal and Rajasthani painting","Pahari schools: Basohli to Kangra","Company school and Bengal school","Modern Indian art: Raja Ravi Varma onwards"]),
 ("Performing arts",["Classical dances: Bharatanatyam, Kathak, Odissi, Kathakali, others","Folk and tribal dance forms","Hindustani music: gharanas and instruments","Carnatic music: trinity and forms","Theatre forms and puppetry traditions"]),
 ("Literature & languages",["Classical Sanskrit literature","Prakrit, Pali and Tamil sangam corpus","Medieval vernacular literatures","Modern Indian literature and awards"]),
 ("Philosophy & living traditions",["Six schools of Indian philosophy","Buddhist and Jain philosophical traditions","UNESCO intangible cultural heritage list","Fairs, festivals and pilgrimage geography","Martial arts and traditional games"]),
]),
("geo-phys","Physical Geography",[
 ("Earth and landforms",["Earth's interior and seismic evidence","Rocks, minerals and rock cycle","Plate tectonics, earthquakes and volcanism","Weathering, erosion and landform evolution","Fluvial, glacial, aeolian and karst landforms","Coastal and marine landforms"]),
 ("Atmosphere",["Composition and structure of the atmosphere","Insolation, heat budget and temperature distribution","Pressure belts and planetary winds","Local winds and jet streams","Humidity, condensation and precipitation types","Air masses, fronts and mid-latitude cyclones","Tropical cyclones and thunderstorms","World climates: Koppen and monsoon systems","El Nino, La Nina, IOD and teleconnections"]),
 ("Oceans",["Ocean relief and deposits","Temperature, salinity and density","Ocean currents and their effects","Tides, waves and Tsunamis","Coral reefs and atolls","Marine resources and oceanography applications"]),
 ("Biosphere",["Soil formation, types and erosion","Biomes and world vegetation","Biodiversity patterns worldwide"]),
]),
("geo-ind","Indian Geography",[
 ("Physiography",["Himalayas: structure, ranges and passes","Northern plains: geomorphology and agriculture","Peninsular plateau: Deccan trap, Chotanagpur, Western and Eastern Ghats","Coastal plains and islands","Rivers: Himalayan vs peninsular systems","Interlinking of rivers and disputes"]),
 ("Climate, soils and vegetation",["Indian monsoon: mechanism and variability","Seasons and regional climates","Cyclones: Bay of Bengal and Arabian Sea","Soil types and problems (erosion, salinity)","Natural vegetation and forest types","Wildlife and biogeographic zones"]),
 ("Economic geography",["Agriculture: crops, cropping seasons, patterns","Irrigation: sources, projects, micro-irrigation","Minerals: distribution of iron, coal, bauxite, others","Energy: coal, oil, gas, hydro, renewables","Industry: location factors and industrial regions","Transport: road, rail, ports, air, inland waterways","Population: distribution, density, growth, migration","Settlements: rural and urban patterns"]),
]),
("geo-world","World Geography",[
 ("Continents and regions",["Physical features by continent","Climatic regions and typical economies","Deserts, grasslands, taiga and tundra"]),
 ("Resources and industry",["Major minerals and energy belts","Agriculture: world crop belts","Industrial regions and shifts","Trade routes and chokepoints"]),
 ("Map essentials",["Straits, canals and gulfs","Seas, islands and peninsulas","Rivers, lakes and mountains on the map"]),
]),
("polity","Polity",[
 ("Constitutional foundations",["Colonial constitution: Company to Crown","Acts of 1909, 1919 and 1935","Constituent Assembly: composition and working","Preamble and its interpretation","Salient features and Basic Structure doctrine"]),
 ("Rights and duties",["Fundamental Rights: Article 14 to 21 in detail","FRs: Articles 21A, 22 to 32 and writs","Directive Principles and their classification","Fundamental Duties","FR-DPSP balance and case law"]),
 ("Union executive & legislature",["President: election, powers, impeachment","Vice President, PM and Council of Ministers","Parliament: composition, sessions, privileges","Legislative procedure and money bills","Budget process and parliamentary committees","Delegated legislation and ordinance power","Anti-defection law and speaker's role"]),
 ("Judiciary",["Supreme Court: jurisdiction and judicial review","High Courts and subordinate judiciary","Tribunals and NCLT/NHRC-type bodies","PIL, collegium and appointment controversies"]),
 ("States & federalism",["State executive and legislature","Centre-state legislative relations","Centre-state financial relations","Inter-state disputes, councils and zonal plans","Article 356 and emergency provisions"]),
 ("Local government",["73rd Amendment: panchayats and their powers","74th Amendment: municipalities","PESA, scheduled areas and tribal self-rule"]),
 ("Constitutional bodies",["Election Commission of India","Comptroller and Auditor General","UPSC and State PSCs","Finance Commission","National Commission for SCs, STs, minorities"]),
 ("Non-constitutional & statutory bodies",["NHRC, CIC, Lokpal","RBI's constitutional-statutory setting","NGT and environmental courts","SEBI, TRAI and regulators overview"]),
 ("Elections & political process",["Representation of the People Acts","Electoral reforms and EVM/VVPAT","Delimitation and reserved constituencies","Political parties and party system"]),
 ("Amendments & special provisions",["Article 368 and key amendments","Citizenship: provisions and CAA debate","Union territories and J&K changes","Scheduled and tribal areas: Fifth and Sixth Schedules","Official language and linguistic states"]),
]),
("econ","Economy",[
 ("Macroeconomic basics",["GDP, GNP and measurement debates","Growth vs development; HDI and indices","Sectoral structure and structural transformation","Post-1991 reform: LPG and its effects"]),
 ("Fiscal policy",["Budget: types, process, key documents","Taxation: direct, indirect, GST architecture","FRBM and fiscal consolidation","Public debt and deficit financing","Subsidies and transfers"]),
 ("Monetary policy & banking",["RBI: functions and monetary policy tools","Inflation: types, targeting, WPI vs CPI","Money supply, money multiplier, liquidity","Commercial banks: NPA problem, recapitalisation","NBFCs, cooperative banks and regulation","Payment systems and digital currency"]),
 ("Financial markets & external sector",["Capital market: SEBI, primary and secondary","Mutual funds, pension funds, insurance","Balance of payments and forex reserves","Exchange rate regimes and rupee movement","Trade policy: exports, FTAs, RCEP question","FDI, FPI, GIFT and Ease of Doing Business","IMF, World Bank, WTO and India"]),
 ("Agriculture economy",["MSP, procurement and PDS","Agriculture marketing: APMC, e-NAM","Farm credit, insurance and PMFBY","Land reforms and tenancy","Allied sectors: livestock, fisheries, dairying"]),
 ("Industry & infrastructure",["Industrial policy and Make in India","MSMEs: definition, credit, clusters","PLI schemes and manufacturing push","Infrastructure: roads, railways, ports, airports","Energy infrastructure and power sector","Urban infrastructure and smart cities","Logistics policy and multimodal transport"]),
 ("Employment, poverty & social spending",["Unemployment: types and measurement (PLFS)","Poverty: estimation debates and multidimensional index","Inequality and wealth distribution","Social sector spending and welfare architecture","MGNREGA and rural employment"]),
]),
("environment","Environment & Ecology",[
 ("Ecology basics",["Ecosystem: structure, function, energy flow","Food chains, webs and ecological pyramids","Ecological succession and biomes of India","Wetlands and mangroves"]),
 ("Biodiversity",["Species and genetic diversity in India","Biodiversity hotspots: global and Indian","IUCN Red List categories and Indian examples","Threats: invasive species, habitat loss, wildlife trade","In-situ and ex-situ conservation"]),
 ("Protected areas & conservation",["National parks and sanctuaries","Tiger reserves, Project Tiger and NTCA","Elephant, rhino, lion and bird projects","Ramsar sites of India","Biosphere reserves and community conservation"]),
 ("Pollution & climate",["Air, water, soil and noise pollution","Pollution control instruments and standards","Waste management: e-waste, plastic, solid waste","Climate change science and IPCC reports","International climate regime: UNFCCC to Paris","India's NDCs and climate missions","Carbon markets, offsets and net-zero debates"]),
 ("Conventions & governance",["Major MEAs: CBD, CITES, Montreal, Basel","Environmental laws: EPA, Forest Acts, Wildlife Act","EIA and environmental clearance process","NGT and environmental jurisprudence"]),
 ("Energy transition",["Renewable energy: solar, wind, green hydrogen","Energy efficiency and standards","Disaster management framework in India"]),
]),
("sci-tech","Science & Technology",[
 ("Physical sciences in daily life",["Physics in daily life: optics, sound, heat","Chemistry in daily life: materials, acids, polymers"]),
 ("Biology & health",["Human physiology basics","Diseases: infectious and non-communicable","Vaccines, immunity and public health","Nutrition, deficiency and fortification"]),
 ("Biotechnology",["Recombinant DNA and applications","GM crops and regulation in India","Gene editing: CRISPR and ethics","Vaccine platforms and biosimilars"]),
 ("Space & defence",["ISRO missions: Chandrayaan, Aditya, Gaganyaan","Launch vehicles and satellites","Space policy and private players","Defence technology: missiles, radars, drones"]),
 ("Emerging tech & governance",["AI, ML and India's AI mission","Semiconductors and fab policy","Quantum and nanotechnology","Cybersecurity and digital infrastructure","Nuclear energy and reactors"]),
]),
("ir","International Relations",[
 ("Foreign policy foundations",["India's foreign policy: principles and evolution","Neighbourhood first policy in practice"]),
 ("Neighbourhood",["Nepal, Bhutan, Maldives","Sri Lanka and Bangladesh","Myanmar and the Northeast linkages","Pakistan and terrorism question","China: border, trade, Indo-Pacific friction","Afghanistan and Central Asia"]),
 ("Extended neighbourhood & powers",["Southeast Asia and Act East policy","West Asia and Gulf ties","Russia and strategic partnership","United States and India-US relations","Europe, EU and the UK","Japan, Korea and the Pacific"]),
 ("Groupings & institutions",["G20 and India's presidency legacy","BRICS, SCO and RIC","QUAD and Indo-Pacific frameworks","ASEAN and East Asia summits","UN reform and Security Council bid","ISA, I2U2 and newer coalitions"]),
 ("Treaties, law & diaspora",["India and international treaties","Law of the sea and maritime disputes","Diaspora policy and soft power"]),
]),
("agri-schemes","Agriculture & Governance",[
 ("Agriculture policy",["Farming systems and cropping patterns","Government agri schemes: PM-KISAN, e-NAM, PMFBY","Storage, cold chain and food processing"]),
 ("Welfare & governance",["Health schemes: Ayushman Bharat and missions","Education: NEP and skill development","Nutrition: ICDS, Poshan Abhiyan","Housing and sanitation missions","Rural development: PMAY-G, DAY-NRLM","Women and child development","SC/ST/minority welfare mechanisms","Digital governance: DPI and service delivery"]),
]),
]
data = {"stage":"prelims","paper":"gs1","subjects":[]}
for sid, name, topics in GS1:
    subj = {"id":sid,"name":name,"paper":"gs1","topics":[]}
    for t_i,(tname, subs) in enumerate(topics,1):
        tid = f"{sid}-t{t_i:02d}"
        subj["topics"].append({"id":tid,"name":tname,
          "subtopics":[{"id":f"{tid}-s{k:02d}","name":s} for k,s in enumerate(subs,1)]})
    data["subjects"].append(subj)
os.makedirs("/workspace/syllabuslab/build", exist_ok=True)
json.dump(data, open("/workspace/syllabuslab/build/gs1.json","w"), ensure_ascii=False)
n=sum(len(t["subtopics"]) for s in data["subjects"] for t in s["topics"])
print("GS1 subjects", len(data["subjects"]), "subtopics", n)
