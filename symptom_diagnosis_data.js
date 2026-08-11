const SYMPTOM_DIAGNOSIS_DB = [
  {
    "symptom": "Fever, acute (<7 days), with chills/rigors",
    "diagnoses": [
      "Sepsis/bacteremia",
      "Acute pyelonephritis",
      "Malaria",
      "Influenza",
      "Community-acquired pneumonia"
    ]
  },
  {
    "symptom": "Fever of unknown origin (>3 weeks, undiagnosed after workup)",
    "diagnoses": [
      "Chronic infection (occult TB/HIV/endocarditis)",
      "Lymphoma",
      "Adult-onset Still's disease",
      "Systemic lupus erythematosus",
      "Drug fever"
    ]
  },
  {
    "symptom": "Unintentional weight loss (>5% body weight in 6-12 months)",
    "diagnoses": [
      "Malignancy (unspecified/occult)",
      "Hyperthyroidism (Graves' disease)",
      "Type 2 diabetes mellitus",
      "Major depressive disorder",
      "Malabsorption syndrome",
      "Chronic infection (occult TB/HIV/endocarditis)"
    ]
  },
  {
    "symptom": "Fatigue, chronic (>6 months), unrefreshing",
    "diagnoses": [
      "Chronic fatigue syndrome",
      "Hypothyroidism",
      "Anemia",
      "Major depressive disorder",
      "Obstructive sleep apnea",
      "Fibromyalgia"
    ]
  },
  {
    "symptom": "Night sweats, drenching, requiring change of clothes/sheets",
    "diagnoses": [
      "Lymphoma",
      "Tuberculosis",
      "HIV/acute retroviral syndrome",
      "Chronic infection (occult TB/HIV/endocarditis)",
      "Menopause"
    ]
  },
  {
    "symptom": "Generalized malaise with diffuse myalgias",
    "diagnoses": [
      "Viral syndrome/influenza",
      "Sepsis/bacteremia",
      "COVID-19",
      "Fibromyalgia",
      "Statin-induced myopathy"
    ]
  },
  {
    "symptom": "Failure to thrive / global decline in adult",
    "diagnoses": [
      "Malignancy (unspecified/occult)",
      "Major depressive disorder",
      "Chronic infection (occult TB/HIV/endocarditis)",
      "Malabsorption syndrome",
      "Dementia (general/mixed)"
    ]
  },
  {
    "symptom": "Chills without documented fever",
    "diagnoses": [
      "Sepsis/bacteremia",
      "Hypothyroidism",
      "Anemia",
      "Anxiety disorder"
    ]
  },
  {
    "symptom": "Generalized edema (anasarca)",
    "diagnoses": [
      "Heart failure",
      "Nephrotic syndrome",
      "Liver cirrhosis",
      "Protein-losing enteropathy",
      "Hypothyroidism"
    ]
  },
  {
    "symptom": "Lymphadenopathy, generalized",
    "diagnoses": [
      "Lymphoma",
      "HIV/acute retroviral syndrome",
      "Infectious mononucleosis",
      "Sarcoidosis",
      "Leukemia (acute)",
      "Systemic lupus erythematosus"
    ]
  },
  {
    "symptom": "Lymphadenopathy, localized cervical, firm and non-tender",
    "diagnoses": [
      "Reactive lymphadenopathy",
      "Bacterial lymphadenitis",
      "Lymphoma",
      "Head and neck cancer",
      "Tuberculous lymphadenitis (scrofula)"
    ]
  },
  {
    "symptom": "Progressive loss of appetite (anorexia)",
    "diagnoses": [
      "Malignancy (unspecified/occult)",
      "Major depressive disorder",
      "Chronic kidney disease",
      "Liver cirrhosis",
      "Small bowel obstruction"
    ]
  },
  {
    "symptom": "Excessive thirst (polydipsia)",
    "diagnoses": [
      "Type 2 diabetes mellitus",
      "Diabetes insipidus",
      "Hypercalcemia",
      "Psychogenic polydipsia"
    ]
  },
  {
    "symptom": "Heat intolerance",
    "diagnoses": [
      "Hyperthyroidism (Graves' disease)",
      "Menopause",
      "Anxiety disorder",
      "Multiple sclerosis"
    ]
  },
  {
    "symptom": "Cold intolerance",
    "diagnoses": [
      "Hypothyroidism",
      "Anemia",
      "Peripheral arterial disease",
      "Anorexia nervosa"
    ]
  },
  {
    "symptom": "New-onset halitosis / abnormal breath odor",
    "diagnoses": [
      "Diabetic ketoacidosis (fruity odor)",
      "Chronic kidney disease",
      "Periodontal disease",
      "Hepatic (liver) failure",
      "Zenker's diverticulum"
    ]
  },
  {
    "symptom": "Unexplained diaphoresis, especially nocturnal",
    "diagnoses": [
      "Hypoglycemia",
      "Pheochromocytoma",
      "Lymphoma",
      "Tuberculosis",
      "Menopause"
    ]
  },
  {
    "symptom": "Generalized weakness, non-focal",
    "diagnoses": [
      "Electrolyte disturbance",
      "Anemia",
      "Hypothyroidism",
      "Myopathy",
      "Major depressive disorder"
    ]
  },
  {
    "symptom": "Chest pain, exertional, relieved by rest",
    "diagnoses": [
      "Coronary artery disease (stable angina)"
    ]
  },
  {
    "symptom": "Chest pain, at rest, crescendo pattern, with diaphoresis",
    "diagnoses": [
      "Acute coronary syndrome (STEMI/NSTEMI)",
      "Unstable angina",
      "Aortic dissection",
      "Pulmonary embolism"
    ]
  },
  {
    "symptom": "Chest pain, tearing, radiating to the back",
    "diagnoses": [
      "Aortic dissection",
      "Acute coronary syndrome (STEMI/NSTEMI)",
      "Esophageal rupture (Boerhaave syndrome)"
    ]
  },
  {
    "symptom": "Chest pain, pleuritic, worse with inspiration",
    "diagnoses": [
      "Pericarditis",
      "Pulmonary embolism",
      "Community-acquired pneumonia",
      "Pneumothorax",
      "Costochondritis"
    ]
  },
  {
    "symptom": "Chest pain, positional, relieved by leaning forward",
    "diagnoses": [
      "Pericarditis"
    ]
  },
  {
    "symptom": "Palpitations, regular and rapid",
    "diagnoses": [
      "Supraventricular tachycardia",
      "Sinus tachycardia",
      "Anxiety disorder",
      "Hyperthyroidism (Graves' disease)"
    ]
  },
  {
    "symptom": "Palpitations, irregular ('skipping beats')",
    "diagnoses": [
      "Atrial fibrillation",
      "Premature atrial/ventricular contractions",
      "Atrial flutter"
    ]
  },
  {
    "symptom": "Syncope, exertional",
    "diagnoses": [
      "Aortic stenosis",
      "Hypertrophic cardiomyopathy",
      "Supraventricular tachycardia"
    ]
  },
  {
    "symptom": "Syncope with prodrome (lightheaded, warmth, nausea before event)",
    "diagnoses": [
      "Vasovagal syncope",
      "Orthostatic hypotension"
    ]
  },
  {
    "symptom": "Syncope, sudden without warning",
    "diagnoses": [
      "Ventricular arrhythmia",
      "Complete heart block",
      "Aortic stenosis"
    ]
  },
  {
    "symptom": "Bilateral lower extremity edema, pitting",
    "diagnoses": [
      "Heart failure",
      "Chronic venous insufficiency",
      "Nephrotic syndrome",
      "Liver cirrhosis",
      "Calcium channel blocker side effect"
    ]
  },
  {
    "symptom": "Unilateral leg swelling with pain and warmth",
    "diagnoses": [
      "Deep vein thrombosis",
      "Cellulitis",
      "Ruptured Baker's cyst",
      "Lymphedema"
    ]
  },
  {
    "symptom": "Claudication, calf pain with exertion, relieved by rest",
    "diagnoses": [
      "Peripheral arterial disease"
    ]
  },
  {
    "symptom": "Cyanosis, peripheral, with cold extremities",
    "diagnoses": [
      "Peripheral arterial disease",
      "Raynaud's phenomenon",
      "Heart failure"
    ]
  },
  {
    "symptom": "Cyanosis, central (lips/tongue)",
    "diagnoses": [
      "Congenital heart disease",
      "COPD (chronic obstructive pulmonary disease)",
      "Methemoglobinemia"
    ]
  },
  {
    "symptom": "Severe hypertension (>180/120) with end-organ symptoms",
    "diagnoses": [
      "Hypertensive emergency",
      "Pheochromocytoma",
      "Renal artery stenosis",
      "Primary hyperaldosteronism"
    ]
  },
  {
    "symptom": "Hypotension with tachycardia (shock state)",
    "diagnoses": [
      "Hypovolemic shock",
      "Septic shock",
      "Cardiogenic shock",
      "Anaphylaxis"
    ]
  },
  {
    "symptom": "Jugular venous distension",
    "diagnoses": [
      "Heart failure",
      "Cardiac tamponade",
      "Constrictive pericarditis",
      "Tricuspid regurgitation"
    ]
  },
  {
    "symptom": "New systolic heart murmur",
    "diagnoses": [
      "Aortic stenosis",
      "Mitral regurgitation",
      "Hypertrophic cardiomyopathy"
    ]
  },
  {
    "symptom": "Pulsatile abdominal mass",
    "diagnoses": [
      "Abdominal aortic aneurysm"
    ]
  },
  {
    "symptom": "Dyspnea, acute onset",
    "diagnoses": [
      "Pulmonary embolism",
      "Pneumothorax",
      "Acute pulmonary edema",
      "Anaphylaxis",
      "Asthma"
    ]
  },
  {
    "symptom": "Dyspnea, chronic and progressive",
    "diagnoses": [
      "COPD (chronic obstructive pulmonary disease)",
      "Interstitial lung disease",
      "Heart failure",
      "Anemia",
      "Pulmonary hypertension"
    ]
  },
  {
    "symptom": "Dyspnea, positional, worse lying flat (orthopnea)",
    "diagnoses": [
      "Heart failure",
      "Diaphragmatic paralysis"
    ]
  },
  {
    "symptom": "Cough, acute, productive of purulent sputum",
    "diagnoses": [
      "Acute bronchitis",
      "Community-acquired pneumonia"
    ]
  },
  {
    "symptom": "Cough, chronic (>8 weeks), dry",
    "diagnoses": [
      "GERD (gastroesophageal reflux disease)",
      "Allergic rhinitis",
      "Asthma",
      "ACE inhibitor-induced cough",
      "Post-infectious cough"
    ]
  },
  {
    "symptom": "Hemoptysis, streaky/mild",
    "diagnoses": [
      "Acute bronchitis",
      "Bronchiectasis",
      "Lung cancer",
      "Tuberculosis"
    ]
  },
  {
    "symptom": "Hemoptysis, massive",
    "diagnoses": [
      "Bronchiectasis",
      "Lung cancer",
      "Tuberculosis",
      "Pulmonary arteriovenous malformation"
    ]
  },
  {
    "symptom": "Wheezing, expiratory, episodic",
    "diagnoses": [
      "Asthma",
      "COPD (chronic obstructive pulmonary disease)",
      "Allergic reaction (non-anaphylactic)"
    ]
  },
  {
    "symptom": "Stridor, inspiratory",
    "diagnoses": [
      "Foreign body aspiration/upper airway obstruction",
      "Epiglottitis",
      "Croup (laryngotracheobronchitis)",
      "Anaphylaxis",
      "Vocal cord dysfunction"
    ]
  },
  {
    "symptom": "Pleuritic chest pain with dyspnea",
    "diagnoses": [
      "Pulmonary embolism",
      "Pneumothorax",
      "Community-acquired pneumonia",
      "Pericarditis"
    ]
  },
  {
    "symptom": "Sudden chest pain with hyperresonance and decreased breath sounds",
    "diagnoses": [
      "Pneumothorax"
    ]
  },
  {
    "symptom": "Snoring with witnessed apneic episodes",
    "diagnoses": [
      "Obstructive sleep apnea"
    ]
  },
  {
    "symptom": "Chronic copious purulent sputum production",
    "diagnoses": [
      "Bronchiectasis",
      "Chronic bronchitis",
      "Cystic fibrosis"
    ]
  },
  {
    "symptom": "Barrel chest with prolonged expiratory phase",
    "diagnoses": [
      "COPD (chronic obstructive pulmonary disease)"
    ]
  },
  {
    "symptom": "Clubbing of fingers",
    "diagnoses": [
      "Lung cancer",
      "Bronchiectasis",
      "Interstitial lung disease",
      "Congenital heart disease"
    ]
  },
  {
    "symptom": "Hoarseness, persistent (>3 weeks)",
    "diagnoses": [
      "Laryngitis",
      "Laryngeal cancer",
      "Recurrent laryngeal nerve palsy (mediastinal/lung mass)",
      "Vocal cord nodules"
    ]
  },
  {
    "symptom": "Dyspnea with unilateral leg swelling",
    "diagnoses": [
      "Pulmonary embolism"
    ]
  },
  {
    "symptom": "Rapid shallow breathing with anxiety and perioral tingling",
    "diagnoses": [
      "Panic disorder",
      "Pulmonary embolism"
    ]
  },
  {
    "symptom": "Abdominal pain, right lower quadrant",
    "diagnoses": [
      "Acute appendicitis",
      "Ovarian cyst/torsion",
      "Ectopic pregnancy",
      "Mesenteric adenitis",
      "Crohn's disease"
    ]
  },
  {
    "symptom": "Abdominal pain, left lower quadrant",
    "diagnoses": [
      "Diverticulitis",
      "Ovarian cyst/torsion",
      "Colitis",
      "Constipation"
    ]
  },
  {
    "symptom": "Abdominal pain, right upper quadrant, postprandial",
    "diagnoses": [
      "Cholelithiasis/biliary colic",
      "Acute cholecystitis",
      "Viral hepatitis",
      "Peptic ulcer disease"
    ]
  },
  {
    "symptom": "Abdominal pain, epigastric, radiating to back",
    "diagnoses": [
      "Acute pancreatitis",
      "Peptic ulcer disease",
      "Abdominal aortic aneurysm"
    ]
  },
  {
    "symptom": "Abdominal pain, diffuse, with rigid/board-like abdomen",
    "diagnoses": [
      "Perforated viscus/peritonitis",
      "Small bowel obstruction",
      "Mesenteric ischemia"
    ]
  },
  {
    "symptom": "Abdominal pain with fever and jaundice (Charcot's triad)",
    "diagnoses": [
      "Ascending cholangitis"
    ]
  },
  {
    "symptom": "Dysphagia, solids only, progressive",
    "diagnoses": [
      "Esophageal stricture",
      "Esophageal cancer",
      "Schatzki ring"
    ]
  },
  {
    "symptom": "Dysphagia, solids and liquids equally",
    "diagnoses": [
      "Achalasia",
      "Diffuse esophageal spasm",
      "Systemic sclerosis (scleroderma)"
    ]
  },
  {
    "symptom": "Odynophagia (painful swallowing)",
    "diagnoses": [
      "Infectious esophagitis (Candida",
      "HSV",
      "CMV)",
      "Pill-induced esophagitis",
      "GERD (gastroesophageal reflux disease)"
    ]
  },
  {
    "symptom": "Heartburn, retrosternal burning, worse postprandial/supine",
    "diagnoses": [
      "GERD (gastroesophageal reflux disease)",
      "Peptic ulcer disease"
    ]
  },
  {
    "symptom": "Nausea and vomiting, acute, with diarrhea",
    "diagnoses": [
      "Viral gastroenteritis",
      "Foodborne illness (bacterial food poisoning)",
      "Bacterial gastroenteritis (Salmonella/Shigella/Campylobacter)"
    ]
  },
  {
    "symptom": "Vomiting, bilious, with abdominal distension",
    "diagnoses": [
      "Small bowel obstruction",
      "Intestinal malrotation with volvulus"
    ]
  },
  {
    "symptom": "Hematemesis, coffee-ground appearance",
    "diagnoses": [
      "Peptic ulcer disease",
      "Gastritis",
      "Mallory-Weiss tear",
      "Esophageal varices"
    ]
  },
  {
    "symptom": "Hematemesis, bright red and massive",
    "diagnoses": [
      "Esophageal varices",
      "Peptic ulcer disease",
      "Aortoenteric fistula"
    ]
  },
  {
    "symptom": "Diarrhea, acute, watery",
    "diagnoses": [
      "Viral gastroenteritis",
      "Traveler's diarrhea (ETEC)",
      "Foodborne illness (bacterial food poisoning)"
    ]
  },
  {
    "symptom": "Diarrhea, bloody (dysentery)",
    "diagnoses": [
      "Bacterial gastroenteritis (Salmonella/Shigella/Campylobacter)",
      "Inflammatory bowel disease",
      "Ischemic colitis",
      "E. coli O157:H7 infection"
    ]
  },
  {
    "symptom": "Diarrhea, chronic (>4 weeks)",
    "diagnoses": [
      "Irritable bowel syndrome",
      "Inflammatory bowel disease",
      "Celiac disease",
      "Microscopic colitis",
      "Malabsorption syndrome"
    ]
  },
  {
    "symptom": "Constipation, chronic, with alarm features (weight loss, blood)",
    "diagnoses": [
      "Colorectal cancer",
      "Colonic stricture",
      "Hypothyroidism"
    ]
  },
  {
    "symptom": "Jaundice, painless",
    "diagnoses": [
      "Pancreatic cancer",
      "Cholangiocarcinoma",
      "Hemolytic anemia",
      "Gilbert syndrome"
    ]
  },
  {
    "symptom": "Jaundice with abdominal pain and fever",
    "diagnoses": [
      "Ascending cholangitis",
      "Acute cholecystitis",
      "Hepatic abscess"
    ]
  },
  {
    "symptom": "Rectal bleeding, bright red, with bowel movement",
    "diagnoses": [
      "Hemorrhoids",
      "Anal fissure",
      "Diverticular bleeding",
      "Colorectal cancer"
    ]
  },
  {
    "symptom": "Melena (black tarry stool)",
    "diagnoses": [
      "Peptic ulcer disease",
      "Upper GI bleed",
      "Small bowel bleeding (obscure GI bleed)"
    ]
  },
  {
    "symptom": "Headache, sudden severe 'thunderclap' onset",
    "diagnoses": [
      "Subarachnoid hemorrhage",
      "Reversible cerebral vasoconstriction syndrome",
      "Cerebral venous sinus thrombosis"
    ]
  },
  {
    "symptom": "Headache with fever and neck stiffness",
    "diagnoses": [
      "Bacterial meningitis",
      "Subarachnoid hemorrhage",
      "Viral encephalitis"
    ]
  },
  {
    "symptom": "Headache, unilateral throbbing with photophobia and aura",
    "diagnoses": [
      "Migraine"
    ]
  },
  {
    "symptom": "Headache, bilateral, band-like, stress-related",
    "diagnoses": [
      "Tension-type headache"
    ]
  },
  {
    "symptom": "Headache, worse in the morning, with vomiting",
    "diagnoses": [
      "Increased intracranial pressure (brain tumor/hydrocephalus)",
      "Hydrocephalus"
    ]
  },
  {
    "symptom": "Headache, unilateral periorbital, cluster pattern with lacrimation",
    "diagnoses": [
      "Cluster headache"
    ]
  },
  {
    "symptom": "Focal weakness, unilateral, sudden onset",
    "diagnoses": [
      "Ischemic stroke",
      "Hemorrhagic stroke",
      "Transient ischemic attack"
    ]
  },
  {
    "symptom": "Facial droop with slurred speech",
    "diagnoses": [
      "Ischemic stroke",
      "Bell's palsy (if isolated to face)"
    ]
  },
  {
    "symptom": "Numbness/tingling, stocking-glove distribution",
    "diagnoses": [
      "Diabetic peripheral neuropathy",
      "Alcoholic peripheral neuropathy",
      "Vitamin B12 deficiency"
    ]
  },
  {
    "symptom": "Numbness, unilateral face and body",
    "diagnoses": [
      "Ischemic stroke",
      "Transient ischemic attack",
      "Multiple sclerosis"
    ]
  },
  {
    "symptom": "Seizure, new onset, generalized tonic-clonic",
    "diagnoses": [
      "Epilepsy",
      "Brain tumor",
      "Hyponatremia",
      "Alcohol withdrawal syndrome",
      "Hypoglycemia"
    ]
  },
  {
    "symptom": "Seizure with fever in a young child",
    "diagnoses": [
      "Febrile seizure",
      "Bacterial meningitis"
    ]
  },
  {
    "symptom": "Tremor, resting, unilateral onset",
    "diagnoses": [
      "Parkinson's disease"
    ]
  },
  {
    "symptom": "Tremor, action/postural, bilateral",
    "diagnoses": [
      "Essential tremor",
      "Hyperthyroidism (Graves' disease)",
      "Anxiety disorder"
    ]
  },
  {
    "symptom": "Gait disturbance, ataxic, wide-based",
    "diagnoses": [
      "Cerebellar stroke",
      "Acute alcohol intoxication",
      "Vitamin B12 deficiency",
      "Multiple sclerosis"
    ]
  },
  {
    "symptom": "Gait disturbance, shuffling with reduced arm swing",
    "diagnoses": [
      "Parkinson's disease"
    ]
  },
  {
    "symptom": "Vertigo, positional, brief episodes with head movement",
    "diagnoses": [
      "Benign paroxysmal positional vertigo (BPPV)"
    ]
  },
  {
    "symptom": "Vertigo, continuous, with hearing loss and tinnitus",
    "diagnoses": [
      "Meniere's disease",
      "Vestibular neuritis",
      "Labyrinthitis"
    ]
  },
  {
    "symptom": "Memory loss, progressive over years",
    "diagnoses": [
      "Alzheimer's disease (dementia)",
      "Vascular dementia",
      "Lewy body dementia"
    ]
  },
  {
    "symptom": "Confusion, acute onset (delirium)",
    "diagnoses": [
      "Sepsis/bacteremia",
      "Medication side effect/toxicity",
      "Electrolyte disturbance",
      "Alcohol withdrawal syndrome",
      "Ischemic stroke"
    ]
  },
  {
    "symptom": "Diplopia, binocular",
    "diagnoses": [
      "Cranial nerve palsy (III/IV/VI)",
      "Myasthenia gravis",
      "Ischemic stroke"
    ]
  },
  {
    "symptom": "Low back pain, acute, mechanical",
    "diagnoses": [
      "Lumbar muscle strain",
      "Lumbar disc herniation (radiculopathy)"
    ]
  },
  {
    "symptom": "Low back pain radiating below the knee with positive straight leg raise",
    "diagnoses": [
      "Lumbar disc herniation (radiculopathy)",
      "Spinal stenosis"
    ]
  },
  {
    "symptom": "Back pain with fever and history of IV drug use",
    "diagnoses": [
      "Spinal epidural abscess",
      "Vertebral osteomyelitis",
      "Discitis"
    ]
  },
  {
    "symptom": "Back pain, worse at night, unrelenting, not positional",
    "diagnoses": [
      "Spinal metastasis",
      "Multiple myeloma"
    ]
  },
  {
    "symptom": "Neck pain with radiating arm pain and numbness",
    "diagnoses": [
      "Cervical radiculopathy (disc herniation)"
    ]
  },
  {
    "symptom": "Joint pain, monoarticular, red hot swollen",
    "diagnoses": [
      "Septic arthritis",
      "Gout",
      "Pseudogout (CPPD)"
    ]
  },
  {
    "symptom": "Joint pain, polyarticular, symmetric, small joints of hands",
    "diagnoses": [
      "Rheumatoid arthritis",
      "Systemic lupus erythematosus",
      "Viral arthritis"
    ]
  },
  {
    "symptom": "Joint pain, first metatarsophalangeal joint, sudden severe",
    "diagnoses": [
      "Gout"
    ]
  },
  {
    "symptom": "Knee pain with locking or giving way",
    "diagnoses": [
      "Meniscal tear",
      "ACL tear"
    ]
  },
  {
    "symptom": "Hip/groin pain, worse with weight bearing",
    "diagnoses": [
      "Osteoarthritis",
      "Avascular necrosis of femoral head",
      "Femoral neck stress fracture"
    ]
  },
  {
    "symptom": "Shoulder pain with overhead activity",
    "diagnoses": [
      "Rotator cuff tendinopathy/tear",
      "Subacromial impingement syndrome"
    ]
  },
  {
    "symptom": "Muscle weakness, proximal, symmetric",
    "diagnoses": [
      "Polymyositis/dermatomyositis",
      "Statin-induced myopathy",
      "Hypothyroidism"
    ]
  },
  {
    "symptom": "Diffuse muscle pain with multiple tender points",
    "diagnoses": [
      "Fibromyalgia",
      "Polymyalgia rheumatica"
    ]
  },
  {
    "symptom": "Bone pain, localized, progressive",
    "diagnoses": [
      "Bone metastasis",
      "Osteomyelitis",
      "Primary bone tumor"
    ]
  },
  {
    "symptom": "Back pain in elderly with sudden onset after minor trauma",
    "diagnoses": [
      "Vertebral compression fracture"
    ]
  },
  {
    "symptom": "Calf swelling and pain after immobilization",
    "diagnoses": [
      "Deep vein thrombosis",
      "Muscle strain"
    ]
  },
  {
    "symptom": "Morning stiffness lasting >1 hour, improving with activity",
    "diagnoses": [
      "Rheumatoid arthritis",
      "Ankylosing spondylitis"
    ]
  },
  {
    "symptom": "Nocturnal muscle cramps",
    "diagnoses": [
      "Electrolyte disturbance",
      "Peripheral arterial disease",
      "Dehydration"
    ]
  },
  {
    "symptom": "Painless limp in a child",
    "diagnoses": [
      "Developmental dysplasia of the hip",
      "Legg-Calve-Perthes disease"
    ]
  },
  {
    "symptom": "Diffuse swelling of a single digit ('sausage digit')",
    "diagnoses": [
      "Psoriatic arthritis",
      "Reactive arthritis"
    ]
  },
  {
    "symptom": "Rash, maculopapular, generalized, with fever",
    "diagnoses": [
      "Viral exanthem",
      "Drug eruption",
      "Syphilis"
    ]
  },
  {
    "symptom": "Rash, petechial, non-blanching",
    "diagnoses": [
      "Meningococcemia",
      "Immune thrombocytopenia",
      "Henoch-Schonlein purpura/IgA vasculitis"
    ]
  },
  {
    "symptom": "Rash with target lesions",
    "diagnoses": [
      "Erythema multiforme",
      "Stevens-Johnson syndrome/toxic epidermal necrolysis"
    ]
  },
  {
    "symptom": "Rash with mucosal involvement, blistering, fever",
    "diagnoses": [
      "Stevens-Johnson syndrome/toxic epidermal necrolysis"
    ]
  },
  {
    "symptom": "Vesicular rash, dermatomal distribution",
    "diagnoses": [
      "Herpes zoster (shingles)"
    ]
  },
  {
    "symptom": "Vesicular rash, grouped, recurrent, oral or genital",
    "diagnoses": [
      "Herpes simplex virus infection"
    ]
  },
  {
    "symptom": "Pruritic rash with linear burrows in finger webs",
    "diagnoses": [
      "Scabies"
    ]
  },
  {
    "symptom": "Urticaria, acute, widespread",
    "diagnoses": [
      "Allergic reaction (non-anaphylactic)",
      "Viral infection",
      "Chronic urticaria"
    ]
  },
  {
    "symptom": "Erythema, well-demarcated, warm and tender (leg)",
    "diagnoses": [
      "Cellulitis"
    ]
  },
  {
    "symptom": "Skin lesion, asymmetric with irregular border and color variation",
    "diagnoses": [
      "Malignant melanoma"
    ]
  },
  {
    "symptom": "Skin lesion, pearly papule with telangiectasia",
    "diagnoses": [
      "Basal cell carcinoma"
    ]
  },
  {
    "symptom": "Skin lesion, scaly and ulcerated, non-healing",
    "diagnoses": [
      "Squamous cell carcinoma"
    ]
  },
  {
    "symptom": "Yellow discoloration of skin/sclera (jaundice)",
    "diagnoses": [
      "Viral hepatitis",
      "Biliary obstruction (extrahepatic cholestasis)",
      "Hemolytic anemia"
    ]
  },
  {
    "symptom": "Punched-out ulcer over medial malleolus",
    "diagnoses": [
      "Venous stasis ulcer",
      "Arterial insufficiency ulcer",
      "Diabetic foot ulcer"
    ]
  },
  {
    "symptom": "Bullseye (target) rash with central clearing after tick bite",
    "diagnoses": [
      "Lyme disease"
    ]
  },
  {
    "symptom": "Cafe-au-lait spots with axillary freckling",
    "diagnoses": [
      "Neurofibromatosis type 1"
    ]
  },
  {
    "symptom": "Malar (butterfly) rash, photosensitive",
    "diagnoses": [
      "Systemic lupus erythematosus"
    ]
  },
  {
    "symptom": "Diffuse itching without visible rash",
    "diagnoses": [
      "Cholestatic liver disease",
      "Chronic kidney disease",
      "Lymphoma",
      "Iron deficiency anemia"
    ]
  },
  {
    "symptom": "Patchy hair loss, non-scarring",
    "diagnoses": [
      "Alopecia areata",
      "Tinea capitis",
      "Telogen effluvium"
    ]
  },
  {
    "symptom": "Nail pitting with associated joint pain",
    "diagnoses": [
      "Psoriatic arthritis",
      "Psoriasis"
    ]
  },
  {
    "symptom": "Dysuria with urinary urgency/frequency",
    "diagnoses": [
      "Urinary tract infection (cystitis)"
    ]
  },
  {
    "symptom": "Dysuria with flank pain and fever",
    "diagnoses": [
      "Acute pyelonephritis"
    ]
  },
  {
    "symptom": "Flank pain, colicky, radiating to groin",
    "diagnoses": [
      "Nephrolithiasis"
    ]
  },
  {
    "symptom": "Hematuria, gross, painless",
    "diagnoses": [
      "Bladder cancer",
      "Renal cell carcinoma",
      "Glomerulonephritis"
    ]
  },
  {
    "symptom": "Hematuria with proteinuria and edema",
    "diagnoses": [
      "Glomerulonephritis",
      "Nephrotic syndrome"
    ]
  },
  {
    "symptom": "Testicular pain, acute severe, with high-riding testis",
    "diagnoses": [
      "Testicular torsion"
    ]
  },
  {
    "symptom": "Testicular pain, gradual onset, with fever",
    "diagnoses": [
      "Epididymitis"
    ]
  },
  {
    "symptom": "Scrotal mass, painless",
    "diagnoses": [
      "Testicular cancer",
      "Hydrocele",
      "Varicocele"
    ]
  },
  {
    "symptom": "Urinary retention, acute, painful",
    "diagnoses": [
      "Benign prostatic hyperplasia",
      "Urethral stricture",
      "Anticholinergic toxicity"
    ]
  },
  {
    "symptom": "Urinary incontinence with cough or sneeze (stress)",
    "diagnoses": [
      "Stress urinary incontinence"
    ]
  },
  {
    "symptom": "Urinary incontinence, sudden urge with inability to hold",
    "diagnoses": [
      "Overactive bladder",
      "Urinary tract infection (cystitis)"
    ]
  },
  {
    "symptom": "Penile discharge, purulent",
    "diagnoses": [
      "Gonococcal urethritis",
      "Chlamydial urethritis",
      "Non-gonococcal urethritis"
    ]
  },
  {
    "symptom": "Vaginal discharge, thin gray, malodorous ('fishy')",
    "diagnoses": [
      "Bacterial vaginosis"
    ]
  },
  {
    "symptom": "Vaginal discharge, thick white curd-like, with itching",
    "diagnoses": [
      "Vulvovaginal candidiasis"
    ]
  },
  {
    "symptom": "Vaginal discharge, frothy yellow-green, malodorous",
    "diagnoses": [
      "Trichomoniasis"
    ]
  },
  {
    "symptom": "Genital ulcer, painless, indurated",
    "diagnoses": [
      "Syphilis"
    ]
  },
  {
    "symptom": "Genital ulcer, painful, multiple, grouped vesicles",
    "diagnoses": [
      "Herpes simplex virus infection",
      "Chancroid"
    ]
  },
  {
    "symptom": "Pelvic pain, cyclic, with dysmenorrhea",
    "diagnoses": [
      "Endometriosis",
      "Primary dysmenorrhea"
    ]
  },
  {
    "symptom": "Erectile dysfunction, progressive",
    "diagnoses": [
      "Peripheral arterial disease",
      "Type 2 diabetes mellitus",
      "Hypogonadism",
      "Erectile dysfunction (psychogenic/vascular)"
    ]
  },
  {
    "symptom": "Priapism, prolonged painful erection",
    "diagnoses": [
      "Sickle cell disease",
      "Drug-induced priapism"
    ]
  },
  {
    "symptom": "Ear pain with fever and bulging tympanic membrane",
    "diagnoses": [
      "Acute otitis media"
    ]
  },
  {
    "symptom": "Ear pain, worse with tragus traction, with discharge",
    "diagnoses": [
      "Otitis externa"
    ]
  },
  {
    "symptom": "Sudden unilateral hearing loss",
    "diagnoses": [
      "Sudden sensorineural hearing loss",
      "Acoustic neuroma",
      "Ischemic stroke"
    ]
  },
  {
    "symptom": "Tinnitus, unilateral, pulsatile",
    "diagnoses": [
      "Acoustic neuroma",
      "Glomus tumor",
      "Vascular anomaly"
    ]
  },
  {
    "symptom": "Sore throat with tonsillar exudate and fever",
    "diagnoses": [
      "Streptococcal pharyngitis",
      "Infectious mononucleosis"
    ]
  },
  {
    "symptom": "Severe sore throat with drooling and muffled ('hot potato') voice",
    "diagnoses": [
      "Peritonsillar abscess",
      "Epiglottitis"
    ]
  },
  {
    "symptom": "Nasal congestion with facial pressure and purulent discharge",
    "diagnoses": [
      "Acute bacterial sinusitis"
    ]
  },
  {
    "symptom": "Epistaxis, anterior, recurrent",
    "diagnoses": [
      "Local nasal trauma/dry mucosa (epistaxis)",
      "Hypertension",
      "Coagulopathy"
    ]
  },
  {
    "symptom": "Epistaxis, posterior, severe",
    "diagnoses": [
      "Coagulopathy",
      "Hypertensive emergency",
      "Nasopharyngeal carcinoma"
    ]
  },
  {
    "symptom": "Hoarseness with significant smoking history",
    "diagnoses": [
      "Laryngeal cancer",
      "Vocal cord polyp"
    ]
  },
  {
    "symptom": "Dysphagia with palpable neck mass",
    "diagnoses": [
      "Head and neck cancer",
      "Zenker's diverticulum"
    ]
  },
  {
    "symptom": "Episodic vertigo with ear fullness and tinnitus",
    "diagnoses": [
      "Meniere's disease"
    ]
  },
  {
    "symptom": "Unilateral nasal obstruction with recurrent epistaxis in adolescent male",
    "diagnoses": [
      "Juvenile nasopharyngeal angiofibroma"
    ]
  },
  {
    "symptom": "Acute loss of sense of smell",
    "diagnoses": [
      "COVID-19",
      "Nasal polyps",
      "Traumatic brain injury"
    ]
  },
  {
    "symptom": "Midline neck mass that moves with swallowing",
    "diagnoses": [
      "Thyroglossal duct cyst",
      "Thyroid nodule"
    ]
  },
  {
    "symptom": "Lateral neck mass in a young adult",
    "diagnoses": [
      "Branchial cleft cyst",
      "Reactive lymphadenopathy",
      "Lymphoma"
    ]
  },
  {
    "symptom": "Snoring with daytime somnolence",
    "diagnoses": [
      "Obstructive sleep apnea",
      "Adenotonsillar hypertrophy (child)"
    ]
  },
  {
    "symptom": "Globus sensation (persistent lump-in-throat feeling)",
    "diagnoses": [
      "GERD (gastroesophageal reflux disease)",
      "Anxiety disorder",
      "Zenker's diverticulum"
    ]
  },
  {
    "symptom": "Red eye, painful, with vision loss and mid-dilated pupil",
    "diagnoses": [
      "Acute angle-closure glaucoma"
    ]
  },
  {
    "symptom": "Red eye, painless, diffuse, self-limited",
    "diagnoses": [
      "Viral conjunctivitis",
      "Subconjunctival hemorrhage"
    ]
  },
  {
    "symptom": "Red eye with purulent discharge",
    "diagnoses": [
      "Bacterial conjunctivitis"
    ]
  },
  {
    "symptom": "Eye pain with photophobia and ciliary flush",
    "diagnoses": [
      "Anterior uveitis",
      "Infectious keratitis"
    ]
  },
  {
    "symptom": "Sudden painless monocular vision loss",
    "diagnoses": [
      "Central retinal artery occlusion",
      "Retinal detachment",
      "Giant cell arteritis"
    ]
  },
  {
    "symptom": "Vision loss, painless, described as a curtain coming down",
    "diagnoses": [
      "Retinal detachment"
    ]
  },
  {
    "symptom": "Vision loss with headache and jaw claudication in an elderly patient",
    "diagnoses": [
      "Giant cell arteritis"
    ]
  },
  {
    "symptom": "New floaters and flashes of light",
    "diagnoses": [
      "Retinal detachment",
      "Posterior vitreous detachment"
    ]
  },
  {
    "symptom": "New double vision (diplopia)",
    "diagnoses": [
      "Cranial nerve palsy (III/IV/VI)",
      "Myasthenia gravis",
      "Thyroid eye disease (Graves' ophthalmopathy)"
    ]
  },
  {
    "symptom": "Unilateral eyelid drooping (ptosis)",
    "diagnoses": [
      "Cranial nerve palsy (III/IV/VI)",
      "Myasthenia gravis",
      "Horner syndrome"
    ]
  },
  {
    "symptom": "Unilateral eye protrusion (proptosis)",
    "diagnoses": [
      "Thyroid eye disease (Graves' ophthalmopathy)",
      "Orbital cellulitis",
      "Orbital tumor"
    ]
  },
  {
    "symptom": "Eye trauma with blood in the anterior chamber (hyphema)",
    "diagnoses": [
      "Traumatic hyphema",
      "Globe rupture"
    ]
  },
  {
    "symptom": "Gradual painless central vision loss",
    "diagnoses": [
      "Age-related macular degeneration",
      "Cataract"
    ]
  },
  {
    "symptom": "Gradual painless peripheral vision loss",
    "diagnoses": [
      "Open-angle glaucoma",
      "Retinitis pigmentosa"
    ]
  },
  {
    "symptom": "Eye redness and pain with contact lens use",
    "diagnoses": [
      "Infectious keratitis",
      "Corneal abrasion"
    ]
  },
  {
    "symptom": "Periorbital swelling and erythema with fever",
    "diagnoses": [
      "Orbital cellulitis",
      "Preseptal cellulitis"
    ]
  },
  {
    "symptom": "Foreign body sensation with tearing",
    "diagnoses": [
      "Corneal abrasion",
      "Ocular foreign body",
      "Dry eye syndrome"
    ]
  },
  {
    "symptom": "Depressed mood, persistent (>2 weeks), with anhedonia",
    "diagnoses": [
      "Major depressive disorder"
    ]
  },
  {
    "symptom": "Elevated mood with decreased sleep need and grandiosity",
    "diagnoses": [
      "Bipolar disorder",
      "manic episode"
    ]
  },
  {
    "symptom": "Excessive worry across multiple domains, >6 months",
    "diagnoses": [
      "Generalized anxiety disorder"
    ]
  },
  {
    "symptom": "Recurrent unexpected panic attacks with palpitations and fear of dying",
    "diagnoses": [
      "Panic disorder"
    ]
  },
  {
    "symptom": "Intrusive thoughts with repetitive compulsive behaviors",
    "diagnoses": [
      "Obsessive-compulsive disorder"
    ]
  },
  {
    "symptom": "Flashbacks and hyperarousal following a traumatic event",
    "diagnoses": [
      "Post-traumatic stress disorder"
    ]
  },
  {
    "symptom": "Auditory hallucinations with disorganized thought",
    "diagnoses": [
      "Schizophrenia",
      "Substance-induced psychosis"
    ]
  },
  {
    "symptom": "Social withdrawal with flat affect",
    "diagnoses": [
      "Schizophrenia",
      "Major depressive disorder"
    ]
  },
  {
    "symptom": "Restricted eating with fear of weight gain and low BMI",
    "diagnoses": [
      "Anorexia nervosa"
    ]
  },
  {
    "symptom": "Binge eating with compensatory purging behavior",
    "diagnoses": [
      "Bulimia nervosa"
    ]
  },
  {
    "symptom": "Suicidal ideation with a specific plan",
    "diagnoses": [
      "Major depressive disorder",
      "Acute psychosocial crisis"
    ]
  },
  {
    "symptom": "Recurrent self-harm behavior",
    "diagnoses": [
      "Borderline personality disorder",
      "Major depressive disorder"
    ]
  },
  {
    "symptom": "Memory complaints with preserved insight and worry",
    "diagnoses": [
      "Pseudodementia (depression-related cognitive impairment)",
      "Mild cognitive impairment"
    ]
  },
  {
    "symptom": "Inattention and hyperactivity, childhood onset",
    "diagnoses": [
      "Attention-deficit/hyperactivity disorder"
    ]
  },
  {
    "symptom": "Substance craving with tolerance and withdrawal symptoms",
    "diagnoses": [
      "Substance use disorder"
    ]
  },
  {
    "symptom": "Chronic somatic complaints without medical explanation",
    "diagnoses": [
      "Somatic symptom disorder"
    ]
  },
  {
    "symptom": "Episodes of depersonalization/derealization",
    "diagnoses": [
      "Dissociative disorder",
      "Post-traumatic stress disorder"
    ]
  },
  {
    "symptom": "Postpartum sadness with intrusive thoughts of harming the infant",
    "diagnoses": [
      "Postpartum depression",
      "Postpartum psychosis"
    ]
  },
  {
    "symptom": "Polyuria, polydipsia, and polyphagia with weight loss",
    "diagnoses": [
      "Type 1 diabetes mellitus",
      "Type 2 diabetes mellitus"
    ]
  },
  {
    "symptom": "Weight gain with cold intolerance and constipation",
    "diagnoses": [
      "Hypothyroidism"
    ]
  },
  {
    "symptom": "Weight loss with heat intolerance, tremor, and tachycardia",
    "diagnoses": [
      "Hyperthyroidism (Graves' disease)"
    ]
  },
  {
    "symptom": "Anterior neck swelling that moves with swallowing",
    "diagnoses": [
      "Goiter",
      "Thyroid nodule",
      "Thyroiditis"
    ]
  },
  {
    "symptom": "Moon facies with central obesity and purple striae",
    "diagnoses": [
      "Cushing's syndrome"
    ]
  },
  {
    "symptom": "Hyperpigmentation with hypotension and weight loss",
    "diagnoses": [
      "Addison's disease (primary adrenal insufficiency)"
    ]
  },
  {
    "symptom": "Episodic hypertension with headache, palpitations, and diaphoresis",
    "diagnoses": [
      "Pheochromocytoma"
    ]
  },
  {
    "symptom": "Hirsutism with irregular menses",
    "diagnoses": [
      "Polycystic ovary syndrome",
      "Congenital adrenal hyperplasia"
    ]
  },
  {
    "symptom": "Galactorrhea with amenorrhea",
    "diagnoses": [
      "Prolactinoma/hyperprolactinemia"
    ]
  },
  {
    "symptom": "Progressive enlargement of hands/feet with coarse facial features",
    "diagnoses": [
      "Acromegaly"
    ]
  },
  {
    "symptom": "Recurrent fasting hypoglycemia",
    "diagnoses": [
      "Insulinoma",
      "Exogenous insulin use/factitious hypoglycemia"
    ]
  },
  {
    "symptom": "Polyuria with dilute urine and normal serum glucose",
    "diagnoses": [
      "Diabetes insipidus"
    ]
  },
  {
    "symptom": "Bone pain with elevated serum calcium",
    "diagnoses": [
      "Primary hyperparathyroidism",
      "Bone metastasis"
    ]
  },
  {
    "symptom": "Muscle cramps and perioral numbness/tetany",
    "diagnoses": [
      "Hypocalcemia",
      "Hypoparathyroidism"
    ]
  },
  {
    "symptom": "Delayed puberty",
    "diagnoses": [
      "Constitutional delay of growth",
      "Hypogonadism",
      "Turner syndrome"
    ]
  },
  {
    "symptom": "Short stature, disproportionate",
    "diagnoses": [
      "Growth hormone deficiency",
      "Hypothyroidism",
      "Achondroplasia"
    ]
  },
  {
    "symptom": "Flushing episodes with diarrhea",
    "diagnoses": [
      "Carcinoid syndrome"
    ]
  },
  {
    "symptom": "Fatigue with pallor and exertional dyspnea",
    "diagnoses": [
      "Iron deficiency anemia",
      "Anemia of chronic disease"
    ]
  },
  {
    "symptom": "Fatigue with jaundice and dark urine",
    "diagnoses": [
      "Hemolytic anemia"
    ]
  },
  {
    "symptom": "Easy bruising with petechiae",
    "diagnoses": [
      "Immune thrombocytopenic purpura (ITP)",
      "Leukemia (acute)"
    ]
  },
  {
    "symptom": "Recurrent infections with low white cell count",
    "diagnoses": [
      "Neutropenia",
      "Leukemia (acute)",
      "Aplastic anemia"
    ]
  },
  {
    "symptom": "Bone pain with anemia and renal insufficiency",
    "diagnoses": [
      "Multiple myeloma"
    ]
  },
  {
    "symptom": "Splenomegaly with fatigue",
    "diagnoses": [
      "Lymphoma",
      "Chronic myeloid leukemia",
      "Myelofibrosis",
      "Infectious mononucleosis"
    ]
  },
  {
    "symptom": "Unprovoked venous thromboembolism",
    "diagnoses": [
      "Inherited thrombophilia (Factor V Leiden)",
      "Malignancy (unspecified/occult)",
      "Antiphospholipid syndrome"
    ]
  },
  {
    "symptom": "Recurrent pregnancy loss with history of clotting",
    "diagnoses": [
      "Antiphospholipid syndrome"
    ]
  },
  {
    "symptom": "Excessive bleeding after minor trauma or surgery, lifelong pattern",
    "diagnoses": [
      "Hemophilia",
      "Von Willebrand disease"
    ]
  },
  {
    "symptom": "Joint swelling after minor trauma (hemarthrosis)",
    "diagnoses": [
      "Hemophilia"
    ]
  },
  {
    "symptom": "Fatigue with numbness/tingling and glossitis",
    "diagnoses": [
      "Vitamin B12 deficiency"
    ]
  },
  {
    "symptom": "Pallor with koilonychia and pica",
    "diagnoses": [
      "Iron deficiency anemia"
    ]
  },
  {
    "symptom": "Recurrent sinopulmonary infections since childhood",
    "diagnoses": [
      "Common variable immunodeficiency",
      "Selective IgA deficiency"
    ]
  },
  {
    "symptom": "Joint pain and rash with photosensitivity and positive ANA",
    "diagnoses": [
      "Systemic lupus erythematosus"
    ]
  },
  {
    "symptom": "Chronic dry eyes and dry mouth",
    "diagnoses": [
      "Sjogren's syndrome"
    ]
  },
  {
    "symptom": "Raynaud's phenomenon with skin thickening",
    "diagnoses": [
      "Systemic sclerosis (scleroderma)"
    ]
  },
  {
    "symptom": "Recurrent DVT with livedo reticularis",
    "diagnoses": [
      "Antiphospholipid syndrome"
    ]
  },
  {
    "symptom": "Painful swelling of the parotid/lacrimal glands",
    "diagnoses": [
      "Sjogren's syndrome",
      "Sarcoidosis",
      "Mumps"
    ]
  },
  {
    "symptom": "Fever in a neonate (<28 days old)",
    "diagnoses": [
      "Neonatal sepsis",
      "Neonatal urinary tract infection",
      "Neonatal meningitis",
      "Neonatal herpes simplex infection"
    ]
  },
  {
    "symptom": "Failure to thrive in infancy",
    "diagnoses": [
      "Inadequate caloric intake",
      "Congenital heart disease",
      "Cystic fibrosis",
      "Malabsorption syndrome",
      "Elder abuse/neglect"
    ]
  },
  {
    "symptom": "Projectile non-bilious vomiting in infant age 2-8 weeks",
    "diagnoses": [
      "Pyloric stenosis"
    ]
  },
  {
    "symptom": "Bilious vomiting in a neonate",
    "diagnoses": [
      "Intestinal malrotation with volvulus",
      "Intestinal atresia"
    ]
  },
  {
    "symptom": "Currant jelly stool with episodic abdominal pain",
    "diagnoses": [
      "Intussusception"
    ]
  },
  {
    "symptom": "Barky cough with inspiratory stridor",
    "diagnoses": [
      "Croup (laryngotracheobronchitis)"
    ]
  },
  {
    "symptom": "Drooling with high fever and toxic appearance",
    "diagnoses": [
      "Epiglottitis"
    ]
  },
  {
    "symptom": "Fever with rash, desquamation, and strawberry tongue",
    "diagnoses": [
      "Kawasaki disease",
      "Scarlet fever",
      "Toxic shock syndrome"
    ]
  },
  {
    "symptom": "Limp with fever in a child",
    "diagnoses": [
      "Septic arthritis",
      "Transient synovitis",
      "Osteomyelitis"
    ]
  },
  {
    "symptom": "Developmental regression",
    "diagnoses": [
      "Autism spectrum disorder",
      "Rett syndrome",
      "Genetic/metabolic syndrome (unspecified)"
    ]
  },
  {
    "symptom": "Global delayed developmental milestones",
    "diagnoses": [
      "Cerebral palsy",
      "Genetic/metabolic syndrome (unspecified)",
      "Hypothyroidism"
    ]
  },
  {
    "symptom": "Unexplained bruising in patterns inconsistent with reported history",
    "diagnoses": [
      "Non-accidental trauma (child abuse)",
      "Coagulopathy"
    ]
  },
  {
    "symptom": "Fever with petechial rash in an ill-appearing infant",
    "diagnoses": [
      "Meningococcemia",
      "Sepsis/bacteremia"
    ]
  },
  {
    "symptom": "Primary nocturnal enuresis, age >5 years",
    "diagnoses": [
      "Primary nocturnal enuresis",
      "Urinary tract infection (cystitis)",
      "Type 2 diabetes mellitus"
    ]
  },
  {
    "symptom": "Failure to pass meconium within 48 hours of birth",
    "diagnoses": [
      "Hirschsprung disease",
      "Cystic fibrosis"
    ]
  },
  {
    "symptom": "Recurrent wheezing in an infant during viral illness",
    "diagnoses": [
      "Bronchiolitis (RSV)",
      "Asthma"
    ]
  },
  {
    "symptom": "Growth failure with recurrent respiratory infections and greasy stools",
    "diagnoses": [
      "Cystic fibrosis"
    ]
  },
  {
    "symptom": "Precocious puberty",
    "diagnoses": [
      "Central precocious puberty",
      "McCune-Albright syndrome",
      "Adrenal or gonadal tumor"
    ]
  },
  {
    "symptom": "Fever, cyclic/periodic, after travel to an endemic area",
    "diagnoses": [
      "Malaria",
      "Relapsing fever"
    ]
  },
  {
    "symptom": "Fever with rash after travel to Southeast Asia or the Caribbean",
    "diagnoses": [
      "Dengue fever",
      "Chikungunya",
      "Zika virus infection"
    ]
  },
  {
    "symptom": "Fever with jaundice after freshwater exposure",
    "diagnoses": [
      "Leptospirosis"
    ]
  },
  {
    "symptom": "Fever with eschar and rash after a tick bite",
    "diagnoses": [
      "Rocky Mountain spotted fever"
    ]
  },
  {
    "symptom": "Fever with expanding bullseye rash after a tick bite (US Northeast)",
    "diagnoses": [
      "Lyme disease"
    ]
  },
  {
    "symptom": "Prolonged fever with weight loss, night sweats, and cough",
    "diagnoses": [
      "Tuberculosis"
    ]
  },
  {
    "symptom": "Fever with hemorrhagic manifestations after travel to West Africa",
    "diagnoses": [
      "Viral hemorrhagic fever (Ebola",
      "Lassa)"
    ]
  },
  {
    "symptom": "Fever with hepatosplenomegaly after Middle East/Mediterranean travel and unpasteurized dairy exposure",
    "diagnoses": [
      "Brucellosis"
    ]
  },
  {
    "symptom": "Fever with new heart murmur and embolic phenomena",
    "diagnoses": [
      "Infective endocarditis"
    ]
  },
  {
    "symptom": "Fever with severe headache and neck stiffness",
    "diagnoses": [
      "Bacterial meningitis"
    ]
  },
  {
    "symptom": "Fever with altered mental status and focal neurologic signs",
    "diagnoses": [
      "Herpes simplex encephalitis",
      "Brain abscess"
    ]
  },
  {
    "symptom": "Recurrent fevers with sore throat, aphthous ulcers, and cervical adenitis in a child",
    "diagnoses": [
      "PFAPA syndrome"
    ]
  },
  {
    "symptom": "New-onset heart failure in a returning traveler from Latin America",
    "diagnoses": [
      "Chagas disease"
    ]
  },
  {
    "symptom": "Persistent fever with diarrhea in an HIV-positive patient",
    "diagnoses": [
      "Opportunistic GI infection (Cryptosporidium",
      "CMV colitis",
      "MAC)"
    ]
  },
  {
    "symptom": "Fever with genital or perianal ulcers and lymphadenopathy",
    "diagnoses": [
      "Lymphogranuloma venereum",
      "Herpes simplex virus infection",
      "Chancroid"
    ]
  },
  {
    "symptom": "Painful swollen lymph node (bubo) after flea exposure",
    "diagnoses": [
      "Plague (Yersinia pestis)"
    ]
  },
  {
    "symptom": "Fever with productive cough and hemoptysis in an immunosuppressed patient",
    "diagnoses": [
      "Tuberculosis",
      "Invasive fungal pneumonia",
      "Pneumocystis pneumonia"
    ]
  },
  {
    "symptom": "Fever after an animal bite with agitation and hydrophobia",
    "diagnoses": [
      "Rabies"
    ]
  },
  {
    "symptom": "Recurrent fever with abdominal pain and serositis (Mediterranean ancestry)",
    "diagnoses": [
      "Familial Mediterranean fever"
    ]
  },
  {
    "symptom": "Unintentional weight loss with new abdominal mass",
    "diagnoses": [
      "Gastrointestinal malignancy",
      "Lymphoma",
      "Renal cell carcinoma"
    ]
  },
  {
    "symptom": "New palpable breast lump, firm and non-tender",
    "diagnoses": [
      "Breast cancer",
      "Fibroadenoma"
    ]
  },
  {
    "symptom": "Nipple discharge, bloody, unilateral",
    "diagnoses": [
      "Breast cancer",
      "Intraductal papilloma"
    ]
  },
  {
    "symptom": "Persistent hoarseness with hemoptysis and smoking history",
    "diagnoses": [
      "Laryngeal cancer",
      "Lung cancer"
    ]
  },
  {
    "symptom": "New progressive dysphagia in an older adult",
    "diagnoses": [
      "Esophageal cancer"
    ]
  },
  {
    "symptom": "Rectal bleeding with change in bowel habit, age over 50",
    "diagnoses": [
      "Colorectal cancer"
    ]
  },
  {
    "symptom": "Postmenopausal vaginal bleeding",
    "diagnoses": [
      "Endometrial cancer",
      "Cervical cancer",
      "Atrophic vaginitis"
    ]
  },
  {
    "symptom": "Painless gross hematuria in a smoker",
    "diagnoses": [
      "Bladder cancer"
    ]
  },
  {
    "symptom": "New seizure in an adult with headache and personality change",
    "diagnoses": [
      "Primary brain tumor",
      "Brain metastasis"
    ]
  },
  {
    "symptom": "Unremitting bone pain, worse at night, with weight loss",
    "diagnoses": [
      "Bone metastasis",
      "Multiple myeloma",
      "Primary bone tumor"
    ]
  },
  {
    "symptom": "Cachexia with early satiety and abdominal distension",
    "diagnoses": [
      "Ovarian cancer",
      "Pancreatic cancer",
      "Peritoneal carcinomatosis"
    ]
  },
  {
    "symptom": "Supraclavicular lymphadenopathy (Virchow's node)",
    "diagnoses": [
      "Malignancy (unspecified/occult)"
    ]
  },
  {
    "symptom": "Changing mole with irregular border/color (ABCDE features)",
    "diagnoses": [
      "Malignant melanoma"
    ]
  },
  {
    "symptom": "Persistent cough with weight loss and clubbing in a smoker",
    "diagnoses": [
      "Lung cancer"
    ]
  },
  {
    "symptom": "Jaundice with painless weight loss and palpable gallbladder (Courvoisier's sign)",
    "diagnoses": [
      "Pancreatic cancer",
      "Cholangiocarcinoma"
    ]
  },
  {
    "symptom": "New painless testicular mass in a young male",
    "diagnoses": [
      "Testicular cancer"
    ]
  },
  {
    "symptom": "Non-healing oral ulcer or leukoplakia in a smoker/tobacco chewer",
    "diagnoses": [
      "Oral squamous cell carcinoma"
    ]
  },
  {
    "symptom": "Facial swelling with distended neck veins (superior vena cava syndrome)",
    "diagnoses": [
      "Lung cancer",
      "Lymphoma",
      "Mediastinal mass"
    ]
  },
  {
    "symptom": "Vaginal bleeding, first trimester, with cramping",
    "diagnoses": [
      "Threatened miscarriage",
      "Ectopic pregnancy",
      "Molar pregnancy"
    ]
  },
  {
    "symptom": "Abdominal pain with vaginal bleeding, positive pregnancy test, adnexal tenderness",
    "diagnoses": [
      "Ectopic pregnancy"
    ]
  },
  {
    "symptom": "Vaginal bleeding, third trimester, painless",
    "diagnoses": [
      "Placenta previa"
    ]
  },
  {
    "symptom": "Vaginal bleeding, third trimester, painful, with rigid abdomen",
    "diagnoses": [
      "Placental abruption"
    ]
  },
  {
    "symptom": "Severe headache with hypertension and proteinuria in pregnancy",
    "diagnoses": [
      "Preeclampsia"
    ]
  },
  {
    "symptom": "New seizure in pregnancy with hypertension",
    "diagnoses": [
      "Eclampsia"
    ]
  },
  {
    "symptom": "Right upper quadrant pain with elevated liver enzymes and low platelets in pregnancy",
    "diagnoses": [
      "HELLP syndrome"
    ]
  },
  {
    "symptom": "Excessive nausea/vomiting, unable to tolerate oral intake, in pregnancy",
    "diagnoses": [
      "Hyperemesis gravidarum"
    ]
  },
  {
    "symptom": "Decreased fetal movement",
    "diagnoses": [
      "Fetal distress",
      "Fetal demise"
    ]
  },
  {
    "symptom": "Leakage of fluid with contractions before 37 weeks",
    "diagnoses": [
      "Preterm premature rupture of membranes"
    ]
  },
  {
    "symptom": "Regular contractions before 37 weeks with cervical change",
    "diagnoses": [
      "Preterm labor"
    ]
  },
  {
    "symptom": "Sudden severe abdominal pain in pregnancy with hypotension",
    "diagnoses": [
      "Placental abruption",
      "Uterine rupture",
      "Ectopic pregnancy"
    ]
  },
  {
    "symptom": "Severe pruritus of palms/soles in the third trimester",
    "diagnoses": [
      "Intrahepatic cholestasis of pregnancy"
    ]
  },
  {
    "symptom": "Fever with uterine tenderness postpartum",
    "diagnoses": [
      "Postpartum endometritis"
    ]
  },
  {
    "symptom": "Postpartum hemorrhage, heavy bleeding after delivery",
    "diagnoses": [
      "Uterine atony",
      "Retained placenta",
      "Genital tract trauma"
    ]
  },
  {
    "symptom": "Calf swelling and pain during pregnancy or postpartum",
    "diagnoses": [
      "Deep vein thrombosis"
    ]
  },
  {
    "symptom": "Sudden dyspnea postpartum with pleuritic chest pain",
    "diagnoses": [
      "Pulmonary embolism",
      "Amniotic fluid embolism"
    ]
  },
  {
    "symptom": "Excessive fundal size for gestational age",
    "diagnoses": [
      "Polyhydramnios",
      "Gestational diabetes",
      "Multiple gestation"
    ]
  },
  {
    "symptom": "Sudden facial/lip swelling with difficulty breathing after eating",
    "diagnoses": [
      "Anaphylaxis"
    ]
  },
  {
    "symptom": "Hives with wheezing and hypotension after medication administration",
    "diagnoses": [
      "Anaphylaxis"
    ]
  },
  {
    "symptom": "Localized swelling and itching after an insect sting",
    "diagnoses": [
      "Allergic reaction (non-anaphylactic)",
      "Anaphylaxis"
    ]
  },
  {
    "symptom": "Recurrent angioedema without urticaria",
    "diagnoses": [
      "Hereditary angioedema (C1 esterase inhibitor deficiency)",
      "ACE inhibitor-induced angioedema"
    ]
  },
  {
    "symptom": "Seasonal sneezing with clear rhinorrhea and itchy eyes",
    "diagnoses": [
      "Allergic rhinitis"
    ]
  },
  {
    "symptom": "Well-demarcated contact rash at site of jewelry or topical exposure",
    "diagnoses": [
      "Allergic contact dermatitis"
    ]
  },
  {
    "symptom": "Widespread rash with fever and eosinophilia weeks after starting a new medication",
    "diagnoses": [
      "Drug reaction with eosinophilia and systemic symptoms (DRESS)"
    ]
  },
  {
    "symptom": "Recurrent wheezing triggered by a specific allergen",
    "diagnoses": [
      "Asthma"
    ]
  },
  {
    "symptom": "Chronic urticaria, daily, for more than 6 weeks",
    "diagnoses": [
      "Chronic urticaria"
    ]
  },
  {
    "symptom": "Rash and diarrhea after eating shellfish or tree nuts",
    "diagnoses": [
      "Food allergy"
    ]
  },
  {
    "symptom": "Immediate hives after latex glove exposure",
    "diagnoses": [
      "Latex allergy"
    ]
  },
  {
    "symptom": "Rash, arthralgia, and fever days after an antibiotic course",
    "diagnoses": [
      "Serum sickness-like reaction"
    ]
  },
  {
    "symptom": "Anaphylaxis occurring intraoperatively",
    "diagnoses": [
      "Latex allergy",
      "Anaphylaxis"
    ]
  },
  {
    "symptom": "Hives and facial flushing during exercise",
    "diagnoses": [
      "Exercise-induced anaphylaxis",
      "Cholinergic urticaria"
    ]
  },
  {
    "symptom": "Recurrent sinusitis with asthma, nasal polyps, and aspirin sensitivity",
    "diagnoses": [
      "Aspirin-exacerbated respiratory disease (Samter's triad)"
    ]
  },
  {
    "symptom": "Chronic flexural eczema with personal/family history of asthma and allergies",
    "diagnoses": [
      "Atopic dermatitis"
    ]
  },
  {
    "symptom": "Altered mental status with pinpoint pupils and respiratory depression",
    "diagnoses": [
      "Opioid overdose"
    ]
  },
  {
    "symptom": "Agitation, hyperthermia, dilated pupils, and tachycardia",
    "diagnoses": [
      "Sympathomimetic toxicity (cocaine",
      "amphetamines)"
    ]
  },
  {
    "symptom": "Tremor, tachycardia, diaphoresis, and seizure 24-72 hours after last drink",
    "diagnoses": [
      "Alcohol withdrawal syndrome"
    ]
  },
  {
    "symptom": "Dry flushed skin, dilated pupils, urinary retention, confusion",
    "diagnoses": [
      "Anticholinergic toxicity"
    ]
  },
  {
    "symptom": "Nausea, vomiting, and malaise 4-12 hours after acetaminophen ingestion",
    "diagnoses": [
      "Acetaminophen (paracetamol) overdose"
    ]
  },
  {
    "symptom": "Jaundice and right upper quadrant pain 3-5 days after a large acetaminophen ingestion",
    "diagnoses": [
      "Acetaminophen (paracetamol) overdose"
    ]
  },
  {
    "symptom": "Tinnitus, hyperventilation, and tachypnea after aspirin ingestion",
    "diagnoses": [
      "Salicylate toxicity"
    ]
  },
  {
    "symptom": "Slurred speech, ataxia, and respiratory depression after sedative use",
    "diagnoses": [
      "Benzodiazepine overdose",
      "Acute alcohol intoxication"
    ]
  },
  {
    "symptom": "Seizure with metabolic acidosis after antifreeze ingestion",
    "diagnoses": [
      "Ethylene glycol poisoning"
    ]
  },
  {
    "symptom": "Vision loss with metabolic acidosis after ingestion of homemade alcohol",
    "diagnoses": [
      "Methanol poisoning"
    ]
  },
  {
    "symptom": "Cherry-red skin with headache and confusion after smoke exposure",
    "diagnoses": [
      "Carbon monoxide poisoning"
    ]
  },
  {
    "symptom": "Garlic breath odor with GI symptoms and peripheral neuropathy",
    "diagnoses": [
      "Arsenic poisoning"
    ]
  },
  {
    "symptom": "Abdominal pain with anemia and cognitive decline in a child",
    "diagnoses": [
      "Lead poisoning"
    ]
  },
  {
    "symptom": "Yawning, rhinorrhea, piloerection, and muscle aches 12-48 hours after last opioid use",
    "diagnoses": [
      "Opioid withdrawal"
    ]
  },
  {
    "symptom": "Seizure and autonomic instability after abrupt benzodiazepine cessation",
    "diagnoses": [
      "Benzodiazepine withdrawal"
    ]
  },
  {
    "symptom": "Tactile hallucinations ('bugs crawling') with stimulant use",
    "diagnoses": [
      "Substance-induced psychosis"
    ]
  },
  {
    "symptom": "Hyperthermia, clonus, and agitation after combining SSRIs/MAOIs",
    "diagnoses": [
      "Serotonin syndrome"
    ]
  },
  {
    "symptom": "Muscle rigidity, hyperthermia, and altered mental status after antipsychotic use",
    "diagnoses": [
      "Neuroleptic malignant syndrome"
    ]
  },
  {
    "symptom": "Confusion with hot dry skin and core temperature above 40C after exertion in heat",
    "diagnoses": [
      "Heat stroke"
    ]
  },
  {
    "symptom": "Muscle cramps with heavy sweating during heat exposure",
    "diagnoses": [
      "Heat cramps"
    ]
  },
  {
    "symptom": "Weakness and nausea with normal mental status during heat exposure",
    "diagnoses": [
      "Heat exhaustion"
    ]
  },
  {
    "symptom": "Numbness and pallor of digits after cold exposure",
    "diagnoses": [
      "Frostbite"
    ]
  },
  {
    "symptom": "Shivering with confusion and core temperature below 35C",
    "diagnoses": [
      "Hypothermia"
    ]
  },
  {
    "symptom": "Skin mottling and pain after prolonged cold, wet exposure without freezing",
    "diagnoses": [
      "Nonfreezing cold injury (trench foot)"
    ]
  },
  {
    "symptom": "Headache and nausea at high altitude after recent rapid ascent",
    "diagnoses": [
      "Acute mountain sickness"
    ]
  },
  {
    "symptom": "Confusion and ataxia at high altitude",
    "diagnoses": [
      "High-altitude cerebral edema"
    ]
  },
  {
    "symptom": "Dyspnea and cough with hypoxia at high altitude",
    "diagnoses": [
      "High-altitude pulmonary edema"
    ]
  },
  {
    "symptom": "Severe sunburn with blistering and systemic symptoms",
    "diagnoses": [
      "Severe sunburn/phototoxic reaction"
    ]
  },
  {
    "symptom": "Tetanic muscle spasms after a puncture wound in an unvaccinated patient",
    "diagnoses": [
      "Tetanus"
    ]
  },
  {
    "symptom": "Local tissue necrosis after a spider bite",
    "diagnoses": [
      "Brown recluse spider envenomation"
    ]
  },
  {
    "symptom": "Neurotoxic symptoms after a snake bite",
    "diagnoses": [
      "Snake envenomation"
    ]
  },
  {
    "symptom": "Ear pain after diving or flying (barotrauma)",
    "diagnoses": [
      "Otic barotrauma"
    ]
  },
  {
    "symptom": "Confusion and joint pain after rapid ascent from a dive",
    "diagnoses": [
      "Decompression sickness"
    ]
  },
  {
    "symptom": "Respiratory distress after near-drowning",
    "diagnoses": [
      "Submersion injury/aspiration pneumonitis"
    ]
  },
  {
    "symptom": "Cardiac arrhythmia after an electrical injury",
    "diagnoses": [
      "Electrical burn injury"
    ]
  },
  {
    "symptom": "Eye pain and vision changes after chemical splash",
    "diagnoses": [
      "Chemical ocular burn"
    ]
  },
  {
    "symptom": "Fever on postoperative day 1-2",
    "diagnoses": [
      "Atelectasis"
    ]
  },
  {
    "symptom": "Fever on postoperative day 3-5 with productive cough",
    "diagnoses": [
      "Postoperative/hospital-acquired pneumonia",
      "Urinary tract infection (cystitis)"
    ]
  },
  {
    "symptom": "Wound erythema, warmth, and purulent drainage",
    "diagnoses": [
      "Surgical site infection"
    ]
  },
  {
    "symptom": "Wound dehiscence with visible fascia or bowel",
    "diagnoses": [
      "Fascial dehiscence/evisceration"
    ]
  },
  {
    "symptom": "Reducible bulge at an old surgical incision site",
    "diagnoses": [
      "Incisional hernia"
    ]
  },
  {
    "symptom": "Calf pain and swelling in the postoperative period",
    "diagnoses": [
      "Deep vein thrombosis"
    ]
  },
  {
    "symptom": "Sudden dyspnea and hypoxia in the postoperative period",
    "diagnoses": [
      "Pulmonary embolism"
    ]
  },
  {
    "symptom": "Persistent nausea/vomiting and abdominal distension after abdominal surgery",
    "diagnoses": [
      "Postoperative ileus",
      "Small bowel obstruction"
    ]
  },
  {
    "symptom": "Decreased urine output after surgery",
    "diagnoses": [
      "Acute kidney injury",
      "Hypovolemic shock",
      "Urinary retention"
    ]
  },
  {
    "symptom": "Acute confusion in an elderly patient after surgery",
    "diagnoses": [
      "Delirium"
    ]
  },
  {
    "symptom": "Persistent drainage of bowel contents from a surgical wound",
    "diagnoses": [
      "Enterocutaneous fistula"
    ]
  },
  {
    "symptom": "Fever and peritonitis after bowel surgery",
    "diagnoses": [
      "Anastomotic leak"
    ]
  },
  {
    "symptom": "Hypotension and tachycardia with falling hematocrit postoperatively",
    "diagnoses": [
      "Postoperative hemorrhage"
    ]
  },
  {
    "symptom": "Persistent pain and numbness at a surgical site months later",
    "diagnoses": [
      "Chronic post-surgical neuropathic pain"
    ]
  },
  {
    "symptom": "Fluid collection under a surgical incision",
    "diagnoses": [
      "Seroma"
    ]
  },
  {
    "symptom": "Bile leak with abdominal pain after cholecystectomy",
    "diagnoses": [
      "Bile duct injury/leak"
    ]
  },
  {
    "symptom": "Fever with flank pain after urologic surgery",
    "diagnoses": [
      "Urinary tract infection (cystitis)",
      "Ureteral obstruction"
    ]
  },
  {
    "symptom": "Wound with foul odor, crepitus, and rapidly spreading erythema",
    "diagnoses": [
      "Necrotizing fasciitis",
      "Gas gangrene"
    ]
  },
  {
    "symptom": "Fall with head injury while on anticoagulation",
    "diagnoses": [
      "Subdural hematoma",
      "Traumatic brain injury"
    ]
  },
  {
    "symptom": "Recurrent falls without a single clear cause",
    "diagnoses": [
      "Polypharmacy",
      "Orthostatic hypotension",
      "Sarcopenia",
      "Vestibular neuritis"
    ]
  },
  {
    "symptom": "Acute fluctuating confusion in a hospitalized elderly patient",
    "diagnoses": [
      "Delirium"
    ]
  },
  {
    "symptom": "Progressive memory loss with functional decline",
    "diagnoses": [
      "Alzheimer's disease (dementia)",
      "Vascular dementia"
    ]
  },
  {
    "symptom": "Sudden confusion with fluctuating alertness and visual hallucinations",
    "diagnoses": [
      "Lewy body dementia",
      "Delirium"
    ]
  },
  {
    "symptom": "Unexplained weight loss in a nursing home resident",
    "diagnoses": [
      "Malignancy (unspecified/occult)",
      "Major depressive disorder",
      "Esophageal stricture",
      "Dementia (general/mixed)"
    ]
  },
  {
    "symptom": "New-onset urinary incontinence in an elderly patient",
    "diagnoses": [
      "Urinary tract infection (cystitis)",
      "Medication side effect/toxicity",
      "Benign prostatic hyperplasia"
    ]
  },
  {
    "symptom": "Sacral pressure ulcer in a bedbound patient",
    "diagnoses": [
      "Pressure injury (decubitus ulcer)"
    ]
  },
  {
    "symptom": "New dizziness and falls in a patient on multiple medications",
    "diagnoses": [
      "Orthostatic hypotension",
      "Drug interaction"
    ]
  },
  {
    "symptom": "Refractory constipation in an elderly patient on opioids",
    "diagnoses": [
      "Opioid-induced constipation"
    ]
  },
  {
    "symptom": "Failure to thrive with social isolation",
    "diagnoses": [
      "Major depressive disorder",
      "Elder abuse/neglect",
      "Dementia (general/mixed)"
    ]
  },
  {
    "symptom": "Hip pain and inability to bear weight after a fall in an elderly patient",
    "diagnoses": [
      "Hip fracture"
    ]
  },
  {
    "symptom": "Slow-onset gait disturbance and cognitive decline with urinary incontinence",
    "diagnoses": [
      "Normal pressure hydrocephalus"
    ]
  },
  {
    "symptom": "Bruising and injuries inconsistent with the stated history",
    "diagnoses": [
      "Elder abuse/neglect"
    ]
  },
  {
    "symptom": "Sudden agitation and behavioral change with sundowning",
    "diagnoses": [
      "Delirium",
      "Dementia (general/mixed)"
    ]
  },
  {
    "symptom": "Dehydration with reduced oral intake in a dementia patient",
    "diagnoses": [
      "Dehydration",
      "Elder abuse/neglect"
    ]
  },
  {
    "symptom": "Gradual vision decline with glare sensitivity",
    "diagnoses": [
      "Cataract"
    ]
  },
  {
    "symptom": "New atrial fibrillation with cognitive slowing",
    "diagnoses": [
      "Atrial fibrillation",
      "Transient ischemic attack"
    ]
  }
];
