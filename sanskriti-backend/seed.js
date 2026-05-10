require('dotenv').config();
const mongoose = require('mongoose');
const Institution = require('./models/Institution');

console.log("▶️ 1. Seed script initiated...");
console.log("🔍 2. Checking .env file...");

// Check if the URI is actually loading
if (!process.env.MONGO_URI) {
  console.error("🚨 ERROR: MONGO_URI is missing. Check your .env file!");
  process.exit(1);
} else {
  console.log("✅ URI found! Connecting to cloud...");
}

const seedData = [
  // --- 1. CENTRAL SANSKRIT UNIVERSITIES ---
  { id: "csu-hq", name: "Central Sanskrit University (HQ)", region: "india", lat: 28.6253, lng: 77.0864, description: "World's largest Sanskrit university managing a decentralized national network.", website: "https://www.sanskrit.nic.in", email: "registrar@sanskrit.nic.in" },
  { id: "nsu-tirupati", name: "National Sanskrit University", region: "india", lat: 13.6267, lng: 79.4055, description: "UGC Centre of Excellence focused on Sabdabodha Systems and NLP.", website: "https://nsktu.ac.in", email: "registrar_nsu@nsktu.org" },
  { id: "slbsnsu", name: "Shri Lal Bahadur Shastri National Sanskrit University", region: "india", lat: 28.5369, lng: 77.1950, description: "Professionalizes Shastras through Vastu Shastra and Paurohitya diplomas.", website: "https://www.slbsrsv.ac.in", email: "info@slbsrsv.ac.in" },

  // --- 2. CSU CONSTITUENT CAMPUSES ---
  { id: "csu-jammu", name: "CSU - Shri Ranbir Campus", region: "india", lat: 32.7482, lng: 74.8385, description: "Preserves regional Shastraic traditions in Jammu.", website: "http://www.csujammu.edu.in", email: "ranbircampus@gmail.com" },
  { id: "csu-himachal", name: "CSU - Shri Vedvyas Campus", region: "india", lat: 31.8153, lng: 76.2163, description: "Balahar-based campus representing CSU in Himachal Pradesh.", website: "http://www.csubalahar.edu.in", email: "csu-balahar@sanskrit.nic.in" },
  { id: "csu-devprayag", name: "CSU - Shri Raghunath Kirti Campus", region: "india", lat: 30.1457, lng: 78.5983, description: "Uttarakhand campus located at the holy confluence of Devprayag.", website: "http://www.csudevprayag.edu.in", email: "csu-devprayag@sanskrit.nic.in" },
  { id: "csu-jaipur", name: "CSU - Jaipur Campus", region: "india", lat: 26.8531, lng: 75.7953, description: "Major CSU hub in the heritage city of Jaipur.", website: "http://www.csujaipur.edu.in", email: "csu-jaipur@sanskrit.nic.in" },
  { id: "csu-prayagraj", name: "CSU - Ganganath Jha Campus", region: "india", lat: 25.4524, lng: 81.8540, description: "Premier research-focused campus in Prayagraj.", website: "http://www.csuprayagraj.edu.in", email: "csu-prayagraj@sanskrit.nic.in" },
  { id: "csu-lucknow", name: "CSU - Lucknow Campus", region: "india", lat: 26.8854, lng: 80.9992, description: "Constituent campus supporting Sanskrit in Uttar Pradesh.", website: "http://www.csulucknow.edu.in", email: "csu-lucknow@sanskrit.nic.in" },
  { id: "csu-bhopal", name: "CSU - Bhopal Campus", region: "india", lat: 23.2167, lng: 77.4333, description: "Central India's CSU node for Shastraic education.", website: "http://www.csubhopal.edu.in", email: "csu-bhopal@sanskrit.nic.in" },
  { id: "csu-nashik", name: "CSU - Nashik Campus", region: "india", lat: 19.9975, lng: 73.7898, description: "Western region campus promoting regional traditions.", website: "https://www.sanskrit.nic.in", email: "csu-nashik@sanskrit.nic.in" },
  { id: "csu-puri", name: "CSU - Shri Sadashiv Campus", region: "india", lat: 19.8130, lng: 85.8315, description: "Focuses on traditional studies in Puri.", website: "http://www.csupuri.edu.in", email: "csu-puri@sanskrit.nic.in" },
  { id: "csu-thrissur", name: "CSU - Guruvayoor Campus", region: "india", lat: 10.5954, lng: 76.0371, description: "Southern node dedicated to Kerala's Sanskrit traditions.", website: "http://www.csuthrissur.edu.in", email: "csu-thrissur@sanskrit.nic.in" },
  { id: "csu-sringeri", name: "CSU - Shri Rajeev Gandhi Campus", region: "india", lat: 13.4194, lng: 75.2572, description: "Located in the historic spiritual hub of Sringeri.", website: "http://www.csusringeri.edu.in", email: "csu-sringeri@sanskrit.nic.in" },
  { id: "csu-agartala", name: "CSU - Ekalavya Campus", region: "india", lat: 23.8239, lng: 91.2829, description: "Northeast hub for Sanskrit studies in Tripura.", website: "http://www.csuagartala.edu.in", email: "csu-agartala@sanskrit.nic.in" },

  // --- 3. STATE SANSKRIT UNIVERSITIES ---
  { id: "ssvv-varanasi", name: "Sampurnanand Sanskrit University", region: "india", lat: 25.3341, lng: 83.0065, description: "Oldest surviving Sanskrit institution in modern India, Est. 1791.", website: "https://www.ssvv.ac.in", email: "vc@ssvv.ac.in" },
  { id: "ksdsu-darbhanga", name: "Kameshwar Singh Darbhanga Sanskrit University", region: "india", lat: 26.1264, lng: 85.8953, description: "Major center for traditional learning in eastern India.", website: "http://www.ksdsu.edu.in", email: "registrar@ksdsu.edu.in" },
  { id: "ssus-kalady", name: "Sree Sankaracharya University of Sanskrit", region: "india", lat: 10.1691, lng: 76.4348, description: "Promotes interdisciplinary studies in the birthplace of Adi Shankara.", website: "https://ssus.ac.in", email: "reg@ssus.ac.in" },
  { id: "scu-kolkata", name: "The Sanskrit College and University", region: "india", lat: 22.5746, lng: 88.3619, description: "Historic institution upgraded to a university in 2016.", website: "https://sanskritcollegeanduniversity.ac.in", email: "reg.scu@gmail.com" },
  { id: "sjsu-puri", name: "Shri Jagannath Sanskrit Vishvavidyalaya", region: "india", lat: 19.8291, lng: 85.8450, description: "State university focused on temple-related studies and Shastras.", website: "https://sjsv.nic.in", email: "sjsu_puri@yahoo.co.in" },
  { id: "kksu-ramtek", name: "Kavikulaguru Kalidas Sanskrit University", region: "india", lat: 21.3967, lng: 79.3245, description: "Blends Sanskrit with modern educational frameworks in Maharashtra.", website: "https://kksu.org", email: "registrar@kksu.org" },
  { id: "jrrsu-jaipur", name: "Jagadguru Ramanandacharya Rajasthan Sanskrit University", region: "india", lat: 26.7964, lng: 75.7607, description: "Major state university for Sanskrit scholarship in Rajasthan.", website: "https://jrrsanskrituniversity.ac.in", email: "registrar@jrrsanskrituniversity.ac.in" },
  { id: "usu-haridwar", name: "Uttarakhand Sanskrit University", region: "india", lat: 29.9192, lng: 78.1189, description: "Focuses on traditional Sanskrit and yoga education in Haridwar.", website: "http://usvv.ac.in", email: "usu.haridwar@gmail.com" },
  { id: "ssu-veraval", name: "Shree Somnath Sanskrit University", region: "india", lat: 20.9160, lng: 70.3665, description: "Gujarat's primary institution for Veda and literature studies.", website: "https://sssu.ac.in", email: "registrar.ssuv@gmail.com" },
  { id: "mpsu-ujjain", name: "Maharishi Panini Sanskrit University", region: "india", lat: 23.1672, lng: 75.8010, description: "Focuses on Vyakarana and classical studies in Madhya Pradesh.", website: "http://mpsvv.ac.in", email: "mpsuujn@gmail.com" },
  { id: "ksu-bengaluru", name: "Karnataka Sanskrit University", region: "india", lat: 12.9644, lng: 77.5857, description: "Dedicated to promoting Sanskrit, Veda, and Agama in South India.", website: "https://ksu.ac.in", email: "karnatakasanskrituniversity@gmail.com" },
  { id: "kbvsaasu-nalbari", name: "Kumar Bhaskar Varma Sanskrit and Ancient Studies University", region: "india", lat: 26.4358, lng: 91.4325, description: "Northeast hub for ancient Indian studies and Sanskrit.", website: "http://kbvsasun.ac.in", email: "kbvsasun@rediffmail.com" },
  { id: "mvmsu-kaithal", name: "Maharishi Valmiki Sanskrit University", region: "india", lat: 29.8000, lng: 76.4000, description: "One of the newest state-level Sanskrit universities in Haryana.", website: "http://mvsu.ac.in", email: "mvsu.kaithal@gmail.com" },

  // --- 4. PREMIER UNIVERSITIES WITH SANSKRIT UNITS ---
  { id: "bhu-sanskrit", name: "Banaras Hindu University (SVDV)", region: "india", lat: 25.2677, lng: 82.9913, description: "Faculty of Sanskrit Vidya Dharma Vigyan.", website: "https://www.bhu.ac.in/svdv", email: "dean.svdv@bhu.ac.in" },
  { id: "du-sanskrit", name: "University of Delhi (Dept. of Sanskrit)", region: "india", lat: 28.6905, lng: 77.2155, description: "One of India's largest research-focused Sanskrit departments.", website: "http://sanskrit.du.ac.in", email: "head@sanskrit.du.ac.in" },
  { id: "jnu-sanskrit", name: "Jawaharlal Nehru University (CSS)", region: "india", lat: 28.5398, lng: 77.1664, description: "Centre for Sanskrit Studies for interdisciplinary linguistics.", website: "https://www.jnu.ac.in/ssis", email: "chair_css@mail.jnu.ac.in" },
  { id: "pu-chandigarh", name: "Panjab University (Dept. of Sanskrit)", region: "india", lat: 30.7615, lng: 76.7681, description: "Dedicated Sanskrit department in North India.", website: "https://sanskrit.puchd.ac.in", email: "sanskrit@pu.ac.in" },
  { id: "ku-indology", name: "Kurukshetra University (Dept. of Sanskrit)", region: "india", lat: 29.9644, lng: 76.8159, description: "Department of Sanskrit & Indology.", website: "https://www.kuk.ac.in", email: "sanskrit@kuk.ac.in" },
  { id: "cu-kolkata", name: "University of Calcutta (Dept. of Sanskrit)", region: "india", lat: 22.5746, lng: 88.3619, description: "Historic Sanskrit department in West Bengal.", website: "https://www.caluniv.ac.in", email: "sanskrit@caluniv.ac.in" },
  { id: "ju-sanskrit", name: "Jadavpur University", region: "india", lat: 22.4996, lng: 88.3713, description: "Sanskrit discipline focusing on literature and research.", website: "https://www.jadavpuruniversity.in", email: "sanskrit@jadavpur.in" },
  { id: "vbu-santiniketan", name: "Visva-Bharati University", region: "india", lat: 23.6781, lng: 87.6766, description: "Sanskrit department within Rabindranath Tagore's foundation.", website: "https://visvabharati.ac.in", email: "sanskrit@visva-bharati.ac.in" },
  { id: "u-madras", name: "University of Madras", region: "india", lat: 13.0664, lng: 80.2829, description: "Historic department supporting South Indian Sanskrit traditions.", website: "https://www.unom.ac.in", email: "sanskrit@unom.ac.in" },
  { id: "u-kerala", name: "University of Kerala", region: "india", lat: 8.5000, lng: 76.9500, description: "Prominent Sanskrit department in Southern Kerala.", website: "https://www.keralauniversity.ac.in", email: "sanskrit@keralauniversity.ac.in" },
  { id: "osmania-hyd", name: "Osmania University", region: "india", lat: 17.4139, lng: 78.5273, description: "Sanskrit department serving the Telangana region.", website: "https://www.osmania.ac.in", email: "sanskrit@osmania.ac.in" },
  { id: "u-mumbai", name: "University of Mumbai", region: "india", lat: 18.9272, lng: 72.8294, description: "Department of Sanskrit located in the historic Fort campus.", website: "https://mu.ac.in", email: "sanskrit@mu.ac.in" },
  { id: "sppu-pune", name: "Savitribai Phule Pune University", region: "india", lat: 18.5529, lng: 73.8239, description: "Key center for Sanskrit research in Maharashtra.", website: "https://www.unipune.ac.in", email: "sanskrit@unipune.ac.in" },
  { id: "kjsv-mumbai", name: "K. J. Somaiya Vidyapeetham", region: "india", lat: 19.0760, lng: 72.8777, description: "Significant Mumbai-based institution for Sanskrit learning.", website: "https://somaiya.edu", email: "sanskrit@somaiya.edu" },

  // --- 5. GLOBAL SANSKRIT INSTITUTIONS (From Uploaded Reports) ---
  
  // North America
  { id: "harvard-usa", name: "Harvard University", region: "global", lat: 42.3770, lng: -71.1167, description: "Extensive program spanning elementary grammar to advanced Buddhist logic and Kāvya.", website: "https://sas.fas.harvard.edu", email: "sas@fas.harvard.edu" },
  { id: "columbia-usa", name: "Columbia University", region: "global", lat: 40.8075, lng: -73.9626, description: "Taught in MESAAS; strong ties to the Murty Classical Library of India.", website: "https://mesaas.columbia.edu", email: "mesaas@columbia.edu" },
  { id: "ucberkeley-usa", name: "UC Berkeley", region: "global", lat: 37.8715, lng: -122.2599, description: "Renowned for Epics, Kāvya, and traditional Indian literary theory.", website: "https://sseas.berkeley.edu", email: "sseas@berkeley.edu" },
  { id: "uchicago-usa", name: "University of Chicago", region: "global", lat: 41.7886, lng: -87.5987, description: "Rigorous training in literature, religion, and intellectual history.", website: "https://salc.uchicago.edu", email: "salc@uchicago.edu" },
  { id: "upenn-usa", name: "University of Pennsylvania", region: "global", lat: 39.9522, lng: -75.1932, description: "Focus on classical literature, law, scientific treatises, and epigraphy.", website: "https://southasia.sas.upenn.edu", email: "southasia@sas.upenn.edu" },
  { id: "uvirginia-usa", name: "University of Virginia", region: "global", lat: 38.0336, lng: -78.5080, description: "Famous for its three-year rotating reading cycle of primary texts.", website: "https://mesalc.virginia.edu", email: "mesalc@virginia.edu" },
  { id: "uwashington-usa", name: "University of Washington", region: "global", lat: 47.6553, lng: -122.3032, description: "Global leader in early Buddhist manuscripts and Gandhari language.", website: "https://asian.washington.edu", email: "asianll@uw.edu" },
  { id: "hua-usa", name: "Hindu University of America", region: "global", lat: 28.5383, lng: -81.3792, description: "Online immersion focusing on Sanskrit as a living language.", website: "https://www.hua.edu", email: "info@hua.edu" },
  { id: "utoronto-can", name: "University of Toronto", region: "global", lat: 43.6629, lng: -79.3957, description: "Prominent center integrating Sanskrit with South Asian religions.", website: "https://southasian.utoronto.ca", email: "southasian@utoronto.ca" },
  { id: "mcgill-can", name: "McGill University", region: "global", lat: 45.5048, lng: -73.5772, description: "Interdisciplinary approach linking language with religion and philosophy.", website: "https://www.mcgill.ca/religiousstudies", email: "info.relgstud@mcgill.ca" },

  // Mid America
  { id: "uwmadison-usa", name: "University of Wisconsin-Madison", region: "global", lat: 43.0766, lng: -89.4125, description: "Hosts the South Asian Summer Language Institute (SASLI).", website: "https://alc.wisc.edu", email: "alc@letsci.wisc.edu" },
  { id: "umichigan-usa", name: "University of Michigan", region: "global", lat: 42.2780, lng: -83.7382, description: "Strong integration of Sanskrit with Buddhist Studies.", website: "https://lsa.umich.edu", email: "alc-dir@umich.edu" },
  { id: "indiana-usa", name: "Indiana University Bloomington", region: "global", lat: 39.1754, lng: -86.5126, description: "Offers dedicated Vedic Sanskrit courses and extensive texts.", website: "https://sgsg.indiana.edu", email: "sgsg@indiana.edu" },
  { id: "osu-usa", name: "Ohio State University", region: "global", lat: 40.0000, lng: -83.0145, description: "Sanskrit integrated within Near Eastern and South Asian Languages.", website: "https://nesa.osu.edu", email: "nesa@osu.edu" },
  { id: "umn-usa", name: "University of Minnesota", region: "global", lat: 44.9740, lng: -93.2277, description: "Introductory Sanskrit integrated in Asian studies.", website: "https://cla.umn.edu", email: "asian@umn.edu" },
  { id: "uiowa-usa", name: "University of Iowa", region: "global", lat: 41.6611, lng: -91.5302, description: "Sanskrit catalogued on-demand for research contexts.", website: "https://clas.uiowa.edu", email: "dwllc@uiowa.edu" },
  { id: "ukansas-usa", name: "University of Kansas", region: "global", lat: 38.9543, lng: -95.2558, description: "Foundational Sanskrit offered in alternate years.", website: "https://ku.edu", email: "kuinfo@ku.edu" },
  { id: "unam-mex", name: "UNAM (Fac. de Filosofia y Letras)", region: "global", lat: 19.3328, lng: -99.1870, description: "Offers Literature Sánscrita I & II.", website: "https://filos.unam.mx", email: "contacto@filos.unam.mx" },

  // Europe
  { id: "heidelberg-ger", name: "Heidelberg University", region: "global", lat: 49.4077, lng: 8.7040, description: "Classical Indology; strong digital humanities and manuscript projects.", website: "https://www.sai.uni-heidelberg.de", email: "info@sai.uni-heidelberg.de" },
  { id: "hamburg-ger", name: "University of Hamburg", region: "global", lat: 53.5653, lng: 9.9866, description: "Focus on Indology, Tibetology, and Tantric Buddhism.", website: "https://www.aai.uni-hamburg.de", email: "indologie@uni-hamburg.de" },
  { id: "tuebingen-ger", name: "University of Tübingen", region: "global", lat: 48.5244, lng: 9.0595, description: "Strong integration of spoken Sanskrit and classical text editing.", website: "https://uni-tuebingen.de", email: "indology@uni-tuebingen.de" },
  { id: "marburg-ger", name: "Philipps-Universität Marburg", region: "global", lat: 50.8105, lng: 8.7719, description: "Unique offerings combining Sanskrit and Tibetan/Newar.", website: "https://www.uni-marburg.de", email: "indologie@uni-marburg.de" },
  { id: "lmu-ger", name: "LMU Munich", region: "global", lat: 48.1508, lng: 11.5802, description: "Combines Indology and Tibetology with Sanskrit as core.", website: "https://www.en.indologie.uni-muenchen.de", email: "indologie@lmu.de" },
  { id: "wuerzburg-ger", name: "University of Würzburg", region: "global", lat: 49.7900, lng: 9.9250, description: "Classical text editing and active DAAD partnership with BHU.", website: "https://www.uni-wuerzburg.de", email: "indology@uni-wuerzburg.de" },
  { id: "goettingen-ger", name: "University of Göttingen", region: "global", lat: 51.5401, lng: 9.9360, description: "Strong in philology and Middle Indo-Aryan languages.", website: "https://www.uni-goettingen.de", email: "indologie@uni-goettingen.de" },
  { id: "leipzig-ger", name: "Leipzig University", region: "global", lat: 51.3386, lng: 12.3783, description: "Hosts International Summer School in Spoken Sanskrit.", website: "https://www.gkr.uni-leipzig.de", email: "indologie@uni-leipzig.de" },
  { id: "halle-ger", name: "Martin Luther University", region: "global", lat: 51.4862, lng: 11.9686, description: "Historically strong in Sanskrit and Vedic studies.", website: "https://www.uni-halle.de", email: "indologie@uni-halle.de" },
  { id: "bonn-ger", name: "University of Bonn", region: "global", lat: 50.7308, lng: 7.1009, description: "Home to the first formal Indology chair in Germany (1818).", website: "https://www.uni-bonn.de", email: "asian-studies@uni-bonn.de" },
  { id: "oxford-uk", name: "University of Oxford", region: "global", lat: 51.7548, lng: -1.2544, description: "Home of the Boden Professorship of Sanskrit.", website: "https://www.ames.ox.ac.uk", email: "ames@ox.ac.uk" },
  { id: "cambridge-uk", name: "University of Cambridge", region: "global", lat: 52.2053, lng: 0.1192, description: "Major contributor to history of Indian linguistic ideas and philosophy.", website: "https://www.ames.cam.ac.uk", email: "ames@cam.ac.uk" },
  { id: "soas-uk", name: "SOAS University of London", region: "global", lat: 51.5222, lng: -0.1293, description: "Intensive Sanskrit language and South Asian cultural studies.", website: "https://www.soas.ac.uk", email: "southasia@soas.ac.uk" },
  { id: "edinburgh-uk", name: "University of Edinburgh", region: "global", lat: 55.9445, lng: -3.1892, description: "Focuses on Indian religious narratives and epic translations.", website: "https://www.ed.ac.uk", email: "asian.studies@ed.ac.uk" },
  { id: "inalco-fra", name: "INALCO (France)", region: "global", lat: 48.8271, lng: 2.3768, description: "Offers conversational and classical Sanskrit language options.", website: "https://www.inalco.fr", email: "sanskrit@inalco.fr" },
  { id: "sorbonne-fra", name: "Sorbonne University", region: "global", lat: 48.8491, lng: 2.3429, description: "Bachelor's and Master's in Indian Studies (Sanskrit).", website: "https://www.sorbonne-nouvelle.fr", email: "etudes-indiennes@sorbonne.fr" },
  { id: "lyon3-fra", name: "Université Jean Moulin Lyon 3", region: "global", lat: 45.7483, lng: 4.8606, description: "Diploma course in Classical Indian (Sanskrit).", website: "https://www.univ-lyon3.fr", email: "sanskrit@univ-lyon3.fr" },
  { id: "strasbourg-fra", name: "University of Strasbourg", region: "global", lat: 48.5815, lng: 7.7667, description: "Diploma in Sanskrit.", website: "https://histoire.unistra.fr", email: "sanskrit@unistra.fr" },
  { id: "leiden-ned", name: "Leiden University", region: "global", lat: 52.1583, lng: 4.4811, description: "Only full Sanskrit department in the Netherlands, home to Kern Collection.", website: "https://www.universiteitleiden.nl", email: "indology@leiden.edu" },
  { id: "groningen-ned", name: "University of Groningen", region: "global", lat: 53.2192, lng: 6.5667, description: "Institute of Indian Studies and Gonda Lecturer post.", website: "https://www.rug.nl", email: "indology@rug.nl" },
  { id: "vuamsterdam-ned", name: "VU Amsterdam", region: "global", lat: 52.3333, lng: 4.8656, description: "Hindu Seminary offers Sanskrit basics within spirituality tracks.", website: "https://vu.nl", email: "hindu-seminary@vu.nl" },

  // Australia
  { id: "anu-aus", name: "Australian National University", region: "global", lat: -35.2777, lng: 149.1185, description: "Complete Sanskrit degree pathways; pioneer in global digital delivery.", website: "https://www.anu.edu.au", email: "sanskrit@anu.edu.au" },
  { id: "usydney-aus", name: "University of Sydney", region: "global", lat: -33.8886, lng: 151.1873, description: "Offers a formal Sanskrit minor within Indian Subcontinental Studies.", website: "https://www.sydney.edu.au", email: "indian.studies@sydney.edu.au" },
  { id: "uq-aus", name: "University of Queensland", region: "global", lat: -27.4975, lng: 153.0137, description: "Intermittent Classical Sanskrit and Indian Philosophy offerings.", website: "https://www.uq.edu.au", email: "asianstudies@uq.edu.au" },
  { id: "umelbourne-aus", name: "University of Melbourne", region: "global", lat: -37.7964, lng: 144.9612, description: "Sanskrit accessible via a concurrent Diploma in Languages.", website: "https://www.unimelb.edu.au", email: "languages@unimelb.edu.au" },
  { id: "latrobe-aus", name: "La Trobe University", region: "global", lat: -37.7180, lng: 145.0458, description: "Sanskrit exposure embedded within Asian Studies.", website: "https://www.latrobe.edu.au", email: "asianstudies@latrobe.edu.au" },
  { id: "uwa-aus", name: "University of Western Australia", region: "global", lat: -31.9806, lng: 115.8181, description: "Indirect exposure through Asian Studies curriculum.", website: "https://www.uwa.edu.au", email: "arts@uwa.edu.au" },

  // Africa
  { id: "mgi-mauritius", name: "Mahatma Gandhi Institute", region: "global", lat: -20.2285, lng: 57.5028, description: "Offers BA (Hons) and MA in Sanskrit through the School of Indological Studies.", website: "https://www.mgirti.ac.mu", email: "info@mgirti.ac.mu" },
  { id: "online-sanskrit-sa", name: "Centre for Online Sanskrit Studies", region: "global", lat: -26.1952, lng: 28.0340, description: "Structured online four-level Sanskrit courses in South Africa.", website: "https://centreforsanskrit.co.za", email: "info@centreforsanskrit.co.za" },
  { id: "stjames-sa", name: "St James Preparatory Schools", region: "global", lat: -33.9249, lng: 18.4241, description: "Provides Sanskrit education at the primary school level in SA.", website: "https://stjamesschool.co.za", email: "info@stjamesschool.co.za" },
  { id: "ukzn-sa", name: "University of KwaZulu-Natal", region: "global", lat: -29.8673, lng: 30.9818, description: "Postgraduate research utilizing Sanskrit in Religious Studies.", website: "https://www.ukzn.ac.za", email: "religion@ukzn.ac.za" },
  { id: "uct-sa", name: "University of Cape Town", region: "global", lat: -33.9577, lng: 18.4612, description: "Re-Centering AfroAsia project explores Sanskrit archives for history.", website: "https://www.uct.ac.za", email: "afroasia@uct.ac.za" },
  { id: "unisa-sa", name: "University of South Africa", region: "global", lat: -25.7675, lng: 28.1970, description: "Engages Sanskrit through trans-disciplinary studies and digital resources.", website: "https://www.unisa.ac.za", email: "info@unisa.ac.za" },
  { id: "uz-zim", name: "University of Zimbabwe", region: "global", lat: -17.7836, lng: 31.0530, description: "Elective World Religions courses studying Sanskrit scriptures.", website: "https://www.uz.ac.zw", email: "arts@uz.ac.zw" },
  { id: "ub-bot", name: "University of Botswana", region: "global", lat: -24.6610, lng: 25.9328, description: "Asian Religions survey covering Hindu and Buddhist Sanskrit concepts.", website: "https://www.ub.bw", email: "humanities@ub.bw" },
  { id: "unza-zam", name: "University of Zambia", region: "global", lat: -15.3938, lng: 28.3324, description: "Houses an ICCR Chair and engages with broader Indological research.", website: "https://www.unza.zm", email: "humanities@unza.zm" },
  { id: "gambella-eth", name: "Gambella University", region: "global", lat: 8.2486, lng: 34.5910, description: "Exploratory studies on the practical applicability of Sanskrit.", website: "https://gm-u.edu.et", email: "info@gm-u.edu.et" },

  // Southeast Asia
  { id: "silpakorn-thai", name: "Silpakorn University", region: "global", lat: 13.7523, lng: 100.4920, description: "Offers a complete degree track in Sanskrit and hosts the Sanskrit Studies Centre.", website: "https://www.su.ac.th", email: "sanskrit@su.ac.th" },
  { id: "rufa-cam", name: "Royal University of Fine Arts", region: "global", lat: 11.5760, lng: 104.9230, description: "Sanskrit acts as a methodological tool for archaeological epigraphy.", website: "https://www.rufa.edu.kh", email: "archaeology@rufa.edu.kh" },
  { id: "sbu-cam", name: "Sihanouk Raja Buddhist University", region: "global", lat: 11.5621, lng: 104.9160, description: "Comparative study of Vedic and Buddhist texts.", website: "https://www.sbu.edu.kh", email: "info@sbu.edu.kh" },
  { id: "rupp-cam", name: "Royal University of Phnom Penh", region: "global", lat: 11.5684, lng: 104.8906, description: "Analyzes Sanskrit loanwords in modern Khmer linguistics.", website: "https://www.rupp.edu.kh", email: "linguistics@rupp.edu.kh" },
  { id: "nus-sing", name: "National University of Singapore", region: "global", lat: 1.2966, lng: 103.7764, description: "Sanskrit is a vital component of South and Southeast Asian Studies.", website: "https://nus.edu.sg", email: "fassec@nus.edu.sg" },
  { id: "ntu-sing", name: "Nanyang Technological University", region: "global", lat: 1.3483, lng: 103.6831, description: "Focuses on the role of Sanskrit in the historical spread of religions.", website: "https://www.ntu.edu.sg", email: "humanities@ntu.edu.sg" },
  { id: "vbu-viet", name: "Vietnam Buddhist University", region: "global", lat: 10.8231, lng: 106.6297, description: "National hub offering a 132-credit degree program in Buddhist Sanskrit.", website: "https://vbu.edu.vn", email: "sanskrit@vbu.edu.vn" },
  { id: "upd-phi", name: "University of the Philippines Diliman", region: "global", lat: 14.6538, lng: 121.0685, description: "Indirect study of Sanskrit through Asian Studies & Linguistics.", website: "https://upd.edu.ph", email: "asiancenter@up.edu.ph" },
  { id: "ateneo-phi", name: "Ateneo de Manila University", region: "global", lat: 14.6393, lng: 121.0772, description: "Theoretical study within Religious & Cultural Studies.", website: "https://www.ateneo.edu", email: "religion@ateneo.edu" },

  // South America
  { id: "usp-brazil", name: "University of São Paulo", region: "global", lat: -23.5505, lng: -46.6333, description: "Linguistics and Philosophy focus on Sanskrit grammar and texts.", website: "https://www5.usp.br", email: "linguistics@usp.br" },
  { id: "ufrj-brazil", name: "Federal University of Rio de Janeiro", region: "global", lat: -22.8624, lng: -43.2263, description: "Religious Studies focus on Vedas and Philosophy.", website: "https://ufrj.br", email: "religion@ufrj.br" },
  { id: "uba-arg", name: "University of Buenos Aires", region: "global", lat: -34.5997, lng: -58.3819, description: "Literature focus on Sanskrit Text Interpretation.", website: "https://www.uba.ar", email: "literatura@uba.ar" },
  { id: "uchile-chile", name: "University of Chile", region: "global", lat: -33.4489, lng: -70.6693, description: "Asian Studies focus on Culture and Grammar.", website: "https://uchile.cl", email: "asianstudies@uchile.cl" },
  { id: "unal-col", name: "National University of Colombia", region: "global", lat: 4.6382, lng: -74.0840, description: "Linguistics/Culture focus on Basic Sanskrit.", website: "https://unal.edu.co", email: "linguistics@unal.edu.co" }
];

// Wrap everything in an async function so it executes properly
async function runSeeder() {
  try {
    console.log("⏳ 3. Attempting connection to MongoDB Atlas...");
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log("✅ 4. Connected successfully! Clearing old data...");
    await Institution.deleteMany();
    
    console.log("📥 5. Pushing new data to cloud...");
    await Institution.insertMany(seedData);
    
    console.log("🎉 6. DATABASE SEEDED SUCCESSFULLY!");
    process.exit(0); // Tell Node.js to shut down successfully
    
  } catch (error) {
    console.error("🚨 DATABASE ERROR:", error);
    process.exit(1); // Tell Node.js to shut down with an error
  }
}

// Fire the function
runSeeder();