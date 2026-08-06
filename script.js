/* =====================================================
   PharmaCheck — Main Application Script
   Features:
     1. Drug Interaction Checker
     2. Weight-Based Dose Calculator
     3. Autocomplete Search
     4. Toast Notifications
   ===================================================== */

'use strict';

/* =====================================================
   SECTION 1 — MOCK DATA
   ===================================================== */

/**
 * Drug database — each drug has an id, name, generic name,
 * and drug class for matching interactions.
 */
const DRUGS_DB = [
  // ── Analgesik / Antipiretik ──
  { id: 'paracetamol',    name: 'Parasetamol',       generic: 'acetaminophen',          classes: ['analgesic','antipyretic'] },
  { id: 'aspirin',        name: 'Aspirin',            generic: 'acetylsalicylic acid',   classes: ['nsaid','antiplatelet','analgesic'] },
  { id: 'ibuprofen',      name: 'Ibuprofen',          generic: 'ibuprofen',              classes: ['nsaid','analgesic'] },
  { id: 'naproxen',       name: 'Naproksen',          generic: 'naproxen sodium',        classes: ['nsaid','analgesic'] },
  { id: 'ketorolac',      name: 'Ketorolak',          generic: 'ketorolac tromethamine', classes: ['nsaid','analgesic'] },
  { id: 'tramadol',       name: 'Tramadol',           generic: 'tramadol HCl',           classes: ['opioid','analgesic','cns-depressant'] },
  { id: 'morphine',       name: 'Morfin',             generic: 'morphine sulfate',       classes: ['opioid','analgesic','cns-depressant'] },
  { id: 'codeine',        name: 'Kodein',             generic: 'codeine phosphate',      classes: ['opioid','analgesic','cns-depressant'] },

  // ── Antikoagulan / Antiplatelet ──
  { id: 'warfarin',       name: 'Warfarin',           generic: 'warfarin sodium',        classes: ['anticoagulant'] },
  { id: 'clopidogrel',    name: 'Klopidogrel',        generic: 'clopidogrel bisulfate',  classes: ['antiplatelet'] },
  { id: 'heparin',        name: 'Heparin',            generic: 'heparin sodium',         classes: ['anticoagulant'] },
  { id: 'rivaroxaban',    name: 'Rivaroksaban',       generic: 'rivaroxaban',            classes: ['anticoagulant','noac'] },
  { id: 'apixaban',       name: 'Apiksaban',          generic: 'apixaban',               classes: ['anticoagulant','noac'] },

  // ── Antibiotik ──
  { id: 'amoxicillin',    name: 'Amoksisilin',        generic: 'amoxicillin',            classes: ['antibiotic','penicillin'] },
  { id: 'amoxclav',       name: 'Amoksisilin-Klavulanat', generic: 'amoxicillin-clavulanate', classes: ['antibiotic','penicillin'] },
  { id: 'ciprofloxacin',  name: 'Siprofloksasin',     generic: 'ciprofloxacin HCl',      classes: ['antibiotic','fluoroquinolone'] },
  { id: 'levofloxacin',   name: 'Levofloksasin',      generic: 'levofloxacin',           classes: ['antibiotic','fluoroquinolone'] },
  { id: 'azithromycin',   name: 'Azitromisin',        generic: 'azithromycin',           classes: ['antibiotic','macrolide'] },
  { id: 'erythromycin',   name: 'Eritromisin',        generic: 'erythromycin',           classes: ['antibiotic','macrolide'] },
  { id: 'clarithromycin', name: 'Klaritromisin',      generic: 'clarithromycin',         classes: ['antibiotic','macrolide'] },
  { id: 'doxycycline',    name: 'Doksisiklin',        generic: 'doxycycline hyclate',    classes: ['antibiotic','tetracycline'] },
  { id: 'metronidazole',  name: 'Metronidazol',       generic: 'metronidazole',          classes: ['antibiotic','antiprotozoal'] },
  { id: 'cotrimoxazole',  name: 'Kotrimoksazol',      generic: 'trimethoprim-sulfamethoxazole', classes: ['antibiotic','sulfonamide'] },
  { id: 'ceftriaxone',    name: 'Seftriakson',        generic: 'ceftriaxone sodium',     classes: ['antibiotic','cephalosporin'] },
  { id: 'cefixime',       name: 'Sefiksim',           generic: 'cefixime',               classes: ['antibiotic','cephalosporin'] },
  { id: 'tetracycline',   name: 'Tetrasiklin',        generic: 'tetracycline HCl',       classes: ['antibiotic','tetracycline'] },
  { id: 'clindamycin',    name: 'Klindamisin',        generic: 'clindamycin HCl',        classes: ['antibiotic','lincosamide'] },

  // ── Antijamur ──
  { id: 'fluconazole',    name: 'Flukonazol',         generic: 'fluconazole',            classes: ['antifungal','azole'] },
  { id: 'ketoconazole',   name: 'Ketokonazol',        generic: 'ketoconazole',           classes: ['antifungal','azole'] },

  // ── Antivirus ──
  { id: 'acyclovir',      name: 'Asiklovir',          generic: 'acyclovir',              classes: ['antiviral'] },
  { id: 'oseltamivir',    name: 'Oseltamivir',        generic: 'oseltamivir phosphate',  classes: ['antiviral'] },

  // ── Kardiovaskular ──
  { id: 'amlodipine',     name: 'Amlodipine',         generic: 'amlodipine besylate',    classes: ['calcium-channel-blocker','antihypertensive'] },
  { id: 'nifedipine',     name: 'Nifedipin',          generic: 'nifedipine',             classes: ['calcium-channel-blocker','antihypertensive'] },
  { id: 'verapamil',      name: 'Verapamil',          generic: 'verapamil HCl',          classes: ['calcium-channel-blocker','antiarrhythmic'] },
  { id: 'metoprolol',     name: 'Metoprolol',         generic: 'metoprolol succinate',   classes: ['beta-blocker','antihypertensive'] },
  { id: 'propranolol',    name: 'Propranolol',        generic: 'propranolol HCl',        classes: ['beta-blocker','antihypertensive','antiarrhythmic'] },
  { id: 'bisoprolol',     name: 'Bisoprolol',         generic: 'bisoprolol fumarate',    classes: ['beta-blocker','antihypertensive'] },
  { id: 'captopril',      name: 'Kaptopril',          generic: 'captopril',              classes: ['ace-inhibitor','antihypertensive'] },
  { id: 'lisinopril',     name: 'Lisinopril',         generic: 'lisinopril',             classes: ['ace-inhibitor','antihypertensive'] },
  { id: 'ramipril',       name: 'Ramipril',           generic: 'ramipril',               classes: ['ace-inhibitor','antihypertensive'] },
  { id: 'valsartan',      name: 'Valsartan',          generic: 'valsartan',              classes: ['arb','antihypertensive'] },
  { id: 'losartan',       name: 'Losartan',           generic: 'losartan potassium',     classes: ['arb','antihypertensive'] },
  { id: 'furosemide',     name: 'Furosemid',          generic: 'furosemide',             classes: ['diuretic','loop-diuretic'] },
  { id: 'hydrochlorothiazide', name: 'Hidroklorotiazid', generic: 'hydrochlorothiazide', classes: ['diuretic','thiazide'] },
  { id: 'spironolactone', name: 'Spironolakton',      generic: 'spironolactone',         classes: ['diuretic','potassium-sparing'] },
  { id: 'digoxin',        name: 'Digoksin',           generic: 'digoxin',                classes: ['cardiac-glycoside','antiarrhythmic'] },
  { id: 'amiodarone',     name: 'Amiodaron',          generic: 'amiodarone HCl',         classes: ['antiarrhythmic'] },
  { id: 'simvastatin',    name: 'Simvastatin',        generic: 'simvastatin',            classes: ['statin'] },
  { id: 'atorvastatin',   name: 'Atorvastatin',       generic: 'atorvastatin calcium',   classes: ['statin'] },
  { id: 'rosuvastatin',   name: 'Rosuvastatin',       generic: 'rosuvastatin calcium',   classes: ['statin'] },
  { id: 'isosorbide',     name: 'Isosorbid Dinitrat', generic: 'isosorbide dinitrate',   classes: ['nitrate','antianginal'] },

  // ── Saluran Cerna ──
  { id: 'omeprazole',     name: 'Omeprazole',         generic: 'omeprazole',             classes: ['ppi','antiulcer'] },
  { id: 'pantoprazole',   name: 'Pantoprazol',        generic: 'pantoprazole sodium',    classes: ['ppi','antiulcer'] },
  { id: 'ranitidine',     name: 'Ranitidin',          generic: 'ranitidine HCl',         classes: ['h2-blocker','antiulcer'] },
  { id: 'domperidone',    name: 'Domperidon',         generic: 'domperidone',            classes: ['prokinetic','antiemetic'] },
  { id: 'metoclopramide', name: 'Metoklopramid',      generic: 'metoclopramide HCl',     classes: ['prokinetic','antiemetic'] },
  { id: 'ondansetron',    name: 'Ondansetron',        generic: 'ondansetron HCl',        classes: ['antiemetic','5ht3-antagonist'] },
  { id: 'bisacodyl',      name: 'Bisakodil',          generic: 'bisacodyl',              classes: ['laxative'] },

  // ── Antidiabetik ──
  { id: 'metformin',      name: 'Metformin',          generic: 'metformin HCl',          classes: ['antidiabetic','biguanide'] },
  { id: 'glibenclamide',  name: 'Glibenklamid',       generic: 'glibenclamide',          classes: ['antidiabetic','sulfonylurea'] },
  { id: 'glimepiride',    name: 'Glimepirid',         generic: 'glimepiride',            classes: ['antidiabetic','sulfonylurea'] },
  { id: 'insulin',        name: 'Insulin (Regular)',  generic: 'regular human insulin',  classes: ['antidiabetic','insulin'] },
  { id: 'sitagliptin',    name: 'Sitagliptin',        generic: 'sitagliptin phosphate',  classes: ['antidiabetic','dpp4-inhibitor'] },

  // ── SSP / Psikiatri ──
  { id: 'diazepam',       name: 'Diazepam',           generic: 'diazepam',               classes: ['benzodiazepine','cns-depressant','anxiolytic'] },
  { id: 'alprazolam',     name: 'Alprazolam',         generic: 'alprazolam',             classes: ['benzodiazepine','cns-depressant','anxiolytic'] },
  { id: 'lorazepam',      name: 'Lorazepam',          generic: 'lorazepam',              classes: ['benzodiazepine','cns-depressant','anxiolytic'] },
  { id: 'clonazepam',     name: 'Klonazepam',         generic: 'clonazepam',             classes: ['benzodiazepine','cns-depressant','anticonvulsant'] },
  { id: 'haloperidol',    name: 'Haloperidol',        generic: 'haloperidol',            classes: ['antipsychotic','typical-antipsychotic'] },
  { id: 'risperidone',    name: 'Risperidon',         generic: 'risperidone',            classes: ['antipsychotic','atypical-antipsychotic'] },
  { id: 'olanzapine',     name: 'Olanzapin',          generic: 'olanzapine',             classes: ['antipsychotic','atypical-antipsychotic'] },
  { id: 'quetiapine',     name: 'Quetiapin',          generic: 'quetiapine fumarate',    classes: ['antipsychotic','atypical-antipsychotic'] },
  { id: 'clozapine',      name: 'Klozapin',           generic: 'clozapine',              classes: ['antipsychotic','atypical-antipsychotic'] },
  { id: 'sertraline',     name: 'Sertralin',          generic: 'sertraline HCl',         classes: ['antidepressant','ssri'] },
  { id: 'fluoxetine',     name: 'Fluoksetin',         generic: 'fluoxetine HCl',         classes: ['antidepressant','ssri'] },
  { id: 'escitalopram',   name: 'Escitalopram',       generic: 'escitalopram oxalate',   classes: ['antidepressant','ssri'] },
  { id: 'amitriptyline',  name: 'Amitriptilin',       generic: 'amitriptyline HCl',      classes: ['antidepressant','tca','cns-depressant'] },
  { id: 'phenobarbital',  name: 'Fenobarbital',       generic: 'phenobarbital',          classes: ['anticonvulsant','barbiturate','cns-depressant'] },
  { id: 'phenytoin',      name: 'Fenitoin',           generic: 'phenytoin sodium',       classes: ['anticonvulsant'] },
  { id: 'valproate',      name: 'Asam Valproat',      generic: 'valproic acid',          classes: ['anticonvulsant','mood-stabilizer'] },
  { id: 'carbamazepine',  name: 'Karbamazepin',       generic: 'carbamazepine',          classes: ['anticonvulsant','mood-stabilizer'] },
  { id: 'lithium',        name: 'Lithium',            generic: 'lithium carbonate',      classes: ['mood-stabilizer'] },
  { id: 'zolpidem',       name: 'Zolpidem',           generic: 'zolpidem tartrate',      classes: ['sedative-hypnotic','cns-depressant'] },

  // ── Pernapasan ──
  { id: 'salbutamol',     name: 'Salbutamol',         generic: 'salbutamol sulfate',     classes: ['bronchodilator','beta2-agonist'] },
  { id: 'theophylline',   name: 'Teofilin',           generic: 'theophylline',           classes: ['bronchodilator','xanthine'] },
  { id: 'prednisolone',   name: 'Prednisolon',        generic: 'prednisolone',           classes: ['corticosteroid'] },
  { id: 'dexamethasone',  name: 'Deksametason',       generic: 'dexamethasone',          classes: ['corticosteroid'] },
  { id: 'cetirizine',     name: 'Setirizin',          generic: 'cetirizine HCl',         classes: ['antihistamine','cns-depressant'] },
  { id: 'loratadine',     name: 'Loratadin',          generic: 'loratadine',             classes: ['antihistamine'] },
  { id: 'diphenhydramine',name: 'Difenhidramin',      generic: 'diphenhydramine HCl',    classes: ['antihistamine','cns-depressant'] },

  // ── Antiparasit / Lain-lain ──
  { id: 'chloroquine',    name: 'Klorokuin',          generic: 'chloroquine phosphate',  classes: ['antimalarial'] },
  { id: 'ivermectin',     name: 'Ivermektin',         generic: 'ivermectin',             classes: ['antiparasitic'] },
  { id: 'allopurinol',    name: 'Alopurinol',         generic: 'allopurinol',            classes: ['antigout','xanthine-oxidase-inhibitor'] },
  { id: 'colchicine',     name: 'Kolkisin',           generic: 'colchicine',             classes: ['antigout'] },
  { id: 'levothyroxine',  name: 'Levotiroksin',       generic: 'levothyroxine sodium',   classes: ['thyroid-hormone'] },
  { id: 'methylprednisolone', name: 'Metilprednisolon', generic: 'methylprednisolone',   classes: ['corticosteroid'] },
];

/**
 * Interaction rules — each rule defines a pair of drug IDs (or classes)
 * and a severity level with description, mechanism, and advice.
 *
 * Severity levels: 'none' | 'minor' | 'moderate' | 'major'
 */
const INTERACTION_RULES = [

  // ══════════════════════════════════════════════
  // ANTIKOAGULAN
  // ══════════════════════════════════════════════
  {
    drugs: ['warfarin', 'aspirin'],
    severity: 'major',
    title: 'Warfarin + Aspirin',
    description: 'Kombinasi ini meningkatkan risiko perdarahan serius secara signifikan.',
    mechanism: 'Aspirin menghambat agregasi trombosit dan dapat menggeser warfarin dari protein plasma, meningkatkan efek antikoagulan.',
    advice: 'Hindari kombinasi ini kecuali atas instruksi dokter spesialis. Monitor INR ketat dan pantau tanda perdarahan.',
  },
  {
    drugs: ['warfarin', 'ibuprofen'],
    severity: 'major',
    title: 'Warfarin + Ibuprofen',
    description: 'NSAID meningkatkan efek antikoagulan warfarin dan merusak mukosa lambung.',
    mechanism: 'Ibuprofen menghambat COX-1 sehingga mengurangi agregasi trombosit; juga bersaing dengan protein plasma.',
    advice: 'Gunakan Parasetamol sebagai alternatif analgesik. Monitor INR jika kombinasi tidak dapat dihindari.',
  },
  {
    drugs: ['warfarin', 'naproxen'],
    severity: 'major',
    title: 'Warfarin + Naproksen',
    description: 'Naproksen (NSAID) meningkatkan risiko perdarahan pada pasien yang menggunakan warfarin.',
    mechanism: 'Naproksen menghambat COX-1 dan menggeser warfarin dari ikatan protein, meningkatkan kadar warfarin bebas.',
    advice: 'Hindari kombinasi. Gunakan parasetamol dosis rendah jika analgesik diperlukan. Monitor INR ketat.',
  },
  {
    drugs: ['warfarin', 'clopidogrel'],
    severity: 'major',
    title: 'Warfarin + Klopidogrel',
    description: 'Risiko perdarahan besar sangat meningkat karena efek antikoagulan dan antiplatelet ganda.',
    mechanism: 'Kombinasi penghambatan koagulasi (warfarin) dan agregasi trombosit (klopidogrel) bersifat sinergistik.',
    advice: 'Kombinasi hanya pada indikasi khusus (mis. pasca stent). Perlu pengawasan ketat dokter spesialis jantung.',
  },
  {
    drugs: ['warfarin', 'amiodarone'],
    severity: 'major',
    title: 'Warfarin + Amiodaron',
    description: 'Amiodaron meningkatkan efek antikoagulan warfarin secara signifikan dan persisten.',
    mechanism: 'Amiodaron menghambat enzim CYP2C9 yang bertanggung jawab metabolisme warfarin, sehingga kadar warfarin meningkat drastis.',
    advice: 'Kurangi dosis warfarin 30–50% saat memulai amiodaron. Monitor INR sangat ketat hingga 3 bulan.',
  },
  {
    drugs: ['warfarin', 'fluconazole'],
    severity: 'major',
    title: 'Warfarin + Flukonazol',
    description: 'Flukonazol meningkatkan kadar warfarin secara bermakna sehingga risiko perdarahan tinggi.',
    mechanism: 'Flukonazol menghambat CYP2C9 dan CYP3A4, memperlambat metabolisme warfarin.',
    advice: 'Kurangi dosis warfarin dan monitor INR setiap 2–3 hari selama terapi flukonazol.',
  },
  {
    drugs: ['warfarin', 'cotrimoxazole'],
    severity: 'major',
    title: 'Warfarin + Kotrimoksazol',
    description: 'Kotrimoksazol meningkatkan efek antikoagulan warfarin dengan risiko perdarahan tinggi.',
    mechanism: 'Trimetoprim menghambat CYP2C9; sulfametoksazol menggeser warfarin dari protein plasma.',
    advice: 'Monitor INR sangat ketat. Pertimbangkan alternatif antibiotik yang tidak berinteraksi dengan warfarin.',
  },
  {
    drugs: ['warfarin', 'metronidazole'],
    severity: 'major',
    title: 'Warfarin + Metronidazol',
    description: 'Metronidazol meningkatkan kadar warfarin secara signifikan.',
    mechanism: 'Metronidazol menghambat CYP2C9 yang memetabolisme S-warfarin (bentuk aktif).',
    advice: 'Monitor INR ketat selama dan 1 minggu setelah terapi metronidazol. Kurangi dosis warfarin jika perlu.',
  },
  {
    drugs: ['warfarin', 'amoxicillin'],
    severity: 'moderate',
    title: 'Warfarin + Amoksisilin',
    description: 'Antibiotik dapat meningkatkan efek antikoagulan warfarin melalui perubahan flora usus.',
    mechanism: 'Berkurangnya bakteri usus yang memproduksi vitamin K meningkatkan efek warfarin.',
    advice: 'Monitor INR lebih sering selama dan setelah terapi antibiotik. Siapkan penyesuaian dosis warfarin.',
  },
  {
    drugs: ['warfarin', 'paracetamol'],
    severity: 'minor',
    title: 'Warfarin + Parasetamol',
    description: 'Dosis tinggi paracetamol dapat meningkatkan efek antikoagulan warfarin secara ringan.',
    mechanism: 'Mekanisme belum sepenuhnya jelas; diduga terjadi penghambatan enzim koagulasi vitamin K-dependen.',
    advice: 'Batasi konsumsi paracetamol ≤2g/hari pada pasien warfarin. Monitor INR secara berkala.',
  },
  {
    drugs: ['heparin', 'aspirin'],
    severity: 'major',
    title: 'Heparin + Aspirin',
    description: 'Kombinasi heparin dan aspirin meningkatkan risiko perdarahan mayor secara bermakna.',
    mechanism: 'Efek antikoagulan heparin dan antiplatelet aspirin bersifat aditif pada pencegahan hemostasis.',
    advice: 'Gunakan hanya dalam kondisi klinis yang dikontrol ketat (mis. ACS). Pantau tanda-tanda perdarahan aktif.',
  },
  {
    drugs: ['rivaroxaban', 'aspirin'],
    severity: 'major',
    title: 'Rivaroksaban + Aspirin',
    description: 'Meningkatkan risiko perdarahan bermakna karena efek ganda antikoagulan dan antiplatelet.',
    mechanism: 'Rivaroksaban menghambat faktor Xa; aspirin menghambat agregasi trombosit — efeknya sinergistik.',
    advice: 'Kombinasi hanya pada indikasi terbatas (ACS + fibrilasi atrial). Diperlukan pengawasan spesialis.',
  },
  {
    drugs: ['apixaban', 'ibuprofen'],
    severity: 'major',
    title: 'Apiksaban + Ibuprofen',
    description: 'NSAID meningkatkan risiko perdarahan gastrointestinal pada pasien yang minum antikoagulan NOAC.',
    mechanism: 'Ibuprofen merusak mukosa GI dan menghambat agregasi trombosit, memperparah risiko perdarahan.',
    advice: 'Hindari NSAID pada pasien antikoagulan. Gunakan parasetamol untuk nyeri ringan-sedang.',
  },

  // ══════════════════════════════════════════════
  // STATIN + INTERAKSI CYP
  // ══════════════════════════════════════════════
  {
    drugs: ['simvastatin', 'amlodipine'],
    severity: 'moderate',
    title: 'Simvastatin + Amlodipine',
    description: 'Amlodipine meningkatkan kadar simvastatin dalam plasma, meningkatkan risiko miopati.',
    mechanism: 'Amlodipine menghambat CYP3A4 secara parsial sehingga memperlambat metabolisme simvastatin.',
    advice: 'Batasi dosis simvastatin ≤20 mg/hari saat dikombinasi dengan amlodipine. Pantau gejala nyeri otot.',
  },
  {
    drugs: ['simvastatin', 'clarithromycin'],
    severity: 'major',
    title: 'Simvastatin + Klaritromisin',
    description: 'Klaritromisin meningkatkan kadar simvastatin drastis, menyebabkan risiko rabdomiolisis.',
    mechanism: 'Klaritromisin adalah inhibitor kuat CYP3A4; simvastatin sangat bergantung pada enzim ini untuk metabolisme.',
    advice: 'Hentikan simvastatin selama terapi klaritromisin. Ganti ke pravastatin/rosuvastatin jika statin diperlukan.',
  },
  {
    drugs: ['simvastatin', 'fluconazole'],
    severity: 'major',
    title: 'Simvastatin + Flukonazol',
    description: 'Flukonazol meningkatkan kadar simvastatin secara signifikan dan berisiko miotoksisitas.',
    mechanism: 'Penghambatan CYP3A4 oleh flukonazol memperlambat eliminasi simvastatin.',
    advice: 'Hentikan simvastatin selama terapi antijamur azole. Pertimbangkan pravastatin sebagai alternatif.',
  },
  {
    drugs: ['atorvastatin', 'amlodipine'],
    severity: 'minor',
    title: 'Atorvastatin + Amlodipine',
    description: 'Peningkatan ringan kadar atorvastatin; risiko miopati umumnya masih dapat dikelola.',
    mechanism: 'Penghambatan CYP3A4 ringan oleh amlodipine meningkatkan AUC atorvastatin ~15–18%.',
    advice: 'Pemantauan rutin enzim otot (CK) dianjurkan. Laporkan nyeri otot atau kelemahan kepada dokter.',
  },
  {
    drugs: ['atorvastatin', 'clarithromycin'],
    severity: 'major',
    title: 'Atorvastatin + Klaritromisin',
    description: 'Risiko miopati dan rabdomiolisis meningkat akibat peningkatan kadar atorvastatin.',
    mechanism: 'Klaritromisin menghambat CYP3A4 yang merupakan jalur utama metabolisme atorvastatin.',
    advice: 'Pertimbangkan penghentian sementara atorvastatin atau pilih antibiotik alternatif non-makrolid.',
  },
  {
    drugs: ['rosuvastatin', 'clarithromycin'],
    severity: 'moderate',
    title: 'Rosuvastatin + Klaritromisin',
    description: 'Peningkatan kadar rosuvastatin; risiko lebih rendah dibanding simvastatin namun tetap perlu diperhatikan.',
    mechanism: 'Interaksi terutama via transporter OATP1B1, bukan CYP3A4. Klaritromisin menghambat transporter ini.',
    advice: 'Monitor gejala miopati. Rosuvastatin merupakan pilihan statin yang lebih aman bersama makrolid.',
  },

  // ══════════════════════════════════════════════
  // SSP / BENZODIAZEPIN / ANTIPSIKOTIK
  // ══════════════════════════════════════════════
  {
    drugs: ['diazepam', 'morphine'],
    severity: 'major',
    title: 'Diazepam + Morfin',
    description: 'Kombinasi benzodiazepin dan opioid menyebabkan depresi pernapasan yang fatal.',
    mechanism: 'Sinergisme depresi SSP pada pusat pernapasan batang otak; efek sedasi dan analgesia saling memperkuat.',
    advice: 'Hindari kombinasi rutin. Jika terpaksa digunakan bersama (ICU), sediakan nalokson dan fasilitas ventilasi mekanik.',
  },
  {
    drugs: ['diazepam', 'tramadol'],
    severity: 'major',
    title: 'Diazepam + Tramadol',
    description: 'Risiko depresi pernapasan, sedasi dalam, dan penurunan kesadaran.',
    mechanism: 'Benzodiazepin meningkatkan efek GABA-ergik; tramadol memiliki komponen opioid dan serotonergik.',
    advice: 'Hindari kombinasi. Jika tidak dapat dihindari, mulai dari dosis terendah dan monitor ketat.',
  },
  {
    drugs: ['diazepam', 'metoprolol'],
    severity: 'minor',
    title: 'Diazepam + Metoprolol',
    description: 'Efek depresi SSP diazepam dapat diperkuat sedikit oleh metoprolol.',
    mechanism: 'Beta-bloker dapat memperlambat metabolisme benzodiazepine tertentu melalui jalur hepatik.',
    advice: 'Pantau sedasi berlebih. Hindari aktivitas yang memerlukan kewaspadaan tinggi.',
  },
  {
    drugs: ['diazepam', 'alcohol'],
    severity: 'major',
    title: 'Diazepam + Alkohol',
    description: 'Alkohol mempotensiasi efek depresi SSP benzodiazepin secara dramatis.',
    mechanism: 'Alkohol dan benzodiazepin keduanya meningkatkan aktivitas GABA-A reseptor secara sinergistik.',
    advice: 'Pasien yang menggunakan benzodiazepin harus menghindari konsumsi alkohol sepenuhnya.',
  },
  {
    drugs: ['alprazolam', 'fluoxetine'],
    severity: 'moderate',
    title: 'Alprazolam + Fluoksetin',
    description: 'Fluoksetin meningkatkan kadar alprazolam dalam plasma, memperkuat efek sedasi.',
    mechanism: 'Fluoksetin menghambat CYP3A4 yang memetabolisme alprazolam, sehingga kadar alprazolam meningkat.',
    advice: 'Pertimbangkan pengurangan dosis alprazolam. Pantau tanda sedasi berlebih dan gangguan psikomotor.',
  },
  {
    drugs: ['alprazolam', 'clarithromycin'],
    severity: 'major',
    title: 'Alprazolam + Klaritromisin',
    description: 'Klaritromisin meningkatkan kadar alprazolam secara drastis, menyebabkan sedasi berat.',
    mechanism: 'Penghambatan kuat CYP3A4 oleh klaritromisin memperlambat metabolisme alprazolam.',
    advice: 'Hindari kombinasi. Pertimbangkan antibiotik non-makrolid atau benzodiazepin yang tidak dimetabolisme CYP3A4.',
  },
  {
    drugs: ['haloperidol', 'diazepam'],
    severity: 'moderate',
    title: 'Haloperidol + Diazepam',
    description: 'Kombinasi antipsikotik tipikal dan benzodiazepin dapat menyebabkan sedasi berlebihan dan depresi napas.',
    mechanism: 'Efek depresi SSP bersifat aditif. Dilaporkan kasus henti napas pada pasien yang mendapat keduanya secara intravena.',
    advice: 'Hindari pemberian intravena bersamaan. Jika digunakan bersama, monitor ketat pernapasan dan kesadaran.',
  },
  {
    drugs: ['haloperidol', 'tramadol'],
    severity: 'major',
    title: 'Haloperidol + Tramadol',
    description: 'Kombinasi meningkatkan risiko kejang dan perpanjangan interval QT.',
    mechanism: 'Tramadol menurunkan ambang kejang; haloperidol memperpanjang QT melalui penghambatan kanal kalium jantung.',
    advice: 'Hindari kombinasi. Monitor EKG jika digunakan bersamaan dalam kondisi klinis khusus.',
  },
  {
    drugs: ['haloperidol', 'lithium'],
    severity: 'major',
    title: 'Haloperidol + Lithium',
    description: 'Neurotoksisitas berat termasuk sindrom ensefalopati dilaporkan pada kombinasi ini.',
    mechanism: 'Mekanisme tidak sepenuhnya jelas; kemungkinan terkait perubahan permeabilitas sel neuron oleh lithium.',
    advice: 'Pantau tanda neurotoksisitas (confusion, tremor, hipertermia). Monitor kadar lithium serum secara rutin.',
  },
  {
    drugs: ['haloperidol', 'amiodarone'],
    severity: 'major',
    title: 'Haloperidol + Amiodaron',
    description: 'Risiko perpanjangan interval QT dan aritmia ventrikel (Torsades de Pointes) sangat tinggi.',
    mechanism: 'Kedua obat menghambat kanal kalium jantung (IKr), sehingga efek perpanjangan QT bersifat aditif.',
    advice: 'Hindari kombinasi. Jika tidak dapat dihindari, lakukan monitoring EKG kontinu di lingkungan ICU.',
  },
  {
    drugs: ['haloperidol', 'metoclopramide'],
    severity: 'moderate',
    title: 'Haloperidol + Metoklopramid',
    description: 'Risiko efek samping ekstrapiramidal (EPS) meningkat secara bermakna.',
    mechanism: 'Keduanya merupakan antagonis reseptor dopamin D2; efeknya pada blokade dopamin bersifat aditif.',
    advice: 'Pantau tanda EPS: kekakuan otot, tremor, akatisia, tardive dyskinesia. Kurangi dosis salah satu jika perlu.',
  },
  {
    drugs: ['risperidone', 'fluoxetine'],
    severity: 'moderate',
    title: 'Risperidon + Fluoksetin',
    description: 'Fluoksetin meningkatkan kadar risperidon dalam plasma, meningkatkan risiko efek samping.',
    mechanism: 'Fluoksetin menghambat CYP2D6 yang merupakan jalur utama metabolisme risperidon.',
    advice: 'Pertimbangkan pengurangan dosis risperidon. Pantau efek samping seperti sedasi, EPS, dan perpanjangan QT.',
  },
  {
    drugs: ['olanzapine', 'diazepam'],
    severity: 'moderate',
    title: 'Olanzapin + Diazepam',
    description: 'Kombinasi dapat menyebabkan hipotensi ortostatik berat dan depresi pernapasan.',
    mechanism: 'Efek antikolinergik dan depresi SSP olanzapin diperkuat oleh benzodiazepin.',
    advice: 'Hindari pemberian injeksi intramuskular keduanya bersamaan. Monitor tekanan darah dan frekuensi napas.',
  },
  {
    drugs: ['clozapine', 'diazepam'],
    severity: 'major',
    title: 'Klozapin + Diazepam',
    description: 'Dilaporkan kasus kolaps kardiorespiratorik fatal pada kombinasi klozapin intramuskular dengan benzodiazepin.',
    mechanism: 'Klozapin memiliki efek antikolinergik, antihistamin, dan alfa-bloker yang sinergis dengan depresi SSP benzodiazepin.',
    advice: 'Hindari kombinasi benzodiazepin intravena/intramuskular dengan klozapin. Jika perlu, awasi ketat di ICU.',
  },
  {
    drugs: ['quetiapine', 'tramadol'],
    severity: 'moderate',
    title: 'Quetiapin + Tramadol',
    description: 'Peningkatan risiko kejang dan perpanjangan QT pada kombinasi ini.',
    mechanism: 'Quetiapin memperpanjang QT; tramadol menurunkan ambang kejang dan juga memiliki efek serotonergik.',
    advice: 'Hindari jika memungkinkan. Lakukan monitoring EKG. Pertimbangkan alternatif analgesik yang lebih aman.',
  },
  {
    drugs: ['sertraline', 'tramadol'],
    severity: 'major',
    title: 'Sertralin + Tramadol',
    description: 'Risiko sindrom serotonin yang mengancam jiwa: agitasi, hipertermia, kekakuan otot, dan kejang.',
    mechanism: 'Sertralin menghambat reuptake serotonin; tramadol juga memiliki efek serotonergik sinergistik.',
    advice: 'Hindari kombinasi. Gunakan analgesik non-serotonergik (parasetamol, NSAID) sebagai pengganti.',
  },
  {
    drugs: ['fluoxetine', 'tramadol'],
    severity: 'major',
    title: 'Fluoksetin + Tramadol',
    description: 'Risiko sindrom serotonin tinggi; fluoksetin juga menghambat konversi tramadol ke bentuk aktifnya.',
    mechanism: 'Fluoksetin menghambat CYP2D6 (aktivasi tramadol) dan meningkatkan kadar serotonin secara bersamaan.',
    advice: 'Hindari kombinasi. Pertimbangkan analgesik opioid alternatif (morfin, oksikodona) atau NSAID.',
  },
  {
    drugs: ['sertraline', 'warfarin'],
    severity: 'moderate',
    title: 'Sertralin + Warfarin',
    description: 'SSRI dapat meningkatkan efek antikoagulan warfarin dan risiko perdarahan GI.',
    mechanism: 'SSRI menghambat agregasi trombosit yang dimediasi serotonin; beberapa SSRI juga menghambat CYP2C9.',
    advice: 'Monitor INR lebih sering saat memulai atau menghentikan SSRI. Waspada perdarahan GI.',
  },
  {
    drugs: ['amitriptyline', 'tramadol'],
    severity: 'major',
    title: 'Amitriptilin + Tramadol',
    description: 'Risiko sindrom serotonin dan kejang meningkat bermakna.',
    mechanism: 'Amitriptilin menghambat reuptake serotonin dan norepinefrin; tramadol juga memiliki efek serupa.',
    advice: 'Hindari kombinasi rutin. Jika digunakan bersama, mulai dosis sangat rendah dan monitor ketat.',
  },
  {
    drugs: ['amitriptyline', 'haloperidol'],
    severity: 'moderate',
    title: 'Amitriptilin + Haloperidol',
    description: 'Perpanjangan interval QT dan peningkatan risiko aritmia ventrikel.',
    mechanism: 'Keduanya memperpanjang interval QT melalui penghambatan kanal ion jantung yang berbeda.',
    advice: 'Monitor EKG secara berkala. Pertimbangkan obat antidepresan yang tidak memperpanjang QT.',
  },
  {
    drugs: ['phenytoin', 'carbamazepine'],
    severity: 'moderate',
    title: 'Fenitoin + Karbamazepin',
    description: 'Interaksi kompleks: karbamazepin dapat meningkatkan atau menurunkan kadar fenitoin.',
    mechanism: 'Karbamazepin menginduksi CYP2C19/CYP3A4 (menurunkan fenitoin), tapi fenitoin juga menginduksi metabolisme karbamazepin.',
    advice: 'Monitor kadar serum kedua obat secara berkala. Penyesuaian dosis individual diperlukan.',
  },
  {
    drugs: ['phenytoin', 'fluconazole'],
    severity: 'major',
    title: 'Fenitoin + Flukonazol',
    description: 'Flukonazol meningkatkan kadar fenitoin secara bermakna, berisiko toksisitas fenitoin.',
    mechanism: 'Flukonazol menghambat CYP2C9, enzim utama metabolisme fenitoin.',
    advice: 'Monitor kadar fenitoin serum dan tanda toksisitas (nistagmus, ataksia, disartria). Kurangi dosis fenitoin.',
  },
  {
    drugs: ['valproate', 'phenytoin'],
    severity: 'moderate',
    title: 'Asam Valproat + Fenitoin',
    description: 'Valproat menggeser fenitoin dari protein plasma dan menghambat metabolismenya.',
    mechanism: 'Valproat menghambat CYP2C9 dan bersaing dalam ikatan protein, meningkatkan fenitoin bebas.',
    advice: 'Monitor kadar fenitoin total dan bebas. Penyesuaian dosis diperlukan; monitor toksisitas fenitoin.',
  },
  {
    drugs: ['valproate', 'carbamazepine'],
    severity: 'moderate',
    title: 'Asam Valproat + Karbamazepin',
    description: 'Karbamazepin menurunkan kadar valproat, sementara valproat meningkatkan metabolit toksik karbamazepin.',
    mechanism: 'Karbamazepin menginduksi enzim yang memetabolisme valproat; valproat menghambat detoksifikasi epoksida karbamazepin.',
    advice: 'Monitor kadar serum keduanya. Waspada gejala toksisitas karbamazepin (pusing, diplopia, mual).',
  },
  {
    drugs: ['phenobarbital', 'valproate'],
    severity: 'moderate',
    title: 'Fenobarbital + Asam Valproat',
    description: 'Valproat meningkatkan kadar fenobarbital, menyebabkan sedasi berlebihan.',
    mechanism: 'Valproat menghambat metabolisme hepatik fenobarbital melalui penghambatan enzim oksidasi.',
    advice: 'Kurangi dosis fenobarbital 30–50% jika dikombinasi dengan valproat. Monitor kadar serum.',
  },
  {
    drugs: ['carbamazepine', 'erythromycin'],
    severity: 'major',
    title: 'Karbamazepin + Eritromisin',
    description: 'Eritromisin meningkatkan kadar karbamazepin secara drastis, berisiko toksisitas berat.',
    mechanism: 'Eritromisin menghambat CYP3A4 yang merupakan jalur utama metabolisme karbamazepin.',
    advice: 'Hindari kombinasi. Pilih antibiotik alternatif. Jika tidak dapat dihindari, monitor kadar karbamazepin ketat.',
  },
  {
    drugs: ['carbamazepine', 'warfarin'],
    severity: 'major',
    title: 'Karbamazepin + Warfarin',
    description: 'Karbamazepin menurunkan efek antikoagulan warfarin secara signifikan.',
    mechanism: 'Karbamazepin menginduksi CYP2C9 dan CYP3A4, mempercepat metabolisme warfarin sehingga kadarnya turun.',
    advice: 'Tingkatkan dosis warfarin dengan panduan INR. Monitor INR sangat ketat saat memulai/menghentikan karbamazepin.',
  },
  {
    drugs: ['lithium', 'furosemide'],
    severity: 'major',
    title: 'Lithium + Furosemid',
    description: 'Furosemid meningkatkan kadar lithium dalam darah, berisiko toksisitas lithium.',
    mechanism: 'Furosemid menyebabkan kehilangan natrium; ginjal mengkompensasi dengan meretensi lithium (kompetisi reabsorpsi).',
    advice: 'Monitor kadar lithium serum ketat. Pertahankan asupan natrium dan cairan. Kurangi dosis lithium jika perlu.',
  },
  {
    drugs: ['lithium', 'ibuprofen'],
    severity: 'major',
    title: 'Lithium + Ibuprofen',
    description: 'NSAID meningkatkan kadar lithium dengan risiko intoksikasi.',
    mechanism: 'Ibuprofen mengurangi ekskresi lithium ginjal melalui penghambatan prostaglandin renal.',
    advice: 'Hindari NSAID pada pasien lithium. Gunakan parasetamol. Monitor kadar lithium jika NSAID tidak dapat dihindari.',
  },
  {
    drugs: ['lithium', 'metronidazole'],
    severity: 'moderate',
    title: 'Lithium + Metronidazol',
    description: 'Metronidazol dapat meningkatkan kadar lithium dan berisiko toksisitas.',
    mechanism: 'Metronidazol mengurangi klirens ginjal lithium melalui mekanisme yang belum sepenuhnya diketahui.',
    advice: 'Monitor kadar lithium selama terapi metronidazol. Pertimbangkan alternatif antibiotik jika memungkinkan.',
  },
  {
    drugs: ['zolpidem', 'diazepam'],
    severity: 'moderate',
    title: 'Zolpidem + Diazepam',
    description: 'Kombinasi dua depresan SSP memperkuat sedasi dan risiko depresi pernapasan.',
    mechanism: 'Zolpidem dan benzodiazepin keduanya bekerja pada reseptor GABA-A; efeknya bersifat aditif.',
    advice: 'Hindari kombinasi rutin. Jika diperlukan untuk prosedur medis, monitor pernapasan ketat.',
  },
  {
    drugs: ['zolpidem', 'sertraline'],
    severity: 'minor',
    title: 'Zolpidem + Sertralin',
    description: 'Sertralin dapat meningkatkan kadar zolpidem dan memperkuat efek sedatif.',
    mechanism: 'Sertralin berpotensi menghambat metabolisme zolpidem melalui CYP3A4 dan CYP2C19.',
    advice: 'Pantau sedasi berlebih di pagi hari. Pertimbangkan pengurangan dosis zolpidem.',
  },

  // ══════════════════════════════════════════════
  // ANTIARITMIA / JANTUNG
  // ══════════════════════════════════════════════
  {
    drugs: ['digoxin', 'amiodarone'],
    severity: 'major',
    title: 'Digoksin + Amiodaron',
    description: 'Amiodaron meningkatkan kadar digoksin secara signifikan, menyebabkan toksisitas digoksin.',
    mechanism: 'Amiodaron menghambat P-glikoprotein dan CYP3A4 yang terlibat eliminasi digoksin.',
    advice: 'Kurangi dosis digoksin 30–50% saat memulai amiodaron. Monitor kadar digoksin serum dan EKG ketat.',
  },
  {
    drugs: ['digoxin', 'verapamil'],
    severity: 'major',
    title: 'Digoksin + Verapamil',
    description: 'Verapamil meningkatkan kadar digoksin dan memperlambat konduksi AV, risiko blok jantung.',
    mechanism: 'Verapamil menghambat P-glikoprotein dan renal secretion digoksin; kedua obat juga memperlambat nodus AV.',
    advice: 'Kurangi dosis digoksin 30–50%. Monitor kadar digoksin serum dan EKG untuk tanda blok AV.',
  },
  {
    drugs: ['digoxin', 'furosemide'],
    severity: 'moderate',
    title: 'Digoksin + Furosemid',
    description: 'Hipokalemia akibat furosemide meningkatkan toksisitas digoksin.',
    mechanism: 'Kalium rendah meningkatkan ikatan digoksin ke Na/K-ATPase jantung, memperkuat efek toksisnya.',
    advice: 'Monitor kadar kalium dan digoksin serum. Berikan suplementasi kalium. Monitor EKG.',
  },
  {
    drugs: ['amiodarone', 'simvastatin'],
    severity: 'moderate',
    title: 'Amiodaron + Simvastatin',
    description: 'Amiodaron meningkatkan kadar simvastatin dan berisiko miopati.',
    mechanism: 'Amiodaron menghambat CYP3A4 sehingga metabolisme simvastatin melambat.',
    advice: 'Batasi simvastatin ≤20 mg/hari. Pertimbangkan rosuvastatin/pravastatin yang lebih aman bersama amiodaron.',
  },
  {
    drugs: ['verapamil', 'metoprolol'],
    severity: 'major',
    title: 'Verapamil + Metoprolol',
    description: 'Kombinasi dapat menyebabkan bradikardia berat, blok AV, dan gagal jantung akut.',
    mechanism: 'Verapamil dan beta-bloker keduanya memperlambat nodus SA dan konduksi AV secara sinergistik.',
    advice: 'Hindari kombinasi intravena. Jika oral diperlukan, mulai dari dosis rendah dengan monitoring EKG ketat.',
  },
  {
    drugs: ['metoprolol', 'amlodipine'],
    severity: 'minor',
    title: 'Metoprolol + Amlodipine',
    description: 'Efek penurunan tekanan darah dan denyut jantung bersifat aditif.',
    mechanism: 'Beta-bloker dan calcium channel blocker bekerja sinergistik menurunkan afterload dan denyut jantung.',
    advice: 'Kombinasi ini sering digunakan secara terencana. Pantau tekanan darah dan denyut nadi secara rutin.',
  },
  {
    drugs: ['propranolol', 'verapamil'],
    severity: 'major',
    title: 'Propranolol + Verapamil',
    description: 'Bradikardia dan blok jantung berat dapat terjadi pada kombinasi ini.',
    mechanism: 'Efek kronotropik dan dromotropik negatif keduanya bersifat sinergistik kuat.',
    advice: 'Kontraindikasi relatif. Hindari kombinasi terutama secara intravena. Monitor EKG kontinu jika digunakan.',
  },

  // ══════════════════════════════════════════════
  // ANTIHIPERTENSI
  // ══════════════════════════════════════════════
  {
    drugs: ['furosemide', 'amlodipine'],
    severity: 'minor',
    title: 'Furosemid + Amlodipine',
    description: 'Diuretik dapat memperkuat efek vasodilatasi amlodipine sehingga tekanan darah turun berlebih.',
    mechanism: 'Pengurangan volume intravaskular oleh furosemide meningkatkan sensitivitas terhadap vasodilator.',
    advice: 'Pantau tekanan darah, terutama saat berdiri. Minum cukup cairan. Mulai dari dosis rendah.',
  },
  {
    drugs: ['captopril', 'spironolactone'],
    severity: 'moderate',
    title: 'Kaptopril + Spironolakton',
    description: 'Risiko hiperkalemia yang berbahaya akibat retensi kalium ganda.',
    mechanism: 'ACE inhibitor mengurangi aldosteron (retensi K+); spironolakton memblok aldosteron secara langsung.',
    advice: 'Monitor kadar kalium serum setiap 1–2 minggu, terutama pada pasien dengan gangguan ginjal.',
  },
  {
    drugs: ['lisinopril', 'ibuprofen'],
    severity: 'moderate',
    title: 'Lisinopril + Ibuprofen',
    description: 'NSAID menurunkan efek antihipertensi ACE inhibitor dan meningkatkan risiko gagal ginjal akut.',
    mechanism: 'Ibuprofen menghambat prostaglandin vasodilatator ginjal yang penting untuk perfusi ginjal.',
    advice: 'Hindari NSAID pada pasien hipertensi yang menggunakan ACE inhibitor. Monitor fungsi ginjal dan tekanan darah.',
  },
  {
    drugs: ['losartan', 'spironolactone'],
    severity: 'moderate',
    title: 'Losartan + Spironolakton',
    description: 'Kombinasi ARB dan diuretik hemat kalium menyebabkan hiperkalemia.',
    mechanism: 'Losartan mengurangi efek aldosteron; spironolakton memblokir aldosteron — efek retensi K+ aditif.',
    advice: 'Monitor kadar kalium serum secara berkala, terutama pada pasien lansia atau dengan PGK.',
  },
  {
    drugs: ['hydrochlorothiazide', 'lithium'],
    severity: 'major',
    title: 'Hidroklorotiazid + Lithium',
    description: 'Tiazid meningkatkan reabsorpsi lithium oleh ginjal, menyebabkan toksisitas lithium.',
    mechanism: 'Deplesi natrium oleh tiazid menyebabkan ginjal mereabsorpsi lebih banyak lithium sebagai kompensasi.',
    advice: 'Hindari kombinasi atau monitor kadar lithium ketat. Pertimbangkan diuretik loop sebagai alternatif.',
  },

  // ══════════════════════════════════════════════
  // ANTIBIOTIK INTERAKSI
  // ══════════════════════════════════════════════
  {
    drugs: ['ciprofloxacin', 'metformin'],
    severity: 'moderate',
    title: 'Siprofloksasin + Metformin',
    description: 'Siprofloksasin dapat menyebabkan fluktuasi gula darah yang tidak terduga pada pasien diabetes.',
    mechanism: 'Fluorokuinolon mempengaruhi sekresi insulin pankreas, menyebabkan hipoglikemia atau hiperglikemia.',
    advice: 'Monitor glukosa darah lebih sering selama terapi. Pertimbangkan antibiotik alternatif jika memungkinkan.',
  },
  {
    drugs: ['ciprofloxacin', 'theophylline'],
    severity: 'major',
    title: 'Siprofloksasin + Teofilin',
    description: 'Siprofloksasin meningkatkan kadar teofilin secara dramatis, berisiko toksisitas teofilin (seizure, aritmia).',
    mechanism: 'Siprofloksasin menghambat CYP1A2, enzim utama yang memetabolisme teofilin.',
    advice: 'Kurangi dosis teofilin 50% dan monitor kadar serum ketat. Pertimbangkan antibiotik alternatif.',
  },
  {
    drugs: ['levofloxacin', 'amiodarone'],
    severity: 'major',
    title: 'Levofloksasin + Amiodaron',
    description: 'Risiko perpanjangan QT dan Torsades de Pointes sangat tinggi.',
    mechanism: 'Keduanya memperpanjang interval QT melalui penghambatan kanal kalium jantung secara aditif.',
    advice: 'Hindari kombinasi. Gunakan antibiotik alternatif yang tidak memperpanjang QT.',
  },
  {
    drugs: ['azithromycin', 'amiodarone'],
    severity: 'major',
    title: 'Azitromisin + Amiodaron',
    description: 'Kombinasi memperpanjang interval QT secara signifikan dengan risiko aritmia fatal.',
    mechanism: 'Azitromisin menghambat kanal hERG (IKr); amiodaron juga memiliki efek serupa — bersifat aditif.',
    advice: 'Hindari kombinasi. Pilih antibiotik yang tidak memperpanjang QT (amoksisilin, doksisiklin).',
  },
  {
    drugs: ['clarithromycin', 'amiodarone'],
    severity: 'major',
    title: 'Klaritromisin + Amiodaron',
    description: 'Risiko aritmia ventrikel fatal akibat perpanjangan QT aditif.',
    mechanism: 'Klaritromisin menghambat metabolisme amiodaron (CYP3A4) dan keduanya memperpanjang QT.',
    advice: 'Kontraindikasi kombinasi. Pilih antibiotik non-makrolid seperti amoksisilin atau doksisiklin.',
  },
  {
    drugs: ['metronidazole', 'warfarin'],
    severity: 'major',
    title: 'Metronidazol + Warfarin',
    description: 'Metronidazol meningkatkan kadar warfarin secara signifikan.',
    mechanism: 'Metronidazol menghambat CYP2C9 yang memetabolisme S-warfarin (bentuk aktif).',
    advice: 'Monitor INR ketat selama dan 1 minggu setelah terapi metronidazol. Kurangi dosis warfarin jika perlu.',
  },
  {
    drugs: ['cotrimoxazole', 'metformin'],
    severity: 'moderate',
    title: 'Kotrimoksazol + Metformin',
    description: 'Kotrimoksazol meningkatkan kadar metformin dan dapat mencetuskan hipoglikemia.',
    mechanism: 'Trimetoprim menghambat sekresi tubular metformin melalui transporter OCT2, meningkatkan kadar metformin.',
    advice: 'Monitor glukosa darah lebih sering. Pertimbangkan penyesuaian dosis metformin.',
  },
  {
    drugs: ['doxycycline', 'warfarin'],
    severity: 'moderate',
    title: 'Doksisiklin + Warfarin',
    description: 'Doksisiklin dapat meningkatkan efek antikoagulan warfarin.',
    mechanism: 'Antibiotik mengurangi flora usus penghasil vitamin K, meningkatkan kadar protrombin.',
    advice: 'Monitor INR lebih sering selama dan setelah terapi doksisiklin.',
  },
  {
    drugs: ['ceftriaxone', 'warfarin'],
    severity: 'moderate',
    title: 'Seftriakson + Warfarin',
    description: 'Sefalosporin dapat meningkatkan efek antikoagulan warfarin.',
    mechanism: 'Perubahan flora usus dan penghambatan metabolisme vitamin K berkontribusi pada peningkatan INR.',
    advice: 'Monitor INR selama terapi. Siapkan penyesuaian dosis warfarin jika diperlukan.',
  },
  {
    drugs: ['clindamycin', 'metronidazole'],
    severity: 'minor',
    title: 'Klindamisin + Metronidazol',
    description: 'Kombinasi antibiotik ini umumnya digunakan untuk infeksi anaerob; risiko toksisitas GI meningkat.',
    mechanism: 'Keduanya aktif terhadap bakteri anaerob; kombinasi tidak memberikan keuntungan farmakologis tambahan.',
    advice: 'Umumnya pilih salah satu untuk infeksi anaerob. Monitor efek samping GI.',
  },

  // ══════════════════════════════════════════════
  // ANTIDIABETIK
  // ══════════════════════════════════════════════
  {
    drugs: ['metformin', 'furosemide'],
    severity: 'moderate',
    title: 'Metformin + Furosemid',
    description: 'Furosemide dapat meningkatkan kadar metformin dan memperbesar risiko asidosis laktat.',
    mechanism: 'Furosemide mengurangi ekskresi ginjal metformin; juga dapat menyebabkan dehidrasi yang memperburuk fungsi ginjal.',
    advice: 'Monitor fungsi ginjal (kreatinin/eGFR) secara berkala. Pertimbangkan penyesuaian dosis metformin.',
  },
  {
    drugs: ['glibenclamide', 'fluconazole'],
    severity: 'major',
    title: 'Glibenklamid + Flukonazol',
    description: 'Flukonazol meningkatkan kadar glibenklamid secara signifikan, menyebabkan hipoglikemia berat.',
    mechanism: 'Flukonazol menghambat CYP2C9, enzim utama metabolisme glibenklamid.',
    advice: 'Hindari kombinasi. Gunakan antijamur alternatif atau ubah ke metformin selama terapi flukonazol.',
  },
  {
    drugs: ['glibenclamide', 'ciprofloxacin'],
    severity: 'moderate',
    title: 'Glibenklamid + Siprofloksasin',
    description: 'Fluorokuinolon dapat menyebabkan hipoglikemia berat pada pasien sulfonilurea.',
    mechanism: 'Siprofloksasin merangsang sekresi insulin dari pankreas, bersinergi dengan sulfonilurea.',
    advice: 'Monitor glukosa darah sangat ketat. Siapkan penanganan hipoglikemia.',
  },
  {
    drugs: ['insulin', 'propranolol'],
    severity: 'moderate',
    title: 'Insulin + Propranolol',
    description: 'Propranolol dapat menyembunyikan gejala hipoglikemia dan memperpanjang durasi hipoglikemia.',
    mechanism: 'Beta-bloker menghambat respon simpatis terhadap hipoglikemia (takikardia, tremor) kecuali berkeringat.',
    advice: 'Gunakan beta-bloker kardioselektif (bisoprolol, metoprolol) jika diperlukan. Edukasi pasien memantau gula darah.',
  },

  // ══════════════════════════════════════════════
  // ANALGESIK
  // ══════════════════════════════════════════════
  {
    drugs: ['aspirin', 'ibuprofen'],
    severity: 'moderate',
    title: 'Aspirin + Ibuprofen',
    description: 'Ibuprofen dapat memblok efek kardioprotektif aspirin dosis rendah.',
    mechanism: 'Ibuprofen bersaing dengan aspirin di situs COX-1 trombosit secara kompetitif reversibel.',
    advice: 'Jika keduanya diperlukan, minum aspirin 30 menit sebelum ibuprofen. Cari alternatif analgesik lain.',
  },
  {
    drugs: ['morphine', 'tramadol'],
    severity: 'major',
    title: 'Morfin + Tramadol',
    description: 'Kombinasi dua opioid meningkatkan risiko depresi pernapasan dan overdosis.',
    mechanism: 'Efek agonis opioid bersifat aditif pada reseptor mu-opioid di pusat pernapasan.',
    advice: 'Hindari kombinasi rutin. Jika diperlukan eskalasi analgesia, tingkatkan dosis morfin dengan titrasi ketat.',
  },
  {
    drugs: ['codeine', 'diazepam'],
    severity: 'major',
    title: 'Kodein + Diazepam',
    description: 'Depresi pernapasan dan sedasi berat akibat kombinasi opioid dan benzodiazepin.',
    mechanism: 'Kodein (opioid) dan diazepam (benzodiazepin) keduanya menekan pusat pernapasan di batang otak.',
    advice: 'Hindari kombinasi. Pertimbangkan analgesik non-opioid atau NSAID sebagai alternatif.',
  },
  {
    drugs: ['ketorolac', 'warfarin'],
    severity: 'major',
    title: 'Ketorolak + Warfarin',
    description: 'Ketorolak (NSAID parenteral) meningkatkan risiko perdarahan secara dramatis pada pasien warfarin.',
    mechanism: 'Penghambatan COX-1 oleh ketorolak mengurangi tromboksan A2 dan agregasi trombosit.',
    advice: 'Kontraindikasi relatif. Hindari ketorolak pada pasien antikoagulan. Gunakan opioid dosis rendah untuk nyeri akut.',
  },

  // ══════════════════════════════════════════════
  // SALURAN CERNA
  // ══════════════════════════════════════════════
  {
    drugs: ['omeprazole', 'clopidogrel'],
    severity: 'moderate',
    title: 'Omeprazole + Klopidogrel',
    description: 'Omeprazole mengurangi aktivasi metabolik klopidogrel sehingga efek antiplatelet berkurang.',
    mechanism: 'Penghambatan CYP2C19 oleh omeprazole mencegah konversi klopidogrel ke bentuk aktifnya.',
    advice: 'Pertimbangkan penggantian ke pantoprazole yang mempunyai interaksi CYP2C19 lebih kecil.',
  },
  {
    drugs: ['metoclopramide', 'haloperidol'],
    severity: 'moderate',
    title: 'Metoklopramid + Haloperidol',
    description: 'Risiko efek samping ekstrapiramidal meningkat pada kombinasi dua antagonis dopamin.',
    mechanism: 'Penghambatan dopamin D2 yang aditif di striatum dan jalur nigrostriatal.',
    advice: 'Hindari kombinasi jangka panjang. Pantau tanda EPS: distonia akut, akatisia, parkinsonisme.',
  },
  {
    drugs: ['domperidone', 'clarithromycin'],
    severity: 'major',
    title: 'Domperidon + Klaritromisin',
    description: 'Klaritromisin meningkatkan kadar domperidon secara signifikan, berisiko perpanjangan QT.',
    mechanism: 'Klaritromisin menghambat CYP3A4 (metabolisme domperidon) dan keduanya memperpanjang QT.',
    advice: 'Kontraindikasi kombinasi. Pilih alternatif antiemetic atau antibiotik non-makrolid.',
  },
  {
    drugs: ['ondansetron', 'amiodarone'],
    severity: 'major',
    title: 'Ondansetron + Amiodaron',
    description: 'Risiko perpanjangan QT dan aritmia fatal pada kombinasi ini.',
    mechanism: 'Keduanya menghambat kanal kalium IKr jantung secara aditif.',
    advice: 'Hindari kombinasi. Gunakan antiemetic alternatif (metoklopramid) dengan tetap waspada interaksi lain.',
  },

  // ══════════════════════════════════════════════
  // LAIN-LAIN
  // ══════════════════════════════════════════════
  {
    drugs: ['theophylline', 'ciprofloxacin'],
    severity: 'major',
    title: 'Teofilin + Siprofloksasin',
    description: 'Siprofloksasin meningkatkan kadar teofilin secara drastis, berisiko toksisitas berat.',
    mechanism: 'Siprofloksasin menghambat CYP1A2, enzim utama yang memetabolisme teofilin.',
    advice: 'Kurangi dosis teofilin 50% dan monitor kadar serum ketat. Pilih antibiotik yang tidak menghambat CYP1A2.',
  },
  {
    drugs: ['allopurinol', 'amoxicillin'],
    severity: 'moderate',
    title: 'Alopurinol + Amoksisilin',
    description: 'Kombinasi meningkatkan insiden ruam kulit secara bermakna dibanding masing-masing obat.',
    mechanism: 'Alopurinol meningkatkan risiko reaksi hipersensitivitas terhadap amoksisilin melalui mekanisme imunologis.',
    advice: 'Pantau reaksi kulit. Pertimbangkan antibiotik alternatif pada pasien yang menggunakan alopurinol.',
  },
  {
    drugs: ['colchicine', 'clarithromycin'],
    severity: 'major',
    title: 'Kolkisin + Klaritromisin',
    description: 'Klaritromisin meningkatkan kadar kolkisin secara dramatis, berisiko toksisitas fatal.',
    mechanism: 'Klaritromisin menghambat CYP3A4 dan P-glikoprotein yang keduanya berperan dalam eliminasi kolkisin.',
    advice: 'Kontraindikasi pada pasien gagal ginjal/hati. Kurangi dosis kolkisin 50% dan pantau tanda toksisitas.',
  },
  {
    drugs: ['levothyroxine', 'omeprazole'],
    severity: 'minor',
    title: 'Levotiroksin + Omeprazole',
    description: 'Omeprazole dapat mengurangi absorpsi levotiroksin.',
    mechanism: 'Peningkatan pH lambung oleh PPI mengurangi disolusi dan absorpsi levotiroksin.',
    advice: 'Minum levotiroksin 30–60 menit sebelum omeprazole atau obat lain. Monitor kadar TSH secara berkala.',
  },
  {
    drugs: ['prednisolone', 'ibuprofen'],
    severity: 'moderate',
    title: 'Prednisolon + Ibuprofen',
    description: 'Kombinasi kortikosteroid dan NSAID meningkatkan risiko ulkus peptikum dan perdarahan GI.',
    mechanism: 'Kortikosteroid mengurangi sekresi mucus dan prostaglandin protektif; NSAID menghambat COX-1.',
    advice: 'Hindari kombinasi jika memungkinkan. Jika diperlukan, tambahkan PPI (omeprazole/pantoprazole) sebagai proteksi lambung.',
  },
  {
    drugs: ['dexamethasone', 'insulin'],
    severity: 'moderate',
    title: 'Deksametason + Insulin',
    description: 'Kortikosteroid menyebabkan hiperglikemia yang melawan efek insulin.',
    mechanism: 'Deksametason meningkatkan glukoneogenesis hepatik dan resistensi insulin perifer.',
    advice: 'Monitor glukosa darah lebih sering. Dosis insulin mungkin perlu ditingkatkan selama terapi kortikosteroid.',
  },
  {
    drugs: ['chloroquine', 'amiodarone'],
    severity: 'major',
    title: 'Klorokuin + Amiodaron',
    description: 'Perpanjangan QT aditif dengan risiko aritmia ventrikel dan Torsades de Pointes.',
    mechanism: 'Klorokuin dan amiodaron keduanya menghambat kanal kalium jantung (IKr).',
    advice: 'Hindari kombinasi. Monitoring EKG kontinu jika kombinasi tidak dapat dihindari dalam kondisi darurat.',
  },
];

/**
 * Dose database for the weight-based dose calculator.
 * Fields:
 *   id, name, concentrations (available formulations),
 *   child/adult dose rules in mg/kg/day,
 *   maxDailyDose (mg), frequency (times/day), note
 */
const DOSE_DB = [

  // ── Analgesik / Antipiretik ──
  {
    id: 'paracetamol',
    name: 'Parasetamol (Asetaminofen)',
    child:  { dosePerKgPerDay: 60,  frequency: 4, unit: 'mg' },
    adult:  { fixedDosePerDay: 4000, frequency: 4, unit: 'mg' },
    maxDailyDose: 4000,
    concentration: 250,
    concentrationUnit: 'mg/5ml',
    note: 'Dosis anak: 10–15 mg/kg/dosis tiap 4–6 jam. Jangan melebihi 75 mg/kg/hari atau 4000 mg/hari pada dewasa.',
  },
  {
    id: 'ibuprofen',
    name: 'Ibuprofen',
    child:  { dosePerKgPerDay: 30,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 1200, frequency: 3, unit: 'mg' },
    maxDailyDose: 2400,
    concentration: 100,
    concentrationUnit: 'mg/5ml',
    note: 'Tidak direkomendasikan pada anak <6 bulan. Diberikan bersama makanan. Hentikan jika nyeri lambung.',
  },
  {
    id: 'naproxen',
    name: 'Naproksen',
    child:  { dosePerKgPerDay: 10,  frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 500,  frequency: 2, unit: 'mg' },
    maxDailyDose: 1000,
    concentration: null,
    concentrationUnit: 'tablet 250mg',
    note: 'Tidak direkomendasikan untuk anak <2 tahun. Harus diminum bersama makanan atau susu.',
  },
  {
    id: 'tramadol',
    name: 'Tramadol',
    child:  { dosePerKgPerDay: 4,   frequency: 4, unit: 'mg' },
    adult:  { fixedDosePerDay: 400,  frequency: 4, unit: 'mg' },
    maxDailyDose: 400,
    concentration: null,
    concentrationUnit: 'kapsul 50mg',
    note: 'Tidak untuk anak <12 tahun. Risiko ketergantungan; jangan hentikan mendadak setelah penggunaan lama.',
  },

  // ── Antibiotik ──
  {
    id: 'amoxicillin',
    name: 'Amoksisilin',
    child:  { dosePerKgPerDay: 40,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 1500, frequency: 3, unit: 'mg' },
    maxDailyDose: 3000,
    concentration: 125,
    concentrationUnit: 'mg/5ml',
    note: 'Lanjutkan hingga 5–10 hari meski gejala membaik untuk mencegah resistensi.',
  },
  {
    id: 'amoxclav',
    name: 'Amoksisilin-Klavulanat',
    child:  { dosePerKgPerDay: 40,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 1500, frequency: 3, unit: 'mg' },
    maxDailyDose: 3000,
    concentration: 156.25,
    concentrationUnit: 'mg/5ml',
    note: 'Berikan pada awal makan untuk mengurangi gangguan GI. Dosis berbasis komponen amoksisilin.',
  },
  {
    id: 'ciprofloxacin',
    name: 'Siprofloksasin',
    child:  { dosePerKgPerDay: 20,  frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 1000, frequency: 2, unit: 'mg' },
    maxDailyDose: 1500,
    concentration: null,
    concentrationUnit: 'tablet 500mg',
    note: 'Hindari pada anak <18 tahun kecuali tidak ada alternatif. Minum banyak air. Hindari antasid.',
  },
  {
    id: 'azithromycin',
    name: 'Azitromisin',
    child:  { dosePerKgPerDay: 10,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 500,  frequency: 1, unit: 'mg' },
    maxDailyDose: 500,
    concentration: 200,
    concentrationUnit: 'mg/5ml',
    note: 'Dosis anak: 10 mg/kg/hari selama 3 hari atau 10 mg/kg hari pertama, lanjut 5 mg/kg hari 2–5.',
  },
  {
    id: 'clarithromycin',
    name: 'Klaritromisin',
    child:  { dosePerKgPerDay: 15,  frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 500,  frequency: 2, unit: 'mg' },
    maxDailyDose: 1000,
    concentration: 125,
    concentrationUnit: 'mg/5ml',
    note: 'Dapat dikonsumsi dengan atau tanpa makanan. Jangan hancurkan tablet extended-release.',
  },
  {
    id: 'doxycycline',
    name: 'Doksisiklin',
    child:  { dosePerKgPerDay: 4,   frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 200,  frequency: 2, unit: 'mg' },
    maxDailyDose: 200,
    concentration: null,
    concentrationUnit: 'kapsul 100mg',
    note: 'Tidak untuk anak <8 tahun (risiko perubahan warna gigi). Minum dengan segelas penuh air, jangan langsung berbaring.',
  },
  {
    id: 'metronidazole',
    name: 'Metronidazol',
    child:  { dosePerKgPerDay: 30,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 1500, frequency: 3, unit: 'mg' },
    maxDailyDose: 2000,
    concentration: 200,
    concentrationUnit: 'mg/5ml',
    note: 'Hindari alkohol selama dan 48 jam setelah pengobatan. Dapat menyebabkan rasa logam di mulut.',
  },
  {
    id: 'cefixime',
    name: 'Sefiksim',
    child:  { dosePerKgPerDay: 8,   frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 400,  frequency: 1, unit: 'mg' },
    maxDailyDose: 400,
    concentration: 100,
    concentrationUnit: 'mg/5ml',
    note: 'Dapat dikonsumsi dengan atau tanpa makanan. Durasi terapi biasanya 7–14 hari.',
  },
  {
    id: 'clindamycin',
    name: 'Klindamisin',
    child:  { dosePerKgPerDay: 20,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 900,  frequency: 3, unit: 'mg' },
    maxDailyDose: 1800,
    concentration: 75,
    concentrationUnit: 'mg/5ml',
    note: 'Pantau diare selama dan setelah terapi (risiko C. difficile). Minum dengan segelas penuh air.',
  },
  {
    id: 'cotrimoxazole',
    name: 'Kotrimoksazol (TMP-SMX)',
    child:  { dosePerKgPerDay: 8,   frequency: 2, unit: 'mg (TMP)' },
    adult:  { fixedDosePerDay: 320,  frequency: 2, unit: 'mg (TMP)' },
    maxDailyDose: 640,
    concentration: 40,
    concentrationUnit: 'mg TMP/5ml',
    note: 'Dosis berbasis komponen Trimetoprim (TMP). Minum banyak cairan untuk mencegah kristaluria.',
  },

  // ── Antijamur ──
  {
    id: 'fluconazole',
    name: 'Flukonazol',
    child:  { dosePerKgPerDay: 6,   frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 200,  frequency: 1, unit: 'mg' },
    maxDailyDose: 400,
    concentration: 50,
    concentrationUnit: 'mg/5ml',
    note: 'Dosis loading hari pertama dapat dua kali lipat. Monitor fungsi hati pada penggunaan jangka panjang.',
  },

  // ── Antivirus ──
  {
    id: 'acyclovir',
    name: 'Asiklovir',
    child:  { dosePerKgPerDay: 80,  frequency: 4, unit: 'mg' },
    adult:  { fixedDosePerDay: 4000, frequency: 5, unit: 'mg' },
    maxDailyDose: 4000,
    concentration: 200,
    concentrationUnit: 'mg/5ml',
    note: 'Minum banyak air untuk mencegah kristaluria ginjal. Mulai terapi secepat mungkin setelah gejala muncul.',
  },
  {
    id: 'oseltamivir',
    name: 'Oseltamivir (Tamiflu)',
    child:  { dosePerKgPerDay: 3,   frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 150,  frequency: 2, unit: 'mg' },
    maxDailyDose: 150,
    concentration: 12,
    concentrationUnit: 'mg/ml',
    note: 'Mulai dalam 48 jam dari onset gejala. Durasi 5 hari. Dapat diminum dengan makanan untuk mengurangi mual.',
  },

  // ── Antihistamin / Pernapasan ──
  {
    id: 'cetirizine',
    name: 'Setirizin',
    child:  { dosePerKgPerDay: 0.25, frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 10,   frequency: 1, unit: 'mg' },
    maxDailyDose: 10,
    concentration: 5,
    concentrationUnit: 'mg/5ml',
    note: 'Dosis anak 2–6 thn: 5 mg/hari (1 sdt); >6 thn: 10 mg/hari. Dapat menyebabkan kantuk ringan.',
  },
  {
    id: 'loratadine',
    name: 'Loratadin',
    child:  { dosePerKgPerDay: 0.2,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 10,   frequency: 1, unit: 'mg' },
    maxDailyDose: 10,
    concentration: 5,
    concentrationUnit: 'mg/5ml',
    note: 'Non-sedating antihistamin. Aman dikonsumsi pagi hari. Tidak mempengaruhi kemampuan mengemudi.',
  },
  {
    id: 'diphenhydramine',
    name: 'Difenhidramin',
    child:  { dosePerKgPerDay: 5,   frequency: 4, unit: 'mg' },
    adult:  { fixedDosePerDay: 100,  frequency: 4, unit: 'mg' },
    maxDailyDose: 150,
    concentration: 12.5,
    concentrationUnit: 'mg/5ml',
    note: 'Menyebabkan kantuk signifikan. Hindari mengemudi. Tidak untuk anak <2 tahun.',
  },
  {
    id: 'salbutamol',
    name: 'Salbutamol (Bronkodilator)',
    child:  { dosePerKgPerDay: 0.3,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 12,   frequency: 4, unit: 'mg' },
    maxDailyDose: 32,
    concentration: 2,
    concentrationUnit: 'mg/5ml',
    note: 'Utamakan inhaler MDI. Sirup untuk anak yang tidak dapat menggunakan inhaler. Pantau denyut jantung.',
  },
  {
    id: 'theophylline',
    name: 'Teofilin',
    child:  { dosePerKgPerDay: 16,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 800,  frequency: 2, unit: 'mg' },
    maxDailyDose: 900,
    concentration: null,
    concentrationUnit: 'tablet 130mg',
    note: 'Indeks terapeutik sempit; monitor kadar serum (10–20 mcg/ml). Hindari teh, kopi, dan merokok.',
  },

  // ── Kortikosteroid ──
  {
    id: 'prednisolone',
    name: 'Prednisolon',
    child:  { dosePerKgPerDay: 1,   frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 40,   frequency: 1, unit: 'mg' },
    maxDailyDose: 80,
    concentration: 5,
    concentrationUnit: 'mg/5ml',
    note: 'Kurangi dosis secara bertahap (tapering) jika penggunaan >1 minggu. Minum pagi hari bersama makanan.',
  },
  {
    id: 'dexamethasone',
    name: 'Deksametason',
    child:  { dosePerKgPerDay: 0.6,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 8,    frequency: 1, unit: 'mg' },
    maxDailyDose: 16,
    concentration: 0.5,
    concentrationUnit: 'mg/5ml',
    note: 'Potensi 7x lebih kuat dari prednisolon. Lakukan tapering pada penggunaan jangka panjang.',
  },
  {
    id: 'methylprednisolone',
    name: 'Metilprednisolon',
    child:  { dosePerKgPerDay: 1,   frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 32,   frequency: 2, unit: 'mg' },
    maxDailyDose: 64,
    concentration: null,
    concentrationUnit: 'tablet 4mg',
    note: 'Untuk antiinflamasi/imunosupresif. Lakukan tapering bertahap. Monitor gula darah dan tekanan darah.',
  },

  // ── SSP / Psikiatri ──
  {
    id: 'diazepam',
    name: 'Diazepam',
    child:  { dosePerKgPerDay: 0.3,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 10,   frequency: 2, unit: 'mg' },
    maxDailyDose: 40,
    concentration: 2,
    concentrationUnit: 'mg/5ml',
    note: 'Obat keras; risiko ketergantungan. Gunakan dosis efektif terendah dan durasi sesingkat mungkin.',
  },
  {
    id: 'alprazolam',
    name: 'Alprazolam',
    child:  { dosePerKgPerDay: 0.02, frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 1.5,  frequency: 3, unit: 'mg' },
    maxDailyDose: 4,
    concentration: null,
    concentrationUnit: 'tablet 0.25mg',
    note: 'Obat keras; risiko ketergantungan tinggi. Jangan hentikan mendadak. Penggunaan jangka pendek.',
  },
  {
    id: 'lorazepam',
    name: 'Lorazepam',
    child:  { dosePerKgPerDay: 0.05, frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 2,    frequency: 2, unit: 'mg' },
    maxDailyDose: 10,
    concentration: null,
    concentrationUnit: 'tablet 0.5mg',
    note: 'Pilihan pada lansia karena tidak ada metabolit aktif. Pantau fungsi pernapasan.',
  },
  {
    id: 'haloperidol',
    name: 'Haloperidol',
    child:  { dosePerKgPerDay: 0.05, frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 5,    frequency: 2, unit: 'mg' },
    maxDailyDose: 20,
    concentration: 2,
    concentrationUnit: 'mg/ml tetes',
    note: 'Pantau tanda EPS (gerakan tak terkontrol, kekakuan). Mulai dari dosis terendah. Monitor EKG sebelum terapi.',
  },
  {
    id: 'risperidone',
    name: 'Risperidon',
    child:  { dosePerKgPerDay: 0.05, frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 4,    frequency: 2, unit: 'mg' },
    maxDailyDose: 16,
    concentration: 1,
    concentrationUnit: 'mg/ml larutan',
    note: 'Mulai 0.5 mg/hari pada lansia. Pantau berat badan dan glukosa darah. Monitor EKG (QT interval).',
  },
  {
    id: 'olanzapine',
    name: 'Olanzapin',
    child:  { dosePerKgPerDay: 0.1,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 10,   frequency: 1, unit: 'mg' },
    maxDailyDose: 20,
    concentration: null,
    concentrationUnit: 'tablet 5mg',
    note: 'Pantau berat badan, glukosa, dan lipid secara berkala. Risiko sindrom metabolik tinggi.',
  },
  {
    id: 'quetiapine',
    name: 'Quetiapin',
    child:  { dosePerKgPerDay: 1,    frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 300,  frequency: 2, unit: 'mg' },
    maxDailyDose: 750,
    concentration: null,
    concentrationUnit: 'tablet 25mg',
    note: 'Titrasi bertahap diperlukan. Dapat menyebabkan sedasi dan hipotensi ortostatik, terutama di awal terapi.',
  },
  {
    id: 'sertraline',
    name: 'Sertralin',
    child:  { dosePerKgPerDay: 1,    frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 50,   frequency: 1, unit: 'mg' },
    maxDailyDose: 200,
    concentration: 20,
    concentrationUnit: 'mg/ml larutan',
    note: 'Mulai 25 mg/hari, tingkatkan bertahap. Efek penuh terlihat 4–6 minggu. Jangan hentikan mendadak.',
  },
  {
    id: 'fluoxetine',
    name: 'Fluoksetin',
    child:  { dosePerKgPerDay: 0.5,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 20,   frequency: 1, unit: 'mg' },
    maxDailyDose: 80,
    concentration: null,
    concentrationUnit: 'kapsul 10mg',
    note: 'Half-life panjang (1–6 hari), tidak memerlukan tapering ketat. Minum pagi hari untuk menghindari insomnia.',
  },
  {
    id: 'amitriptyline',
    name: 'Amitriptilin',
    child:  { dosePerKgPerDay: 1,    frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 75,   frequency: 1, unit: 'mg' },
    maxDailyDose: 150,
    concentration: null,
    concentrationUnit: 'tablet 25mg',
    note: 'Minum malam hari karena efek sedatif. Monitor EKG sebelum memulai terapi. Hindari pada lansia (Beers criteria).',
  },
  {
    id: 'phenobarbital',
    name: 'Fenobarbital',
    child:  { dosePerKgPerDay: 5,    frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 120,  frequency: 2, unit: 'mg' },
    maxDailyDose: 200,
    concentration: 15,
    concentrationUnit: 'mg/5ml',
    note: 'Monitor kadar serum (15–40 mcg/ml). Jangan hentikan mendadak (risiko status epileptikus).',
  },
  {
    id: 'phenytoin',
    name: 'Fenitoin',
    child:  { dosePerKgPerDay: 5,    frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 300,  frequency: 1, unit: 'mg' },
    maxDailyDose: 600,
    concentration: 25,
    concentrationUnit: 'mg/5ml',
    note: 'Monitor kadar serum (10–20 mcg/ml). Indeks terapeutik sempit. Interaksi obat sangat banyak.',
  },
  {
    id: 'valproate',
    name: 'Asam Valproat',
    child:  { dosePerKgPerDay: 20,   frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 1000, frequency: 2, unit: 'mg' },
    maxDailyDose: 2500,
    concentration: 250,
    concentrationUnit: 'mg/5ml',
    note: 'Monitor fungsi hati dan trombosit. Kontraindikasi absolut pada kehamilan (risiko teratogenik tinggi).',
  },
  {
    id: 'carbamazepine',
    name: 'Karbamazepin',
    child:  { dosePerKgPerDay: 10,   frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 400,  frequency: 2, unit: 'mg' },
    maxDailyDose: 1200,
    concentration: 100,
    concentrationUnit: 'mg/5ml',
    note: 'Mulai dosis rendah dan titrasi perlahan. Cek status HLA-B*1502 sebelum pemberian (risiko SJS pada Asia).',
  },
  {
    id: 'clonazepam',
    name: 'Klonazepam',
    child:  { dosePerKgPerDay: 0.05, frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 1,    frequency: 2, unit: 'mg' },
    maxDailyDose: 20,
    concentration: null,
    concentrationUnit: 'tablet 0.5mg',
    note: 'Risiko ketergantungan. Jangan hentikan mendadak. Titrasi naik/turun perlahan selama beberapa minggu.',
  },
  {
    id: 'zolpidem',
    name: 'Zolpidem',
    child:  { dosePerKgPerDay: 0.1,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 10,   frequency: 1, unit: 'mg' },
    maxDailyDose: 10,
    concentration: null,
    concentrationUnit: 'tablet 5mg',
    note: 'Hanya untuk insomnia jangka pendek (maks 2–4 minggu). Minum tepat sebelum tidur. Risiko sleep-walking.',
  },

  // ── Kardiovaskular ──
  {
    id: 'amlodipine',
    name: 'Amlodipine',
    child:  { dosePerKgPerDay: 0.1,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 5,    frequency: 1, unit: 'mg' },
    maxDailyDose: 10,
    concentration: null,
    concentrationUnit: 'tablet 5mg',
    note: 'Minum di waktu yang sama setiap hari. Tidak perlu penyesuaian dosis berdasarkan makanan.',
  },
  {
    id: 'metoprolol',
    name: 'Metoprolol',
    child:  { dosePerKgPerDay: 1,    frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 100,  frequency: 2, unit: 'mg' },
    maxDailyDose: 400,
    concentration: null,
    concentrationUnit: 'tablet 50mg',
    note: 'Jangan hentikan mendadak. Kurangi dosis bertahap selama 2 minggu. Monitor denyut nadi.',
  },
  {
    id: 'bisoprolol',
    name: 'Bisoprolol',
    child:  { dosePerKgPerDay: 0.1,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 5,    frequency: 1, unit: 'mg' },
    maxDailyDose: 20,
    concentration: null,
    concentrationUnit: 'tablet 2.5mg',
    note: 'Minum pagi hari. Jangan hentikan mendadak. Kardioselektif—lebih aman pada asma ringan.',
  },
  {
    id: 'lisinopril',
    name: 'Lisinopril',
    child:  { dosePerKgPerDay: 0.1,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 10,   frequency: 1, unit: 'mg' },
    maxDailyDose: 40,
    concentration: null,
    concentrationUnit: 'tablet 5mg',
    note: 'Batuk kering adalah efek samping umum. Kontraindikasi pada kehamilan dan riwayat angioedema.',
  },
  {
    id: 'valsartan',
    name: 'Valsartan',
    child:  { dosePerKgPerDay: 1,    frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 80,   frequency: 1, unit: 'mg' },
    maxDailyDose: 320,
    concentration: null,
    concentrationUnit: 'tablet 80mg',
    note: 'Alternatif ACE inhibitor jika terjadi batuk. Monitor kalium dan fungsi ginjal secara berkala.',
  },
  {
    id: 'furosemide',
    name: 'Furosemid',
    child:  { dosePerKgPerDay: 2,    frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 40,   frequency: 1, unit: 'mg' },
    maxDailyDose: 600,
    concentration: 10,
    concentrationUnit: 'mg/ml',
    note: 'Minum pagi hari untuk menghindari nokturia. Monitor kalium, natrium, kreatinin secara rutin.',
  },
  {
    id: 'spironolactone',
    name: 'Spironolakton',
    child:  { dosePerKgPerDay: 3,    frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 25,   frequency: 1, unit: 'mg' },
    maxDailyDose: 400,
    concentration: 5,
    concentrationUnit: 'mg/5ml',
    note: 'Monitor kalium — risiko hiperkalemia. Hindari pada gangguan ginjal berat. Efek penuh 2–3 minggu.',
  },
  {
    id: 'digoxin',
    name: 'Digoksin',
    child:  { dosePerKgPerDay: 0.01, frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 0.25, frequency: 1, unit: 'mg' },
    maxDailyDose: 0.5,
    concentration: 0.05,
    concentrationUnit: 'mg/ml',
    note: 'Indeks terapeutik sangat sempit. Monitor kadar serum (0.5–2 ng/ml), kalium, fungsi ginjal, dan EKG.',
  },
  {
    id: 'simvastatin',
    name: 'Simvastatin',
    child:  { dosePerKgPerDay: 0.3,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 20,   frequency: 1, unit: 'mg' },
    maxDailyDose: 80,
    concentration: null,
    concentrationUnit: 'tablet 10mg',
    note: 'Minum malam hari (kolesterol disintesis terutama malam). Pantau enzim otot (CK) dan fungsi hati.',
  },
  {
    id: 'atorvastatin',
    name: 'Atorvastatin',
    child:  { dosePerKgPerDay: 0.2,  frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 10,   frequency: 1, unit: 'mg' },
    maxDailyDose: 80,
    concentration: null,
    concentrationUnit: 'tablet 10mg',
    note: 'Dapat diminum kapan saja (half-life panjang). Pantau fungsi hati dan enzim otot secara periodik.',
  },

  // ── Antidiabetik ──
  {
    id: 'metformin',
    name: 'Metformin',
    child:  { dosePerKgPerDay: 10,  frequency: 2, unit: 'mg' },
    adult:  { fixedDosePerDay: 1000, frequency: 2, unit: 'mg' },
    maxDailyDose: 2550,
    concentration: null,
    concentrationUnit: 'tablet 500mg',
    note: 'Mulai dari 500 mg/hari dan tingkatkan bertahap. Minum bersama makan. Tahan saat operasi/kontras media.',
  },
  {
    id: 'glibenclamide',
    name: 'Glibenklamid',
    child:  { dosePerKgPerDay: 0.05, frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 5,    frequency: 1, unit: 'mg' },
    maxDailyDose: 20,
    concentration: null,
    concentrationUnit: 'tablet 2.5mg',
    note: 'Minum 30 menit sebelum makan. Risiko hipoglikemia terutama pada lansia dan pasien ginjal.',
  },
  {
    id: 'glimepiride',
    name: 'Glimepirid',
    child:  { dosePerKgPerDay: 0.03, frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 2,    frequency: 1, unit: 'mg' },
    maxDailyDose: 8,
    concentration: null,
    concentrationUnit: 'tablet 1mg',
    note: 'Minum saat sarapan. Risiko hipoglikemia lebih rendah dibanding glibenklamid. Monitor gula darah.',
  },

  // ── Saluran Cerna ──
  {
    id: 'omeprazole',
    name: 'Omeprazole',
    child:  { dosePerKgPerDay: 1,   frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 20,  frequency: 1, unit: 'mg' },
    maxDailyDose: 80,
    concentration: null,
    concentrationUnit: 'kapsul 20mg',
    note: 'Minum 30 menit sebelum makan. Jangan dikunyah. Untuk GERD/ulkus: 4–8 minggu.',
  },
  {
    id: 'domperidone',
    name: 'Domperidon',
    child:  { dosePerKgPerDay: 0.25, frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 30,   frequency: 3, unit: 'mg' },
    maxDailyDose: 30,
    concentration: 5,
    concentrationUnit: 'mg/5ml',
    note: 'Gunakan dosis efektif terendah selama waktu sesingkat mungkin. Durasi maks 1 minggu untuk mual akut.',
  },
  {
    id: 'ondansetron',
    name: 'Ondansetron',
    child:  { dosePerKgPerDay: 0.3,  frequency: 3, unit: 'mg' },
    adult:  { fixedDosePerDay: 24,   frequency: 3, unit: 'mg' },
    maxDailyDose: 32,
    concentration: 4,
    concentrationUnit: 'mg/5ml',
    note: 'Dosis anak 0.15 mg/kg/dosis. Monitor EKG jika dosis tinggi. Tidak untuk bayi <6 bulan.',
  },

  // ── Lain-lain ──
  {
    id: 'allopurinol',
    name: 'Alopurinol',
    child:  { dosePerKgPerDay: 5,   frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 300,  frequency: 1, unit: 'mg' },
    maxDailyDose: 800,
    concentration: null,
    concentrationUnit: 'tablet 100mg',
    note: 'Minum bersama makan. Minum banyak air. Jangan mulai saat serangan gout akut berlangsung.',
  },
  {
    id: 'levothyroxine',
    name: 'Levotiroksin (T4)',
    child:  { dosePerKgPerDay: 0.05, frequency: 1, unit: 'mg' },
    adult:  { fixedDosePerDay: 0.1,  frequency: 1, unit: 'mg' },
    maxDailyDose: 0.3,
    concentration: null,
    concentrationUnit: 'tablet 50mcg',
    note: 'Minum pagi hari perut kosong, 30–60 menit sebelum makan. Monitor TSH setiap 6–8 minggu.',
  },
  {
    id: 'chloroquine',
    name: 'Klorokuin',
    child:  { dosePerKgPerDay: 10,  frequency: 1, unit: 'mg (basa)' },
    adult:  { fixedDosePerDay: 300,  frequency: 1, unit: 'mg (basa)' },
    maxDailyDose: 600,
    concentration: null,
    concentrationUnit: 'tablet 150mg basa',
    note: 'Untuk profilaksis malaria atau terapi artritis. Monitor mata (retinopati) pada penggunaan jangka panjang.',
  },
];


/* =====================================================
   SECTION 2 — STATE
   ===================================================== */

/** Currently selected drugs for interaction checker */
const selectedDrugs = [];

/** Reference to toast container (created once) */
let toastContainer = null;


/* =====================================================
   SECTION 3 — UTILITY FUNCTIONS
   ===================================================== */

/**
 * Show a short toast notification.
 * @param {string} message
 * @param {'default'|'error'|'success'} type
 * @param {number} duration  ms before auto-dismiss
 */
function showToast(message, type = 'default', duration = 3000) {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    document.body.appendChild(toastContainer);
  }
  const toast = document.createElement('div');
  toast.className = `toast${type === 'error' ? ' toast-error' : type === 'success' ? ' toast-success' : ''}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastOut 0.2s ease-in forwards';
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}

/**
 * Escape HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Highlight matched portion of text (case-insensitive).
 * @param {string} text   Full text
 * @param {string} query  Search query
 * @returns {string}      HTML string with <mark> around match
 */
function highlightMatch(text, query) {
  if (!query) return escapeHtml(text);
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return escapeHtml(text);
  return (
    escapeHtml(text.slice(0, idx)) +
    '<mark>' + escapeHtml(text.slice(idx, idx + query.length)) + '</mark>' +
    escapeHtml(text.slice(idx + query.length))
  );
}

/**
 * Format a number to at most 2 decimal places, removing trailing zeros.
 * @param {number} num
 * @returns {string}
 */
function formatNum(num) {
  return parseFloat(num.toFixed(2)).toString();
}


/* =====================================================
   SECTION 4 — TAB NAVIGATION
   ===================================================== */

/**
 * Switch between the main tabs (Interaction Checker / Dose Calculator).
 * Updates aria-selected attributes and shows/hides panels.
 * @param {'interaction'|'calculator'} tabId
 */
function switchTab(tabId) {
  const tabs    = document.querySelectorAll('.tab-btn');
  const panels  = document.querySelectorAll('[role="tabpanel"]');

  tabs.forEach(tab => {
    const isActive = tab.id === `tab-${tabId}`;
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  panels.forEach(panel => {
    const isActive = panel.id === `panel-${tabId}`;
    panel.classList.toggle('hidden', !isActive);
  });
}

/** Attach click listeners to tab buttons. */
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.id.replace('tab-', '');
      switchTab(tabId);
    });
  });
}


/* =====================================================
   SECTION 5 — AUTOCOMPLETE SEARCH (Interaction Checker)
   ===================================================== */

const searchInput     = document.getElementById('drug-search-input');
const autocompleteList = document.getElementById('autocomplete-list');

/**
 * Filter DRUGS_DB by query string (name or generic).
 * Excludes drugs already added to selectedDrugs.
 * @param {string} query
 * @returns {Array}
 */
function filterDrugs(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return DRUGS_DB.filter(drug => {
    const alreadyAdded = selectedDrugs.some(s => s.id === drug.id);
    const matchesName  = drug.name.toLowerCase().includes(q) ||
                         drug.generic.toLowerCase().includes(q);
    return !alreadyAdded && matchesName;
  });
}

/**
 * Render the autocomplete dropdown with filtered results.
 * @param {Array}  results  Filtered drug objects
 * @param {string} query    Current search query (for highlight)
 */
function renderAutocomplete(results, query) {
  autocompleteList.innerHTML = '';
  if (results.length === 0) {
    autocompleteList.classList.add('hidden');
    return;
  }
  results.forEach(drug => {
    const li = document.createElement('li');
    li.innerHTML = highlightMatch(drug.name, query) +
      `<span class="text-slate-400 text-xs ml-1">(${escapeHtml(drug.generic)})</span>`;
    li.setAttribute('data-id', drug.id);
    li.addEventListener('mousedown', (e) => {
      // mousedown fires before input blur, preventing dropdown close race
      e.preventDefault();
      addDrug(drug.id);
      searchInput.value = '';
      closeAutocomplete();
    });
    autocompleteList.appendChild(li);
  });
  autocompleteList.classList.remove('hidden');
}

/** Close and clear the autocomplete dropdown. */
function closeAutocomplete() {
  autocompleteList.innerHTML = '';
  autocompleteList.classList.add('hidden');
}

/** Initialise autocomplete event listeners on the search input. */
function initAutocomplete() {
  searchInput.addEventListener('input', () => {
    const query   = searchInput.value;
    const results = filterDrugs(query);
    renderAutocomplete(results, query);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAutocomplete();
      searchInput.blur();
    }
    if (e.key === 'Enter') {
      const firstItem = autocompleteList.querySelector('li');
      if (firstItem) firstItem.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#autocomplete-wrapper')) closeAutocomplete();
  });
}


/* =====================================================
   SECTION 6 — DRUG LIST MANAGEMENT (Interaction Checker)
   ===================================================== */

const selectedDrugsList      = document.getElementById('selected-drugs-list');
const emptyDrugPlaceholder   = document.getElementById('empty-drug-placeholder');
const btnCheckInteraction    = document.getElementById('btn-check-interaction');

/**
 * Add a drug to selectedDrugs and re-render the chip list.
 * Prevents duplicate entries (validated before calling).
 * @param {string} drugId
 */
function addDrug(drugId) {
  if (selectedDrugs.some(d => d.id === drugId)) {
    showToast('Obat ini sudah ditambahkan.', 'error');
    return;
  }
  const drug = DRUGS_DB.find(d => d.id === drugId);
  if (!drug) return;
  selectedDrugs.push(drug);
  renderSelectedDrugs();
  updateCheckButton();
  // Auto-check if already 2+ drugs are in list
  if (selectedDrugs.length >= 2) checkInteractions();
}

/**
 * Remove a drug from selectedDrugs by its id, then re-render.
 * @param {string} drugId
 */
function removeDrug(drugId) {
  const idx = selectedDrugs.findIndex(d => d.id === drugId);
  if (idx !== -1) selectedDrugs.splice(idx, 1);
  renderSelectedDrugs();
  updateCheckButton();
  if (selectedDrugs.length >= 2) {
    checkInteractions();
  } else {
    resetInteractionResults();
  }
}

/**
 * Render the list of selected drug chips in the UI.
 * Shows placeholder when the list is empty.
 */
function renderSelectedDrugs() {
  // Remove all existing chips
  selectedDrugsList.querySelectorAll('.drug-chip').forEach(el => el.remove());

  if (selectedDrugs.length === 0) {
    emptyDrugPlaceholder.classList.remove('hidden');
    return;
  }

  emptyDrugPlaceholder.classList.add('hidden');

  selectedDrugs.forEach(drug => {
    const li = document.createElement('li');
    li.className = 'drug-chip';
    li.innerHTML = `
      <span class="flex items-center gap-1.5">
        <svg class="w-3.5 h-3.5 text-sky-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3a1 1 0 00.293.707l2 2a1 1 0 001.414-1.414L11 9.586V7z"/>
        </svg>
        ${escapeHtml(drug.name)}
      </span>
      <button type="button" aria-label="Hapus ${escapeHtml(drug.name)}" title="Hapus">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    `;
    li.querySelector('button').addEventListener('click', () => removeDrug(drug.id));
    selectedDrugsList.appendChild(li);
  });
}

/**
 * Enable/disable the "Periksa Interaksi" button based on selected count.
 */
function updateCheckButton() {
  btnCheckInteraction.disabled = selectedDrugs.length < 2;
}

/** Reset the interaction results panel to its placeholder state. */
function resetInteractionResults() {
  const container = document.getElementById('interaction-results');
  container.innerHTML = `
    <div id="interaction-placeholder" class="flex flex-col items-center justify-center h-40 text-center">
      <svg class="w-12 h-12 text-slate-200 mb-2" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
      </svg>
      <p class="text-sm text-slate-400">Hasil akan muncul di sini</p>
    </div>
  `;
}


/* =====================================================
   SECTION 7 — INTERACTION CHECKING ALGORITHM
   ===================================================== */

/**
 * Severity configuration for badge rendering.
 */
const SEVERITY_CONFIG = {
  none:     { label: 'Tidak Ada Interaksi', cssClass: 'none',     icon: '✓', textColor: 'text-green-700' },
  minor:    { label: 'Ringan / Minor',       cssClass: 'minor',    icon: '!', textColor: 'text-yellow-700' },
  moderate: { label: 'Sedang / Moderate',    cssClass: 'moderate', icon: '!!', textColor: 'text-orange-700' },
  major:    { label: 'Berat / Major',        cssClass: 'major',    icon: '!!!', textColor: 'text-red-700' },
};

/**
 * Check if a known interaction rule applies for a pair of drug ids.
 * @param {string} idA
 * @param {string} idB
 * @returns {object|null}  Matching rule or null
 */
function findInteractionRule(idA, idB) {
  return INTERACTION_RULES.find(rule =>
    (rule.drugs[0] === idA && rule.drugs[1] === idB) ||
    (rule.drugs[0] === idB && rule.drugs[1] === idA)
  ) || null;
}

/**
 * Generate all unique pairs from selectedDrugs array.
 * @returns {Array<[drug, drug]>}
 */
function getDrugPairs() {
  const pairs = [];
  for (let i = 0; i < selectedDrugs.length; i++) {
    for (let j = i + 1; j < selectedDrugs.length; j++) {
      pairs.push([selectedDrugs[i], selectedDrugs[j]]);
    }
  }
  return pairs;
}

/**
 * Build the HTML for a single interaction result card.
 * @param {object} rule    Interaction rule (or null for no interaction)
 * @param {object} drugA
 * @param {object} drugB
 * @returns {string}  HTML string
 */
function buildInteractionCard(rule, drugA, drugB) {
  const severity   = rule ? rule.severity : 'none';
  const cfg        = SEVERITY_CONFIG[severity];
  const pairTitle  = rule ? escapeHtml(rule.title) : `${escapeHtml(drugA.name)} + ${escapeHtml(drugB.name)}`;
  const description = rule
    ? escapeHtml(rule.description)
    : 'Tidak ditemukan interaksi signifikan yang diketahui antara kedua obat ini dalam database simulasi.';
  const mechanism  = rule ? `<p class="text-xs text-slate-600 mt-1.5"><strong>Mekanisme:</strong> ${escapeHtml(rule.mechanism)}</p>` : '';
  const advice     = rule ? `<p class="text-xs text-slate-600 mt-1"><strong>Saran:</strong> ${escapeHtml(rule.advice)}</p>` : '';

  return `
    <div class="interaction-card severity-${cfg.cssClass}">
      <div class="flex items-start justify-between gap-2 mb-1.5">
        <p class="text-sm font-semibold ${cfg.textColor}">${pairTitle}</p>
        <span class="severity-badge ${cfg.cssClass} flex-shrink-0">${escapeHtml(cfg.label)}</span>
      </div>
      <p class="text-xs text-slate-700">${description}</p>
      ${mechanism}
      ${advice}
    </div>
  `;
}

/**
 * Run the interaction check for all current selectedDrugs pairs
 * and render results into the interaction results panel.
 */
function checkInteractions() {
  const pairs   = getDrugPairs();
  const container = document.getElementById('interaction-results');
  container.innerHTML = '';

  if (pairs.length === 0) {
    resetInteractionResults();
    return;
  }

  // Severity order for sorting (highest risk first)
  const severityOrder = { major: 0, moderate: 1, minor: 2, none: 3 };
  const results = pairs.map(([drugA, drugB]) => {
    const rule = findInteractionRule(drugA.id, drugB.id);
    return { rule, drugA, drugB, severity: rule ? rule.severity : 'none' };
  });

  // Sort: major → moderate → minor → none
  results.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  // Build summary badge row
  const hasMajor    = results.some(r => r.severity === 'major');
  const hasModerate = results.some(r => r.severity === 'moderate');
  const hasMinor    = results.some(r => r.severity === 'minor');

  let summaryHtml = `
    <div class="flex flex-wrap gap-2 mb-3">
      <span class="text-xs font-semibold text-slate-500">${results.length} pasang diperiksa:</span>
  `;
  if (hasMajor)    summaryHtml += `<span class="severity-badge major">Berat</span>`;
  if (hasModerate) summaryHtml += `<span class="severity-badge moderate">Sedang</span>`;
  if (hasMinor)    summaryHtml += `<span class="severity-badge minor">Ringan</span>`;
  if (!hasMajor && !hasModerate && !hasMinor)
                   summaryHtml += `<span class="severity-badge none">Aman</span>`;
  summaryHtml += '</div>';

  container.innerHTML = summaryHtml;

  results.forEach(({ rule, drugA, drugB }) => {
    container.insertAdjacentHTML('beforeend', buildInteractionCard(rule, drugA, drugB));
  });
}


/* =====================================================
   SECTION 8 — DOSE CALCULATOR
   ===================================================== */

/**
 * Populate the drug select dropdown for the dose calculator.
 */
function initDoseCalcDrugSelect() {
  const select = document.getElementById('calc-drug-select');
  DOSE_DB.forEach(drug => {
    const option = document.createElement('option');
    option.value = drug.id;
    option.textContent = drug.name;
    select.appendChild(option);
  });
}

/**
 * Validate the weight input.
 * @param {number} weight
 * @returns {boolean}
 */
function isValidWeight(weight) {
  return !isNaN(weight) && weight >= 0.5 && weight <= 300;
}

/**
 * Calculate the recommended dose for a given drug, weight, and age category.
 * Returns a result object with all dose breakdowns.
 *
 * @param {object} drugData   Entry from DOSE_DB
 * @param {number} weight     kg
 * @param {'child'|'adult'}  ageCategory
 * @returns {object}
 */
function calculateDose(drugData, weight, ageCategory) {
  const rule      = ageCategory === 'child' ? drugData.child : drugData.adult;
  let totalDailyMg;

  if (ageCategory === 'adult' && rule.fixedDosePerDay !== undefined) {
    totalDailyMg = rule.fixedDosePerDay;
  } else {
    totalDailyMg = rule.dosePerKgPerDay * weight;
  }

  // Cap at max daily dose
  const cappedDailyMg = Math.min(totalDailyMg, drugData.maxDailyDose);
  const capped        = cappedDailyMg < totalDailyMg;

  const frequency     = rule.frequency;
  const dosePerAdmin  = cappedDailyMg / frequency;  // mg per administration

  // Calculate volume if syrup concentration is available
  let volumePerAdmin = null;
  if (drugData.concentration !== null) {
    volumePerAdmin = (dosePerAdmin / drugData.concentration) * 5; // ml
  }

  return {
    totalDailyMg:   formatNum(cappedDailyMg),
    dosePerAdminMg: formatNum(dosePerAdmin),
    frequency,
    volumePerAdmin: volumePerAdmin !== null ? formatNum(volumePerAdmin) : null,
    concentrationUnit: drugData.concentrationUnit,
    maxDailyDose: drugData.maxDailyDose,
    capped,
    note: drugData.note,
  };
}

/**
 * Build and render the dose calculator result HTML.
 * @param {object} result   Return value of calculateDose()
 * @param {string} drugName
 * @param {number} weight
 * @param {string} ageCategory
 */
function renderDoseResult(result, drugName, weight, ageCategory) {
  const container = document.getElementById('calculator-results');

  const ageLabelMap = { child: 'Anak', adult: 'Dewasa' };
  const ageLabel    = ageLabelMap[ageCategory];

  let volumeHtml = '';
  if (result.volumePerAdmin !== null) {
    volumeHtml = `
      <div class="dose-stat-card">
        <p class="stat-label">Volume per Minum</p>
        <p class="stat-value">${result.volumePerAdmin} <span class="stat-unit">mL</span></p>
        <p class="text-xs text-slate-400 mt-0.5">Sirup ${result.concentrationUnit}</p>
      </div>
    `;
  }

  let cappedWarning = '';
  if (result.capped) {
    cappedWarning = `
      <div class="max-dose-warning mt-3">
        <svg class="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>
        <span>Dosis dihitung melebihi batas aman. Digunakan <strong>dosis maksimum harian</strong>: ${result.maxDailyDose} mg/hari.</span>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="space-y-3">
      <!-- Summary header -->
      <div class="bg-sky-50 border border-sky-100 rounded-xl p-3 flex items-center gap-2 mb-1">
        <svg class="w-4 h-4 text-sky-600 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <p class="text-xs text-sky-700 font-semibold">
          ${escapeHtml(drugName)} &mdash; ${ageLabel}, ${weight} kg
        </p>
      </div>

      <!-- Stats grid -->
      <div class="grid grid-cols-2 gap-3">
        <div class="dose-stat-card">
          <p class="stat-label">Total Dosis Harian</p>
          <p class="stat-value">${result.totalDailyMg} <span class="stat-unit">mg/hari</span></p>
        </div>
        <div class="dose-stat-card">
          <p class="stat-label">Frekuensi</p>
          <p class="stat-value">${result.frequency}× <span class="stat-unit">/hari</span></p>
        </div>
        <div class="dose-stat-card">
          <p class="stat-label">Dosis per Pemberian</p>
          <p class="stat-value">${result.dosePerAdminMg} <span class="stat-unit">mg</span></p>
        </div>
        ${volumeHtml}
      </div>

      <!-- Max daily dose indicator -->
      <div class="flex items-center gap-2 text-xs text-slate-500 mt-1">
        <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
        Batas dosis maks harian: <strong class="text-slate-600">${result.maxDailyDose} mg</strong>
      </div>

      ${cappedWarning}

      <!-- Clinical note -->
      <div class="border-t border-slate-100 pt-3 mt-2">
        <p class="text-xs text-slate-500 leading-relaxed">
          <strong class="text-slate-600">Catatan Klinis:</strong> ${escapeHtml(result.note)}
        </p>
      </div>
    </div>
  `;
}

/**
 * Handle the "Hitung Dosis" button click.
 * Validates inputs, runs calculation, and renders results.
 */
function handleCalculate() {
  const drugId      = document.getElementById('calc-drug-select').value;
  const weightInput = document.getElementById('calc-weight');
  const weight      = parseFloat(weightInput.value);
  const ageCategory = document.querySelector('input[name="age-category"]:checked').value;
  const weightError = document.getElementById('weight-error');

  // Validate drug selection
  if (!drugId) {
    showToast('Pilih obat terlebih dahulu.', 'error');
    return;
  }

  // Validate weight
  weightError.classList.add('hidden');
  if (!isValidWeight(weight)) {
    weightError.classList.remove('hidden');
    weightInput.focus();
    return;
  }

  const drugData = DOSE_DB.find(d => d.id === drugId);
  if (!drugData) return;

  const result = calculateDose(drugData, weight, ageCategory);
  renderDoseResult(result, drugData.name, weight, ageCategory);
}


/* =====================================================
   SECTION 9 — EVENT WIRING & INITIALISATION
   ===================================================== */

/**
 * Wire up all event listeners and bootstrap the application.
 */
function init() {
  // Tab navigation
  initTabs();

  // Autocomplete for drug search
  initAutocomplete();

  // "Periksa Interaksi" button
  btnCheckInteraction.addEventListener('click', () => {
    if (selectedDrugs.length < 2) {
      showToast('Tambahkan minimal 2 obat untuk memeriksa interaksi.', 'error');
      return;
    }
    checkInteractions();
  });

  // Populate dose calculator drug select
  initDoseCalcDrugSelect();

  // "Hitung Dosis" button
  document.getElementById('btn-calculate').addEventListener('click', handleCalculate);

  // Also calculate on Enter key in weight field
  document.getElementById('calc-weight').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleCalculate();
  });

  // Clear weight error on input
  document.getElementById('calc-weight').addEventListener('input', () => {
    document.getElementById('weight-error').classList.add('hidden');
  });
}

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', init);
