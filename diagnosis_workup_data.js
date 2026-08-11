const DIAGNOSIS_WORKUP_DB = [
  {
    "diagnosis": "ACE inhibitor-induced angioedema",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "C4 complement level, C1 esterase inhibitor level/function (to exclude hereditary angioedema), tryptase (if anaphylaxis suspected)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Direct/fiberoptic laryngoscopy if airway involvement suspected",
    "notes": "Airway compromise is a red flag requiring immediate airway assessment; diagnosis is clinical, not lab-based."
  },
  {
    "diagnosis": "Allergic contact dermatitis",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Patch testing (identify specific allergen), skin biopsy if diagnosis uncertain",
    "notes": "Patch testing is gold standard for identifying causative allergen in chronic/recurrent cases."
  },
  {
    "diagnosis": "Allergic reaction (non-anaphylactic)",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Tryptase (if severe reaction to differentiate from anaphylaxis)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin prick/specific IgE testing (allergy workup, outpatient)",
    "notes": "Clinical diagnosis; monitor closely for progression to anaphylaxis (airway/hemodynamic compromise)."
  },
  {
    "diagnosis": "Allergic rhinitis",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Total/specific IgE (if allergen identification needed), eosinophil count",
    "xray": "Not typically indicated",
    "ctScan": "CT sinus if chronic sinusitis suspected as complication",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin prick testing, nasal endoscopy",
    "notes": "Diagnosis is clinical; skin prick testing helps identify triggers for targeted avoidance/immunotherapy."
  },
  {
    "diagnosis": "Anaphylaxis",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Serum tryptase (peak 1-2h post-onset), histamine level",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "None acutely; clinical diagnosis, monitor SpO2/hemodynamics",
    "notes": "Life-threatening emergency; give epinephrine immediately without waiting for confirmatory labs."
  },
  {
    "diagnosis": "Aspirin-exacerbated respiratory disease (Samter's triad)",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT sinus (chronic rhinosinusitis with nasal polyps)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Aspirin challenge testing (confirmatory), nasal endoscopy, PFTs/spirometry",
    "notes": "Triad of asthma, nasal polyps, and aspirin/NSAID sensitivity; aspirin desensitization can be therapeutic."
  },
  {
    "diagnosis": "Atopic dermatitis",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Total IgE, eosinophil count (if severe), specific IgE if allergic trigger suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin biopsy if diagnosis unclear, patch testing to exclude contact dermatitis overlay",
    "notes": "Clinical diagnosis based on distribution and history of atopy; biopsy rarely needed."
  },
  {
    "diagnosis": "Cholinergic urticaria",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Not typically indicated (tryptase if anaphylaxis concern)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Exercise/heat provocation challenge test",
    "notes": "Diagnosis confirmed by reproducing small punctate wheals with exercise or passive heating."
  },
  {
    "diagnosis": "Chronic urticaria",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "CBC, ESR/CRP, TSH, thyroid autoantibodies, total IgE (if indicated by history)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin biopsy if urticarial vasculitis suspected, autologous serum skin test (research setting)",
    "notes": "Defined as hives lasting >6 weeks; extensive allergy testing not routinely recommended."
  },
  {
    "diagnosis": "Drug reaction with eosinophilia and systemic symptoms (DRESS)",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "CBC with eosinophil count, LFTs, renal function, HHV-6 PCR (reactivation)",
    "xray": "Chest X-ray if pulmonary involvement",
    "ctScan": "CT abdomen if organ involvement (hepatitis, nephritis)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin biopsy, thyroid function (delayed autoimmune thyroiditis can occur)",
    "notes": "RegiSCAR criteria aid diagnosis; symptoms typically onset 2-8 weeks after drug exposure with multi-organ involvement."
  },
  {
    "diagnosis": "Exercise-induced anaphylaxis",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Serum tryptase (acute), baseline tryptase, specific IgE testing (e.g. omega-5 gliadin/wheat)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin prick testing, controlled exercise challenge testing, EKG during acute event",
    "notes": "Tryptase drawn within 3 hours of onset supports mast cell activation."
  },
  {
    "diagnosis": "Food allergy",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Serum specific IgE (ImmunoCAP), total IgE, tryptase if anaphylaxis",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin prick testing, oral food challenge (gold standard)",
    "notes": "Oral food challenge under medical supervision is the diagnostic gold standard."
  },
  {
    "diagnosis": "Hereditary angioedema (C1 esterase inhibitor deficiency)",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "C4 level (screening), C1 esterase inhibitor level and function, C1q level",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen if severe abdominal attack (bowel wall edema)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Genetic testing (SERPING1 mutation)",
    "notes": "Low C4 is a good screening test; does not respond to epinephrine/antihistamines/steroids."
  },
  {
    "diagnosis": "Latex allergy",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "Latex-specific IgE (serum), tryptase (if anaphylaxis suspected)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin prick testing, patch testing (for delayed hypersensitivity)",
    "notes": "Cross-reactivity with certain fruits (banana, avocado, kiwi) is common \u2014 'latex-fruit syndrome.'"
  },
  {
    "diagnosis": "Serum sickness-like reaction",
    "category": "Allergy/Immunologic reactions",
    "bloodTests": "CBC, ESR, CRP, complement levels (C3/C4, may be normal unlike true serum sickness), LFTs, urinalysis (proteinuria)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Fever, rash, arthralgia 1-3 weeks after drug exposure (classically cefaclor, amoxicillin); self-limited after discontinuing offending agent."
  },
  {
    "diagnosis": "Abdominal aortic aneurysm",
    "category": "Cardiovascular",
    "bloodTests": "CBC, type and screen/crossmatch if rupture suspected, lactate, coagulation panel",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography abdomen/pelvis",
    "mri": "MRA abdomen (alternative if contrast contraindicated)",
    "otherImagingTests": "Abdominal ultrasound for screening/surveillance; bedside FAST/POCUS if unstable",
    "notes": "Ruptured AAA is a surgical emergency; POCUS at bedside can rapidly confirm in unstable patients."
  },
  {
    "diagnosis": "Acute coronary syndrome (STEMI/NSTEMI)",
    "category": "Cardiovascular",
    "bloodTests": "High-sensitivity troponin (serial), CK-MB, BMP, lipid panel, CBC, coagulation panel",
    "xray": "Chest X-ray to assess for pulmonary edema/other causes",
    "ctScan": "CT coronary angiography (select low-risk chest pain workup)",
    "mri": "Cardiac MRI (for viability/scar assessment, delayed)",
    "otherImagingTests": "12-lead EKG (immediate), echocardiogram (wall motion), coronary angiography (gold standard)",
    "notes": "STEMI is time-critical \u2014 EKG within 10 minutes and immediate reperfusion (PCI) is the standard of care."
  },
  {
    "diagnosis": "Aortic dissection",
    "category": "Cardiovascular",
    "bloodTests": "D-dimer, troponin, CBC, type and crossmatch, BMP, lactate",
    "xray": "Chest X-ray (widened mediastinum)",
    "ctScan": "CT angiography chest/abdomen/pelvis with contrast (gold standard)",
    "mri": "MRA chest (if stable and contrast/radiation contraindicated)",
    "otherImagingTests": "Transesophageal echocardiogram (bedside/unstable patients)",
    "notes": "Life-threatening emergency; CT angiography is gold standard, TEE preferred if patient too unstable to transport."
  },
  {
    "diagnosis": "Aortic stenosis",
    "category": "Cardiovascular",
    "bloodTests": "BNP (if heart failure symptoms), routine preop labs if intervention planned",
    "xray": "Chest X-ray (cardiomegaly, aortic valve calcification)",
    "ctScan": "CT for TAVR planning (annulus sizing)",
    "mri": "Cardiac MRI (select cases for severity/fibrosis assessment)",
    "otherImagingTests": "Transthoracic echocardiogram (gold standard - valve area, gradient), cardiac catheterization if echo inconclusive",
    "notes": "Echocardiography is gold standard; syncope/angina/dyspnea in severe AS signals need for valve intervention."
  },
  {
    "diagnosis": "Atrial fibrillation",
    "category": "Cardiovascular",
    "bloodTests": "TSH, BMP, troponin (if concomitant ischemia suspected), coagulation panel",
    "xray": "Chest X-ray (cardiomegaly, pulmonary congestion)",
    "ctScan": "CT/cardiac CT for LAA assessment (pre-ablation/device planning)",
    "mri": "Cardiac MRI (select cases - fibrosis assessment)",
    "otherImagingTests": "12-lead EKG (diagnostic), echocardiogram (structural heart disease, LA size), TEE (LAA thrombus before cardioversion)",
    "notes": "EKG confirms diagnosis; TEE to exclude LAA thrombus required before cardioversion if onset >48h or unknown."
  },
  {
    "diagnosis": "Atrial flutter",
    "category": "Cardiovascular",
    "bloodTests": "TSH, BMP",
    "xray": "Chest X-ray if heart failure symptoms",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "12-lead EKG (sawtooth flutter waves - diagnostic), echocardiogram, TEE before cardioversion if indicated",
    "notes": "Classic sawtooth pattern on EKG; anticoagulation considerations mirror atrial fibrillation."
  },
  {
    "diagnosis": "Calcium channel blocker side effect",
    "category": "Cardiovascular",
    "bloodTests": "Serum electrolytes, calcium, CCB drug level (if available), lactate",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (bradycardia, AV block), continuous cardiac monitoring",
    "notes": "Overdose can cause refractory shock; high-dose insulin/calcium/glucagon are antidotes."
  },
  {
    "diagnosis": "Cardiac tamponade",
    "category": "Cardiovascular",
    "bloodTests": "CBC, troponin, BNP, coagulation studies, blood cultures if infectious cause",
    "xray": "Chest X-ray (enlarged globular cardiac silhouette)",
    "ctScan": "CT chest with contrast if etiology unclear",
    "mri": "Not typically indicated",
    "otherImagingTests": "Echocardiogram (gold standard - pericardial effusion with RV collapse), EKG (electrical alternans, low voltage)",
    "notes": "Medical emergency; bedside echo-guided pericardiocentesis is diagnostic and therapeutic."
  },
  {
    "diagnosis": "Cardiogenic shock",
    "category": "Cardiovascular",
    "bloodTests": "Troponin, BNP, lactate, CBC, BMP, LFTs, ABG, blood cultures",
    "xray": "Chest X-ray (pulmonary edema)",
    "ctScan": "Not typically indicated acutely",
    "mri": "Not typically indicated",
    "otherImagingTests": "Echocardiogram (gold standard for LV/RV function), EKG, right heart catheterization (Swan-Ganz)",
    "notes": "High mortality; early revascularization for MI-related cases improves outcomes."
  },
  {
    "diagnosis": "Chronic venous insufficiency",
    "category": "Cardiovascular",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT venography if complex/pelvic venous obstruction suspected",
    "mri": "MR venography if pelvic congestion syndrome suspected",
    "otherImagingTests": "Venous duplex ultrasound (gold standard - reflux, obstruction)",
    "notes": "Duplex ultrasound is the diagnostic test of choice for venous reflux/obstruction."
  },
  {
    "diagnosis": "Complete heart block",
    "category": "Cardiovascular",
    "bloodTests": "Troponin, electrolytes (potassium, magnesium), digoxin level if on therapy, Lyme serology if endemic area",
    "xray": "Chest X-ray",
    "ctScan": "Not typically indicated",
    "mri": "Cardiac MRI if infiltrative/inflammatory cause suspected",
    "otherImagingTests": "EKG (diagnostic - AV dissociation), echocardiogram, continuous telemetry",
    "notes": "Medical emergency if symptomatic; often requires urgent pacemaker placement."
  },
  {
    "diagnosis": "Congenital heart disease",
    "category": "Cardiovascular",
    "bloodTests": "CBC, BNP, pulse oximetry (pre/post-ductal saturations), genetic testing if syndromic features",
    "xray": "Chest X-ray (cardiac silhouette, situs, pulmonary vascularity)",
    "ctScan": "CT angiography (complex anatomy, surgical planning)",
    "mri": "Cardiac MRI (functional and anatomic assessment)",
    "otherImagingTests": "Echocardiogram (fetal or postnatal - gold standard), EKG, cardiac catheterization if needed",
    "notes": "Fetal echocardiography enables prenatal diagnosis; critical CHD presents with cyanosis/shock in neonatal period."
  },
  {
    "diagnosis": "Constrictive pericarditis",
    "category": "Cardiovascular",
    "bloodTests": "BNP, CBC, ESR/CRP (inflammatory etiology), TB workup if endemic",
    "xray": "Chest X-ray (pericardial calcification)",
    "ctScan": "CT chest (pericardial thickening/calcification)",
    "mri": "Cardiac MRI (pericardial thickening, septal bounce)",
    "otherImagingTests": "Echocardiogram (septal bounce, respirophasic variation), cardiac catheterization (equalization of pressures)",
    "notes": "Distinguish from restrictive cardiomyopathy - catheterization with simultaneous RV/LV pressures can be definitive."
  },
  {
    "diagnosis": "Coronary artery disease (stable angina)",
    "category": "Cardiovascular",
    "bloodTests": "Lipid panel, troponin (rule out ACS), HbA1c, CBC, BMP",
    "xray": "Chest X-ray (baseline)",
    "ctScan": "Coronary CT angiography (anatomic assessment)",
    "mri": "Cardiac MRI with stress perfusion if indicated",
    "otherImagingTests": "EKG, exercise/pharmacologic stress test, echocardiogram, coronary angiography (gold standard for definitive diagnosis)",
    "notes": "Coronary angiography remains gold standard; CT angiography or stress testing guides need for invasive evaluation."
  },
  {
    "diagnosis": "Costochondritis",
    "category": "Cardiovascular",
    "bloodTests": "Troponin/EKG to exclude cardiac cause if risk factors present",
    "xray": "Chest X-ray (exclude other causes)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Clinical diagnosis - reproducible tenderness on palpation of costochondral junctions; rule out cardiac causes first."
  },
  {
    "diagnosis": "Deep vein thrombosis",
    "category": "Cardiovascular",
    "bloodTests": "D-dimer, CBC, coagulation studies, thrombophilia workup if unprovoked/recurrent",
    "xray": "Not typically indicated",
    "ctScan": "CT venography if pelvic/IVC thrombosis suspected; CT pulmonary angiogram if concurrent PE symptoms",
    "mri": "MR venography if iliac/pelvic vein involvement suspected",
    "otherImagingTests": "Venous duplex ultrasound (gold standard - compression ultrasonography)",
    "notes": "Wells score plus D-dimer guides need for ultrasound; negative D-dimer with low pretest probability rules out DVT."
  },
  {
    "diagnosis": "Esophageal rupture (Boerhaave syndrome)",
    "category": "Cardiovascular",
    "bloodTests": "CBC, CRP, lactate, blood cultures x2",
    "xray": "Chest X-ray (pneumomediastinum, pleural effusion, subcutaneous emphysema)",
    "ctScan": "CT chest with IV and oral contrast",
    "mri": "Not typically indicated",
    "otherImagingTests": "Esophagram with water-soluble contrast (gold standard), EKG",
    "notes": "Surgical emergency; Mackler triad (vomiting, chest pain, subcutaneous emphysema) is classic."
  },
  {
    "diagnosis": "Heart failure",
    "category": "Cardiovascular",
    "bloodTests": "BNP/NT-proBNP, CBC, electrolytes, renal function, LFTs, TSH, troponin, iron studies",
    "xray": "Chest X-ray (cardiomegaly, pulmonary edema, pleural effusion)",
    "ctScan": "CT chest if pulmonary embolism/other etiology suspected",
    "mri": "Cardiac MRI to assess etiology (infiltrative, ischemic)",
    "otherImagingTests": "Transthoracic echocardiogram (gold standard - ejection fraction, wall motion, valves), EKG",
    "notes": "Echocardiogram is essential to determine ejection fraction and guide HFrEF vs HFpEF management."
  },
  {
    "diagnosis": "Hypertension",
    "category": "Cardiovascular",
    "bloodTests": "Basic metabolic panel, lipid panel, fasting glucose/HbA1c, TSH",
    "xray": "Chest X-ray if heart failure suspected",
    "ctScan": "CT renal angiography if renovascular hypertension suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (proteinuria), EKG (LVH), echocardiogram if end-organ damage suspected, renal ultrasound with Doppler if secondary cause suspected",
    "notes": "Screen for secondary causes (renal, endocrine) in young patients or those with resistant hypertension."
  },
  {
    "diagnosis": "Hypertensive emergency",
    "category": "Cardiovascular",
    "bloodTests": "CBC (schistocytes if microangiopathy), BUN/creatinine, troponin, BNP, electrolytes, urinalysis",
    "xray": "Chest X-ray (pulmonary edema, widened mediastinum if dissection)",
    "ctScan": "CT head if neurologic symptoms; CT angiography chest if aortic dissection suspected",
    "mri": "MRI brain if PRES/encephalopathy suspected",
    "otherImagingTests": "EKG, fundoscopy (papilledema, hemorrhages), urinalysis (proteinuria/hematuria)",
    "notes": "Defined by end-organ damage, not the BP number alone; fundoscopic exam guides urgency."
  },
  {
    "diagnosis": "Hypertrophic cardiomyopathy",
    "category": "Cardiovascular",
    "bloodTests": "BNP, troponin, genetic testing (sarcomeric gene panel)",
    "xray": "Chest X-ray (may show cardiomegaly)",
    "ctScan": "Cardiac CT if MRI contraindicated",
    "mri": "Cardiac MRI (wall thickness, fibrosis via late gadolinium enhancement)",
    "otherImagingTests": "Echocardiogram (gold standard initial test - asymmetric septal hypertrophy, LVOT obstruction), EKG, exercise stress test, Holter monitor, family screening",
    "notes": "Leading cause of sudden cardiac death in young athletes; screen first-degree relatives."
  },
  {
    "diagnosis": "Hypovolemic shock",
    "category": "Cardiovascular",
    "bloodTests": "CBC, lactate, type and screen/crossmatch, coagulation panel, BUN/creatinine, venous/arterial blood gas",
    "xray": "Chest X-ray, pelvic X-ray (trauma source search)",
    "ctScan": "CT abdomen/pelvis with contrast to identify bleeding source if stable enough",
    "mri": "Not typically indicated",
    "otherImagingTests": "FAST ultrasound exam (rapid bedside bleeding source identification), EKG, serial hemoglobin/hematocrit",
    "notes": "Treat with hemorrhage control and resuscitation - do not delay for extensive imaging in unstable patients."
  },
  {
    "diagnosis": "Lymphedema",
    "category": "Cardiovascular",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT (if malignant obstruction suspected)",
    "mri": "MR lymphangiography (if surgical planning needed)",
    "otherImagingTests": "Lymphoscintigraphy (gold standard for confirming lymphatic dysfunction), venous duplex ultrasound (exclude venous cause)",
    "notes": "Clinical diagnosis in most cases; new unilateral lymphedema in an adult warrants investigation for pelvic/abdominal malignancy causing obstruction."
  },
  {
    "diagnosis": "Methemoglobinemia",
    "category": "Cardiovascular",
    "bloodTests": "Co-oximetry (methemoglobin level, diagnostic), arterial blood gas, CBC, LDH, glucose-6-phosphate dehydrogenase (G6PD) level",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry (classically shows saturation gap \u2014 plateaus around 85%)",
    "notes": "Cyanosis with normal PaO2 and 'chocolate brown' blood is a classic clue; methylene blue is first-line treatment (contraindicated in G6PD deficiency)."
  },
  {
    "diagnosis": "Mitral regurgitation",
    "category": "Cardiovascular",
    "bloodTests": "BNP/NT-proBNP, troponin (if ischemic etiology suspected)",
    "xray": "Chest X-ray (cardiomegaly, pulmonary congestion)",
    "ctScan": "Not typically indicated",
    "mri": "Cardiac MRI (quantify regurgitant volume if echo inconclusive)",
    "otherImagingTests": "Transthoracic echocardiogram (gold standard), transesophageal echocardiogram (if TTE inconclusive or surgical planning), EKG",
    "notes": "Holosystolic murmur radiating to the axilla is classic; echocardiography assesses severity and mechanism (primary vs secondary)."
  },
  {
    "diagnosis": "Orthostatic hypotension",
    "category": "Cardiovascular",
    "bloodTests": "CBC (anemia), comprehensive metabolic panel, cortisol (adrenal insufficiency if suspected), B12",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Orthostatic vital signs (diagnostic \u2014 BP/HR supine and standing), tilt-table testing, EKG, autonomic function testing",
    "notes": "Diagnosis requires a drop of \u226520 mmHg systolic or \u226510 mmHg diastolic within 3 minutes of standing; medication review is essential in elderly patients."
  },
  {
    "diagnosis": "Pericarditis",
    "category": "Cardiovascular",
    "bloodTests": "Troponin, CRP, ESR, CBC, blood cultures if infectious cause suspected",
    "xray": "Chest X-ray (may show cardiomegaly if effusion)",
    "ctScan": "CT chest if malignant/constrictive etiology suspected",
    "mri": "Cardiac MRI if diagnosis unclear or myopericarditis suspected",
    "otherImagingTests": "EKG (diffuse ST elevation, PR depression), echocardiogram to assess effusion/tamponade",
    "notes": "Diagnosis requires 2 of 4: pleuritic chest pain, friction rub, EKG changes, effusion; watch for tamponade."
  },
  {
    "diagnosis": "Peripheral arterial disease",
    "category": "Cardiovascular",
    "bloodTests": "Lipid panel, HbA1c, CBC, homocysteine if young patient",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography of lower extremities if intervention planned",
    "mri": "MR angiography as alternative to CTA",
    "otherImagingTests": "Ankle-brachial index (ABI, initial test of choice), arterial duplex ultrasound, conventional angiography if intervention",
    "notes": "ABI <0.9 is diagnostic; claudication with rest pain suggests critical limb ischemia requiring urgent referral."
  },
  {
    "diagnosis": "Pneumothorax",
    "category": "Cardiovascular",
    "bloodTests": "ABG if respiratory distress",
    "xray": "Chest X-ray upright (initial test of choice)",
    "ctScan": "CT chest if occult or small pneumothorax suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bedside ultrasound (lung point sign, absent lung sliding) for rapid diagnosis",
    "notes": "Tension pneumothorax is a clinical diagnosis requiring immediate needle decompression, not imaging delay."
  },
  {
    "diagnosis": "Premature atrial/ventricular contractions",
    "category": "Cardiovascular",
    "bloodTests": "Electrolytes (potassium, magnesium), TSH, troponin if symptomatic",
    "xray": "Chest X-ray if structural heart disease suspected",
    "ctScan": "Not typically indicated",
    "mri": "Cardiac MRI if underlying cardiomyopathy suspected",
    "otherImagingTests": "EKG, ambulatory Holter/event monitor, echocardiogram to assess structural heart disease",
    "notes": "Benign in structurally normal hearts; frequent PVCs (>10-20% burden) warrant echo to exclude PVC-induced cardiomyopathy."
  },
  {
    "diagnosis": "Primary hyperaldosteronism",
    "category": "Cardiovascular",
    "bloodTests": "Plasma aldosterone/renin ratio (screening), confirmatory saline suppression test, potassium (often low)",
    "xray": "Not typically indicated",
    "ctScan": "CT adrenal glands (thin-slice) to localize adenoma",
    "mri": "MRI adrenal glands as alternative to CT",
    "otherImagingTests": "Adrenal vein sampling to lateralize source before surgery",
    "notes": "Consider in resistant hypertension with hypokalemia; adrenal vein sampling is critical before unilateral adrenalectomy."
  },
  {
    "diagnosis": "Pulmonary embolism",
    "category": "Cardiovascular",
    "bloodTests": "D-dimer (if low pretest probability), troponin, BNP, ABG, CBC",
    "xray": "Chest X-ray (often normal or nonspecific; excludes other causes)",
    "ctScan": "CT pulmonary angiography (gold standard/test of choice)",
    "mri": "MR angiography if contrast/radiation contraindicated",
    "otherImagingTests": "V/Q scan if CT contraindicated (renal failure, contrast allergy, pregnancy), lower extremity venous duplex ultrasound, echocardiogram if massive PE suspected",
    "notes": "Use Wells/PERC criteria to guide testing; massive PE with hemodynamic instability may require thrombolysis before confirmatory imaging."
  },
  {
    "diagnosis": "Raynaud's phenomenon",
    "category": "Cardiovascular",
    "bloodTests": "ANA, ESR/CRP, RF, anti-centromere/anti-Scl-70 if secondary (scleroderma) suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Nailfold capillaroscopy (distinguishes primary from secondary), digital plethysmography",
    "notes": "Abnormal nailfold capillaries and positive ANA suggest secondary Raynaud's from underlying connective tissue disease."
  },
  {
    "diagnosis": "Renal artery stenosis",
    "category": "Cardiovascular",
    "bloodTests": "Renin (elevated), creatinine/eGFR, electrolytes",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography of renal arteries",
    "mri": "MR angiography (preferred if renal insufficiency, avoids gadolinium risk in severe CKD)",
    "otherImagingTests": "Renal duplex ultrasound (screening test), captopril renal scan, catheter angiography (gold standard, allows intervention)",
    "notes": "Suspect with resistant hypertension, flash pulmonary edema, or asymmetric kidney size; fibromuscular dysplasia in young women vs. atherosclerosis in older patients."
  },
  {
    "diagnosis": "Ruptured Baker's cyst",
    "category": "Cardiovascular",
    "bloodTests": "D-dimer if DVT needs exclusion",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI knee if diagnosis unclear",
    "otherImagingTests": "Venous duplex ultrasound of the leg (differentiates from DVT and shows cyst/fluid tracking)",
    "notes": "Mimics DVT ('pseudothrombophlebitis') with calf pain/swelling; ultrasound distinguishes the two."
  },
  {
    "diagnosis": "Septic shock",
    "category": "Cardiovascular",
    "bloodTests": "Blood cultures x2, lactate (serial), CBC, CMP, coagulation panel, procalcitonin, ABG",
    "xray": "Chest X-ray to identify source",
    "ctScan": "CT abdomen/pelvis/chest as indicated to identify source",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bedside echocardiogram (assess cardiac function/fluid responsiveness), urinalysis/culture",
    "notes": "Requires vasopressors despite adequate fluid resuscitation to maintain MAP \u226565; source control and early antibiotics are critical."
  },
  {
    "diagnosis": "Sinus tachycardia",
    "category": "Cardiovascular",
    "bloodTests": "TSH, CBC, electrolytes, troponin if ischemia suspected, urine/serum toxicology, pregnancy test, BNP if heart failure suspected",
    "xray": "Chest X-ray if underlying pulmonary cause suspected",
    "ctScan": "CT pulmonary angiography if PE suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "12-lead EKG, echocardiogram if structural heart disease suspected",
    "notes": "A diagnosis of exclusion; workup targets the underlying cause (fever, pain, anemia, hyperthyroidism, PE, hypovolemia)."
  },
  {
    "diagnosis": "Supraventricular tachycardia",
    "category": "Cardiovascular",
    "bloodTests": "TSH, electrolytes, troponin if ischemia suspected, digoxin level if applicable",
    "xray": "Chest X-ray if underlying cardiopulmonary cause suspected",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "12-lead EKG (diagnostic during episode), echocardiogram, electrophysiology study for ablation planning",
    "notes": "12-lead EKG during the tachycardia is key for diagnosis and differentiating from ventricular tachycardia."
  },
  {
    "diagnosis": "Tricuspid regurgitation",
    "category": "Cardiovascular",
    "bloodTests": "BNP if heart failure suspected, LFTs (hepatic congestion)",
    "xray": "Chest X-ray (cardiomegaly, right atrial enlargement)",
    "ctScan": "Cardiac CT if surgical planning needed",
    "mri": "Cardiac MRI to quantify right ventricular volume/function",
    "otherImagingTests": "Transthoracic echocardiogram (gold standard, grades severity), transesophageal echocardiogram for surgical planning",
    "notes": "Echocardiography is the primary diagnostic and severity-grading tool; etiology (functional vs primary) guides management."
  },
  {
    "diagnosis": "Unstable angina",
    "category": "Cardiovascular",
    "bloodTests": "Serial high-sensitivity troponin, CBC, lipid panel, BNP",
    "xray": "Chest X-ray",
    "ctScan": "Coronary CT angiography in select low-to-intermediate risk patients",
    "mri": "Not typically indicated",
    "otherImagingTests": "12-lead EKG (serial), stress testing if low-risk, coronary angiography if high-risk",
    "notes": "Normal troponin with ischemic symptoms distinguishes unstable angina from NSTEMI; requires risk stratification and often invasive angiography."
  },
  {
    "diagnosis": "Vasovagal syncope",
    "category": "Cardiovascular",
    "bloodTests": "CBC, electrolytes, glucose, pregnancy test if applicable",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "12-lead EKG, orthostatic vital signs, tilt-table testing if diagnosis uncertain, echocardiogram if structural heart disease suspected",
    "notes": "Clinical diagnosis based on prodrome (nausea, diaphoresis) and typical triggers; EKG is essential to exclude arrhythmic causes."
  },
  {
    "diagnosis": "Ventricular arrhythmia",
    "category": "Cardiovascular",
    "bloodTests": "Electrolytes (potassium, magnesium, calcium), troponin, TSH, drug levels (e.g., digoxin) if applicable",
    "xray": "Chest X-ray",
    "ctScan": "Not typically indicated",
    "mri": "Cardiac MRI if structural/infiltrative cardiomyopathy suspected",
    "otherImagingTests": "12-lead EKG, continuous telemetry/Holter monitoring, echocardiogram, electrophysiology study",
    "notes": "Sustained ventricular tachycardia with hemodynamic instability requires immediate defibrillation; workup should assess for structural heart disease and channelopathies."
  },
  {
    "diagnosis": "Alopecia areata",
    "category": "Dermatological",
    "bloodTests": "TSH, ANA, CBC (screen for associated autoimmune conditions)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Dermoscopy (exclamation-point hairs), scalp biopsy if diagnosis uncertain",
    "notes": "Autoimmune-mediated; screen for associated thyroid disease and vitiligo."
  },
  {
    "diagnosis": "Arterial insufficiency ulcer",
    "category": "Dermatological",
    "bloodTests": "HbA1c, lipid panel, CBC, CRP/ESR if infection suspected, wound culture if signs of infection",
    "xray": "X-ray of affected foot/limb if osteomyelitis suspected",
    "ctScan": "CT angiography lower extremity if revascularization planning needed",
    "mri": "MRI foot/limb if osteomyelitis suspected",
    "otherImagingTests": "Ankle-brachial index (ABI), arterial duplex ultrasound, toe-brachial index if ABI unreliable (diabetics)",
    "notes": "Low ABI confirms peripheral arterial disease as etiology; distinguishes from venous stasis ulcer, which has different management."
  },
  {
    "diagnosis": "Basal cell carcinoma",
    "category": "Dermatological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT if deep tissue/bony invasion suspected (large/neglected lesions)",
    "mri": "MRI if perineural or orbital invasion suspected",
    "otherImagingTests": "Skin biopsy (gold standard for diagnosis), dermoscopy",
    "notes": "Biopsy confirms diagnosis; imaging reserved for large, recurrent, or invasive lesions near critical structures."
  },
  {
    "diagnosis": "Cellulitis",
    "category": "Dermatological",
    "bloodTests": "CBC, CRP, blood cultures (if systemic signs), wound culture",
    "xray": "Not typically indicated",
    "ctScan": "CT with contrast if necrotizing infection or abscess suspected",
    "mri": "MRI if osteomyelitis or necrotizing fasciitis suspected",
    "otherImagingTests": "Bedside ultrasound (to rule out abscess/DVT)",
    "notes": "Mostly clinical diagnosis; imaging reserved for concern of deeper infection or abscess."
  },
  {
    "diagnosis": "Cholestatic liver disease",
    "category": "Dermatological",
    "bloodTests": "LFTs (elevated ALP, GGT, bilirubin), anti-mitochondrial antibody, ANA, ANCA, bile acids",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen if mass/obstruction suspected",
    "mri": "MRCP (biliary tree evaluation)",
    "otherImagingTests": "Right upper quadrant ultrasound (first-line), liver biopsy if diagnosis unclear",
    "notes": "Pruritus is a hallmark symptom; distinguish intrahepatic (PBC/PSC) from extrahepatic obstruction via imaging."
  },
  {
    "diagnosis": "Diabetic foot ulcer",
    "category": "Dermatological",
    "bloodTests": "CBC, CRP/ESR, HbA1c, blood cultures if systemic signs, wound culture",
    "xray": "Foot X-ray (osteomyelitis screening, foreign body)",
    "ctScan": "CT foot if complex bony involvement",
    "mri": "MRI foot (gold standard for osteomyelitis)",
    "otherImagingTests": "Ankle-brachial index/arterial duplex (vascular assessment), probe-to-bone test",
    "notes": "Probe-to-bone test positive plus elevated ESR/CRP raises suspicion for osteomyelitis; MRI confirms."
  },
  {
    "diagnosis": "Drug eruption",
    "category": "Dermatological",
    "bloodTests": "CBC with eosinophil count, LFTs, CRP",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin biopsy if diagnosis unclear or severe reaction suspected",
    "notes": "Temporal relationship to new medication is key; SJS/TEN and DRESS are severe variants requiring urgent recognition."
  },
  {
    "diagnosis": "Erythema multiforme",
    "category": "Dermatological",
    "bloodTests": "CBC, CRP, ESR, LFTs, HSV serology/PCR, Mycoplasma pneumoniae serology/PCR, ANA if recurrent",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin biopsy with histopathology and direct immunofluorescence, oral/mucosal exam",
    "notes": "Target lesions with clear zones; distinguish from Stevens-Johnson syndrome by <10% body surface area involvement."
  },
  {
    "diagnosis": "Henoch-Schonlein purpura/IgA vasculitis",
    "category": "Dermatological",
    "bloodTests": "CBC, ESR/CRP, renal function, serum IgA level, ANA/ANCA",
    "xray": "Not typically indicated",
    "ctScan": "Abdominal CT if severe abdominal pain (intussusception risk)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (hematuria/proteinuria), skin biopsy with direct immunofluorescence (IgA deposition), stool occult blood",
    "notes": "Classic tetrad - palpable purpura, arthralgia, abdominal pain, renal involvement; monitor renal function closely."
  },
  {
    "diagnosis": "Herpes simplex virus infection",
    "category": "Dermatological",
    "bloodTests": "HSV type-specific serology (limited acute utility)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Viral PCR of lesion swab (gold standard), viral culture, Tzanck smear",
    "notes": "PCR of lesion swab is most sensitive; classic vesicular lesions are often clinically diagnostic."
  },
  {
    "diagnosis": "Herpes zoster (shingles)",
    "category": "Dermatological",
    "bloodTests": "VZV IgM/IgG if atypical presentation",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain/orbit if ophthalmic or CNS involvement suspected",
    "otherImagingTests": "PCR of vesicle fluid, Tzanck smear, ophthalmologic exam if V1 dermatome (herpes zoster ophthalmicus)",
    "notes": "Dermatomal unilateral vesicular rash is usually clinically diagnostic; start antivirals within 72 hours of onset."
  },
  {
    "diagnosis": "Immune thrombocytopenia",
    "category": "Dermatological",
    "bloodTests": "CBC with peripheral smear (isolated thrombocytopenia), reticulocyte count, direct antiglobulin test, HIV/hepatitis C serology, H. pylori testing",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bone marrow biopsy if atypical features/age, platelet antibody testing (limited utility)",
    "notes": "Diagnosis of exclusion after ruling out other causes of thrombocytopenia via peripheral smear."
  },
  {
    "diagnosis": "Neurofibromatosis type 1",
    "category": "Dermatological",
    "bloodTests": "NF1 genetic testing (confirmatory)",
    "xray": "Skeletal X-ray (scoliosis, bone dysplasia screening)",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain/spine (optic gliomas, plexiform neurofibromas), whole-body MRI (tumor burden assessment)",
    "otherImagingTests": "Ophthalmologic exam with slit-lamp (Lisch nodules), dermatologic exam",
    "notes": "Diagnosis is clinical (caf\u00e9-au-lait macules, neurofibromas, Lisch nodules, axillary/inguinal freckling); annual ophthalmologic screening for optic glioma is recommended in children."
  },
  {
    "diagnosis": "Psoriasis",
    "category": "Dermatological",
    "bloodTests": "Not typically indicated (unless starting systemic therapy - LFTs, CBC, hepatitis panel)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin biopsy if diagnosis uncertain",
    "notes": "Clinical diagnosis based on well-demarcated erythematous plaques with silvery scale; screen for psoriatic arthritis and metabolic syndrome."
  },
  {
    "diagnosis": "Scabies",
    "category": "Dermatological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin scraping with light microscopy (mites, eggs, feces - gold standard), dermoscopy",
    "notes": "Intense pruritus worse at night, with burrows in web spaces; treat close contacts simultaneously to prevent reinfestation."
  },
  {
    "diagnosis": "Squamous cell carcinoma",
    "category": "Dermatological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT of regional nodes/orbit/sinuses if perineural invasion or advanced disease suspected",
    "mri": "MRI if deep tissue or nerve invasion suspected",
    "otherImagingTests": "Skin biopsy (shave or punch, gold standard), dermoscopy, sentinel lymph node biopsy for high-risk tumors",
    "notes": "Biopsy is required for definitive diagnosis; high-risk features include size >2cm, perineural invasion, and immunosuppression."
  },
  {
    "diagnosis": "Stevens-Johnson syndrome/toxic epidermal necrolysis",
    "category": "Dermatological",
    "bloodTests": "CBC, CMP, LFTs, blood cultures, HLA-B*1502/HLA-B*5801 if considering causative drug genetics",
    "xray": "Chest X-ray if respiratory involvement",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Skin biopsy with frozen section (gold standard, shows full-thickness epidermal necrosis), SCORTEN severity scoring",
    "notes": "Dermatologic emergency requiring immediate causative drug withdrawal and burn-unit-level care; SCORTEN predicts mortality."
  },
  {
    "diagnosis": "Telogen effluvium",
    "category": "Dermatological",
    "bloodTests": "CBC, ferritin/iron studies, TSH, vitamin D, zinc if indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Hair pull test, trichoscopy, scalp biopsy if diagnosis uncertain",
    "notes": "Usually follows a triggering event (illness, stress, childbirth) by 2-3 months and is self-limited."
  },
  {
    "diagnosis": "Tinea capitis",
    "category": "Dermatological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "KOH microscopy of hair/scalp scrapings, fungal culture, Wood's lamp examination (fluorescence with some species)",
    "notes": "Fungal culture confirms species and guides duration of oral antifungal therapy (topical agents are ineffective)."
  },
  {
    "diagnosis": "Venous stasis ulcer",
    "category": "Dermatological",
    "bloodTests": "CBC, glucose/HbA1c if diabetes suspected, wound culture if infected",
    "xray": "X-ray of underlying bone if osteomyelitis suspected",
    "ctScan": "Not typically indicated",
    "mri": "MRI if osteomyelitis suspected",
    "otherImagingTests": "Venous duplex ultrasound (assess reflux/insufficiency), ankle-brachial index (exclude coexisting arterial disease before compression therapy)",
    "notes": "ABI must be checked before initiating compression therapy to exclude significant arterial insufficiency."
  },
  {
    "diagnosis": "Viral exanthem",
    "category": "Dermatological",
    "bloodTests": "CBC, viral serologies (measles, rubella, parvovirus B19) if diagnosis unclear or public health reporting needed",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Viral PCR (nasopharyngeal or blood) if specific etiology needs confirmation",
    "notes": "Largely a clinical diagnosis based on rash morphology, distribution, and associated symptoms; measles requires public health notification."
  },
  {
    "diagnosis": "Viral infection",
    "category": "Dermatological",
    "bloodTests": "CBC (lymphocytosis common), viral serologies or PCR as guided by clinical presentation",
    "xray": "Chest X-ray if respiratory symptoms present",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Respiratory viral panel PCR (nasopharyngeal swab) if specific pathogen identification needed",
    "notes": "Largely a clinical diagnosis; targeted testing depends on presenting symptoms and specific pathogen suspected."
  },
  {
    "diagnosis": "Acoustic neuroma",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT temporal bone (if MRI contraindicated)",
    "mri": "MRI brain/internal auditory canal with contrast (gold standard)",
    "otherImagingTests": "Audiometry (asymmetric sensorineural hearing loss), auditory brainstem response testing",
    "notes": "MRI with gadolinium is the gold standard; asymmetric SNHL warrants imaging to exclude vestibular schwannoma."
  },
  {
    "diagnosis": "Acute bacterial sinusitis",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT sinus without contrast (if complications suspected or refractory)",
    "mri": "MRI brain/orbits if intracranial or orbital complication suspected",
    "otherImagingTests": "Nasal endoscopy in refractory/recurrent cases",
    "notes": "Diagnosis is clinical (>10 days symptoms or biphasic worsening); imaging reserved for complications."
  },
  {
    "diagnosis": "Acute otitis media",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT temporal bone if mastoiditis/intracranial complication suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Otoscopy (bulging tympanic membrane, diagnostic); tympanometry/pneumatic otoscopy",
    "notes": "Diagnosis is clinical via otoscopy; imaging reserved for suspected mastoiditis or intracranial spread."
  },
  {
    "diagnosis": "Adenotonsillar hypertrophy (child)",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Lateral neck X-ray (adenoid shadow assessment)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Polysomnography (if obstructive sleep apnea suspected), nasopharyngoscopy",
    "notes": "Polysomnography quantifies OSA severity and guides need for adenotonsillectomy."
  },
  {
    "diagnosis": "Branchial cleft cyst",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT neck with contrast",
    "mri": "MRI neck with contrast (better soft tissue delineation)",
    "otherImagingTests": "Ultrasound neck (initial in children), fine-needle aspiration if diagnosis uncertain",
    "notes": "Ultrasound is a reasonable first-line, radiation-free study in children; surgical excision is definitive treatment."
  },
  {
    "diagnosis": "Epiglottitis",
    "category": "Ear/Nose/Throat",
    "bloodTests": "CBC, blood cultures (if systemic toxicity)",
    "xray": "Lateral neck X-ray (thumbprint sign) - only if patient stable",
    "ctScan": "Not typically indicated (avoid supine positioning/agitation)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Direct/fiberoptic laryngoscopy in controlled airway setting (gold standard)",
    "notes": "Airway emergency - avoid agitating the patient or examining oropharynx before securing airway capability; direct visualization only in controlled setting."
  },
  {
    "diagnosis": "Glomus tumor",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Plasma free metanephrines/catecholamines to exclude functional paraganglioma",
    "xray": "Not typically indicated",
    "ctScan": "CT temporal bone with contrast",
    "mri": "MRI with contrast (gold standard - salt-and-pepper appearance)",
    "otherImagingTests": "Audiometry, angiography if embolization planned; avoid blind biopsy",
    "notes": "Highly vascular tumor - avoid blind biopsy; pulsatile tinnitus and conductive hearing loss are classic."
  },
  {
    "diagnosis": "Head and neck cancer",
    "category": "Ear/Nose/Throat",
    "bloodTests": "CBC, LFTs, HPV testing (p16), EBV serology (nasopharyngeal)",
    "xray": "Chest X-ray (metastasis screen)",
    "ctScan": "CT neck with contrast, CT chest for staging",
    "mri": "MRI neck with contrast (soft tissue detail)",
    "otherImagingTests": "Fine-needle aspiration/biopsy, nasopharyngolaryngoscopy, PET-CT staging, panendoscopy under anesthesia",
    "notes": "Persistent neck mass, hoarseness, or odynophagia >2 weeks in a high-risk patient warrants urgent ENT referral."
  },
  {
    "diagnosis": "Juvenile nasopharyngeal angiofibroma",
    "category": "Ear/Nose/Throat",
    "bloodTests": "CBC (assess for chronic blood loss anemia)",
    "xray": "Not typically indicated",
    "ctScan": "CT sinus/nasopharynx with contrast (bony erosion, widening of pterygopalatine fossa)",
    "mri": "MRI face/neck with contrast (delineates soft tissue extent and vascularity)",
    "otherImagingTests": "Angiography (preoperative embolization planning) \u2014 avoid biopsy due to bleeding risk",
    "notes": "Classic in adolescent males with recurrent severe epistaxis and nasal obstruction; biopsy is contraindicated due to hypervascularity."
  },
  {
    "diagnosis": "Local nasal trauma/dry mucosa (epistaxis)",
    "category": "Ear/Nose/Throat",
    "bloodTests": "CBC, coagulation studies (if recurrent/severe bleeding)",
    "xray": "Not typically indicated",
    "ctScan": "CT face/sinus (if suspected fracture or underlying mass)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Anterior rhinoscopy/nasal endoscopy",
    "notes": "Most anterior epistaxis is from Kiesselbach's plexus and responds to direct pressure; recurrent bleeds warrant coagulation workup."
  },
  {
    "diagnosis": "Nasal polyps",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated (allergy testing if allergic etiology suspected)",
    "xray": "Not typically indicated",
    "ctScan": "CT sinus without contrast (assess extent, surgical planning)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Nasal endoscopy (direct visualization)",
    "notes": "Associated with chronic rhinosinusitis, asthma, and aspirin-exacerbated respiratory disease (Samter's triad)."
  },
  {
    "diagnosis": "Nasopharyngeal carcinoma",
    "category": "Ear/Nose/Throat",
    "bloodTests": "EBV serology/DNA titers, CBC, LFTs",
    "xray": "Chest X-ray (metastasis screening)",
    "ctScan": "CT neck with contrast (staging, bone erosion)",
    "mri": "MRI nasopharynx/skull base with contrast (preferred for soft tissue/skull base extent)",
    "otherImagingTests": "Nasopharyngoscopy with biopsy (diagnostic), PET-CT (staging)",
    "notes": "Strongly associated with EBV infection; often presents with neck mass, unilateral otitis media, or cranial nerve palsies from skull base invasion."
  },
  {
    "diagnosis": "Otitis externa",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT temporal bone if malignant otitis externa/skull base osteomyelitis suspected",
    "mri": "MRI brain/temporal bone if malignant otitis externa suspected",
    "otherImagingTests": "Otoscopic exam, ear canal culture if refractory or immunocompromised",
    "notes": "Diabetics/immunocompromised with severe pain warrant workup for malignant (necrotizing) otitis externa."
  },
  {
    "diagnosis": "Peritonsillar abscess",
    "category": "Ear/Nose/Throat",
    "bloodTests": "CBC, blood cultures if systemically ill",
    "xray": "Lateral neck X-ray if airway compromise or epiglottitis concern",
    "ctScan": "CT neck with contrast if diagnosis uncertain or extension suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Intraoral/transcutaneous ultrasound to guide needle aspiration",
    "notes": "Trismus, muffled 'hot potato' voice, and uvular deviation are classic; needle aspiration is both diagnostic and therapeutic."
  },
  {
    "diagnosis": "Reactive lymphadenopathy",
    "category": "Ear/Nose/Throat",
    "bloodTests": "CBC with differential, EBV/CMV serology, HIV test if risk factors, ESR/CRP",
    "xray": "Not typically indicated",
    "ctScan": "CT neck/chest if persistent, large, or malignancy suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Lymph node ultrasound, excisional biopsy if persistent >4-6 weeks or concerning features",
    "notes": "Most resolve with treatment of underlying infection; biopsy warranted for nodes that are hard, fixed, painless, or persistently enlarging."
  },
  {
    "diagnosis": "Streptococcal pharyngitis",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Rapid strep antigen test, throat culture (gold standard), anti-streptolysin O titer if suspecting post-strep sequelae",
    "xray": "Not typically indicated",
    "ctScan": "CT neck with contrast if peritonsillar/retropharyngeal abscess suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Throat culture remains gold standard; rapid antigen test has high specificity but lower sensitivity, negative results in children may need culture confirmation."
  },
  {
    "diagnosis": "Sudden sensorineural hearing loss",
    "category": "Ear/Nose/Throat",
    "bloodTests": "CBC, ESR, CRP, autoimmune panel (ANA), Lyme serology and syphilis serology if risk factors present, viral serologies as indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT temporal bone if trauma or structural abnormality suspected",
    "mri": "MRI brain/internal auditory canals with contrast (to exclude acoustic neuroma/vestibular schwannoma)",
    "otherImagingTests": "Audiometry (pure tone and speech, essential for diagnosis and confirming sensorineural pattern)",
    "notes": "Otologic emergency requiring urgent audiometry and prompt steroid treatment within 72 hours for best outcomes."
  },
  {
    "diagnosis": "Thyroglossal duct cyst",
    "category": "Ear/Nose/Throat",
    "bloodTests": "TSH to confirm presence of functioning thyroid tissue elsewhere",
    "xray": "Not typically indicated",
    "ctScan": "CT neck if malignancy or extent of disease unclear",
    "mri": "Not typically indicated",
    "otherImagingTests": "Neck ultrasound (first-line, confirms cystic midline mass and normal thyroid location), thyroid scintigraphy if ectopic thyroid suspected",
    "notes": "Ultrasound should confirm a normally located thyroid gland before surgical excision (Sistrunk procedure)."
  },
  {
    "diagnosis": "Vascular anomaly",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Coagulation panel if consumptive coagulopathy suspected (Kasabach-Merritt phenomenon)",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography if arteriovenous malformation suspected",
    "mri": "MRI/MRA (best delineates soft tissue vascular malformations)",
    "otherImagingTests": "Doppler ultrasound (flow characterization), biopsy in select cases",
    "notes": "MRI with flow-sensitive sequences is the imaging modality of choice to characterize high- vs low-flow lesions."
  },
  {
    "diagnosis": "Vocal cord polyp",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Laryngoscopy/videostroboscopy (gold standard, typically unilateral pedunculated lesion)",
    "notes": "Unlike nodules, polyps are usually unilateral and may require surgical excision if voice therapy fails."
  },
  {
    "diagnosis": "Zenker's diverticulum",
    "category": "Ear/Nose/Throat",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT neck/chest if complication (perforation, mass) suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Barium esophagram (gold standard, dynamic swallow study), upper endoscopy (caution advised due to perforation risk)",
    "notes": "Barium swallow is the diagnostic test of choice; endoscopy should be performed cautiously given risk of diverticular perforation."
  },
  {
    "diagnosis": "Coagulopathy",
    "category": "Ear/Nose/Throat;Pediatric-specific",
    "bloodTests": "PT/INR, PTT, platelet count, fibrinogen, D-dimer, factor assays, von Willebrand panel",
    "xray": "Not typically indicated",
    "ctScan": "CT head if intracranial bleed suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Mixing studies to distinguish factor deficiency vs inhibitor",
    "notes": "Pattern of PT/PTT abnormalities narrows differential (factor deficiency, liver disease, DIC, vitamin K deficiency)."
  },
  {
    "diagnosis": "Achondroplasia",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Genetic testing for FGFR3 mutation",
    "xray": "Skeletal survey (long bones, spine, pelvis)",
    "ctScan": "CT head if craniocervical stenosis suspected",
    "mri": "MRI brain/cervical spine if foramen magnum stenosis suspected",
    "otherImagingTests": "Prenatal ultrasound may suggest diagnosis",
    "notes": "Foramen magnum stenosis in infancy can cause sudden death; monitor closely."
  },
  {
    "diagnosis": "Acromegaly",
    "category": "Endocrine/Metabolic",
    "bloodTests": "IGF-1, oral glucose tolerance test with GH suppression, prolactin, pituitary panel (TSH, cortisol, LH/FSH)",
    "xray": "Hand/foot X-ray (tufting, increased soft tissue)",
    "ctScan": "Not typically indicated",
    "mri": "MRI pituitary with contrast",
    "otherImagingTests": "Echocardiogram (cardiomyopathy screening), colonoscopy (increased colon polyp risk)",
    "notes": "Failure of GH suppression on OGTT confirms diagnosis; MRI localizes pituitary adenoma."
  },
  {
    "diagnosis": "Addison's disease (primary adrenal insufficiency)",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Morning cortisol, ACTH, ACTH stimulation (cosyntropin) test, electrolytes (hyponatremia/hyperkalemia), renin/aldosterone, anti-21-hydroxylase antibodies",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen (adrenal glands) to assess for hemorrhage, infiltration, or atrophy",
    "mri": "MRI adrenal if CT equivocal",
    "otherImagingTests": "None routinely",
    "notes": "Cosyntropin stimulation test is gold standard; adrenal crisis is a life-threatening emergency requiring immediate steroids."
  },
  {
    "diagnosis": "Carcinoid syndrome",
    "category": "Endocrine/Metabolic",
    "bloodTests": "24-hour urine 5-HIAA, serum chromogranin A, serotonin level",
    "xray": "Chest X-ray",
    "ctScan": "CT chest/abdomen/pelvis with contrast (tumor localization)",
    "mri": "MRI liver (for metastases characterization)",
    "otherImagingTests": "Somatostatin receptor scintigraphy (Octreoscan) or DOTATATE PET, echocardiogram (carcinoid heart disease), endoscopy/colonoscopy",
    "notes": "Carcinoid heart disease (tricuspid/pulmonic valve fibrosis) warrants echo screening."
  },
  {
    "diagnosis": "Congenital adrenal hyperplasia",
    "category": "Endocrine/Metabolic",
    "bloodTests": "17-hydroxyprogesterone (elevated), electrolytes (hyponatremia/hyperkalemia), cortisol, ACTH, renin, aldosterone, newborn screening",
    "xray": "Bone age X-ray",
    "ctScan": "CT adrenal glands if diagnosis unclear",
    "mri": "Pelvic MRI/ultrasound (internal genital anatomy assessment)",
    "otherImagingTests": "Genetic testing (CYP21A2 mutation analysis), karyotype",
    "notes": "Salt-wasting crisis is life-threatening in neonates; newborn screening detects most cases early."
  },
  {
    "diagnosis": "Constitutional delay of growth",
    "category": "Endocrine/Metabolic",
    "bloodTests": "IGF-1, TSH/free T4, celiac serology, CBC, karyotype (in girls)",
    "xray": "Bone age X-ray (left hand/wrist - delayed relative to chronological age)",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain/pituitary if growth hormone deficiency suspected",
    "otherImagingTests": "Growth curve tracking over time",
    "notes": "Delayed bone age with normal growth velocity and family history of late puberty supports diagnosis."
  },
  {
    "diagnosis": "Cushing's syndrome",
    "category": "Endocrine/Metabolic",
    "bloodTests": "24-hour urinary free cortisol, late-night salivary cortisol, low-dose dexamethasone suppression test, ACTH level, glucose",
    "xray": "Not typically indicated",
    "ctScan": "CT adrenal glands (if ACTH-independent), CT chest (ectopic ACTH source)",
    "mri": "MRI pituitary (if ACTH-dependent, pituitary adenoma)",
    "otherImagingTests": "Inferior petrosal sinus sampling (localize ACTH source if pituitary MRI equivocal), DEXA (osteoporosis)",
    "notes": "Confirm hypercortisolism biochemically before localization imaging to avoid false-positive incidentalomas."
  },
  {
    "diagnosis": "Diabetes insipidus",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Serum sodium, serum/urine osmolality, ADH/copeptin level, glucose (exclude DM)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI pituitary/hypothalamus (identify central cause - mass, infiltration)",
    "otherImagingTests": "Water deprivation test with desmopressin response (gold standard to distinguish central vs nephrogenic)",
    "notes": "Water deprivation test differentiates central (responds to desmopressin) from nephrogenic (does not respond) DI."
  },
  {
    "diagnosis": "Exogenous insulin use/factitious hypoglycemia",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Glucose, insulin level, C-peptide, proinsulin, beta-hydroxybutyrate, sulfonylurea screen, insulin antibodies",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen (pancreas protocol) if insulinoma still on differential",
    "mri": "MRI abdomen if insulinoma workup needed",
    "otherImagingTests": "72-hour supervised fasting study if insulinoma differential, inspection for injection sites",
    "notes": "Low C-peptide with high insulin level indicates exogenous administration versus insulinoma (high C-peptide)."
  },
  {
    "diagnosis": "Goiter",
    "category": "Endocrine/Metabolic",
    "bloodTests": "TSH, free T4, free T3, thyroid antibodies (TPO, TSI), calcitonin if medullary carcinoma suspected",
    "xray": "Chest X-ray if retrosternal extension suspected",
    "ctScan": "CT neck/chest if substernal extension or airway compression",
    "mri": "Not typically indicated",
    "otherImagingTests": "Thyroid ultrasound, fine-needle aspiration biopsy of suspicious nodules, radioactive iodine uptake scan",
    "notes": "FNA biopsy is indicated for suspicious nodules per size/ultrasound criteria (TI-RADS)."
  },
  {
    "diagnosis": "Growth hormone deficiency",
    "category": "Endocrine/Metabolic",
    "bloodTests": "IGF-1, IGFBP-3, GH stimulation test (insulin/glucagon/arginine), cortisol, TSH, prolactin, LH/FSH",
    "xray": "Bone age X-ray (left hand/wrist)",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain/pituitary with contrast to exclude structural lesion",
    "otherImagingTests": "Growth chart/growth velocity assessment",
    "notes": "GH stimulation test is the gold standard confirmatory test; delayed bone age is a supportive clue."
  },
  {
    "diagnosis": "Hyperthyroidism (Graves' disease)",
    "category": "Endocrine/Metabolic",
    "bloodTests": "TSH (suppressed), free T4, free T3, TSI/TRAb, thyroid peroxidase antibodies",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Orbital MRI if severe ophthalmopathy",
    "otherImagingTests": "Radioactive iodine uptake scan (diffuse uptake in Graves'), thyroid ultrasound with Doppler, EKG, ophthalmologic exam",
    "notes": "Diffusely increased RAIU differentiates Graves' from thyroiditis; thyroid storm is a life-threatening complication."
  },
  {
    "diagnosis": "Hypocalcemia",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Calcium (ionized), PTH, magnesium, phosphate, 25-OH vitamin D, albumin",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (prolonged QT interval), Chvostek and Trousseau signs on exam",
    "notes": "Correct hypomagnesemia first, as it impairs PTH secretion and causes refractory hypocalcemia."
  },
  {
    "diagnosis": "Hypogonadism",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Total and free testosterone (morning), LH, FSH, prolactin, SHBG, karyotype if primary, ferritin",
    "xray": "Bone age X-ray (adolescents)",
    "ctScan": "Not typically indicated",
    "mri": "MRI pituitary if secondary/central hypogonadism suspected",
    "otherImagingTests": "DEXA (bone density), semen analysis, testicular ultrasound",
    "notes": "LH/FSH differentiates primary (elevated) from secondary/central (low or normal) hypogonadism."
  },
  {
    "diagnosis": "Hypoparathyroidism",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Calcium (ionized), PTH (low/inappropriately normal), phosphate (elevated), magnesium, 25-OH vitamin D",
    "xray": "Not typically indicated",
    "ctScan": "CT head if basal ganglia calcification suspected (chronic)",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (prolonged QT), genetic testing if DiGeorge/autoimmune polyglandular syndrome suspected",
    "notes": "Low PTH with hypocalcemia and hyperphosphatemia; common after neck/thyroid surgery."
  },
  {
    "diagnosis": "Hypothyroidism",
    "category": "Endocrine/Metabolic",
    "bloodTests": "TSH (elevated), free T4, thyroid peroxidase antibodies, lipid panel, CBC (macrocytic anemia)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI pituitary if central hypothyroidism suspected",
    "otherImagingTests": "Thyroid ultrasound if goiter/nodule present, EKG (bradycardia, low voltage)",
    "notes": "TSH is the primary screening test; myxedema coma is a rare but life-threatening complication."
  },
  {
    "diagnosis": "Insulinoma",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Fasting glucose, insulin, C-peptide, proinsulin, beta-hydroxybutyrate",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen (pancreas protocol, triple phase)",
    "mri": "MRI abdomen (sensitive for small lesions)",
    "otherImagingTests": "72-hour supervised fasting test (gold standard), endoscopic ultrasound (highly sensitive for localization), somatostatin receptor scintigraphy/PET",
    "notes": "72-hour fast with elevated insulin/C-peptide despite hypoglycemia confirms diagnosis."
  },
  {
    "diagnosis": "Pheochromocytoma",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Plasma free metanephrines (test of choice), 24-hour urine metanephrines/catecholamines",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen with adrenal protocol",
    "mri": "MRI abdomen (preferred in pregnancy or if CT contraindicated)",
    "otherImagingTests": "MIBG scintigraphy or PET (DOTATATE/FDG) if extra-adrenal or metastatic disease suspected, genetic testing (RET, VHL, SDHx)",
    "notes": "Episodic headache, palpitations, and diaphoresis with paroxysmal hypertension; biochemical confirmation before imaging localization."
  },
  {
    "diagnosis": "Polycystic ovary syndrome",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Testosterone, LH/FSH ratio, DHEA-S, fasting glucose/insulin, lipid panel, TSH, prolactin (exclude mimics)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pelvic/transvaginal ultrasound (polycystic ovarian morphology)",
    "notes": "Rotterdam criteria: 2 of 3 (oligo/anovulation, hyperandrogenism, polycystic ovaries) after excluding other causes."
  },
  {
    "diagnosis": "Primary hyperparathyroidism",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Calcium (elevated), PTH (elevated/inappropriately normal), phosphate (low), 25-OH vitamin D, 24-hour urine calcium",
    "xray": "X-ray of hands/skull if severe (subperiosteal resorption, salt-and-pepper skull) - rarely needed now",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Neck ultrasound and sestamibi (technetium-99m) parathyroid scan for preoperative localization, DEXA scan for bone density",
    "notes": "Localization studies are for surgical planning only, not diagnosis, which is biochemical."
  },
  {
    "diagnosis": "Prolactinoma/hyperprolactinemia",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Serum prolactin, TSH (exclude hypothyroidism), pregnancy test, renal function panel",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI pituitary with contrast (test of choice)",
    "otherImagingTests": "Formal visual field testing if macroadenoma with chiasm compression",
    "notes": "Exclude medication-induced hyperprolactinemia (antipsychotics) before attributing to pituitary adenoma."
  },
  {
    "diagnosis": "Thyroid nodule",
    "category": "Endocrine/Metabolic",
    "bloodTests": "TSH, free T4, calcitonin if medullary carcinoma suspected, thyroglobulin",
    "xray": "Not typically indicated",
    "ctScan": "CT neck if substernal extension suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Thyroid ultrasound (risk stratification via TI-RADS), fine-needle aspiration biopsy for suspicious nodules, radioactive iodine uptake scan if TSH suppressed",
    "notes": "Ultrasound features guide need for FNA; a suppressed TSH warrants a radioiodine uptake scan before biopsy to exclude a hot (autonomous) nodule."
  },
  {
    "diagnosis": "Thyroiditis",
    "category": "Endocrine/Metabolic",
    "bloodTests": "TSH, free T4, free T3, ESR/CRP (elevated in subacute/de Quervain's), thyroid peroxidase (TPO) and thyroglobulin antibodies",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Thyroid ultrasound, radioactive iodine uptake scan (low uptake in subacute/silent thyroiditis vs high in Graves')",
    "notes": "Low RAIU with elevated thyroid hormones distinguishes thyroiditis from Graves' disease."
  },
  {
    "diagnosis": "Turner syndrome",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Karyotype (45,X or mosaicism, diagnostic), FSH/LH (elevated), estradiol (low), thyroid function/TPO antibodies",
    "xray": "Hand/wrist X-ray for bone age",
    "ctScan": "Not typically indicated",
    "mri": "MRI/CT aorta if coarctation or aortic dilation suspected",
    "otherImagingTests": "Echocardiogram (bicuspid aortic valve, coarctation), renal ultrasound (horseshoe kidney), pelvic ultrasound (streak gonads), DEXA scan",
    "notes": "Karyotyping confirms diagnosis; echocardiogram is essential given high prevalence of cardiac anomalies and aortic dissection risk."
  },
  {
    "diagnosis": "Type 1 diabetes mellitus",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Fasting glucose, HbA1c, C-peptide (low), islet autoantibodies (GAD-65, IA-2, insulin, ZnT8), venous blood gas/beta-hydroxybutyrate if DKA suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (ketones, glucose)",
    "notes": "Autoantibody positivity and low C-peptide distinguish type 1 from type 2 diabetes; assess for DKA at presentation."
  },
  {
    "diagnosis": "Type 2 diabetes mellitus",
    "category": "Endocrine/Metabolic",
    "bloodTests": "Fasting glucose, HbA1c, oral glucose tolerance test, lipid panel, renal function, urine albumin-to-creatinine ratio",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Dilated retinal exam (diabetic retinopathy screening), monofilament testing for peripheral neuropathy",
    "notes": "HbA1c \u22656.5% confirms diagnosis; annual screening for microvascular complications (retinopathy, nephropathy, neuropathy) is standard of care."
  },
  {
    "diagnosis": "Acute mountain sickness",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "Not typically indicated",
    "xray": "Chest X-ray if high-altitude pulmonary edema suspected",
    "ctScan": "CT head if high-altitude cerebral edema suspected",
    "mri": "MRI brain if HACE suspected and available",
    "otherImagingTests": "Pulse oximetry",
    "notes": "Clinical diagnosis based on Lake Louise criteria; descent is definitive treatment for severe cases (HACE/HAPE)."
  },
  {
    "diagnosis": "Brown recluse spider envenomation",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, LDH, haptoglobin, coagulation panel, urinalysis (hemolysis/rhabdomyolysis screen), renal function",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Wound assessment/serial photography for necrotic progression",
    "notes": "Systemic loxoscelism (hemolysis, DIC) is rare but serious; clinical diagnosis, no confirmatory lab test for venom exists."
  },
  {
    "diagnosis": "Chemical ocular burn",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit if penetrating injury suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Slit-lamp exam with fluorescein staining, pH testing of ocular surface",
    "notes": "Immediate copious irrigation before any diagnostic workup - alkali burns are more damaging than acid."
  },
  {
    "diagnosis": "Decompression sickness",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, coagulation studies, creatine kinase",
    "xray": "Chest X-ray if pneumothorax/barotrauma suspected",
    "ctScan": "CT head/spine if neurologic symptoms",
    "mri": "MRI spine/brain if neurologic decompression sickness",
    "otherImagingTests": "Doppler for bubble detection (research setting), echocardiogram (PFO evaluation)",
    "notes": "Clinical diagnosis based on dive history and symptom onset; hyperbaric oxygen therapy is definitive treatment - do not delay for imaging."
  },
  {
    "diagnosis": "Electrical burn injury",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CK (rhabdomyolysis), troponin, myoglobin, BMP (renal function, potassium), urinalysis (myoglobinuria)",
    "xray": "X-ray of affected limb (fracture from tetany/fall)",
    "ctScan": "CT if internal injury suspected from fall/blast",
    "mri": "Not typically indicated",
    "otherImagingTests": "Continuous cardiac monitoring/EKG (arrhythmia risk), compartment pressure measurement if compartment syndrome suspected",
    "notes": "High-voltage injury can cause deep tissue damage disproportionate to surface burns; monitor for cardiac arrhythmia and rhabdomyolysis."
  },
  {
    "diagnosis": "Frostbite",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, CK, electrolytes, coagulation studies if severe/systemic hypothermia",
    "xray": "Plain X-ray of affected extremity (baseline, assess fracture)",
    "ctScan": "Not typically indicated",
    "mri": "MR angiography (delayed, assess tissue viability/demarcation)",
    "otherImagingTests": "Technetium-99m bone scan or angiography to assess tissue viability before debridement",
    "notes": "Avoid early debridement - demarcation may take weeks; rewarm rapidly in 37-39\u00b0C water."
  },
  {
    "diagnosis": "Heat cramps",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "Electrolytes (sodium), CK",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Mild heat illness - treat with rest, cooling, and oral fluid/electrolyte repletion."
  },
  {
    "diagnosis": "Heat exhaustion",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "Electrolytes, BUN/creatinine, CK, glucose",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Core rectal temperature measurement",
    "notes": "Core temp typically <104\u00b0F (40\u00b0C) with intact mental status, differentiating it from heat stroke."
  },
  {
    "diagnosis": "Heat stroke",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, electrolytes, CK, LFTs, coagulation panel/DIC screen, lactate, glucose",
    "xray": "Chest X-ray if aspiration/ARDS concern",
    "ctScan": "CT head if altered mental status persists after cooling",
    "mri": "Not typically indicated",
    "otherImagingTests": "Rectal core temperature (gold standard), urinalysis (myoglobinuria), EKG",
    "notes": "Medical emergency - core temp >104\u00b0F (40\u00b0C) with CNS dysfunction; rapid cooling takes priority over workup."
  },
  {
    "diagnosis": "High-altitude cerebral edema",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC (polycythemia), ABG/pulse oximetry",
    "xray": "Not typically indicated",
    "ctScan": "CT head to exclude other causes of altered mental status",
    "mri": "MRI brain (T2/FLAIR white matter edema, especially corpus callosum)",
    "otherImagingTests": "Neurologic exam (ataxia, altered consciousness)",
    "notes": "Life-threatening emergency - immediate descent, dexamethasone, and supplemental oxygen/hyperbaric therapy."
  },
  {
    "diagnosis": "High-altitude pulmonary edema",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "ABG, CBC",
    "xray": "Chest X-ray (patchy, often asymmetric bilateral infiltrates)",
    "ctScan": "CT chest if diagnosis unclear",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry, echocardiogram to exclude cardiac cause",
    "notes": "Immediate descent is definitive treatment; nifedipine and supplemental oxygen if descent delayed."
  },
  {
    "diagnosis": "Hypothermia",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, electrolytes, glucose, coagulation panel, lactate, ABG (temperature-corrected)",
    "xray": "Chest X-ray (aspiration, pulmonary edema)",
    "ctScan": "CT head if altered mental status persists after rewarming",
    "mri": "Not typically indicated",
    "otherImagingTests": "Core temperature (rectal/esophageal probe - gold standard), EKG (Osborn/J waves, bradyarrhythmias)",
    "notes": "Handle gently - core temp <86\u00b0F (30\u00b0C) predisposes to ventricular fibrillation."
  },
  {
    "diagnosis": "Nonfreezing cold injury (trench foot)",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, CPK (if severe tissue injury), comprehensive metabolic panel",
    "xray": "X-ray of affected extremity (exclude fracture, assess for gas gangrene)",
    "ctScan": "Not typically indicated",
    "mri": "MRI (if assessing tissue viability/deep injury)",
    "otherImagingTests": "Doppler ultrasound (assess perfusion)",
    "notes": "Prolonged wet cold exposure without freezing causes neurovascular injury; gradual rewarming and avoiding re-exposure are key management."
  },
  {
    "diagnosis": "Otic barotrauma",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT temporal bone (if severe injury/suspected fracture)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Otoscopy (tympanic membrane assessment \u2014 hemotympanum, perforation), audiometry, tympanometry",
    "notes": "Occurs with rapid pressure changes (diving, flying); Valsalva maneuvers and decongestants help prevent and treat mild cases."
  },
  {
    "diagnosis": "Severe sunburn/phototoxic reaction",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, CMP, CK if extensive with systemic symptoms/dehydration",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Clinical diagnosis based on exposure history and exam; assess for signs of heat illness/dehydration with extensive body surface area involvement."
  },
  {
    "diagnosis": "Snake envenomation",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "CBC, coagulation panel (PT/INR, PTT, fibrinogen), CPK, type and screen, urinalysis (myoglobinuria/hematuria), renal function",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Serial limb circumference measurements, compartment pressure monitoring if compartment syndrome suspected",
    "notes": "Serial coagulation studies are essential as coagulopathy from pit viper bites may be delayed."
  },
  {
    "diagnosis": "Submersion injury/aspiration pneumonitis",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "ABG, CBC, electrolytes, lactate",
    "xray": "Chest X-ray",
    "ctScan": "CT chest if persistent hypoxia or ARDS suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry/continuous monitoring, EKG",
    "notes": "Even asymptomatic patients require observation (minimum 4-8 hours) for delayed pulmonary edema/ARDS."
  },
  {
    "diagnosis": "Tetanus",
    "category": "Environmental injury (heat/cold/altitude)",
    "bloodTests": "Wound culture (often unremarkable), tetanus antibody titer if available",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Primarily a clinical diagnosis based on trismus and generalized rigidity; laboratory tests are usually unhelpful."
  },
  {
    "diagnosis": "Achalasia",
    "category": "Gastrointestinal",
    "bloodTests": "Not typically indicated",
    "xray": "Barium esophagram (bird's beak sign)",
    "ctScan": "CT chest if pseudoachalasia/malignancy suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy (to exclude malignancy), esophageal manometry (gold standard)",
    "notes": "High-resolution manometry showing absent peristalsis and incomplete LES relaxation is diagnostic."
  },
  {
    "diagnosis": "Acute appendicitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC with differential, CRP, urinalysis, beta-hCG (females), lactate if perforation suspected",
    "xray": "Abdominal X-ray (limited utility, may show fecalith)",
    "ctScan": "CT abdomen/pelvis with contrast",
    "mri": "MRI abdomen (preferred in pregnancy)",
    "otherImagingTests": "Ultrasound abdomen (preferred first-line in children/pregnant patients)",
    "notes": "CT is gold standard in adults; ultrasound preferred in children and pregnancy to avoid radiation."
  },
  {
    "diagnosis": "Acute cholecystitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, LFTs, lipase, CRP, blood cultures if febrile",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen with contrast (if ultrasound equivocal or complication suspected)",
    "mri": "MRCP if choledocholithiasis suspected",
    "otherImagingTests": "Right upper quadrant ultrasound (first-line); HIDA scan if ultrasound equivocal",
    "notes": "Ultrasound is first-line; HIDA scan (nonvisualization of gallbladder) is gold standard if ultrasound inconclusive."
  },
  {
    "diagnosis": "Acute pancreatitis",
    "category": "Gastrointestinal",
    "bloodTests": "Lipase, amylase, CBC, LFTs, triglycerides, calcium, BMP, CRP (at 48h for severity)",
    "xray": "Abdominal X-ray (may show sentinel loop, limited utility)",
    "ctScan": "CT abdomen with contrast (if diagnosis unclear or complications suspected, delayed 48-72h for necrosis assessment)",
    "mri": "MRCP if biliary etiology/choledocholithiasis suspected",
    "otherImagingTests": "Abdominal ultrasound (assess for gallstones as etiology)",
    "notes": "Diagnosis requires 2 of 3: characteristic pain, lipase >3x normal, or imaging findings; CT not needed for uncomplicated cases."
  },
  {
    "diagnosis": "Anal fissure",
    "category": "Gastrointestinal",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI pelvis if fistula/Crohn's-related complexity suspected",
    "otherImagingTests": "Anoscopy/visual inspection (diagnostic), consider colonoscopy if atypical or Crohn's suspected",
    "notes": "Diagnosis is clinical by visual inspection; posterior midline location is classic, atypical location suggests Crohn's."
  },
  {
    "diagnosis": "Aortoenteric fistula",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, type and crossmatch, coagulation panel, blood cultures",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography abdomen/pelvis with contrast",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy (may show duodenal erosion/graft), tagged RBC scan if bleeding source unclear",
    "notes": "Consider in any GI bleed with history of prior aortic graft/aneurysm repair; herald bleed precedes massive hemorrhage."
  },
  {
    "diagnosis": "Ascending cholangitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, LFTs (elevated bilirubin/alkaline phosphatase), blood cultures x2, lipase, CRP",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen with contrast (if ultrasound inconclusive)",
    "mri": "MRCP (delineates biliary obstruction)",
    "otherImagingTests": "Right upper quadrant ultrasound (initial), ERCP (diagnostic and therapeutic - gold standard)",
    "notes": "Charcot's triad (fever, jaundice, RUQ pain) is a sepsis red flag requiring urgent biliary decompression via ERCP."
  },
  {
    "diagnosis": "Bacterial gastroenteritis (Salmonella/Shigella/Campylobacter)",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, blood cultures if systemic/toxic-appearing, BMP (dehydration/electrolytes)",
    "xray": "Abdominal X-ray if toxic megacolon/perforation suspected",
    "ctScan": "CT abdomen if complication (perforation, abscess) suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Stool culture, stool PCR panel, fecal WBC/lactoferrin, stool ova and parasites",
    "notes": "Stool culture/PCR identifies causative organism; avoid antimotility agents in suspected Shigella/EHEC due to toxic megacolon risk."
  },
  {
    "diagnosis": "Biliary obstruction (extrahepatic cholestasis)",
    "category": "Gastrointestinal",
    "bloodTests": "LFTs (elevated bilirubin, alkaline phosphatase, GGT), CA 19-9 (if malignancy suspected), lipase",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis with contrast",
    "mri": "MRCP (non-invasive delineation of biliary tree)",
    "otherImagingTests": "Right upper quadrant ultrasound (initial - dilated ducts), ERCP (diagnostic and therapeutic)",
    "notes": "Ultrasound is first-line; MRCP or ERCP needed to localize and treat the level of obstruction."
  },
  {
    "diagnosis": "Celiac disease",
    "category": "Gastrointestinal",
    "bloodTests": "Anti-tissue transglutaminase IgA, total IgA, anti-endomysial antibody, CBC (anemia), iron studies, vitamin D/B12",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy with duodenal biopsy (gold standard - villous atrophy), DEXA (osteoporosis screening)",
    "notes": "Biopsy while patient still consuming gluten; false-negative serology if already gluten-free."
  },
  {
    "diagnosis": "Cholelithiasis/biliary colic",
    "category": "Gastrointestinal",
    "bloodTests": "LFTs, lipase, CBC, bilirubin",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen (if diagnosis unclear or complications suspected)",
    "mri": "MRCP if choledocholithiasis suspected and ultrasound equivocal",
    "otherImagingTests": "Right upper quadrant ultrasound (gold standard - gallstones, wall thickening, sonographic Murphy sign), HIDA scan if ultrasound equivocal",
    "notes": "Ultrasound is first-line; elevated LFTs/bilirubin suggest choledocholithiasis needing MRCP or ERCP."
  },
  {
    "diagnosis": "Colitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP/ESR, stool studies (culture, C. difficile toxin, ova/parasites), fecal calprotectin",
    "xray": "Abdominal X-ray (toxic megacolon assessment)",
    "ctScan": "CT abdomen/pelvis with contrast",
    "mri": "MR enterography if IBD suspected",
    "otherImagingTests": "Colonoscopy with biopsy (gold standard)",
    "notes": "Distinguish infectious, ischemic, and inflammatory etiologies via stool studies and colonoscopy/biopsy."
  },
  {
    "diagnosis": "Colonic stricture",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP/ESR, CEA (if malignancy suspected)",
    "xray": "Abdominal X-ray if obstruction suspected",
    "ctScan": "CT abdomen/pelvis with contrast",
    "mri": "MR enterography if Crohn's-related stricture",
    "otherImagingTests": "Colonoscopy with biopsy, barium enema",
    "notes": "Colonoscopy with biopsy needed to distinguish benign (IBD, ischemic) from malignant stricture."
  },
  {
    "diagnosis": "Constipation",
    "category": "Gastrointestinal",
    "bloodTests": "TSH, calcium, glucose (if secondary causes suspected)",
    "xray": "Abdominal X-ray (stool burden, obstruction)",
    "ctScan": "CT abdomen/pelvis if obstruction or mass suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Colonoscopy if alarm features present, anorectal manometry, colonic transit study",
    "notes": "Alarm features (weight loss, bleeding, anemia, age >50 new onset) warrant colonoscopy."
  },
  {
    "diagnosis": "Crohn's disease",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP/ESR, fecal calprotectin, albumin, iron studies, ASCA antibody",
    "xray": "Abdominal X-ray if obstruction suspected",
    "ctScan": "CT enterography (bowel wall assessment, complications)",
    "mri": "MR enterography (preferred, avoids radiation, gold standard for small bowel)",
    "otherImagingTests": "Colonoscopy with biopsy (gold standard - skip lesions, cobblestoning, granulomas), capsule endoscopy",
    "notes": "MR enterography plus ileocolonoscopy with biopsy is standard combined diagnostic approach."
  },
  {
    "diagnosis": "Diffuse esophageal spasm",
    "category": "Gastrointestinal",
    "bloodTests": "Not typically indicated",
    "xray": "Barium esophagram (corkscrew appearance)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Esophageal manometry (gold standard), upper endoscopy (exclude structural cause)",
    "notes": "High-resolution manometry is definitive; endoscopy excludes mechanical obstruction and mucosal disease first."
  },
  {
    "diagnosis": "Diverticular bleeding",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, coagulation studies, type and screen/crossmatch, lactate",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography (localizes active bleeding source)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Colonoscopy (diagnostic and therapeutic), tagged RBC scan if CTA negative but ongoing bleed, mesenteric angiography",
    "notes": "Most common cause of lower GI bleeding in adults; colonoscopy after bowel prep is diagnostic and therapeutic once stable."
  },
  {
    "diagnosis": "Diverticulitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC (leukocytosis), CRP, lactate if severe",
    "xray": "Abdominal X-ray (free air if perforation)",
    "ctScan": "CT abdomen/pelvis with contrast (gold standard)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Colonoscopy (delayed, 6 weeks after resolution, to exclude malignancy)",
    "notes": "CT abdomen/pelvis is diagnostic gold standard; avoid colonoscopy during acute phase due to perforation risk."
  },
  {
    "diagnosis": "E. coli O157:H7 infection",
    "category": "Gastrointestinal",
    "bloodTests": "CBC (schistocytes, thrombocytopenia if HUS), BMP (renal function), LDH, haptoglobin, stool PCR/culture with Shiga toxin testing",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen if severe colitis/complications suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Peripheral blood smear (schistocytes if HUS developing)",
    "notes": "Avoid antibiotics and antimotility agents - may increase risk of hemolytic uremic syndrome; monitor renal function closely."
  },
  {
    "diagnosis": "Esophageal cancer",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, LFTs, albumin, CEA",
    "xray": "Chest X-ray",
    "ctScan": "CT chest/abdomen/pelvis with contrast for staging",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy (EGD) with biopsy (gold standard), endoscopic ultrasound for T/N staging, PET-CT for metastatic staging, barium esophagram if endoscopy unavailable",
    "notes": "Progressive dysphagia to solids then liquids is a classic red flag; EGD with biopsy is gold standard."
  },
  {
    "diagnosis": "Esophageal stricture",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, iron studies if anemia present",
    "xray": "Not typically indicated",
    "ctScan": "CT chest if malignant stricture suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Barium esophagram, upper endoscopy with biopsy, therapeutic esophageal dilation",
    "notes": "Biopsy any stricture to exclude malignancy, especially in older adults."
  },
  {
    "diagnosis": "Esophageal varices",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, PT/INR, LFTs, type and screen/crossmatch",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen with contrast (portal hypertension assessment)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy (gold standard for diagnosis and banding), abdominal ultrasound with Doppler (portal vein patency)",
    "notes": "Upper GI bleed with known/suspected cirrhosis is an emergency; EGD within 12 hours."
  },
  {
    "diagnosis": "Foodborne illness (bacterial food poisoning)",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, electrolytes, BUN/creatinine, blood cultures if systemic/severe",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen if concern for perforation/toxic megacolon",
    "mri": "Not typically indicated",
    "otherImagingTests": "Stool culture, stool PCR panel (Salmonella, Shigella, Campylobacter, E. coli O157:H7), stool ova and parasites, Shiga toxin assay, C. difficile toxin if antibiotic exposure",
    "notes": "Avoid antibiotics/antimotility agents in suspected E. coli O157:H7 due to hemolytic uremic syndrome risk."
  },
  {
    "diagnosis": "GERD (gastroesophageal reflux disease)",
    "category": "Gastrointestinal",
    "bloodTests": "H. pylori serology if peptic disease suspected",
    "xray": "Barium esophagram if structural concern",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy if alarm features, 24-hour ambulatory pH monitoring (gold standard for reflux quantification), esophageal manometry",
    "notes": "Empiric PPI trial is reasonable first step; reserve EGD for alarm symptoms (dysphagia, weight loss, bleeding, age >60)."
  },
  {
    "diagnosis": "Gastritis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, H. pylori serology/stool antigen, iron studies if bleeding",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy with biopsy if refractory/alarm symptoms, H. pylori urea breath test, stool occult blood",
    "notes": "Test for H. pylori given its role in chronic gastritis, peptic ulcer disease, and MALT lymphoma risk."
  },
  {
    "diagnosis": "Gilbert syndrome",
    "category": "Gastrointestinal",
    "bloodTests": "Total and direct bilirubin (elevated indirect), CBC, LFTs (otherwise normal), reticulocyte count",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Genetic testing (UGT1A1 mutation) if diagnosis uncertain",
    "notes": "Benign isolated unconjugated hyperbilirubinemia with otherwise normal LFTs; worsens with fasting/illness."
  },
  {
    "diagnosis": "Hemorrhoids",
    "category": "Gastrointestinal",
    "bloodTests": "CBC if significant bleeding/anemia",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Anoscopy, digital rectal exam, colonoscopy if age >45 or alarm features",
    "notes": "Rule out colorectal malignancy with colonoscopy in at-risk patients before attributing bleeding to hemorrhoids."
  },
  {
    "diagnosis": "Hepatic abscess",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP/ESR, LFTs, blood cultures x2, Entamoeba histolytica serology",
    "xray": "Chest X-ray (right pleural effusion, elevated hemidiaphragm)",
    "ctScan": "CT abdomen with contrast (diagnostic, guides drainage)",
    "mri": "MRI abdomen if CT equivocal",
    "otherImagingTests": "Abdominal ultrasound (initial imaging), image-guided aspiration/drainage with culture, stool O&P if amebic suspected",
    "notes": "Aspiration culture guides antibiotic therapy; consider amebic serology especially with travel history."
  },
  {
    "diagnosis": "Infectious esophagitis (Candida, HSV, CMV)",
    "category": "Gastrointestinal",
    "bloodTests": "HIV testing and CD4 count if immunocompromised, CMV PCR, HSV serology",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy with biopsy and brushings (gold standard - differentiates ulcer morphology by etiology)",
    "notes": "Common in immunocompromised patients; endoscopic biopsy differentiates Candida, HSV, and CMV by lesion appearance."
  },
  {
    "diagnosis": "Inflammatory bowel disease",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP/ESR, LFTs, albumin, iron studies, ASCA/pANCA antibodies",
    "xray": "Abdominal X-ray if obstruction/toxic megacolon suspected",
    "ctScan": "CT enterography (bowel wall assessment, complications like abscess/fistula)",
    "mri": "MRI enterography (preferred in younger patients, especially for perianal Crohn's)",
    "otherImagingTests": "Colonoscopy with biopsy (gold standard), fecal calprotectin, stool studies to exclude infection",
    "notes": "Colonoscopy with biopsy is gold standard; fecal calprotectin is useful for noninvasive monitoring."
  },
  {
    "diagnosis": "Irritable bowel syndrome",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP/ESR, celiac serology (tTG-IgA), TSH",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Stool studies (calprotectin to exclude IBD), colonoscopy if alarm features present",
    "notes": "Diagnosis of exclusion (Rome IV criteria); alarm features (weight loss, GI bleeding, anemia, age >50 onset) mandate further workup to rule out organic disease."
  },
  {
    "diagnosis": "Ischemic colitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, lactate, CRP, electrolytes, coagulation panel, type and screen",
    "xray": "Abdominal X-ray",
    "ctScan": "CT abdomen/pelvis with contrast (bowel wall thickening, thumbprinting)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Colonoscopy (segmental, watershed area involvement \u2014 splenic flexure/rectosigmoid)",
    "notes": "Elevated lactate and peritoneal signs suggest transmural infarction requiring urgent surgical evaluation."
  },
  {
    "diagnosis": "Malabsorption syndrome",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, iron studies, vitamin B12/folate, vitamin D, albumin, celiac serology (tTG-IgA), fecal elastase (pancreatic insufficiency), fecal fat (72-hour quantitative)",
    "xray": "Abdominal X-ray",
    "ctScan": "CT abdomen/pelvis",
    "mri": "MR enterography (small bowel evaluation)",
    "otherImagingTests": "Stool studies (ova and parasites, fecal calprotectin), upper endoscopy with small bowel biopsy, hydrogen breath test (SIBO)",
    "notes": "Celiac serology and small bowel biopsy are key to diagnosing celiac disease as a cause; fecal elastase screens for pancreatic exocrine insufficiency."
  },
  {
    "diagnosis": "Mallory-Weiss tear",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, coagulation panel, type and screen/crossmatch, LFTs",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen (if perforation/Boerhaave syndrome suspected)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy (diagnostic and therapeutic)",
    "notes": "Classic history of forceful vomiting/retching followed by hematemesis; most bleeds are self-limited and endoscopy confirms diagnosis."
  },
  {
    "diagnosis": "Mesenteric adenitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP, blood cultures (if febrile), stool studies (Yersinia if suspected)",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis with contrast (if diagnosis unclear or appendicitis cannot be excluded)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Abdominal ultrasound (first-line in children, enlarged mesenteric lymph nodes with normal appendix)",
    "notes": "Common mimic of appendicitis in children/adolescents, often preceded by viral URI; ultrasound helps distinguish from appendicitis."
  },
  {
    "diagnosis": "Mesenteric ischemia",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, lactate (elevated), CRP, coagulation panel, comprehensive metabolic panel, D-dimer",
    "xray": "Abdominal X-ray (may show ileus or pneumatosis in advanced cases)",
    "ctScan": "CT angiography abdomen/pelvis (gold standard, detects vascular occlusion)",
    "mri": "MR angiography (alternative if CT contraindicated)",
    "otherImagingTests": "Mesenteric angiography (diagnostic and potentially therapeutic)",
    "notes": "Classic 'pain out of proportion to exam' finding; delayed diagnosis carries high mortality due to bowel infarction."
  },
  {
    "diagnosis": "Microscopic colitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, CRP/ESR, celiac serology (associated condition)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated (colon appears grossly normal)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Colonoscopy with random biopsies (diagnostic, mucosa appears normal grossly \u2014 histology required)",
    "notes": "Chronic watery diarrhea with normal-appearing colonoscopy; diagnosis requires biopsy showing lymphocytic or collagenous colitis pattern."
  },
  {
    "diagnosis": "Ovarian cyst/torsion",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, beta-hCG (rule out pregnancy), CA-125 if mass concerning for malignancy",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis if diagnosis unclear or ultrasound unavailable",
    "mri": "MRI pelvis if ultrasound equivocal in pregnancy",
    "otherImagingTests": "Transvaginal/pelvic ultrasound with Doppler flow (test of choice)",
    "notes": "Torsion is a surgical emergency; absent Doppler flow supports diagnosis but normal flow does not exclude it."
  },
  {
    "diagnosis": "Peptic ulcer disease",
    "category": "Gastrointestinal",
    "bloodTests": "CBC (anemia), H. pylori serology/stool antigen, fecal occult blood",
    "xray": "Upright abdominal/chest X-ray if perforation suspected (free air)",
    "ctScan": "CT abdomen with contrast if complication (perforation, obstruction) suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy (EGD) with biopsy for H. pylori and to exclude malignancy - gold standard",
    "notes": "EGD is diagnostic and therapeutic; urea breath test used to confirm H. pylori eradication."
  },
  {
    "diagnosis": "Perforated viscus/peritonitis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, lactate, CRP, CMP, blood cultures, lipase, type and screen",
    "xray": "Upright chest X-ray/abdominal series for free air under diaphragm",
    "ctScan": "CT abdomen/pelvis with contrast (test of choice for source identification)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Surgical emergency; free air on imaging plus peritonitic exam mandates urgent laparotomy."
  },
  {
    "diagnosis": "Pill-induced esophagitis",
    "category": "Gastrointestinal",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy if symptoms persist or complications suspected",
    "notes": "Clinical diagnosis based on medication history (bisphosphonates, NSAIDs, doxycycline) with odynophagia; usually resolves with medication cessation."
  },
  {
    "diagnosis": "Schatzki ring",
    "category": "Gastrointestinal",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Barium esophagram (best initial test), upper endoscopy with possible dilation",
    "notes": "Intermittent dysphagia to solids ('steakhouse syndrome'); barium swallow often more sensitive than endoscopy for subtle rings."
  },
  {
    "diagnosis": "Small bowel bleeding (obscure GI bleed)",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, iron studies, coagulation panel, type and screen, fecal occult blood test",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography abdomen/pelvis",
    "mri": "MR enterography if Crohn's or mass suspected",
    "otherImagingTests": "Video capsule endoscopy (first-line after negative EGD/colonoscopy), deep enteroscopy (push/balloon-assisted), tagged RBC scan, mesenteric angiography if actively bleeding",
    "notes": "Capsule endoscopy is the diagnostic test of choice after negative upper and lower endoscopy."
  },
  {
    "diagnosis": "Small bowel obstruction",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, electrolytes, BUN/creatinine, lactate, lipase",
    "xray": "Abdominal series (supine/upright) showing dilated loops and air-fluid levels",
    "ctScan": "CT abdomen/pelvis with contrast (test of choice, identifies transition point and cause)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Rising lactate or peritoneal signs raise concern for strangulation, a surgical emergency."
  },
  {
    "diagnosis": "Traveler's diarrhea (ETEC)",
    "category": "Gastrointestinal",
    "bloodTests": "CBC if severe, electrolytes if dehydrated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Stool culture, stool PCR/multiplex GI panel, stool ova and parasites if prolonged symptoms",
    "notes": "Usually a clinical diagnosis based on travel history; empiric antibiotics may be appropriate without confirmatory testing in typical presentations."
  },
  {
    "diagnosis": "Upper GI bleed",
    "category": "Gastrointestinal",
    "bloodTests": "CBC, coagulation panel, type and screen/crossmatch, BUN/creatinine (elevated BUN:Cr ratio), lactate",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography abdomen if source unclear and endoscopy unavailable/nondiagnostic",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper endoscopy (EGD, gold standard, diagnostic and therapeutic), nasogastric lavage",
    "notes": "Glasgow-Blatchford score risk-stratifies need for urgent intervention; EGD within 24 hours is standard of care."
  },
  {
    "diagnosis": "Viral gastroenteritis",
    "category": "Gastrointestinal",
    "bloodTests": "CBC and electrolytes if dehydration or severe illness",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Stool PCR/multiplex GI panel (norovirus, rotavirus) if severe or for outbreak investigation",
    "notes": "Usually a clinical diagnosis; testing reserved for severe dehydration, immunocompromise, or outbreak settings."
  },
  {
    "diagnosis": "Viral hepatitis",
    "category": "Gastrointestinal",
    "bloodTests": "LFTs (AST/ALT, bilirubin, alkaline phosphatase), hepatitis A IgM, hepatitis B surface antigen/core antibody, hepatitis C antibody and RNA, INR",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen if diagnosis unclear or complications suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Abdominal/liver ultrasound, liver biopsy in select chronic cases",
    "notes": "Serologic panels distinguish acute vs chronic and specific viral etiology (A, B, C, D, E), guiding management and public health reporting."
  },
  {
    "diagnosis": "Adult-onset Still's disease",
    "category": "General/Constitutional",
    "bloodTests": "Ferritin (markedly elevated), CBC, ESR/CRP, LFTs, ANA/RF (negative), blood cultures to exclude infection",
    "xray": "Joint X-rays if arthritis present",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "None specific; diagnosis by Yamaguchi criteria",
    "notes": "Extremely high ferritin with negative autoimmune/infectious workup and classic triad (fever, rash, arthritis) suggests diagnosis."
  },
  {
    "diagnosis": "Anemia",
    "category": "General/Constitutional",
    "bloodTests": "CBC with differential, reticulocyte count, iron studies, B12, folate, peripheral smear, LDH, haptoglobin, stool occult blood",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Endoscopy/colonoscopy if GI blood loss suspected, bone marrow biopsy if unexplained",
    "notes": "Workup direction depends on MCV (microcytic/normocytic/macrocytic) classification."
  },
  {
    "diagnosis": "Bacterial lymphadenitis",
    "category": "General/Constitutional",
    "bloodTests": "CBC with differential, CRP/ESR, blood cultures if systemic signs",
    "xray": "Not typically indicated",
    "ctScan": "CT neck/affected region with contrast if abscess or deep space infection suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Ultrasound of node (assess for suppuration/abscess), fine-needle aspiration/culture if fluctuant",
    "notes": "Ultrasound differentiates simple lymphadenitis from abscess requiring drainage."
  },
  {
    "diagnosis": "COVID-19",
    "category": "General/Constitutional",
    "bloodTests": "CBC with differential, CRP, D-dimer, ferritin, LDH, procalcitonin (if bacterial coinfection suspected)",
    "xray": "Chest X-ray (bilateral peripheral opacities)",
    "ctScan": "CT chest (ground-glass opacities, if hypoxic or complications suspected)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Nasopharyngeal RT-PCR/rapid antigen test, pulse oximetry",
    "notes": "Watch for silent hypoxia; D-dimer/CT pulmonary angiogram if PE suspected given hypercoagulable state."
  },
  {
    "diagnosis": "Chronic fatigue syndrome",
    "category": "General/Constitutional",
    "bloodTests": "CBC, CRP/ESR, TSH, CMP, celiac serology, ferritin (to exclude other causes - diagnosis of exclusion)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Sleep study if sleep disorder suspected",
    "notes": "Diagnosis of exclusion; workup aims to rule out other causes of fatigue rather than confirm CFS."
  },
  {
    "diagnosis": "Chronic infection (occult TB/HIV/endocarditis)",
    "category": "General/Constitutional",
    "bloodTests": "CBC, ESR, CRP, blood cultures x3, HIV test, QuantiFERON-TB gold, procalcitonin",
    "xray": "Chest X-ray",
    "ctScan": "CT chest/abdomen/pelvis (occult source search)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Echocardiogram (transthoracic, then transesophageal if endocarditis suspected), PET-CT for fever of unknown origin workup",
    "notes": "Fever of unknown origin workup; blood cultures before antibiotics are critical if endocarditis suspected."
  },
  {
    "diagnosis": "Chronic kidney disease",
    "category": "General/Constitutional",
    "bloodTests": "BMP (creatinine, eGFR), CBC, PTH, phosphate, calcium, vitamin D, urinalysis with albumin-to-creatinine ratio",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated (avoid contrast if possible)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Renal ultrasound (size, obstruction, cysts), renal biopsy if etiology unclear",
    "notes": "Staged by eGFR and albuminuria; ultrasound helps distinguish acute vs chronic (small kidneys)."
  },
  {
    "diagnosis": "Diabetic ketoacidosis (fruity odor)",
    "category": "General/Constitutional",
    "bloodTests": "Glucose, BMP (anion gap, bicarbonate), serum/urine ketones, ABG/VBG (pH), beta-hydroxybutyrate, phosphate, lactate",
    "xray": "Chest X-ray if infection suspected as trigger",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (ketones, infection), EKG (potassium-related changes)",
    "notes": "Medical emergency; anion gap metabolic acidosis with ketosis and hyperglycemia confirms diagnosis - monitor potassium closely during treatment."
  },
  {
    "diagnosis": "Drug fever",
    "category": "General/Constitutional",
    "bloodTests": "CBC with differential (eosinophilia), LFTs, blood cultures (to exclude infection), inflammatory markers",
    "xray": "Chest X-ray (exclude infectious source)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Diagnosis of exclusion - fever resolves within 48-72 hours of discontinuing offending drug."
  },
  {
    "diagnosis": "Electrolyte disturbance",
    "category": "General/Constitutional",
    "bloodTests": "BMP (sodium, potassium, calcium, magnesium, phosphate), renal function, TSH if indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (arrhythmia risk assessment, especially potassium/calcium abnormalities)",
    "notes": "EKG changes correlate with severity of potassium/calcium disturbances and guide urgency of correction."
  },
  {
    "diagnosis": "HIV/acute retroviral syndrome",
    "category": "General/Constitutional",
    "bloodTests": "HIV Ag/Ab combo test (4th generation), HIV RNA viral load, CD4 count, CBC, LFTs",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "HIV RNA viral load detects infection during the window period before antibody seroconversion."
  },
  {
    "diagnosis": "Hepatic (liver) failure",
    "category": "General/Constitutional",
    "bloodTests": "LFTs, PT/INR, ammonia, albumin, glucose, CBC, acetaminophen level, viral hepatitis panel, ANA, ASMA, ceruloplasmin",
    "xray": "Chest X-ray if aspiration/effusion concern",
    "ctScan": "CT abdomen (liver morphology, ascites, mass)",
    "mri": "MRI liver/MRCP if biliary etiology suspected",
    "otherImagingTests": "Abdominal ultrasound with Doppler (portal/hepatic vein patency), liver biopsy if etiology unclear",
    "notes": "INR and encephalopathy grade define severity; acute liver failure warrants transplant center referral."
  },
  {
    "diagnosis": "Hypercalcemia",
    "category": "General/Constitutional",
    "bloodTests": "Calcium (ionized and total), PTH, PTHrP, 25-OH and 1,25-OH vitamin D, phosphate, albumin, SPEP/UPEP if myeloma suspected, ACE level",
    "xray": "Chest X-ray (malignancy, sarcoidosis)",
    "ctScan": "CT chest/abdomen/pelvis if malignancy workup indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (short QT interval), renal ultrasound (nephrocalcinosis/stones), bone density scan/skeletal survey",
    "notes": "PTH level differentiates PTH-dependent (hyperparathyroidism) from PTH-independent (malignancy) causes."
  },
  {
    "diagnosis": "Hypoglycemia",
    "category": "General/Constitutional",
    "bloodTests": "Bedside glucose, insulin, C-peptide, beta-hydroxybutyrate, sulfonylurea screen, cortisol, growth hormone",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen (pancreas protocol) if insulinoma suspected",
    "mri": "MRI abdomen if insulinoma suspected",
    "otherImagingTests": "72-hour supervised fast (gold standard for insulinoma workup)",
    "notes": "Confirm Whipple's triad (symptoms, low glucose, resolution with glucose) before extensive workup."
  },
  {
    "diagnosis": "Infectious mononucleosis",
    "category": "General/Constitutional",
    "bloodTests": "CBC with peripheral smear (atypical lymphocytosis), heterophile antibody (Monospot), EBV serology (VCA IgM/IgG, EBNA), LFTs, rapid strep/throat culture",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Abdominal ultrasound if splenomegaly/rupture concern",
    "notes": "Avoid contact sports for 3-4 weeks due to splenic rupture risk; avoid amoxicillin (risk of rash)."
  },
  {
    "diagnosis": "Influenza",
    "category": "General/Constitutional",
    "bloodTests": "CBC (leukopenia) - not routinely needed",
    "xray": "Chest X-ray if pneumonia/complication suspected",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Rapid influenza molecular assay/PCR nasal swab, viral culture",
    "notes": "PCR/rapid antigen testing within first 4 days for highest sensitivity; antivirals within 48 hours for high-risk patients."
  },
  {
    "diagnosis": "Liver cirrhosis",
    "category": "General/Constitutional",
    "bloodTests": "LFTs (AST/ALT/ALP/bilirubin), albumin, INR/PT, CBC (thrombocytopenia), hepatitis serologies, ammonia (if encephalopathy), alpha-fetoprotein",
    "xray": "Chest X-ray (if pleural effusion suspected)",
    "ctScan": "CT abdomen with contrast (nodular liver, varices, HCC screening)",
    "mri": "MRI liver with contrast (characterize nodules, MR elastography for fibrosis staging)",
    "otherImagingTests": "Abdominal ultrasound with Doppler (first-line, screens for HCC and portal vein thrombosis), transient elastography (FibroScan), upper endoscopy (variceal screening), paracentesis if ascites present",
    "notes": "Child-Pugh and MELD scores guide prognosis; screen for HCC every 6 months with ultrasound +/- AFP in cirrhotic patients."
  },
  {
    "diagnosis": "Menopause",
    "category": "General/Constitutional",
    "bloodTests": "FSH (elevated), estradiol (low), TSH (exclude thyroid dysfunction), lipid panel",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "DEXA scan (baseline bone density assessment)",
    "notes": "Clinical diagnosis based on 12 months of amenorrhea; FSH testing is helpful in ambiguous or perimenopausal cases."
  },
  {
    "diagnosis": "Myopathy",
    "category": "General/Constitutional",
    "bloodTests": "CPK, aldolase, LFTs (AST/ALT can be elevated from muscle), TSH, ESR/CRP, myositis-specific antibodies (if inflammatory myopathy suspected)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI of affected muscle groups (identify inflammation/edema pattern)",
    "otherImagingTests": "Electromyography/nerve conduction studies (distinguish myopathic vs neurogenic pattern), muscle biopsy (definitive diagnosis)",
    "notes": "Proximal muscle weakness with elevated CPK suggests myopathy; muscle biopsy is the gold standard for subtype diagnosis."
  },
  {
    "diagnosis": "Periodontal disease",
    "category": "General/Constitutional",
    "bloodTests": "Not typically indicated",
    "xray": "Dental/panoramic X-ray to assess bone loss",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Periodontal probing/clinical dental exam",
    "notes": "Diagnosed clinically and radiographically by dentist; associated with systemic inflammation and cardiovascular risk."
  },
  {
    "diagnosis": "Protein-losing enteropathy",
    "category": "General/Constitutional",
    "bloodTests": "Serum albumin/total protein (low), alpha-1 antitrypsin clearance (stool, diagnostic), CBC, lymphocyte count (may be low)",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen if underlying lymphatic/inflammatory cause suspected",
    "mri": "MR enterography if intestinal lymphangiectasia suspected",
    "otherImagingTests": "Upper/lower endoscopy with biopsy, stool alpha-1 antitrypsin clearance test",
    "notes": "Fecal alpha-1 antitrypsin clearance is the definitive noninvasive test; look for underlying cause (lymphangiectasia, IBD, heart failure)."
  },
  {
    "diagnosis": "Psychogenic polydipsia",
    "category": "General/Constitutional",
    "bloodTests": "Serum sodium (may be low/dilutional), serum osmolality (low)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI pituitary if diabetes insipidus needs exclusion",
    "otherImagingTests": "Water deprivation test to distinguish from diabetes insipidus, urine osmolality",
    "notes": "Common in psychiatric patients; distinguish from diabetes insipidus via water deprivation testing."
  },
  {
    "diagnosis": "Sarcoidosis",
    "category": "General/Constitutional",
    "bloodTests": "ACE level, calcium (hypercalcemia), CBC, ESR, LFTs, 25-OH and 1,25-OH vitamin D",
    "xray": "Chest X-ray (bilateral hilar lymphadenopathy - staging)",
    "ctScan": "CT chest (high-resolution) for parenchymal involvement",
    "mri": "MRI brain/heart if neurosarcoidosis or cardiac sarcoidosis suspected",
    "otherImagingTests": "PFTs (restrictive pattern), bronchoscopy with biopsy/BAL (non-caseating granulomas - gold standard), PET-CT, EKG/echo if cardiac involvement",
    "notes": "Bilateral hilar adenopathy on chest X-ray is classic; tissue biopsy showing non-caseating granulomas confirms diagnosis after excluding TB/fungal infection."
  },
  {
    "diagnosis": "Sepsis/bacteremia",
    "category": "General/Constitutional",
    "bloodTests": "Blood cultures x2 (before antibiotics), CBC, lactate, CMP, procalcitonin, coagulation panel",
    "xray": "Chest X-ray to identify source",
    "ctScan": "CT abdomen/pelvis or other region if source not identified clinically",
    "mri": "Not typically indicated (MRI spine if epidural abscess suspected)",
    "otherImagingTests": "Urinalysis/urine culture, wound cultures, lumbar puncture if meningitis suspected, bedside ultrasound",
    "notes": "Lactate >2 mmol/L indicates tissue hypoperfusion; obtain blood cultures before starting antibiotics, but do not delay antibiotics for source identification."
  },
  {
    "diagnosis": "Tuberculous lymphadenitis (scrofula)",
    "category": "General/Constitutional",
    "bloodTests": "IGRA or tuberculin skin test, HIV test, ESR",
    "xray": "Chest X-ray to assess for concurrent pulmonary TB",
    "ctScan": "CT neck with contrast to characterize lymphadenopathy",
    "mri": "Not typically indicated",
    "otherImagingTests": "Fine-needle aspiration or excisional biopsy with AFB stain and culture, node ultrasound",
    "notes": "Definitive diagnosis requires tissue sampling with AFB staining and mycobacterial culture."
  },
  {
    "diagnosis": "Viral syndrome/influenza",
    "category": "General/Constitutional",
    "bloodTests": "CBC if severe illness suspected",
    "xray": "Chest X-ray if pneumonia suspected",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Rapid influenza antigen test or PCR (nasopharyngeal swab)",
    "notes": "Antiviral treatment (oseltamivir) is most effective when started within 48 hours of symptom onset in high-risk patients."
  },
  {
    "diagnosis": "Acute pyelonephritis",
    "category": "Genitourinary",
    "bloodTests": "CBC, blood cultures x2, BMP, urinalysis with microscopy",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis with contrast (if complicated, obstruction, or not improving)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urine culture and sensitivity, renal ultrasound (assess for obstruction/abscess)",
    "notes": "Imaging reserved for complicated cases (obstruction, sepsis, failure to improve in 48-72h)."
  },
  {
    "diagnosis": "Atrophic vaginitis",
    "category": "Genitourinary",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Vaginal pH testing, pelvic exam, Pap smear if postmenopausal bleeding to exclude malignancy",
    "notes": "Postmenopausal bleeding always warrants endometrial evaluation to exclude endometrial cancer before attributing to atrophy."
  },
  {
    "diagnosis": "Bacterial vaginosis",
    "category": "Genitourinary",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Vaginal wet mount microscopy (clue cells), vaginal pH (>4.5), whiff test (KOH), Gram stain (Nugent score)",
    "notes": "Diagnosis via Amsel criteria or Nugent score on Gram stain; not sexually transmitted but linked to preterm labor risk."
  },
  {
    "diagnosis": "Benign prostatic hyperplasia",
    "category": "Genitourinary",
    "bloodTests": "PSA, urinalysis, creatinine (if renal impairment suspected)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Post-void residual/bladder ultrasound, uroflowmetry, transrectal ultrasound (prostate sizing)",
    "notes": "PSA and DRE help screen for concomitant prostate cancer; post-void residual assesses urinary retention risk."
  },
  {
    "diagnosis": "Chlamydial urethritis",
    "category": "Genitourinary",
    "bloodTests": "NAAT for Chlamydia trachomatis (urine or swab), co-test for gonorrhea/HIV/syphilis",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis, urethral/cervical swab NAAT",
    "notes": "Often co-infected with gonorrhea; treat partners and screen for other STIs."
  },
  {
    "diagnosis": "Drug-induced priapism",
    "category": "Genitourinary",
    "bloodTests": "CBC (exclude sickle cell/leukemia), corporal blood gas analysis (ischemic vs non-ischemic)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Penile Doppler ultrasound (distinguishes ischemic vs non-ischemic priapism)",
    "notes": "Ischemic priapism >4 hours is a urologic emergency requiring corporal aspiration/irrigation."
  },
  {
    "diagnosis": "Endometriosis",
    "category": "Genitourinary",
    "bloodTests": "CA-125 (supportive, not diagnostic)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI pelvis (deep infiltrating endometriosis mapping)",
    "otherImagingTests": "Transvaginal ultrasound (endometriomas), laparoscopy with biopsy (gold standard for definitive diagnosis)",
    "notes": "Laparoscopic visualization with histologic confirmation remains gold standard, though imaging supports clinical diagnosis."
  },
  {
    "diagnosis": "Epididymitis",
    "category": "Genitourinary",
    "bloodTests": "CBC, urinalysis, urine culture, NAAT for gonorrhea/chlamydia",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Scrotal ultrasound with Doppler (increased flow; also excludes testicular torsion)",
    "notes": "Doppler ultrasound essential to distinguish from testicular torsion, which is a surgical emergency."
  },
  {
    "diagnosis": "Erectile dysfunction (psychogenic/vascular)",
    "category": "Genitourinary",
    "bloodTests": "Testosterone, prolactin, glucose/HbA1c, lipid panel, TSH",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Penile Doppler ultrasound (vascular etiology assessment), nocturnal penile tumescence testing (distinguishes psychogenic from organic)",
    "notes": "ED often serves as an early marker of cardiovascular disease - cardiovascular risk assessment is warranted."
  },
  {
    "diagnosis": "Glomerulonephritis",
    "category": "Genitourinary",
    "bloodTests": "BUN/creatinine, complement (C3/C4), ANA, ANCA, anti-GBM antibody, ASO titer, cryoglobulins, hepatitis B/C serology",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis with microscopy (RBC casts, dysmorphic RBCs), 24-hour urine protein, renal ultrasound, renal biopsy (definitive diagnosis)",
    "notes": "Renal biopsy is the gold standard for definitive diagnosis and subtype classification."
  },
  {
    "diagnosis": "Gonococcal urethritis",
    "category": "Genitourinary",
    "bloodTests": "HIV testing, RPR (syphilis screening)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urine/urethral NAAT for Neisseria gonorrhoeae and Chlamydia, Gram stain of urethral discharge, urinalysis",
    "notes": "NAAT is gold standard; co-test and empirically treat for chlamydia given frequent co-infection."
  },
  {
    "diagnosis": "Hydrocele",
    "category": "Genitourinary",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Scrotal ultrasound (fluid-filled, transilluminates - gold standard), testicular exam",
    "notes": "Transilluminates on exam; ultrasound excludes underlying testicular pathology or hernia."
  },
  {
    "diagnosis": "Nephrolithiasis",
    "category": "Genitourinary",
    "bloodTests": "CBC, comprehensive metabolic panel (calcium, uric acid, creatinine), urinalysis",
    "xray": "KUB X-ray (limited sensitivity, useful for follow-up of known radiopaque stones)",
    "ctScan": "CT abdomen/pelvis without contrast (gold standard for stone detection)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Renal ultrasound (preferred in pregnancy/children, avoids radiation), urine culture, 24-hour urine metabolic stone panel (recurrent stones), stone analysis",
    "notes": "Non-contrast CT is the gold standard; ultrasound is preferred first-line in pregnant patients and children to avoid radiation."
  },
  {
    "diagnosis": "Nephrotic syndrome",
    "category": "Genitourinary",
    "bloodTests": "Comprehensive metabolic panel (albumin low, creatinine), lipid panel (hyperlipidemia), complement levels (C3/C4), ANA, hepatitis B/C serology, HIV",
    "xray": "Chest X-ray (if pleural effusion)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis with microscopy, 24-hour urine protein or spot protein/creatinine ratio (diagnostic threshold), renal ultrasound, renal biopsy (definitive diagnosis in adults)",
    "notes": "Triad of proteinuria (>3.5g/day), hypoalbuminemia, and edema; renal biopsy guides etiology and treatment in adults (often not needed in classic pediatric minimal change disease)."
  },
  {
    "diagnosis": "Non-gonococcal urethritis",
    "category": "Genitourinary",
    "bloodTests": "Chlamydia trachomatis/Mycoplasma genitalium/Trichomonas NAAT, HIV and syphilis screening",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis, urethral swab for NAAT/culture, Gram stain of urethral discharge",
    "notes": "Chlamydia trachomatis is the most common cause; Mycoplasma genitalium is an increasingly recognized cause of treatment-resistant cases."
  },
  {
    "diagnosis": "Overactive bladder",
    "category": "Genitourinary",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (exclude infection/hematuria), post-void residual, urodynamic studies if refractory",
    "notes": "Clinical diagnosis of exclusion after ruling out UTI, diabetes, and neurologic causes."
  },
  {
    "diagnosis": "Primary dysmenorrhea",
    "category": "Genitourinary",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pelvic ultrasound if secondary causes (endometriosis, fibroids) need to be excluded",
    "notes": "Diagnosis of exclusion in absence of pelvic pathology; NSAIDs are first-line therapy."
  },
  {
    "diagnosis": "Renal cell carcinoma",
    "category": "Genitourinary",
    "bloodTests": "CBC (polycythemia or anemia), CMP, calcium (paraneoplastic hypercalcemia), LFTs (Stauffer syndrome), urinalysis (hematuria)",
    "xray": "Chest X-ray for metastatic screening",
    "ctScan": "CT abdomen/pelvis with contrast (test of choice)",
    "mri": "MRI abdomen if contrast contraindicated or venous extension (IVC thrombus) assessment needed",
    "otherImagingTests": "Renal ultrasound (initial screening), CT chest for metastasis, biopsy in select cases",
    "notes": "Classic triad (flank pain, hematuria, mass) is late finding; often discovered incidentally on imaging."
  },
  {
    "diagnosis": "Sickle cell disease",
    "category": "Genitourinary",
    "bloodTests": "CBC with reticulocyte count, hemoglobin electrophoresis, peripheral smear, LDH, haptoglobin, indirect bilirubin, type and screen, sickle cell solubility test",
    "xray": "Chest X-ray if acute chest syndrome suspected",
    "ctScan": "CT head if stroke symptoms",
    "mri": "MRI/MRA brain for silent infarcts or stroke surveillance",
    "otherImagingTests": "Transcranial Doppler (pediatric stroke screening), echocardiogram (pulmonary hypertension screening), abdominal ultrasound (gallstones, splenic sequestration)",
    "notes": "Diagnosis confirmed by hemoglobin electrophoresis; vaso-occlusive crisis and acute chest syndrome are life-threatening emergencies."
  },
  {
    "diagnosis": "Stress urinary incontinence",
    "category": "Genitourinary",
    "bloodTests": "Urinalysis to exclude infection",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Pelvic MRI in complex or recurrent cases",
    "otherImagingTests": "Urodynamic studies, post-void residual bladder ultrasound, cough stress test, cystoscopy if hematuria present",
    "notes": "Clinical diagnosis supported by positive cough stress test; urodynamics reserved for surgical planning or diagnostic uncertainty."
  },
  {
    "diagnosis": "Syphilis",
    "category": "Genitourinary",
    "bloodTests": "RPR or VDRL (screening), confirmatory treponemal test (FTA-ABS, TP-PA), HIV test, dark-field microscopy of chancre if available",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain if neurosyphilis suspected",
    "otherImagingTests": "Lumbar puncture with CSF VDRL if neurosyphilis suspected, slit-lamp exam if ocular syphilis suspected",
    "notes": "Reverse or traditional two-tier serologic testing algorithm confirms diagnosis; always test for co-infection with HIV."
  },
  {
    "diagnosis": "Testicular cancer",
    "category": "Genitourinary",
    "bloodTests": "Alpha-fetoprotein (AFP), beta-hCG, lactate dehydrogenase (LDH)",
    "xray": "Chest X-ray for metastasis screening",
    "ctScan": "CT abdomen/pelvis/chest for staging",
    "mri": "Not typically indicated",
    "otherImagingTests": "Scrotal ultrasound (initial test of choice), radical orchiectomy for tissue diagnosis",
    "notes": "Scrotal ultrasound plus tumor markers (AFP, hCG, LDH) guide diagnosis; avoid transscrotal biopsy due to seeding risk."
  },
  {
    "diagnosis": "Testicular torsion",
    "category": "Genitourinary",
    "bloodTests": "Urinalysis to exclude epididymitis/infection",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Scrotal Doppler ultrasound (absent/decreased testicular blood flow); do not delay surgical exploration for imaging if clinical suspicion is high",
    "notes": "Surgical emergency \u2014 testicular salvage rate drops significantly after 6 hours; clinical diagnosis should not be delayed by imaging."
  },
  {
    "diagnosis": "Trichomoniasis",
    "category": "Genitourinary",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Vaginal/urethral NAAT (nucleic acid amplification test, gold standard), wet mount microscopy (motile trichomonads), rapid antigen test",
    "notes": "NAAT is significantly more sensitive than wet mount microscopy and is now preferred for diagnosis."
  },
  {
    "diagnosis": "Urethral stricture",
    "category": "Genitourinary",
    "bloodTests": "Urinalysis and culture",
    "xray": "Retrograde urethrogram (gold standard for stricture location/length)",
    "ctScan": "Not typically indicated",
    "mri": "MRI pelvis in complex cases (e.g., pelvic fracture urethral injury)",
    "otherImagingTests": "Uroflowmetry, post-void residual ultrasound, cystoscopy",
    "notes": "Retrograde urethrogram is the diagnostic gold standard for characterizing stricture location and length before repair."
  },
  {
    "diagnosis": "Urinary tract infection (cystitis)",
    "category": "Genitourinary",
    "bloodTests": "Urinalysis with microscopy, urine culture and sensitivity, CBC if pyelonephritis/systemic signs",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis if pyelonephritis with complications or obstruction suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Renal/bladder ultrasound in recurrent or complicated cases, particularly in children and men",
    "notes": "Uncomplicated cystitis in healthy women can be treated empirically without culture; culture recommended for recurrent, complicated, or pediatric cases."
  },
  {
    "diagnosis": "Varicocele",
    "category": "Genitourinary",
    "bloodTests": "Semen analysis if fertility concerns",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Scrotal Doppler ultrasound (confirms diagnosis, assesses reflux), abdominal/renal ultrasound if sudden-onset right-sided varicocele (rule out renal mass)",
    "notes": "New-onset varicocele in an older man, especially right-sided or non-reducing, warrants imaging to exclude retroperitoneal mass."
  },
  {
    "diagnosis": "Vulvovaginal candidiasis",
    "category": "Genitourinary",
    "bloodTests": "Glucose/HbA1c if recurrent (assess for undiagnosed diabetes)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Vaginal wet mount/KOH preparation (pseudohyphae), vaginal pH testing, fungal culture if recurrent or resistant",
    "notes": "Recurrent candidiasis (\u22654 episodes/year) warrants culture for speciation and evaluation for underlying risk factors like diabetes or immunosuppression."
  },
  {
    "diagnosis": "Dehydration",
    "category": "Geriatric-specific",
    "bloodTests": "BMP (BUN/creatinine ratio elevated, electrolytes), urine specific gravity, lactate",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bedside ultrasound (IVC collapsibility for volume status), urinalysis",
    "notes": "Elevated BUN:creatinine ratio (>20:1) suggests prerenal/volume-depleted state."
  },
  {
    "diagnosis": "Delirium",
    "category": "Geriatric-specific",
    "bloodTests": "CBC, BMP, LFTs, TSH, B12, urinalysis/culture, blood cultures, ammonia, drug/toxin screen",
    "xray": "Chest X-ray (occult pneumonia)",
    "ctScan": "CT head (if focal deficit, trauma, or fall history)",
    "mri": "MRI brain if CT negative and encephalitis/stroke suspected",
    "otherImagingTests": "EEG if seizure activity suspected, LP if meningitis/encephalitis suspected",
    "notes": "Extensive workup targets reversible causes (infection, metabolic, drug-related) - CAM tool aids bedside diagnosis."
  },
  {
    "diagnosis": "Dementia (general/mixed)",
    "category": "Geriatric-specific",
    "bloodTests": "CBC, TSH, B12, folate, calcium, LFTs, renal function, RPR/HIV if risk factors",
    "xray": "Not typically indicated",
    "ctScan": "CT head (baseline structural evaluation)",
    "mri": "MRI brain (preferred - atrophy pattern, vascular changes, exclude reversible causes)",
    "otherImagingTests": "Neuropsychological testing, FDG-PET or amyloid PET (specialized centers), LP for CSF biomarkers if atypical",
    "notes": "Workup aims to exclude reversible causes (B12 deficiency, hypothyroidism, normal pressure hydrocephalus, subdural hematoma)."
  },
  {
    "diagnosis": "Drug interaction",
    "category": "Geriatric-specific",
    "bloodTests": "Relevant drug levels (e.g., digoxin, warfarin INR, lithium), renal/hepatic function panels",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG if QT-prolonging drug combination suspected",
    "notes": "Comprehensive medication reconciliation is the key diagnostic step, especially in polypharmacy."
  },
  {
    "diagnosis": "Elder abuse/neglect",
    "category": "Geriatric-specific",
    "bloodTests": "CBC, BMP, albumin (nutritional status), CK (rhabdomyolysis from immobility), toxicology if overmedication suspected",
    "xray": "Skeletal survey if occult fractures suspected",
    "ctScan": "CT head if trauma suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Photographic documentation of injuries, dermatologic exam for pressure ulcers/bruising patterns",
    "notes": "Document injury patterns inconsistent with stated mechanism; mandatory reporting requirements apply."
  },
  {
    "diagnosis": "Hip fracture",
    "category": "Geriatric-specific",
    "bloodTests": "CBC, type and screen, coagulation panel, electrolytes (pre-op workup)",
    "xray": "Hip X-ray (AP pelvis and lateral) - initial study",
    "ctScan": "CT pelvis/hip if X-ray equivocal",
    "mri": "MRI hip for occult fracture not seen on X-ray",
    "otherImagingTests": "EKG (pre-op cardiac risk assessment)",
    "notes": "MRI is most sensitive for occult femoral neck fractures when X-ray is negative but suspicion remains high."
  },
  {
    "diagnosis": "Medication side effect/toxicity",
    "category": "Geriatric-specific",
    "bloodTests": "Drug levels (if applicable), comprehensive metabolic panel, LFTs, renal function, CBC",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (if QT-prolonging or cardiotoxic drugs involved)",
    "notes": "Medication review and reconciliation is essential in elderly patients with new symptoms \u2014 polypharmacy is a common and underrecognized cause."
  },
  {
    "diagnosis": "Normal pressure hydrocephalus",
    "category": "Geriatric-specific",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT head (ventriculomegaly out of proportion to atrophy)",
    "mri": "MRI brain (ventriculomegaly, callosal angle, disproportionate subarachnoid space)",
    "otherImagingTests": "Large-volume lumbar puncture ('tap test' \u2014 assesses symptomatic improvement), gait analysis, lumbar drain trial",
    "notes": "Classic triad: gait disturbance, urinary incontinence, and cognitive decline ('wet, wobbly, wacky'); response to large-volume LP predicts shunt responsiveness."
  },
  {
    "diagnosis": "Opioid-induced constipation",
    "category": "Geriatric-specific",
    "bloodTests": "Comprehensive metabolic panel, TSH (exclude other causes), calcium",
    "xray": "Abdominal X-ray (assess stool burden, exclude obstruction if severe)",
    "ctScan": "CT abdomen/pelvis (if obstruction or fecal impaction with complications suspected)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Digital rectal exam (assess for impaction)",
    "notes": "Prophylactic bowel regimen should be initiated with opioid prescriptions, especially in elderly patients."
  },
  {
    "diagnosis": "Polypharmacy",
    "category": "Geriatric-specific",
    "bloodTests": "Renal function (creatinine/eGFR), LFTs, drug levels if applicable (e.g., digoxin, lithium)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Comprehensive medication reconciliation, Beers criteria/STOPP-START review",
    "notes": "Clinical/pharmacologic review rather than a testable diagnosis; deprescribing reduces adverse drug events."
  },
  {
    "diagnosis": "Pressure injury (decubitus ulcer)",
    "category": "Geriatric-specific",
    "bloodTests": "CBC, albumin/prealbumin (nutrition status), CRP/ESR if infection suspected, wound culture if infected",
    "xray": "X-ray if osteomyelitis suspected",
    "ctScan": "CT if deep abscess/osteomyelitis suspected",
    "mri": "MRI (gold standard for osteomyelitis) if bone involvement suspected",
    "otherImagingTests": "Wound staging exam, probe-to-bone test",
    "notes": "Staged clinically (I-IV); probe-to-bone positive strongly suggests underlying osteomyelitis."
  },
  {
    "diagnosis": "Sarcopenia",
    "category": "Geriatric-specific",
    "bloodTests": "Albumin, vitamin D, TSH, CBC (exclude other causes of weakness)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "DEXA scan (body composition), grip strength dynamometry, gait speed testing, bioelectrical impedance analysis",
    "notes": "Diagnosed by low muscle mass plus low strength/performance; screen with grip strength and gait speed in older adults."
  },
  {
    "diagnosis": "Subdural hematoma",
    "category": "Geriatric-specific",
    "bloodTests": "CBC, coagulation panel (PT/INR, PTT), type and screen",
    "xray": "Not typically indicated",
    "ctScan": "Non-contrast CT head (gold standard, crescent-shaped hyperdensity)",
    "mri": "MRI brain if CT equivocal or chronic/subacute bleed suspected",
    "otherImagingTests": "Not typically indicated",
    "notes": "Elderly patients on anticoagulation with minor trauma are at high risk; presentation may be subtle and delayed (chronic SDH)."
  },
  {
    "diagnosis": "Traumatic brain injury",
    "category": "Geriatric-specific",
    "bloodTests": "CBC, coagulation panel (especially if on anticoagulation), type and screen",
    "xray": "Skull X-ray rarely indicated",
    "ctScan": "Non-contrast CT head (first-line, per Canadian CT Head Rule/PECARN criteria)",
    "mri": "MRI brain if CT negative but persistent symptoms or suspected diffuse axonal injury",
    "otherImagingTests": "Neurocognitive testing (e.g., SCAT5) for concussion assessment",
    "notes": "Elderly patients on anticoagulants require a lower threshold for CT imaging given higher risk of delayed intracranial hemorrhage."
  },
  {
    "diagnosis": "Anemia of chronic disease",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC, iron studies (low iron, low TIBC, normal/high ferritin), CRP/ESR, reticulocyte count",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "None specific; workup of underlying chronic disease as indicated",
    "notes": "Distinguished from iron deficiency by normal/elevated ferritin despite low serum iron."
  },
  {
    "diagnosis": "Antiphospholipid syndrome",
    "category": "Hematologic/Immune",
    "bloodTests": "Lupus anticoagulant, anticardiolipin antibodies (IgG/IgM), anti-beta2-glycoprotein I antibodies, CBC (thrombocytopenia), PTT (paradoxically prolonged)",
    "xray": "Not typically indicated",
    "ctScan": "CT/CTA if arterial/venous thrombosis suspected",
    "mri": "MRI brain if stroke suspected",
    "otherImagingTests": "Doppler ultrasound (DVT), obstetric ultrasound (recurrent pregnancy loss workup)",
    "notes": "Requires positive antibody testing on two occasions 12 weeks apart plus clinical thrombotic/pregnancy criteria."
  },
  {
    "diagnosis": "Aplastic anemia",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC with differential (pancytopenia), reticulocyte count, peripheral smear, viral serologies (HIV, hepatitis, EBV, parvovirus B19)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bone marrow biopsy (gold standard - hypocellular marrow), cytogenetics/flow cytometry to exclude MDS/PNH",
    "notes": "Bone marrow biopsy showing hypocellularity confirms diagnosis; exclude PNH and MDS."
  },
  {
    "diagnosis": "Chronic myeloid leukemia",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC with differential (leukocytosis, basophilia), peripheral smear, BCR-ABL1 fusion gene testing (PCR), bone marrow biopsy with cytogenetics",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Abdominal ultrasound (splenomegaly)",
    "notes": "Philadelphia chromosome (BCR-ABL1) is diagnostic; tyrosine kinase inhibitors are first-line therapy."
  },
  {
    "diagnosis": "Common variable immunodeficiency",
    "category": "Hematologic/Immune",
    "bloodTests": "Quantitative immunoglobulins (low IgG, IgA, IgM), vaccine antibody titers/response, lymphocyte subsets",
    "xray": "Chest X-ray if recurrent pneumonia",
    "ctScan": "CT chest (bronchiectasis surveillance)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulmonary function tests, abdominal ultrasound (splenomegaly, lymphadenopathy)",
    "notes": "Recurrent sinopulmonary infections with low immunoglobulins and poor vaccine response are diagnostic clues."
  },
  {
    "diagnosis": "Hemolytic anemia",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC with reticulocyte count, peripheral smear, haptoglobin, LDH, indirect bilirubin, direct/indirect Coombs test, G6PD level, hemoglobin electrophoresis",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (hemoglobinuria), bone marrow biopsy if diagnosis unclear",
    "notes": "Elevated LDH/indirect bilirubin with low haptoglobin confirms hemolysis; Coombs test differentiates immune vs non-immune causes."
  },
  {
    "diagnosis": "Hemophilia",
    "category": "Hematologic/Immune",
    "bloodTests": "PT, PTT (prolonged), factor VIII/IX assay, von Willebrand panel, mixing studies, factor inhibitor assay",
    "xray": "Joint X-ray if hemarthrosis (chronic changes)",
    "ctScan": "CT head if intracranial hemorrhage suspected",
    "mri": "MRI joint to assess hemarthrosis/synovitis",
    "otherImagingTests": "Genetic testing (F8/F9 mutation analysis)",
    "notes": "Isolated prolonged PTT with normal PT; factor assay confirms diagnosis and quantifies severity."
  },
  {
    "diagnosis": "Immune thrombocytopenic purpura (ITP)",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC with peripheral smear, reticulocyte count, direct antiglobulin test, HIV/HCV serology, H. pylori testing, ANA",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bone marrow biopsy if atypical presentation/poor treatment response",
    "notes": "Isolated thrombocytopenia with otherwise normal peripheral smear; exclude secondary causes (HIV, HCV, lupus)."
  },
  {
    "diagnosis": "Inherited thrombophilia (Factor V Leiden)",
    "category": "Hematologic/Immune",
    "bloodTests": "Factor V Leiden mutation testing (PCR), activated protein C resistance assay, protein C/S, antithrombin III, prothrombin G20210A mutation, antiphospholipid antibodies, homocysteine",
    "xray": "Not typically indicated",
    "ctScan": "CT chest with contrast for pulmonary embolism if acute clot",
    "mri": "Not typically indicated",
    "otherImagingTests": "Venous duplex ultrasound if DVT suspected",
    "notes": "Test after the acute thrombotic event resolves and, ideally, off anticoagulation for accurate results."
  },
  {
    "diagnosis": "Iron deficiency anemia",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC (microcytic hypochromic), ferritin, iron studies (serum iron, TIBC, transferrin saturation), reticulocyte count, fecal occult blood test",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Colonoscopy/EGD if GI blood loss suspected (especially in adults >50 or with alarm symptoms)",
    "notes": "Low ferritin is the most specific test; new iron deficiency anemia in an adult male or postmenopausal woman warrants GI evaluation to exclude occult malignancy."
  },
  {
    "diagnosis": "Leukemia (acute)",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC with differential and peripheral smear (blasts), LDH, uric acid, coagulation panel (DIC screen), comprehensive metabolic panel, blood cultures",
    "xray": "Chest X-ray (mediastinal mass in ALL)",
    "ctScan": "CT chest/abdomen/pelvis (staging, organomegaly)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bone marrow aspirate/biopsy with flow cytometry and cytogenetics (diagnostic), lumbar puncture/CSF analysis (CNS involvement)",
    "notes": "Bone marrow biopsy with flow cytometry is the gold standard; tumor lysis syndrome risk warrants baseline uric acid, potassium, phosphate."
  },
  {
    "diagnosis": "Myelofibrosis",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC with differential and peripheral smear (leukoerythroblastic picture, teardrop cells), JAK2/CALR/MPL mutation testing, LDH, uric acid",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen (splenomegaly assessment)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bone marrow biopsy (diagnostic, shows fibrosis), abdominal ultrasound (splenomegaly)",
    "notes": "Teardrop-shaped red cells on peripheral smear and massive splenomegaly are classic clues; bone marrow biopsy confirms fibrosis."
  },
  {
    "diagnosis": "Neutropenia",
    "category": "Hematologic/Immune",
    "bloodTests": "CBC with differential (absolute neutrophil count), blood cultures x2 (if febrile), CRP, vitamin B12/folate, peripheral smear, bone marrow biopsy (if unexplained/persistent)",
    "xray": "Chest X-ray (if febrile/respiratory symptoms)",
    "ctScan": "CT chest/abdomen/pelvis (if febrile neutropenia and source unclear)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Febrile neutropenia (ANC <500 with fever) is a medical emergency requiring immediate empiric broad-spectrum antibiotics."
  },
  {
    "diagnosis": "Selective IgA deficiency",
    "category": "Hematologic/Immune",
    "bloodTests": "Serum immunoglobulins (IgA, IgG, IgM), IgG subclasses if recurrent infections",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Most common primary immunodeficiency, often asymptomatic; risk of anaphylaxis with blood products due to anti-IgA antibodies - use washed/IgA-deficient products."
  },
  {
    "diagnosis": "Sjogren's syndrome",
    "category": "Hematologic/Immune",
    "bloodTests": "ANA, anti-Ro/SSA, anti-La/SSB, rheumatoid factor, ESR, CRP, CBC, complement levels (C3/C4), immunoglobulins (elevated IgG)",
    "xray": "Not typically indicated",
    "ctScan": "CT chest if interstitial lung disease suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Schirmer's test, minor salivary gland biopsy (lip biopsy, gold standard), salivary gland ultrasound, ocular surface staining (Rose Bengal/lissamine green)",
    "notes": "Lip biopsy showing focal lymphocytic sialadenitis is the gold-standard confirmatory test."
  },
  {
    "diagnosis": "Systemic lupus erythematosus",
    "category": "Hematologic/Immune",
    "bloodTests": "ANA (screening), anti-dsDNA, anti-Sm, complement levels (C3/C4), CBC (cytopenias), ESR, CRP, urinalysis with microscopy, antiphospholipid antibodies",
    "xray": "Chest X-ray if pleuritis/pericarditis suspected",
    "ctScan": "CT chest if interstitial lung disease suspected",
    "mri": "MRI brain if CNS lupus suspected",
    "otherImagingTests": "Renal biopsy if lupus nephritis suspected, echocardiogram if pericardial/valvular involvement",
    "notes": "Meets ACR/EULAR classification criteria; renal biopsy is essential for staging lupus nephritis and guiding treatment."
  },
  {
    "diagnosis": "Systemic sclerosis (scleroderma)",
    "category": "Hematologic/Immune",
    "bloodTests": "ANA, anti-Scl-70 (anti-topoisomerase I), anti-centromere antibody, anti-RNA polymerase III, CBC, renal function, CPK",
    "xray": "Chest X-ray",
    "ctScan": "High-resolution CT chest (assess interstitial lung disease)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulmonary function tests (restrictive pattern, reduced DLCO), echocardiogram (pulmonary hypertension screening), nailfold capillaroscopy, esophageal manometry/barium swallow",
    "notes": "Anti-RNA polymerase III antibody is associated with scleroderma renal crisis; monitor blood pressure closely."
  },
  {
    "diagnosis": "Vitamin B12 deficiency",
    "category": "Hematologic/Immune",
    "bloodTests": "Serum vitamin B12, methylmalonic acid, homocysteine, CBC (macrocytic anemia), peripheral smear (hypersegmented neutrophils), intrinsic factor antibody, anti-parietal cell antibody",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI spine if subacute combined degeneration suspected (posterior column signal changes)",
    "otherImagingTests": "Upper endoscopy if pernicious anemia suspected (atrophic gastritis)",
    "notes": "Neurologic symptoms (subacute combined degeneration) can occur even without anemia and are a red flag for urgent replacement."
  },
  {
    "diagnosis": "Von Willebrand disease",
    "category": "Hematologic/Immune",
    "bloodTests": "Von Willebrand factor antigen, von Willebrand factor activity (ristocetin cofactor assay), factor VIII activity, PT/PTT, platelet function assay/PFA-100",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Most common inherited bleeding disorder; diagnosis requires a panel of specialized assays as levels can fluctuate and single tests may be normal."
  },
  {
    "diagnosis": "Bacterial meningitis",
    "category": "Infectious Disease",
    "bloodTests": "Blood cultures x2, CBC, CRP/procalcitonin, coagulation panel, lactate",
    "xray": "Not typically indicated",
    "ctScan": "CT head without contrast (before LP if focal deficits, papilledema, immunocompromise, or altered consciousness)",
    "mri": "MRI brain if complications suspected (abscess, venous thrombosis)",
    "otherImagingTests": "Lumbar puncture with CSF analysis (cell count, protein, glucose, Gram stain, culture) - gold standard",
    "notes": "Do not delay antibiotics for imaging/LP; empiric treatment should start immediately on clinical suspicion."
  },
  {
    "diagnosis": "Brain abscess",
    "category": "Infectious Disease",
    "bloodTests": "CBC, blood cultures x2, CRP/ESR, HIV testing",
    "xray": "Not typically indicated",
    "ctScan": "CT head with contrast (ring-enhancing lesion)",
    "mri": "MRI brain with contrast (gold standard - better sensitivity, diffusion restriction)",
    "otherImagingTests": "Stereotactic aspiration/biopsy for culture, avoid LP if mass effect present (herniation risk)",
    "notes": "Avoid lumbar puncture if significant mass effect/midline shift on imaging due to herniation risk; MRI with DWI is most sensitive."
  },
  {
    "diagnosis": "Brucellosis",
    "category": "Infectious Disease",
    "bloodTests": "Blood cultures (prolonged incubation), Brucella serology (agglutination titers), CBC, LFTs",
    "xray": "Not typically indicated",
    "ctScan": "CT if focal complication (abscess, spondylitis) suspected",
    "mri": "MRI spine if spondylodiscitis suspected",
    "otherImagingTests": "Bone marrow culture (higher yield than blood in some cases), echocardiogram if endocarditis suspected",
    "notes": "Occupational/dietary exposure history (unpasteurized dairy, livestock) is key; blood cultures require extended incubation."
  },
  {
    "diagnosis": "Chagas disease",
    "category": "Infectious Disease",
    "bloodTests": "Serology (IgG ELISA), peripheral blood smear (acute phase - trypomastigotes), PCR",
    "xray": "Chest X-ray (cardiomegaly)",
    "ctScan": "CT chest/abdomen if megaesophagus/megacolon suspected",
    "mri": "Cardiac MRI (myocardial fibrosis assessment)",
    "otherImagingTests": "Echocardiogram (dilated cardiomyopathy, apical aneurysm), EKG (conduction abnormalities), barium swallow/enema (megaesophagus/megacolon)",
    "notes": "Chronic phase causes dilated cardiomyopathy with characteristic apical aneurysm and conduction disease."
  },
  {
    "diagnosis": "Chancroid",
    "category": "Infectious Disease",
    "bloodTests": "HIV and syphilis serology (co-testing), Haemophilus ducreyi PCR/culture",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Genital ulcer swab for culture/PCR, dark-field microscopy to exclude syphilis",
    "notes": "Painful genital ulcer with suppurative inguinal lymphadenopathy; treat empirically pending culture."
  },
  {
    "diagnosis": "Chikungunya",
    "category": "Infectious Disease",
    "bloodTests": "CBC (lymphopenia, thrombocytopenia), CRP, chikungunya IgM/IgG serology, RT-PCR (acute phase)",
    "xray": "Joint X-ray if chronic arthritis to exclude other causes",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Joint ultrasound (synovitis) in persistent arthralgia",
    "notes": "Distinguish from dengue/Zika; polyarthralgia can persist for months to years."
  },
  {
    "diagnosis": "Dengue fever",
    "category": "Infectious Disease",
    "bloodTests": "CBC (thrombocytopenia, leukopenia), NS1 antigen, dengue IgM/IgG serology, LFTs, hematocrit (hemoconcentration)",
    "xray": "Chest X-ray if pleural effusion suspected (severe dengue)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Abdominal ultrasound (ascites, gallbladder wall edema - warning signs of severe dengue)",
    "notes": "Monitor for warning signs of severe dengue (plasma leakage, bleeding, organ impairment) via serial hematocrit and platelet counts."
  },
  {
    "diagnosis": "Familial Mediterranean fever",
    "category": "Infectious Disease",
    "bloodTests": "CBC, CRP, ESR, serum amyloid A, MEFV genetic testing",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis during attack to exclude other causes of peritonitis",
    "mri": "Not typically indicated",
    "otherImagingTests": "Genetic testing for MEFV mutations, urinalysis (proteinuria to screen for amyloidosis)",
    "notes": "Recurrent short self-limited fever/serositis attacks in Mediterranean/Middle Eastern descent; colchicine prevents amyloidosis."
  },
  {
    "diagnosis": "Herpes simplex encephalitis",
    "category": "Infectious Disease",
    "bloodTests": "CBC, blood cultures",
    "xray": "Not typically indicated",
    "ctScan": "CT head (may be normal early; exclude mass lesion before LP)",
    "mri": "MRI brain with contrast (gold standard - temporal lobe edema/hemorrhage)",
    "otherImagingTests": "Lumbar puncture with CSF HSV PCR (gold standard for diagnosis), EEG (temporal lobe epileptiform activity/PLEDs)",
    "notes": "Start empiric IV acyclovir immediately - do not delay treatment for confirmatory testing."
  },
  {
    "diagnosis": "Infective endocarditis",
    "category": "Infectious Disease",
    "bloodTests": "Blood cultures x3 from separate sites before antibiotics (gold standard), CBC, ESR/CRP, rheumatoid factor",
    "xray": "Chest X-ray (septic emboli, heart failure signs)",
    "ctScan": "CT chest/abdomen if septic emboli suspected",
    "mri": "MRI brain if embolic stroke/neurologic symptoms",
    "otherImagingTests": "Transthoracic echocardiogram, transesophageal echocardiogram (higher sensitivity for vegetations), EKG",
    "notes": "Diagnosis per modified Duke criteria; obtain blood cultures before starting antibiotics."
  },
  {
    "diagnosis": "Invasive fungal pneumonia",
    "category": "Infectious Disease",
    "bloodTests": "CBC with differential, galactomannan antigen, beta-D-glucan, fungal blood cultures, sputum fungal culture, Aspergillus PCR",
    "xray": "Chest X-ray",
    "ctScan": "CT chest (halo sign or air-crescent sign suggest invasive aspergillosis)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bronchoscopy with BAL for culture/galactomannan, lung biopsy if diagnosis remains uncertain",
    "notes": "Occurs predominantly in immunocompromised/neutropenic patients; CT halo sign is an early radiologic clue prompting empiric antifungal therapy."
  },
  {
    "diagnosis": "Leptospirosis",
    "category": "Infectious Disease",
    "bloodTests": "CBC, LFTs, renal function panel, CPK, blood cultures, leptospira serology (MAT), PCR, urinalysis",
    "xray": "Chest X-ray (if pulmonary hemorrhage suspected)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Consider in patients with fever, myalgia, conjunctival suffusion, and jaundice after freshwater/animal exposure; Weil's disease is the severe icteric form."
  },
  {
    "diagnosis": "Lyme disease",
    "category": "Infectious Disease",
    "bloodTests": "Two-tier serology (ELISA followed by Western blot/IgM/IgG), CBC, LFTs, ESR/CRP",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain (if neuroborreliosis suspected)",
    "otherImagingTests": "Lumbar puncture/CSF analysis (if neurologic involvement), EKG (if carditis/heart block suspected)",
    "notes": "Erythema migrans ('bull's-eye' rash) is diagnostic clinically without need for serology in endemic areas; untreated disease can cause carditis, arthritis, or neurologic disease."
  },
  {
    "diagnosis": "Lymphogranuloma venereum",
    "category": "Infectious Disease",
    "bloodTests": "Chlamydia trachomatis serotype-specific PCR/NAAT, HIV and other STI screening",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Lymph node aspiration for NAAT/culture if bubonic form",
    "notes": "Caused by Chlamydia trachomatis serovars L1-L3; presents with painful inguinal lymphadenopathy ('groove sign') or proctocolitis."
  },
  {
    "diagnosis": "Malaria",
    "category": "Infectious Disease",
    "bloodTests": "Thick and thin blood smears (gold standard, parasitemia quantification), rapid diagnostic antigen test, CBC, LFTs, renal function, glucose, lactate",
    "xray": "Chest X-ray (if ARDS suspected)",
    "ctScan": "CT/MRI brain (if cerebral malaria suspected)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Thick/thin blood smear remains the gold standard; travel history to endemic areas is essential and cerebral malaria/severe disease is a medical emergency."
  },
  {
    "diagnosis": "Mumps",
    "category": "Infectious Disease",
    "bloodTests": "Mumps IgM/IgG serology, RT-PCR (buccal swab), amylase/lipase (if pancreatitis suspected)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Testicular ultrasound (if orchitis suspected)",
    "notes": "Classic bilateral parotitis; complications include orchitis, pancreatitis, and rarely meningitis/encephalitis."
  },
  {
    "diagnosis": "Opportunistic GI infection (Cryptosporidium, CMV colitis, MAC)",
    "category": "Infectious Disease",
    "bloodTests": "CD4 count, HIV viral load, CBC, CMV PCR (blood), blood cultures for AFB (MAC)",
    "xray": "Abdominal X-ray",
    "ctScan": "CT abdomen/pelvis with contrast",
    "mri": "Not typically indicated",
    "otherImagingTests": "Stool studies (ova/parasites, Cryptosporidium antigen/PCR, acid-fast stain), colonoscopy with biopsy (CMV inclusion bodies, MAC), upper endoscopy",
    "notes": "Occurs in advanced immunosuppression (CD4 <100-200); colonoscopy with biopsy is often required for definitive diagnosis of CMV colitis."
  },
  {
    "diagnosis": "PFAPA syndrome",
    "category": "Infectious Disease",
    "bloodTests": "CBC, ESR, CRP during febrile episodes (elevated); normal between episodes",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Throat culture to exclude streptococcal pharyngitis, genetic testing for periodic fever syndromes if atypical",
    "notes": "Diagnosis of exclusion in children with periodic fever, aphthous stomatitis, pharyngitis, adenitis."
  },
  {
    "diagnosis": "Plague (Yersinia pestis)",
    "category": "Infectious Disease",
    "bloodTests": "Blood cultures, CBC, lymph node aspirate culture/Gram stain, PCR/serology for Y. pestis",
    "xray": "Chest X-ray if pneumonic plague suspected",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bubo aspirate for culture and PCR",
    "notes": "Reportable disease; pneumonic plague is highly contagious and rapidly fatal without prompt antibiotics."
  },
  {
    "diagnosis": "Pneumocystis pneumonia",
    "category": "Infectious Disease",
    "bloodTests": "CD4 count, HIV test, LDH (elevated), ABG (assess A-a gradient)",
    "xray": "Chest X-ray (bilateral diffuse interstitial infiltrates)",
    "ctScan": "CT chest (ground-glass opacities) if X-ray equivocal",
    "mri": "Not typically indicated",
    "otherImagingTests": "Induced sputum or bronchoalveolar lavage with PCP silver stain/PCR (gold standard), beta-D-glucan",
    "notes": "Suspect in HIV patients with CD4 <200 presenting with dyspnea and dry cough; BAL is diagnostic gold standard."
  },
  {
    "diagnosis": "Rabies",
    "category": "Infectious Disease",
    "bloodTests": "Rabies antibody titers, saliva/serum PCR",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain if encephalitis develops (nonspecific findings)",
    "otherImagingTests": "Nuchal skin biopsy for direct fluorescent antibody testing, corneal impression smear, CSF analysis if encephalitis",
    "notes": "Nearly universally fatal once symptomatic - post-exposure prophylaxis before symptom onset is critical."
  },
  {
    "diagnosis": "Relapsing fever",
    "category": "Infectious Disease",
    "bloodTests": "Peripheral blood smear during febrile episode (spirochetes on Giemsa/Wright stain), CBC, blood cultures, serology",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Tick-borne (Borrelia); blood smear during fever spike is diagnostic, as spirochetemia is intermittent."
  },
  {
    "diagnosis": "Rocky Mountain spotted fever",
    "category": "Infectious Disease",
    "bloodTests": "CBC (thrombocytopenia), LFTs, serology (acute/convalescent, retrospective), PCR/skin biopsy for Rickettsia",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Empiric doxycycline should be started immediately on clinical suspicion (fever, rash, headache, tick exposure) without waiting for serology confirmation."
  },
  {
    "diagnosis": "Tuberculosis",
    "category": "Infectious Disease",
    "bloodTests": "Interferon-gamma release assay (IGRA) or tuberculin skin test, HIV test, sputum AFB smear and culture x3",
    "xray": "Chest X-ray (upper lobe infiltrates, cavitation)",
    "ctScan": "CT chest for detailed evaluation of extent/complications",
    "mri": "MRI spine/brain if extrapulmonary TB (Pott's disease, TB meningitis) suspected",
    "otherImagingTests": "Sputum GeneXpert MTB/RIF (rapid PCR with rifampin resistance), bronchoscopy with BAL if sputum negative, lumbar puncture if CNS TB suspected",
    "notes": "AFB smear/culture and GeneXpert PCR confirm diagnosis and guide isolation and resistance testing."
  },
  {
    "diagnosis": "Viral hemorrhagic fever (Ebola, Lassa)",
    "category": "Infectious Disease",
    "bloodTests": "CBC, coagulation panel, LFTs, RT-PCR for viral RNA (diagnostic), viral culture (BSL-4 facility only)",
    "xray": "Chest X-ray if respiratory symptoms",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Point-of-care ultrasound for volume status; strict isolation and public health notification mandatory",
    "notes": "High-consequence infectious disease requiring immediate isolation and public health notification; RT-PCR confirms diagnosis, testing must be done in coordination with public health/CDC."
  },
  {
    "diagnosis": "Zika virus infection",
    "category": "Infectious Disease",
    "bloodTests": "Zika virus RT-PCR (serum/urine, acute phase), Zika IgM serology, dengue and chikungunya testing (co-circulating arboviruses)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Fetal MRI if microcephaly/CNS anomalies suspected in pregnancy",
    "otherImagingTests": "Obstetric ultrasound (serial, for fetal microcephaly/intracranial calcifications if maternal infection during pregnancy)",
    "notes": "Congenital Zika syndrome risk mandates serial fetal ultrasound monitoring if infection occurs during pregnancy."
  },
  {
    "diagnosis": "ACL tear",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Knee X-ray (AP/lateral) to exclude fracture/avulsion",
    "ctScan": "Not typically indicated",
    "mri": "MRI knee without contrast",
    "otherImagingTests": "Lachman/anterior drawer exam clinically",
    "notes": "MRI is gold standard for confirming ligament tear and associated meniscal/chondral injury."
  },
  {
    "diagnosis": "Ankylosing spondylitis",
    "category": "Musculoskeletal",
    "bloodTests": "HLA-B27, ESR, CRP, CBC",
    "xray": "Pelvis X-ray (sacroiliac joints - sacroiliitis), spine X-ray (bamboo spine)",
    "ctScan": "CT sacroiliac joints if X-ray equivocal",
    "mri": "MRI sacroiliac joints (detects early sacroiliitis before X-ray changes)",
    "otherImagingTests": "None specific",
    "notes": "MRI detects sacroiliitis earlier than X-ray, important for early diagnosis before structural damage."
  },
  {
    "diagnosis": "Avascular necrosis of femoral head",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated (workup for underlying cause: coagulation panel, lipid panel if idiopathic)",
    "xray": "Hip X-ray (crescent sign, late-stage collapse)",
    "ctScan": "CT hip if X-ray equivocal for staging",
    "mri": "MRI hip without contrast (gold standard - detects early disease before X-ray changes)",
    "otherImagingTests": "Bone scan (alternative if MRI contraindicated)",
    "notes": "MRI is most sensitive for early detection, often positive before X-ray changes appear."
  },
  {
    "diagnosis": "Cervical radiculopathy (disc herniation)",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Cervical spine X-ray (alignment, degenerative changes)",
    "ctScan": "CT cervical spine if MRI contraindicated",
    "mri": "MRI cervical spine (gold standard - disc herniation, nerve root compression)",
    "otherImagingTests": "Electromyography/nerve conduction studies (confirm radiculopathy, localize level)",
    "notes": "Spurling's test supports clinical diagnosis; MRI reserved for progressive deficits or failed conservative therapy."
  },
  {
    "diagnosis": "Developmental dysplasia of the hip",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Pelvis X-ray (AP view, after 4-6 months of age)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Hip ultrasound (gold standard in infants <6 months - Graf method)",
    "notes": "Ultrasound preferred before femoral head ossification; Barlow/Ortolani maneuvers screen clinically in newborns."
  },
  {
    "diagnosis": "Discitis",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, ESR, CRP, blood cultures x2",
    "xray": "Spine X-ray (disc space narrowing - may be normal early)",
    "ctScan": "CT-guided biopsy for organism identification",
    "mri": "MRI spine with contrast (gold standard - disc/endplate signal changes)",
    "otherImagingTests": "Bone scan if MRI contraindicated",
    "notes": "MRI is most sensitive; CT-guided or open biopsy for definitive organism identification to guide antibiotics."
  },
  {
    "diagnosis": "Femoral neck stress fracture",
    "category": "Musculoskeletal",
    "bloodTests": "Vitamin D, calcium if low bone density suspected",
    "xray": "Hip X-ray (AP pelvis and lateral) - often normal early",
    "ctScan": "CT hip if X-ray equivocal",
    "mri": "MRI hip (gold standard, most sensitive for early stress fracture/bone marrow edema)",
    "otherImagingTests": "Nuclear medicine bone scan if MRI unavailable, DEXA if osteoporosis/female athlete triad suspected",
    "notes": "MRI is gold standard; tension-side fractures are high-risk for displacement and need urgent orthopedic referral."
  },
  {
    "diagnosis": "Fibromyalgia",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, ESR, CRP, TSH, CK, vitamin D (typically normal - excludes mimics)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Tender point exam, widespread pain index/symptom severity scale per ACR criteria",
    "notes": "Diagnosis of exclusion using ACR 2010 clinical criteria; labs rule out mimics rather than confirm diagnosis."
  },
  {
    "diagnosis": "Gout",
    "category": "Musculoskeletal",
    "bloodTests": "Serum uric acid, CBC, ESR/CRP, renal function",
    "xray": "Joint X-ray (punched-out erosions with overhanging edges in chronic tophaceous gout)",
    "ctScan": "Dual-energy CT (DECT) for urate crystal detection if diagnosis unclear",
    "mri": "Not typically indicated",
    "otherImagingTests": "Arthrocentesis with synovial fluid analysis (gold standard - negatively birefringent needle-shaped MSU crystals), joint ultrasound (double contour sign)",
    "notes": "Synovial fluid crystal analysis is gold standard; must exclude septic arthritis with fluid culture."
  },
  {
    "diagnosis": "Legg-Calve-Perthes disease",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated (used to exclude infection: CBC, CRP, ESR)",
    "xray": "Bilateral AP and frog-leg lateral hip X-rays (femoral head flattening/fragmentation)",
    "ctScan": "Not typically indicated",
    "mri": "MRI hip (early detection before X-ray changes visible)",
    "otherImagingTests": "Bone scan (if MRI unavailable)",
    "notes": "Idiopathic avascular necrosis of femoral head in children 4-8 years old; MRI detects disease earlier than plain films."
  },
  {
    "diagnosis": "Lumbar disc herniation (radiculopathy)",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Lumbar spine X-ray (baseline, exclude fracture/instability)",
    "ctScan": "CT lumbar spine (if MRI contraindicated)",
    "mri": "MRI lumbar spine without contrast (gold standard for disc herniation and nerve root compression)",
    "otherImagingTests": "Electromyography/nerve conduction studies (if diagnosis unclear or chronic)",
    "notes": "Red flags (bowel/bladder dysfunction, saddle anesthesia, progressive weakness) suggest cauda equina syndrome requiring emergent MRI."
  },
  {
    "diagnosis": "Lumbar muscle strain",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Lumbar spine X-ray (only if red flags present)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated (unless red flags or failure to improve)",
    "otherImagingTests": "Not typically indicated",
    "notes": "Clinical diagnosis; imaging reserved for red flags (trauma, age >50, fever, neurologic deficit, unremitting pain)."
  },
  {
    "diagnosis": "Meniscal tear",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Knee X-ray (exclude fracture/osteoarthritis)",
    "ctScan": "Not typically indicated",
    "mri": "MRI knee without contrast (gold standard for meniscal tears)",
    "otherImagingTests": "Not typically indicated",
    "notes": "McMurray and Thessaly tests aid clinical diagnosis; MRI confirms tear location and pattern for surgical planning."
  },
  {
    "diagnosis": "Muscle strain",
    "category": "Musculoskeletal",
    "bloodTests": "CPK (if rhabdomyolysis suspected)",
    "xray": "X-ray of affected region (exclude fracture)",
    "ctScan": "Not typically indicated",
    "mri": "MRI (if severe strain, tear suspected, or failure to improve)",
    "otherImagingTests": "Musculoskeletal ultrasound (assess muscle tear/hematoma)",
    "notes": "Clinical diagnosis in most cases; imaging reserved for severe injury or persistent symptoms."
  },
  {
    "diagnosis": "Osteoarthritis",
    "category": "Musculoskeletal",
    "bloodTests": "ESR/CRP (typically normal, helps exclude inflammatory arthritis), rheumatoid factor/anti-CCP (if inflammatory arthritis suspected)",
    "xray": "Joint X-ray (weight-bearing views \u2014 joint space narrowing, osteophytes, subchondral sclerosis)",
    "ctScan": "Not typically indicated",
    "mri": "MRI (if diagnosis unclear or surgical planning)",
    "otherImagingTests": "Joint aspiration/arthrocentesis (if effusion present, exclude septic arthritis/gout)",
    "notes": "Plain radiographs remain first-line and often sufficient for diagnosis; clinical-radiographic correlation is important as severity doesn't always match symptoms."
  },
  {
    "diagnosis": "Osteomyelitis",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, ESR, CRP, blood cultures x2",
    "xray": "X-ray of affected bone (may be normal early; look for periosteal reaction, lytic lesions after 1-2 weeks)",
    "ctScan": "CT (assess sequestrum/involucrum, guide biopsy)",
    "mri": "MRI with contrast (gold standard \u2014 most sensitive for early detection and extent)",
    "otherImagingTests": "Bone biopsy/aspiration with culture (definitive diagnosis), bone scan (if MRI contraindicated)",
    "notes": "MRI is the imaging gold standard due to superior sensitivity for early marrow changes; bone biopsy culture guides targeted antibiotic therapy."
  },
  {
    "diagnosis": "Polymyalgia rheumatica",
    "category": "Musculoskeletal",
    "bloodTests": "ESR, CRP (markedly elevated), CBC, CK (normal, distinguishes from myositis)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI shoulders/hips if diagnosis uncertain (bursitis)",
    "otherImagingTests": "Temporal artery biopsy if giant cell arteritis symptoms coexist, PET-CT to assess vasculitis extent",
    "notes": "Always screen for coexisting giant cell arteritis (headache, jaw claudication, vision changes) - vision-threatening emergency."
  },
  {
    "diagnosis": "Polymyositis/dermatomyositis",
    "category": "Musculoskeletal",
    "bloodTests": "CK, aldolase, ANA, myositis-specific antibodies (anti-Jo-1, anti-Mi-2), ESR/CRP",
    "xray": "Not typically indicated",
    "ctScan": "CT chest to screen for interstitial lung disease and occult malignancy (dermatomyositis)",
    "mri": "MRI of affected muscles (shows edema/inflammation)",
    "otherImagingTests": "EMG (myopathic pattern), muscle biopsy (gold standard), age-appropriate malignancy screening in dermatomyositis",
    "notes": "Dermatomyositis has strong paraneoplastic association - warrants malignancy workup."
  },
  {
    "diagnosis": "Pseudogout (CPPD)",
    "category": "Musculoskeletal",
    "bloodTests": "Uric acid (to distinguish from gout), CBC, ESR/CRP, calcium/magnesium/phosphate/TSH/ferritin (secondary causes)",
    "xray": "X-ray of affected joint (chondrocalcinosis)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Arthrocentesis with synovial fluid analysis for rhomboid-shaped, positively birefringent crystals (gold standard)",
    "notes": "Joint aspiration with polarized microscopy definitively distinguishes from gout (negatively birefringent needle crystals)."
  },
  {
    "diagnosis": "Psoriatic arthritis",
    "category": "Musculoskeletal",
    "bloodTests": "ESR, CRP, RF/anti-CCP (typically negative, helps exclude RA), HLA-B27 if axial involvement",
    "xray": "X-ray of affected joints (pencil-in-cup deformity, periostitis)",
    "ctScan": "Not typically indicated",
    "mri": "MRI of sacroiliac joints/spine if axial involvement suspected",
    "otherImagingTests": "Ultrasound of entheses/joints (dactylitis, enthesitis)",
    "notes": "Look for nail pitting, dactylitis, and enthesitis; seronegative distinguishes from rheumatoid arthritis."
  },
  {
    "diagnosis": "Reactive arthritis",
    "category": "Musculoskeletal",
    "bloodTests": "ESR, CRP, HLA-B27, urethral/cervical chlamydia PCR, stool culture (recent GI infection)",
    "xray": "X-ray of affected joints (enthesitis, sacroiliitis in chronic cases)",
    "ctScan": "Not typically indicated",
    "mri": "MRI sacroiliac joints if axial involvement",
    "otherImagingTests": "Arthrocentesis to exclude septic arthritis (sterile synovial fluid)",
    "notes": "Classic triad: arthritis, conjunctivitis, urethritis following GI or genitourinary infection (Chlamydia, Salmonella, Shigella, Campylobacter)."
  },
  {
    "diagnosis": "Rheumatoid arthritis",
    "category": "Musculoskeletal",
    "bloodTests": "RF, anti-CCP antibody (more specific), ESR, CRP, CBC",
    "xray": "X-ray of hands/feet (periarticular osteopenia, joint space narrowing, erosions)",
    "ctScan": "Not typically indicated",
    "mri": "MRI of hands/wrists for early synovitis/erosions not seen on X-ray",
    "otherImagingTests": "Joint ultrasound (synovitis, erosions), arthrocentesis if effusion to exclude infection/crystal disease",
    "notes": "Symmetric small joint polyarthritis with morning stiffness >1 hour; anti-CCP is more specific than RF."
  },
  {
    "diagnosis": "Rotator cuff tendinopathy/tear",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "X-ray shoulder (exclude fracture, assess for chronic changes/calcific tendinitis)",
    "ctScan": "Not typically indicated",
    "mri": "MRI shoulder (gold standard for tear size/location)",
    "otherImagingTests": "Musculoskeletal ultrasound (dynamic, good for partial/full-thickness tears)",
    "notes": "Positive impingement signs (Neer, Hawkins) support diagnosis; MRI reserved for surgical planning or when conservative therapy fails."
  },
  {
    "diagnosis": "Septic arthritis",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, ESR, CRP, blood cultures",
    "xray": "X-ray of affected joint (baseline, may show effusion)",
    "ctScan": "Not typically indicated",
    "mri": "MRI if osteomyelitis or deep joint (hip) involvement suspected",
    "otherImagingTests": "Arthrocentesis with synovial fluid analysis, cell count, Gram stain, culture (gold standard - >50,000 WBC/mL with neutrophil predominance), joint ultrasound to guide aspiration",
    "notes": "Orthopedic emergency, especially in children (hip); urgent arthrocentesis and often surgical drainage required to prevent cartilage destruction."
  },
  {
    "diagnosis": "Spinal epidural abscess",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, ESR, CRP, blood cultures x2",
    "xray": "Spine X-ray (limited sensitivity)",
    "ctScan": "CT spine with contrast if MRI contraindicated",
    "mri": "MRI spine with and without contrast (gold standard, whole spine if level unclear)",
    "otherImagingTests": "CT-guided or open biopsy/aspiration for culture",
    "notes": "Neurosurgical emergency \u2014 delay in diagnosis risks irreversible paralysis; MRI with contrast is the gold standard."
  },
  {
    "diagnosis": "Spinal metastasis",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, calcium, alkaline phosphatase, PSA (men), SPEP/UPEP, tumor markers as guided by suspected primary",
    "xray": "Spine X-ray (may show lytic/blastic lesions)",
    "ctScan": "CT chest/abdomen/pelvis for primary tumor staging",
    "mri": "MRI whole spine with contrast (gold standard for cord compression)",
    "otherImagingTests": "Bone scan (nuclear medicine), PET-CT, CT-guided biopsy",
    "notes": "Emergent MRI whole spine indicated if cord compression suspected (new weakness, bladder/bowel dysfunction)."
  },
  {
    "diagnosis": "Spinal stenosis",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Lumbar/cervical spine X-ray",
    "ctScan": "CT spine if MRI contraindicated",
    "mri": "MRI spine (gold standard, shows canal/foraminal narrowing)",
    "otherImagingTests": "Electromyography/nerve conduction studies to differentiate from peripheral neuropathy",
    "notes": "Neurogenic claudication (pain relieved by flexion/sitting) distinguishes it from vascular claudication."
  },
  {
    "diagnosis": "Statin-induced myopathy",
    "category": "Musculoskeletal",
    "bloodTests": "CPK, LFTs, TSH, vitamin D level, basic metabolic panel",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI muscle if diagnosis unclear or rhabdomyolysis suspected",
    "otherImagingTests": "Electromyography if myopathy vs neuropathy unclear; muscle biopsy in refractory cases",
    "notes": "Marked CPK elevation (>10x normal) with myalgia suggests statin-induced rhabdomyolysis requiring drug discontinuation."
  },
  {
    "diagnosis": "Subacromial impingement syndrome",
    "category": "Musculoskeletal",
    "bloodTests": "Not typically indicated",
    "xray": "Shoulder X-ray (AP, lateral, axillary views) to assess acromial morphology and exclude other pathology",
    "ctScan": "Not typically indicated",
    "mri": "MRI shoulder if rotator cuff tear suspected or conservative treatment fails",
    "otherImagingTests": "Shoulder ultrasound (dynamic assessment of rotator cuff/bursa), Neer and Hawkins-Kennedy impingement tests",
    "notes": "Primarily a clinical diagnosis; imaging reserved for atypical presentation or failure of conservative management."
  },
  {
    "diagnosis": "Vertebral compression fracture",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, calcium, alkaline phosphatase, SPEP/UPEP if malignancy suspected, vitamin D",
    "xray": "Spine X-ray (initial screening)",
    "ctScan": "CT spine if fracture detail or surgical planning needed",
    "mri": "MRI spine if malignancy, infection, or neurologic deficit suspected, or fracture age uncertain",
    "otherImagingTests": "DEXA scan (assess underlying osteoporosis), bone scan if multiple lesions suspected",
    "notes": "MRI helps distinguish benign osteoporotic fractures from pathologic fractures due to malignancy."
  },
  {
    "diagnosis": "Vertebral osteomyelitis",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, ESR, CRP (most sensitive), blood cultures x2",
    "xray": "Spine X-ray (often normal early)",
    "ctScan": "CT-guided biopsy for culture/pathology",
    "mri": "MRI spine with contrast (gold standard)",
    "otherImagingTests": "Bone scan or PET-CT if MRI contraindicated",
    "notes": "MRI with contrast is the gold standard; blood cultures and CT-guided biopsy identify the causative organism to guide antibiotic therapy."
  },
  {
    "diagnosis": "Viral arthritis",
    "category": "Musculoskeletal",
    "bloodTests": "CBC, ESR, CRP, viral serologies (parvovirus B19, hepatitis B/C, rubella, chikungunya as guided by exposure), rheumatoid factor/ANA to exclude other causes",
    "xray": "Joint X-ray if chronic symptoms or to exclude other pathology",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Joint aspiration if effusion present to exclude septic or crystal arthritis",
    "notes": "Usually self-limited, symmetric, small-joint polyarthritis following a viral prodrome; joint aspiration excludes septic arthritis when in doubt."
  },
  {
    "diagnosis": "Alcoholic peripheral neuropathy",
    "category": "Neurological",
    "bloodTests": "B12, folate, thiamine, HbA1c (exclude diabetic neuropathy), TSH, liver panel",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Nerve conduction studies/EMG",
    "notes": "Length-dependent sensorimotor axonal polyneuropathy; nutritional deficiency (thiamine/B12) often contributes."
  },
  {
    "diagnosis": "Alzheimer's disease (dementia)",
    "category": "Neurological",
    "bloodTests": "B12, folate, TSH, CBC, BMP, RPR/syphilis, HIV (exclude reversible causes)",
    "xray": "Not typically indicated",
    "ctScan": "CT head without contrast (initial, exclude mass/hemorrhage/hydrocephalus)",
    "mri": "MRI brain (hippocampal atrophy)",
    "otherImagingTests": "Neuropsychological testing (MMSE/MoCA), PET amyloid/FDG-PET, CSF amyloid/tau (specialized cases)",
    "notes": "Diagnosis of exclusion; imaging and labs primarily rule out reversible causes of cognitive decline."
  },
  {
    "diagnosis": "Bell's palsy (if isolated to face)",
    "category": "Neurological",
    "bloodTests": "Lyme serology (in endemic areas), glucose/HbA1c",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain with contrast (if atypical features, bilateral, or non-resolving to exclude stroke/tumor)",
    "otherImagingTests": "None routinely if classic presentation",
    "notes": "Diagnosis is clinical; forehead sparing suggests central cause instead and warrants urgent stroke workup."
  },
  {
    "diagnosis": "Benign paroxysmal positional vertigo (BPPV)",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain/internal auditory canal if atypical features or central cause suspected",
    "otherImagingTests": "Dix-Hallpike maneuver (diagnostic), HINTS exam to differentiate peripheral from central vertigo",
    "notes": "Dix-Hallpike positive with torsional/upbeating nystagmus confirms diagnosis; Epley maneuver is therapeutic."
  },
  {
    "diagnosis": "Brain tumor",
    "category": "Neurological",
    "bloodTests": "Not typically indicated (prolactin/pituitary panel if sellar mass)",
    "xray": "Not typically indicated",
    "ctScan": "CT head with contrast (initial, especially if urgent presentation)",
    "mri": "MRI brain with and without contrast (gold standard)",
    "otherImagingTests": "Stereotactic biopsy (histologic confirmation), EEG if seizures present",
    "notes": "Progressive headache with focal neurologic deficits, papilledema, or new seizure warrants urgent contrast MRI."
  },
  {
    "diagnosis": "Cerebellar stroke",
    "category": "Neurological",
    "bloodTests": "CBC, coagulation studies, glucose, lipid panel, troponin",
    "xray": "Not typically indicated",
    "ctScan": "CT head non-contrast (initial), CT angiography head/neck",
    "mri": "MRI brain with diffusion-weighted imaging (gold standard for posterior fossa)",
    "otherImagingTests": "EKG, echocardiogram, carotid/vertebral duplex ultrasound",
    "notes": "Risk of rapid deterioration from mass effect/hydrocephalus - low threshold for neurosurgical consult."
  },
  {
    "diagnosis": "Cerebral venous sinus thrombosis",
    "category": "Neurological",
    "bloodTests": "D-dimer, CBC, coagulation studies, thrombophilia workup, pregnancy test",
    "xray": "Not typically indicated",
    "ctScan": "CT venography head",
    "mri": "MRI brain with MR venography (gold standard)",
    "otherImagingTests": "Fundoscopy (papilledema), LP with opening pressure if imaging negative but suspicion high",
    "notes": "Consider in young patients with headache plus risk factors (OCPs, pregnancy, thrombophilia)."
  },
  {
    "diagnosis": "Cluster headache",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT head if atypical features or first presentation",
    "mri": "MRI brain with pituitary views (exclude secondary causes, especially first episode)",
    "otherImagingTests": "Not typically indicated",
    "notes": "Clinical diagnosis based on characteristic unilateral periorbital pain with autonomic features; imaging to exclude secondary causes on first presentation."
  },
  {
    "diagnosis": "Cranial nerve palsy (III/IV/VI)",
    "category": "Neurological",
    "bloodTests": "ESR/CRP (GCA), glucose/HbA1c (microvascular), TSH (thyroid eye disease)",
    "xray": "Not typically indicated",
    "ctScan": "CT/CTA head (aneurysm screening, especially painful CN III palsy)",
    "mri": "MRI brain with orbits and MRA (gold standard - identifies mass, aneurysm, demyelination)",
    "otherImagingTests": "Fundoscopic exam, temporal artery biopsy if GCA suspected",
    "notes": "Painful pupil-involving CN III palsy is a red flag for posterior communicating artery aneurysm - urgent CTA/MRA needed."
  },
  {
    "diagnosis": "Diabetic peripheral neuropathy",
    "category": "Neurological",
    "bloodTests": "HbA1c, glucose, B12, TSH, renal function",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI spine if radiculopathy overlap suspected",
    "otherImagingTests": "Nerve conduction studies/EMG, monofilament testing, vibration perception threshold",
    "notes": "Largely clinical diagnosis with monofilament/vibration testing; EMG reserved for atypical presentations."
  },
  {
    "diagnosis": "Epilepsy",
    "category": "Neurological",
    "bloodTests": "CBC, BMP, glucose, antiepileptic drug levels (if applicable), toxicology screen",
    "xray": "Not typically indicated",
    "ctScan": "CT head (acute, if trauma or first seizure to exclude hemorrhage)",
    "mri": "MRI brain with epilepsy protocol (gold standard - identifies structural cause, mesial temporal sclerosis)",
    "otherImagingTests": "EEG (routine and/or video-EEG monitoring - gold standard for seizure characterization), LP if infection suspected",
    "notes": "EEG plus MRI brain with epilepsy protocol forms the core diagnostic workup after first unprovoked seizure."
  },
  {
    "diagnosis": "Essential tremor",
    "category": "Neurological",
    "bloodTests": "TSH, CMP, ceruloplasmin if young/Wilson disease suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain if atypical features to exclude structural or Parkinsonian causes",
    "otherImagingTests": "Clinical exam (Archimedes spiral test), DAT scan (SPECT) to differentiate from Parkinson disease",
    "notes": "Diagnosis is clinical; tremor worsens with action/posture and improves transiently with alcohol."
  },
  {
    "diagnosis": "Febrile seizure",
    "category": "Neurological",
    "bloodTests": "Bedside glucose; CBC/blood culture only if concern for serious bacterial infection",
    "xray": "Not typically indicated",
    "ctScan": "Not indicated for simple febrile seizure",
    "mri": "Not typically indicated unless focal deficits/atypical features",
    "otherImagingTests": "Lumbar puncture if meningeal signs or high-risk infant, EEG not indicated for simple febrile seizure",
    "notes": "Simple febrile seizures (generalized, <15 min, no recurrence in 24h) require no neuroimaging or LP if well-appearing."
  },
  {
    "diagnosis": "Hemorrhagic stroke",
    "category": "Neurological",
    "bloodTests": "CBC, PT/INR/PTT, platelet count, glucose, type and screen",
    "xray": "Not typically indicated",
    "ctScan": "CT head non-contrast (gold standard for immediate detection), CT angiography head/neck (identify aneurysm/AVM)",
    "mri": "MRI brain with GRE/SWI sequences if CT equivocal",
    "otherImagingTests": "EKG, digital subtraction angiography if aneurysm/AVM suspected",
    "notes": "Non-contrast CT head is the immediate test of choice; reverse anticoagulation urgently if applicable."
  },
  {
    "diagnosis": "Hydrocephalus",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Skull X-ray (rarely used, may show sutural splitting in infants)",
    "ctScan": "CT head (rapid assessment of ventricular size)",
    "mri": "MRI brain for detailed evaluation and identification of obstruction site",
    "otherImagingTests": "Head circumference measurement (infants), fundoscopy (papilledema), lumbar puncture with opening pressure only if not obstructive",
    "notes": "LP is contraindicated in obstructive hydrocephalus due to herniation risk."
  },
  {
    "diagnosis": "Hyponatremia",
    "category": "Neurological",
    "bloodTests": "Serum sodium, serum osmolality, urine osmolality, urine sodium, TSH, cortisol, glucose, lipid panel",
    "xray": "Chest X-ray if SIADH etiology workup (exclude lung malignancy/infection)",
    "ctScan": "CT head if severe neurologic symptoms or SIADH etiology workup",
    "mri": "Not typically indicated",
    "otherImagingTests": "Clinical volume status assessment, urinalysis",
    "notes": "Correct slowly (<8-10 mEq/L per 24 hours) to avoid osmotic demyelination syndrome."
  },
  {
    "diagnosis": "Increased intracranial pressure (brain tumor/hydrocephalus)",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT head non-contrast (rapid assessment)",
    "mri": "MRI brain with contrast for detailed lesion evaluation",
    "otherImagingTests": "Fundoscopic exam (papilledema), invasive ICP monitoring if indicated; lumbar puncture contraindicated until mass excluded",
    "notes": "Do not perform LP before neuroimaging excludes a mass lesion, given herniation risk."
  },
  {
    "diagnosis": "Ischemic stroke",
    "category": "Neurological",
    "bloodTests": "CBC, glucose, electrolytes, coagulation studies (PT/INR, PTT), troponin, lipid panel, HbA1c",
    "xray": "Not typically indicated",
    "ctScan": "Non-contrast CT head (immediate, to exclude hemorrhage), CT angiography head/neck",
    "mri": "MRI brain with DWI (most sensitive for acute infarct)",
    "otherImagingTests": "Carotid duplex ultrasound, echocardiogram (TTE/TEE) for cardioembolic source, EKG/telemetry for atrial fibrillation",
    "notes": "Time-critical emergency \u2014 non-contrast CT head first to exclude hemorrhage before considering thrombolysis; 'time is brain.'"
  },
  {
    "diagnosis": "Labyrinthitis",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT temporal bone (if structural cause or mastoiditis suspected)",
    "mri": "MRI brain/internal auditory canal with contrast (excludes vestibular schwannoma, stroke)",
    "otherImagingTests": "Audiometry, vestibular testing (VNG/caloric testing)",
    "notes": "Acute vertigo with hearing loss and nystagmus; MRI helps distinguish from posterior circulation stroke in atypical or persistent cases."
  },
  {
    "diagnosis": "Lewy body dementia",
    "category": "Neurological",
    "bloodTests": "CBC, TSH, B12, folate, comprehensive metabolic panel (exclude reversible causes)",
    "xray": "Not typically indicated",
    "ctScan": "CT head (exclude structural causes)",
    "mri": "MRI brain (assess atrophy pattern, exclude other pathology)",
    "otherImagingTests": "DaTscan (dopamine transporter SPECT \u2014 supports diagnosis), neuropsychological testing, polysomnography (REM sleep behavior disorder)",
    "notes": "Core features: fluctuating cognition, visual hallucinations, parkinsonism, REM sleep behavior disorder; antipsychotic sensitivity is a key clinical pearl."
  },
  {
    "diagnosis": "Meniere's disease",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI internal auditory canal with contrast (exclude vestibular schwannoma)",
    "otherImagingTests": "Audiometry (low-frequency sensorineural hearing loss), electrocochleography, vestibular testing (VNG)",
    "notes": "Classic tetrad: episodic vertigo, fluctuating sensorineural hearing loss, tinnitus, and aural fullness."
  },
  {
    "diagnosis": "Migraine",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT head (only if red flags \u2014 thunderclap onset, focal deficit, trauma)",
    "mri": "MRI brain (if atypical features or red flags present)",
    "otherImagingTests": "Not typically indicated",
    "notes": "Clinical diagnosis based on headache criteria; imaging reserved for red flags ('worst headache of life,' new neurologic deficit, age >50 new onset)."
  },
  {
    "diagnosis": "Multiple sclerosis",
    "category": "Neurological",
    "bloodTests": "CBC, vitamin B12, ANA, aquaporin-4 antibody (exclude NMO), MOG antibody",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain and spinal cord with and without contrast (gold standard, demonstrates demyelinating plaques, gadolinium enhancement of active lesions)",
    "otherImagingTests": "Lumbar puncture/CSF analysis (oligoclonal bands, elevated IgG index), visual evoked potentials",
    "notes": "Diagnosis relies on McDonald criteria requiring dissemination in time and space on MRI; CSF oligoclonal bands support diagnosis."
  },
  {
    "diagnosis": "Myasthenia gravis",
    "category": "Neurological",
    "bloodTests": "Acetylcholine receptor antibodies, anti-MuSK antibodies, anti-LRP4 antibodies, thyroid function tests",
    "xray": "Chest X-ray (screen for thymoma)",
    "ctScan": "CT chest with contrast (evaluate for thymoma)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Edrophonium (Tensilon) test, repetitive nerve stimulation/single-fiber EMG (decremental response), ice pack test for ptosis",
    "notes": "Fatigable, fluctuating weakness worsening with activity and improving with rest is classic; CT chest is essential to exclude thymoma."
  },
  {
    "diagnosis": "Parkinson's disease",
    "category": "Neurological",
    "bloodTests": "Ceruloplasmin (young patients, exclude Wilson disease), TSH, B12",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain to exclude structural/vascular parkinsonism",
    "otherImagingTests": "DaTscan (dopamine transporter SPECT) if diagnosis uncertain",
    "notes": "Primarily a clinical diagnosis based on bradykinesia, rigidity, resting tremor; imaging used to exclude mimics."
  },
  {
    "diagnosis": "Reversible cerebral vasoconstriction syndrome",
    "category": "Neurological",
    "bloodTests": "Not typically indicated (consider toxicology screen for vasoactive substances)",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography head/neck (beaded/string-of-sausages vasoconstriction)",
    "mri": "MRI brain with MR angiography (evaluate for stroke, PRES-like changes, and vasospasm)",
    "otherImagingTests": "Lumbar puncture (usually normal, helps exclude SAH/vasculitis), catheter angiography if noninvasive imaging inconclusive",
    "notes": "Thunderclap headache with reversible segmental vasoconstriction; must exclude subarachnoid hemorrhage first."
  },
  {
    "diagnosis": "Subarachnoid hemorrhage",
    "category": "Neurological",
    "bloodTests": "CBC, coagulation panel, type and screen, electrolytes",
    "xray": "Not typically indicated",
    "ctScan": "Non-contrast CT head (gold standard within 6 hours of onset), CT angiography head to identify aneurysm",
    "mri": "MRI/MRA brain if CT negative but suspicion remains high",
    "otherImagingTests": "Lumbar puncture (xanthochromia) if CT negative and symptoms persist beyond 6 hours, cerebral angiography for aneurysm localization",
    "notes": "'Worst headache of life' with sudden onset ('thunderclap') mandates emergent CT; LP indicated if CT is negative but clinical suspicion remains."
  },
  {
    "diagnosis": "Tension-type headache",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT head only if red-flag features present",
    "mri": "MRI brain only if atypical features or red flags present",
    "otherImagingTests": "Not typically indicated",
    "notes": "Primarily a clinical diagnosis; imaging reserved for red flags (thunderclap onset, focal deficits, new headache >50 years)."
  },
  {
    "diagnosis": "Transient ischemic attack",
    "category": "Neurological",
    "bloodTests": "CBC, coagulation panel, lipid panel, glucose/HbA1c, ESR if vasculitis suspected",
    "xray": "Not typically indicated",
    "ctScan": "CT head, CT angiography head/neck",
    "mri": "MRI brain with diffusion-weighted imaging (preferred, detects acute infarct)",
    "otherImagingTests": "Carotid duplex ultrasound, echocardiogram (source of embolism), EKG/telemetry for atrial fibrillation",
    "notes": "ABCD2 score risk-stratifies stroke risk; urgent workup mirrors that of stroke given high short-term stroke risk."
  },
  {
    "diagnosis": "Vascular dementia",
    "category": "Neurological",
    "bloodTests": "CBC, TSH, B12, folate, lipid panel, glucose/HbA1c, homocysteine",
    "xray": "Not typically indicated",
    "ctScan": "CT head (may show cortical/subcortical infarcts, white matter changes)",
    "mri": "MRI brain (preferred, shows multiple infarcts, white matter hyperintensities)",
    "otherImagingTests": "Neuropsychological testing (MoCA, MMSE), carotid duplex ultrasound, echocardiogram if embolic source suspected",
    "notes": "Stepwise cognitive decline correlating with vascular events distinguishes it from the gradual decline of Alzheimer's disease."
  },
  {
    "diagnosis": "Vestibular neuritis",
    "category": "Neurological",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT head if central cause cannot be excluded clinically",
    "mri": "MRI brain with diffusion-weighted imaging if central cause (stroke) suspected",
    "otherImagingTests": "HINTS exam (head impulse, nystagmus, test of skew) at bedside, audiometry to exclude labyrinthitis",
    "notes": "HINTS exam performed by an experienced clinician is more sensitive than early MRI for distinguishing peripheral vestibular neuritis from posterior circulation stroke."
  },
  {
    "diagnosis": "Viral encephalitis",
    "category": "Neurological",
    "bloodTests": "CBC, blood cultures, viral serologies (HSV, arboviruses per region)",
    "xray": "Not typically indicated",
    "ctScan": "CT head prior to LP to exclude mass effect/herniation risk",
    "mri": "MRI brain (temporal lobe changes suggest HSV encephalitis)",
    "otherImagingTests": "Lumbar puncture with CSF analysis and HSV PCR (gold standard), EEG (may show characteristic periodic lateralized epileptiform discharges in HSV)",
    "notes": "Empiric IV acyclovir should be started immediately for suspected HSV encephalitis while awaiting CSF PCR results, given high mortality if untreated."
  },
  {
    "diagnosis": "Amniotic fluid embolism",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, coagulation panel (DIC workup: fibrinogen, D-dimer, PT/PTT), ABG, type and crossmatch",
    "xray": "Chest X-ray (pulmonary edema pattern)",
    "ctScan": "CT chest if PE cannot be excluded clinically",
    "mri": "Not typically indicated",
    "otherImagingTests": "Echocardiogram (acute right heart strain)",
    "notes": "Clinical diagnosis of exclusion during labor/delivery; often presents with sudden cardiovascular collapse and DIC."
  },
  {
    "diagnosis": "Eclampsia",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC (platelets), LFTs, renal function, uric acid, coagulation studies, urine protein/creatinine ratio",
    "xray": "Not typically indicated",
    "ctScan": "CT head if atypical neurologic presentation or focal deficit",
    "mri": "MRI brain if PRES or atypical features (posterior reversible encephalopathy syndrome)",
    "otherImagingTests": "Fetal monitoring/ultrasound, ophthalmologic exam",
    "notes": "Obstetric emergency - magnesium sulfate for seizure prophylaxis/treatment and delivery are definitive management."
  },
  {
    "diagnosis": "Ectopic pregnancy",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Quantitative beta-hCG (serial), CBC, type and screen (Rh status)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI if ultrasound equivocal and stable",
    "otherImagingTests": "Transvaginal ultrasound (gold standard - absence of intrauterine pregnancy with adnexal mass)",
    "notes": "Life-threatening if ruptured; beta-hCG plateau/abnormal rise with empty uterus on ultrasound is highly suggestive."
  },
  {
    "diagnosis": "Fetal demise",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, DIC screen (fibrinogen, PT/PTT), blood type/Rh, Kleihauer-Betke test, TORCH panel, HbA1c, TSH, antiphospholipid antibodies, parvovirus serology",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Obstetric ultrasound (diagnostic - absent fetal cardiac activity), fetal karyotype/genetic analysis, placental pathology",
    "notes": "Absence of fetal cardiac activity on ultrasound is diagnostic; assess maternal coagulopathy risk if retained >4 weeks."
  },
  {
    "diagnosis": "Fetal distress",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Fetal scalp pH/lactate if indicated, maternal CBC",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Continuous fetal heart rate monitoring (cardiotocography), biophysical profile, umbilical artery Doppler, obstetric ultrasound",
    "notes": "Category II/III fetal heart tracings warrant intrauterine resuscitation and consideration of expedited delivery."
  },
  {
    "diagnosis": "Genital tract trauma",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, type and screen/crossmatch, coagulation studies if significant bleeding",
    "xray": "Pelvic X-ray if fracture suspected",
    "ctScan": "CT pelvis with contrast if concern for deep injury/hematoma",
    "mri": "MRI pelvis if soft tissue injury extent unclear",
    "otherImagingTests": "Speculum/bimanual exam, exam under anesthesia for laceration repair if needed",
    "notes": "Examine for extension into vaginal vault/cervix/retroperitoneum; hemodynamic instability warrants exam under anesthesia."
  },
  {
    "diagnosis": "Gestational diabetes",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "1-hour glucose challenge test (50g), 3-hour oral glucose tolerance test (100g, gold standard), HbA1c, fasting glucose",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Fetal growth ultrasound (macrosomia screening), amniotic fluid assessment",
    "notes": "Universal screening at 24-28 weeks via 1-hour glucose challenge followed by confirmatory 3-hour OGTT."
  },
  {
    "diagnosis": "HELLP syndrome",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC with peripheral smear (schistocytes), LFTs, LDH, haptoglobin, coagulation panel, uric acid, creatinine",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen if hepatic hematoma/rupture suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (proteinuria), fetal monitoring/ultrasound, blood pressure monitoring",
    "notes": "Hemolysis, Elevated Liver enzymes, Low Platelets - obstetric emergency requiring consideration of delivery."
  },
  {
    "diagnosis": "Hyperemesis gravidarum",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Electrolytes, BUN/creatinine, LFTs, TSH/free T4, ketones, quantitative beta-hCG",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (ketonuria), obstetric ultrasound to exclude molar pregnancy/multiple gestation",
    "notes": "Exclude molar pregnancy and multiple gestation with ultrasound given elevated beta-hCG association."
  },
  {
    "diagnosis": "Intrahepatic cholestasis of pregnancy",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Serum bile acids (diagnostic), LFTs (AST/ALT), bilirubin, GGT, coagulation studies/INR",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Liver ultrasound (to exclude other biliary pathology), fetal monitoring/NST",
    "notes": "Elevated total bile acids >10 micromol/L confirms diagnosis; associated with increased stillbirth risk, warranting closer fetal surveillance."
  },
  {
    "diagnosis": "Molar pregnancy",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Quantitative beta-hCG (markedly elevated), CBC, blood type/Rh, TSH (can be elevated due to hCG cross-reactivity), coagulation panel",
    "xray": "Chest X-ray (screen for metastasis if malignant transformation suspected)",
    "ctScan": "Not typically indicated (unless malignant GTD/metastatic workup)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pelvic ultrasound (classic 'snowstorm' pattern), histopathology after evacuation",
    "notes": "Serial beta-hCG monitoring after evacuation is essential to detect persistent/malignant gestational trophoblastic disease."
  },
  {
    "diagnosis": "Multiple gestation",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Quantitative beta-hCG (higher than singleton), MSAFP/quad screen, CBC (anemia risk), glucose screening",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Fetal MRI (rarely, for complex monochorionic complications)",
    "otherImagingTests": "Obstetric ultrasound (diagnostic, chorionicity/amnionicity determination), serial growth ultrasounds, fetal echocardiogram",
    "notes": "Early determination of chorionicity by ultrasound is critical for risk-stratifying complications like twin-twin transfusion syndrome."
  },
  {
    "diagnosis": "Placenta previa",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, type and screen/crossmatch, coagulation panel",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI pelvis if placenta accreta spectrum suspected",
    "otherImagingTests": "Transvaginal/transabdominal ultrasound (diagnostic test of choice)",
    "notes": "Avoid digital vaginal exam until previa excluded due to hemorrhage risk."
  },
  {
    "diagnosis": "Placental abruption",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, coagulation panel (fibrinogen, PT/PTT), type and screen/crossmatch, Kleihauer-Betke if Rh-negative",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Ultrasound (may miss small abruptions), continuous fetal heart rate monitoring",
    "notes": "Clinical diagnosis (painful vaginal bleeding with contractions/uterine tenderness); ultrasound has low sensitivity, so clinical suspicion drives management."
  },
  {
    "diagnosis": "Polyhydramnios",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Glucose screening (rule out gestational diabetes), TORCH serologies if fetal anomaly suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Fetal MRI if structural anomaly suspected",
    "otherImagingTests": "Obstetric ultrasound with amniotic fluid index (AFI diagnostic test)",
    "notes": "AFI >24-25cm or single deepest pocket >8cm; associated with fetal anomalies, gestational diabetes, and multiple gestation."
  },
  {
    "diagnosis": "Postpartum endometritis",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, blood cultures, CRP",
    "xray": "Not typically indicated",
    "ctScan": "CT pelvis if abscess or retained products with complication suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pelvic ultrasound (assess for retained products of conception), endometrial/cervical cultures",
    "notes": "Clinical diagnosis: fever, uterine tenderness, foul lochia within days of delivery; treat empirically with broad-spectrum antibiotics."
  },
  {
    "diagnosis": "Preeclampsia",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, LFTs, creatinine, uric acid, urine protein/creatinine ratio, LDH, peripheral smear (rule out HELLP)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI/CT brain if eclampsia with neurologic deficit to exclude hemorrhage",
    "otherImagingTests": "Fetal ultrasound with growth assessment and umbilical artery Doppler, blood pressure monitoring",
    "notes": "New hypertension plus proteinuria/end-organ dysfunction after 20 weeks; severe features mandate urgent delivery planning."
  },
  {
    "diagnosis": "Preterm labor",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, fetal fibronectin, GBS culture, CRP if infection suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Transvaginal ultrasound for cervical length, continuous fetal monitoring, tocometry",
    "notes": "Cervical length <2cm or positive fetal fibronectin increases risk; tocolytics/steroids indicated if <34 weeks."
  },
  {
    "diagnosis": "Preterm premature rupture of membranes",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, CRP, GBS culture, blood cultures if chorioamnionitis suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Sterile speculum exam with ferning/pooling/nitrazine testing, ultrasound for amniotic fluid volume, fetal fibronectin/PAMG-1 test",
    "notes": "Avoid digital cervical exam to reduce infection risk; monitor closely for chorioamnionitis."
  },
  {
    "diagnosis": "Retained placenta",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, coagulation panel, type and crossmatch",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pelvic ultrasound (identify retained products of conception)",
    "notes": "Risk of postpartum hemorrhage and infection; manual/surgical removal (D&C) required if not spontaneously expelled."
  },
  {
    "diagnosis": "Threatened miscarriage",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "Quantitative beta-hCG (serial), blood type and Rh status, CBC, progesterone level",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Transvaginal ultrasound (assess fetal viability, cardiac activity)",
    "notes": "Serial beta-hCG and transvaginal ultrasound distinguish viable pregnancy from ectopic or nonviable pregnancy."
  },
  {
    "diagnosis": "Uterine atony",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, coagulation panel (fibrinogen), type and crossmatch",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bedside pelvic/abdominal ultrasound to assess uterine tone and rule out retained products of conception",
    "notes": "Leading cause of postpartum hemorrhage; a clinical diagnosis made by palpating a soft, poorly contracted uterus requiring immediate uterotonic therapy."
  },
  {
    "diagnosis": "Uterine rupture",
    "category": "Obstetric/Pregnancy-related",
    "bloodTests": "CBC, coagulation panel, type and crossmatch",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bedside ultrasound (may show free fluid, fetal extrusion), continuous fetal heart rate monitoring (late decelerations/bradycardia are the most common sign)",
    "notes": "Obstetric emergency, most common with prior cesarean/uterine surgery; abrupt fetal heart rate abnormality is often the first sign and mandates emergent cesarean delivery."
  },
  {
    "diagnosis": "Bladder cancer",
    "category": "Oncology red-flags",
    "bloodTests": "Urinalysis (hematuria), urine cytology, CBC",
    "xray": "Not typically indicated",
    "ctScan": "CT urography with contrast",
    "mri": "MRI pelvis (staging, local invasion assessment)",
    "otherImagingTests": "Cystoscopy with biopsy (gold standard)",
    "notes": "Painless gross hematuria is the classic red flag; cystoscopy with biopsy is diagnostic gold standard."
  },
  {
    "diagnosis": "Bone metastasis",
    "category": "Oncology red-flags",
    "bloodTests": "Calcium, alkaline phosphatase, CBC, LDH, tumor markers relevant to primary cancer",
    "xray": "Plain X-ray of affected bone (lytic/sclerotic lesions)",
    "ctScan": "CT chest/abdomen/pelvis (staging, occult primary search)",
    "mri": "MRI spine (if cord compression suspected - emergency)",
    "otherImagingTests": "Bone scan (nuclear medicine) or PET-CT (whole-body assessment), biopsy for confirmation",
    "notes": "New back pain with known malignancy and neurologic symptoms is a red flag for cord compression requiring emergent MRI."
  },
  {
    "diagnosis": "Brain metastasis",
    "category": "Oncology red-flags",
    "bloodTests": "Tumor markers relevant to primary cancer",
    "xray": "Not typically indicated",
    "ctScan": "CT head with contrast (initial screen)",
    "mri": "MRI brain with contrast (gold standard - multiple lesions, gray-white junction)",
    "otherImagingTests": "CT chest/abdomen/pelvis or PET-CT (search for primary/other metastases), biopsy if primary unknown",
    "notes": "New neurologic symptoms in a cancer patient warrant urgent contrast MRI to assess for metastasis and mass effect."
  },
  {
    "diagnosis": "Breast cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, LFTs, tumor markers (CA 15-3, CEA) for monitoring (not screening), genetic testing (BRCA1/2) if indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT chest/abdomen/pelvis (staging if invasive)",
    "mri": "Breast MRI with contrast (high-risk screening, dense breast, extent of disease)",
    "otherImagingTests": "Diagnostic mammogram, breast ultrasound, core needle biopsy (gold standard for tissue diagnosis), bone scan/PET-CT for staging",
    "notes": "Core needle biopsy is gold standard for tissue diagnosis; new palpable mass warrants prompt triple assessment (exam, imaging, biopsy)."
  },
  {
    "diagnosis": "Cervical cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, LFTs, renal function (pre-treatment), HPV testing",
    "xray": "Chest X-ray (staging)",
    "ctScan": "CT abdomen/pelvis or PET-CT (staging/metastases)",
    "mri": "MRI pelvis (local tumor extent, gold standard for staging)",
    "otherImagingTests": "Pap smear/colposcopy with biopsy (gold standard for diagnosis), cystoscopy/proctoscopy if advanced",
    "notes": "Cervical biopsy confirms diagnosis; MRI pelvis best delineates local extent for staging."
  },
  {
    "diagnosis": "Cholangiocarcinoma",
    "category": "Oncology red-flags",
    "bloodTests": "LFTs (cholestatic pattern), CA 19-9, CEA, bilirubin",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen with contrast (triple-phase)",
    "mri": "MRI/MRCP abdomen (gold standard for biliary tree mapping)",
    "otherImagingTests": "ERCP with biopsy/brushings, endoscopic ultrasound with FNA, PET-CT for staging",
    "notes": "MRCP is preferred initial imaging; tissue diagnosis often obtained via ERCP brushings."
  },
  {
    "diagnosis": "Colorectal cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CBC (anemia), CEA, LFTs, fecal occult blood/FIT test",
    "xray": "Chest X-ray (staging)",
    "ctScan": "CT chest/abdomen/pelvis with contrast (staging)",
    "mri": "MRI pelvis (rectal cancer staging)",
    "otherImagingTests": "Colonoscopy with biopsy (gold standard), endorectal ultrasound (rectal cancer T-staging)",
    "notes": "Colonoscopy with biopsy is diagnostic gold standard; CEA useful for monitoring, not screening."
  },
  {
    "diagnosis": "Endometrial cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, CA-125 (monitoring, not diagnostic)",
    "xray": "Chest X-ray (staging)",
    "ctScan": "CT abdomen/pelvis (staging/metastases)",
    "mri": "MRI pelvis (myometrial invasion assessment)",
    "otherImagingTests": "Transvaginal ultrasound (endometrial thickness), endometrial biopsy (gold standard for diagnosis), hysteroscopy",
    "notes": "Postmenopausal bleeding warrants prompt endometrial biopsy; endometrial thickness >4mm on TVUS is a trigger for biopsy."
  },
  {
    "diagnosis": "Fibroadenoma",
    "category": "Oncology red-flags",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated (breast MRI reserved for equivocal cases)",
    "otherImagingTests": "Breast ultrasound (well-circumscribed, mobile, hypoechoic mass), mammogram if age >30, core needle biopsy for tissue diagnosis",
    "notes": "Classic mobile, painless, well-defined mass; triple assessment (exam, imaging, biopsy) confirms benignity."
  },
  {
    "diagnosis": "Gastrointestinal malignancy",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, LFTs, CEA, CA 19-9, iron studies",
    "xray": "Chest X-ray (metastasis screen)",
    "ctScan": "CT chest/abdomen/pelvis with contrast for staging",
    "mri": "MRI liver/pelvis for staging (rectal cancer)",
    "otherImagingTests": "Endoscopy (EGD/colonoscopy) with biopsy (gold standard), fecal occult blood/FIT test, PET-CT for metastatic workup",
    "notes": "Unexplained weight loss/iron-deficiency anemia in an older adult warrants urgent endoscopic evaluation."
  },
  {
    "diagnosis": "Intraductal papilloma",
    "category": "Oncology red-flags",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Breast MRI (if mammography/ultrasound inconclusive)",
    "otherImagingTests": "Breast ultrasound, diagnostic mammogram, ductography, core needle biopsy",
    "notes": "Classic presentation is unilateral bloody nipple discharge; core biopsy needed to exclude atypia/malignancy."
  },
  {
    "diagnosis": "Laryngeal cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, LFTs, HPV testing (if applicable)",
    "xray": "Chest X-ray (metastasis screening)",
    "ctScan": "CT neck with contrast, CT chest (staging)",
    "mri": "MRI neck (soft tissue and cartilage invasion assessment)",
    "otherImagingTests": "Direct/flexible laryngoscopy with biopsy (gold standard), PET-CT for staging",
    "notes": "Persistent hoarseness >2-3 weeks in a smoker/drinker warrants prompt laryngoscopy to exclude malignancy."
  },
  {
    "diagnosis": "Lung cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, LFTs, comprehensive metabolic panel, calcium (paraneoplastic), tumor markers (not diagnostic), molecular/genetic testing (EGFR, ALK, ROS1, PD-L1) on biopsy",
    "xray": "Chest X-ray (initial screen)",
    "ctScan": "CT chest with contrast (staging), low-dose CT chest (screening in high-risk smokers)",
    "mri": "MRI brain (metastasis screening)",
    "otherImagingTests": "PET-CT (staging), bronchoscopy with biopsy/EBUS, CT-guided biopsy, bone scan (if metastasis suspected)",
    "notes": "Tissue biopsy is required for diagnosis and molecular profiling guides targeted therapy selection."
  },
  {
    "diagnosis": "Lymphoma",
    "category": "Oncology red-flags",
    "bloodTests": "CBC with differential, ESR, LDH, comprehensive metabolic panel, uric acid, HIV/EBV/HCV serologies",
    "xray": "Chest X-ray (mediastinal mass)",
    "ctScan": "CT neck/chest/abdomen/pelvis with contrast (staging)",
    "mri": "MRI (if CNS involvement suspected)",
    "otherImagingTests": "Excisional lymph node biopsy (gold standard), PET-CT (staging and response assessment), bone marrow biopsy",
    "notes": "Excisional (not fine-needle) biopsy is preferred to preserve architecture for subtyping; B symptoms (fever, night sweats, weight loss) suggest more advanced disease."
  },
  {
    "diagnosis": "Malignancy (unspecified/occult)",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, ESR/CRP, LFTs, LDH, comprehensive metabolic panel, tumor markers guided by suspicion (PSA, CA-125, CEA, AFP, CA 19-9), urinalysis",
    "xray": "Chest X-ray",
    "ctScan": "CT chest/abdomen/pelvis with contrast",
    "mri": "MRI (site-directed based on symptoms)",
    "otherImagingTests": "PET-CT, age/sex-appropriate cancer screening (colonoscopy, mammogram), tissue biopsy of any suspicious lesion",
    "notes": "Unexplained weight loss, fatigue, and constitutional symptoms warrant systematic workup for occult malignancy, guided by localizing symptoms."
  },
  {
    "diagnosis": "Malignant melanoma",
    "category": "Oncology red-flags",
    "bloodTests": "LDH (prognostic in metastatic disease), LFTs",
    "xray": "Chest X-ray (if metastasis suspected)",
    "ctScan": "CT chest/abdomen/pelvis (staging if high-risk)",
    "mri": "MRI brain (if metastasis suspected)",
    "otherImagingTests": "Excisional biopsy with margins (diagnostic, gold standard), dermoscopy, sentinel lymph node biopsy, PET-CT (staging)",
    "notes": "ABCDE criteria (asymmetry, border, color, diameter, evolution) guide clinical suspicion; excisional biopsy with adequate margins is required, not shave biopsy."
  },
  {
    "diagnosis": "Mediastinal mass",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, LDH, beta-hCG, AFP (germ cell tumor markers), thyroid function (if thymic/thyroid mass)",
    "xray": "Chest X-ray (initial detection)",
    "ctScan": "CT chest with contrast (characterization and localization)",
    "mri": "MRI chest (if vascular invasion or neurogenic tumor suspected)",
    "otherImagingTests": "PET-CT, CT-guided or surgical biopsy, mediastinoscopy",
    "notes": "Anterior mediastinal masses follow the '4 Ts' mnemonic: thymoma, teratoma/germ cell tumor, 'terrible' lymphoma, thyroid mass."
  },
  {
    "diagnosis": "Multiple myeloma",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, serum protein electrophoresis (SPEP) with immunofixation, serum free light chains, calcium, renal function, beta-2 microglobulin, urine protein electrophoresis (Bence Jones proteins)",
    "xray": "Skeletal survey (lytic 'punched-out' lesions)",
    "ctScan": "Low-dose whole-body CT (more sensitive than skeletal survey)",
    "mri": "MRI spine (assess for cord compression, marrow infiltration)",
    "otherImagingTests": "Bone marrow biopsy with cytogenetics (diagnostic), PET-CT",
    "notes": "CRAB criteria (calcium elevation, renal insufficiency, anemia, bone lesions) define symptomatic myeloma; M-spike on SPEP is a key diagnostic clue."
  },
  {
    "diagnosis": "Oral squamous cell carcinoma",
    "category": "Oncology red-flags",
    "bloodTests": "CBC, LFTs, HPV testing (if oropharyngeal)",
    "xray": "Chest X-ray (metastasis screening), panoramic dental X-ray (bone involvement)",
    "ctScan": "CT neck with contrast (staging, nodal involvement)",
    "mri": "MRI face/neck with contrast (soft tissue extent)",
    "otherImagingTests": "Incisional biopsy (diagnostic gold standard), PET-CT (staging)",
    "notes": "Non-healing oral ulcer >2-3 weeks in a smoker/tobacco or alcohol user warrants biopsy to exclude malignancy."
  },
  {
    "diagnosis": "Ovarian cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CA-125, CBC, CMP, HE4, LDH/AFP/beta-hCG if germ cell tumor suspected",
    "xray": "Chest X-ray to evaluate for metastasis/effusion",
    "ctScan": "CT abdomen/pelvis with contrast for staging",
    "mri": "MRI pelvis if ultrasound indeterminate",
    "otherImagingTests": "Transvaginal ultrasound (initial test of choice), biopsy/surgical staging for definitive diagnosis, paracentesis if ascites",
    "notes": "Often presents late with nonspecific bloating/GI symptoms; tissue diagnosis via surgery is gold standard."
  },
  {
    "diagnosis": "Pancreatic cancer",
    "category": "Oncology red-flags",
    "bloodTests": "CA 19-9, LFTs (obstructive pattern), CBC, CMP, lipase",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis with pancreatic protocol (triple-phase contrast)",
    "mri": "MRI/MRCP if CT equivocal or contrast contraindicated",
    "otherImagingTests": "Endoscopic ultrasound with biopsy (gold standard for tissue diagnosis), ERCP if biliary obstruction",
    "notes": "Painless jaundice with weight loss is a classic red flag; EUS-guided biopsy confirms diagnosis."
  },
  {
    "diagnosis": "Peritoneal carcinomatosis",
    "category": "Oncology red-flags",
    "bloodTests": "CA-125, CEA, CA 19-9 (tumor markers per primary suspected source)",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis with contrast",
    "mri": "MRI abdomen/pelvis if CT equivocal",
    "otherImagingTests": "Diagnostic paracentesis with cytology, PET-CT for staging, laparoscopy with biopsy",
    "notes": "Ascites with positive cytology confirms diagnosis; search for primary source (ovarian, GI, appendiceal)."
  },
  {
    "diagnosis": "Primary bone tumor",
    "category": "Oncology red-flags",
    "bloodTests": "Alkaline phosphatase, LDH, CBC, ESR (elevated in Ewing sarcoma)",
    "xray": "X-ray of affected bone (initial test of choice - periosteal reaction, lytic/sclerotic lesion)",
    "ctScan": "CT chest for metastatic staging",
    "mri": "MRI of affected bone with contrast (best for local extent/soft tissue involvement)",
    "otherImagingTests": "Bone scan or PET-CT for staging, image-guided biopsy for tissue diagnosis",
    "notes": "Night pain and progressive swelling in a child/young adult warrants urgent X-ray; biopsy at a sarcoma center is essential."
  },
  {
    "diagnosis": "Primary brain tumor",
    "category": "Oncology red-flags",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT head without contrast (initial, especially if emergent) for mass effect/hemorrhage",
    "mri": "MRI brain with and without contrast (gold standard for characterization)",
    "otherImagingTests": "Stereotactic biopsy for histologic diagnosis, PET if recurrence vs. radiation necrosis unclear",
    "notes": "New focal neurologic deficit, seizure, or progressive headache with morning vomiting warrants urgent MRI."
  },
  {
    "diagnosis": "Acute angle-closure glaucoma",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Tonometry (elevated IOP), slit-lamp exam, gonioscopy",
    "notes": "Ophthalmologic emergency; IOP >30 mmHg with fixed mid-dilated pupil requires immediate treatment to prevent vision loss."
  },
  {
    "diagnosis": "Age-related macular degeneration",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Optical coherence tomography (OCT), fundus fluorescein angiography, Amsler grid",
    "notes": "OCT is gold standard for distinguishing dry vs wet (neovascular) AMD, which guides anti-VEGF therapy."
  },
  {
    "diagnosis": "Anterior uveitis",
    "category": "Ophthalmologic",
    "bloodTests": "HLA-B27, ANA, RF, ACE/lysozyme (sarcoidosis), RPR/FTA-ABS, CBC, CXR-associated workup if recurrent",
    "xray": "Chest X-ray (sarcoidosis/TB screening if recurrent/bilateral)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Slit-lamp exam (cell/flare, keratic precipitates - diagnostic)",
    "notes": "Slit-lamp exam is diagnostic; recurrent or bilateral cases warrant systemic autoimmune/infectious workup."
  },
  {
    "diagnosis": "Bacterial conjunctivitis",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Conjunctival swab/culture (if severe, neonatal, or refractory), slit-lamp exam",
    "notes": "Purulent discharge and clinical exam usually sufficient; culture reserved for neonates or severe/atypical cases (gonococcal/chlamydial)."
  },
  {
    "diagnosis": "Cataract",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Slit-lamp exam (gold standard), visual acuity testing, dilated fundoscopic exam",
    "notes": "Clinical diagnosis by slit-lamp; surgery indicated when vision impacts quality of life."
  },
  {
    "diagnosis": "Central retinal artery occlusion",
    "category": "Ophthalmologic",
    "bloodTests": "ESR, CRP (rule out GCA), lipid panel, glucose, coagulation studies",
    "xray": "Not typically indicated",
    "ctScan": "CT/CTA head if stroke workup indicated",
    "mri": "MRI brain/orbits with diffusion-weighted imaging (concurrent stroke)",
    "otherImagingTests": "Fundoscopic exam (cherry-red spot), carotid duplex ultrasound, echocardiogram (embolic source), temporal artery biopsy if GCA suspected",
    "notes": "Ophthalmologic stroke equivalent - treat as emergency, evaluate for GCA and embolic source."
  },
  {
    "diagnosis": "Corneal abrasion",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit if penetrating foreign body suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Slit-lamp exam with fluorescein staining (gold standard)",
    "notes": "Fluorescein staining under cobalt blue light confirms diagnosis; rule out retained foreign body/globe rupture."
  },
  {
    "diagnosis": "Dry eye syndrome",
    "category": "Ophthalmologic",
    "bloodTests": "ANA, SSA/SSB antibodies if Sjogren's suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Schirmer's test, tear film breakup time, slit-lamp exam with fluorescein/lissamine green staining",
    "notes": "Consider Sjogren's syndrome workup if accompanied by dry mouth or systemic symptoms."
  },
  {
    "diagnosis": "Giant cell arteritis",
    "category": "Ophthalmologic",
    "bloodTests": "ESR, CRP, CBC (thrombocytosis), LFTs (elevated alkaline phosphatase)",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography chest/abdomen for large vessel involvement",
    "mri": "MRI/MRA of head and large vessels (vessel wall thickening)",
    "otherImagingTests": "Temporal artery biopsy (gold standard), temporal artery ultrasound (halo sign), fundoscopy",
    "notes": "Vision loss is an emergency - start high-dose steroids immediately without delaying for biopsy confirmation."
  },
  {
    "diagnosis": "Globe rupture",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Orbital X-ray if CT/MRI unavailable (low sensitivity)",
    "ctScan": "CT orbit, thin cut, no contrast (preferred imaging)",
    "mri": "Contraindicated if metallic foreign body suspected",
    "otherImagingTests": "Careful slit-lamp exam (avoid pressure), Seidel test, visual acuity; avoid tonometry",
    "notes": "Do NOT perform tonometry or apply pressure - shield the eye and obtain emergent ophthalmology consult."
  },
  {
    "diagnosis": "Horner syndrome",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Chest X-ray (apical lung mass - Pancoast tumor)",
    "ctScan": "CT chest/neck with contrast (mass, carotid dissection)",
    "mri": "MRI brain/neck/spinal cord to localize lesion along oculosympathetic pathway",
    "otherImagingTests": "Apraclonidine or cocaine eye drop testing (pharmacologic confirmation), CT/MR angiography for carotid dissection",
    "notes": "New painful Horner syndrome warrants urgent imaging to exclude carotid artery dissection."
  },
  {
    "diagnosis": "Infectious keratitis",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Orbital MRI if extension beyond the cornea suspected",
    "otherImagingTests": "Slit-lamp exam with fluorescein staining, corneal scraping for Gram stain/culture/KOH prep (gold standard), contact lens case culture if applicable",
    "notes": "Contact lens wearers are at high risk for Pseudomonas/Acanthamoeba; culture guides targeted therapy."
  },
  {
    "diagnosis": "Ocular foreign body",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Orbital X-ray (if metallic foreign body suspected and MRI contraindicated)",
    "ctScan": "CT orbit without contrast (localize radiopaque/intraocular foreign body)",
    "mri": "Contraindicated if metallic foreign body suspected",
    "otherImagingTests": "Slit-lamp examination with fluorescein staining (diagnostic), Seidel test (globe rupture assessment)",
    "notes": "MRI is contraindicated until metallic foreign body is excluded; slit-lamp exam with fluorescein is first-line."
  },
  {
    "diagnosis": "Open-angle glaucoma",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Tonometry (elevated intraocular pressure), slit-lamp exam, gonioscopy (assess angle), visual field testing, optical coherence tomography (optic nerve/retinal nerve fiber layer)",
    "notes": "Often asymptomatic until advanced peripheral vision loss occurs \u2014 'silent thief of sight'; regular screening is key for early detection."
  },
  {
    "diagnosis": "Orbital cellulitis",
    "category": "Ophthalmologic",
    "bloodTests": "CBC, blood cultures, CRP/ESR",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit/sinus with contrast (gold standard \u2014 distinguishes preseptal from postseptal, detects abscess)",
    "mri": "MRI orbit/brain with contrast (if intracranial extension suspected)",
    "otherImagingTests": "Visual acuity and extraocular movement assessment, slit-lamp exam",
    "notes": "Ophthalmoplegia, proptosis, and pain with eye movement distinguish orbital (postseptal) from preseptal cellulitis \u2014 a sight- and life-threatening emergency requiring urgent CT and IV antibiotics."
  },
  {
    "diagnosis": "Orbital tumor",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated (thyroid function if thyroid eye disease suspected)",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit with contrast (bony involvement)",
    "mri": "MRI orbit with contrast (preferred \u2014 soft tissue detail, optic nerve involvement)",
    "otherImagingTests": "Visual field testing, biopsy (definitive diagnosis)",
    "notes": "Progressive proptosis and visual changes warrant orbital imaging; MRI is preferred for soft tissue/optic nerve characterization."
  },
  {
    "diagnosis": "Posterior vitreous detachment",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Dilated fundoscopic exam with slit-lamp/indirect ophthalmoscopy, ocular ultrasound if view obscured by hemorrhage, OCT",
    "notes": "New floaters/flashes require urgent dilated exam to exclude retinal tear/detachment."
  },
  {
    "diagnosis": "Preseptal cellulitis",
    "category": "Ophthalmologic",
    "bloodTests": "CBC, blood cultures if systemically ill",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit with contrast to differentiate from orbital (postseptal) cellulitis",
    "mri": "MRI orbit if CT equivocal",
    "otherImagingTests": "Visual acuity, extraocular movement testing (to exclude orbital involvement)",
    "notes": "Distinguish from orbital cellulitis by absence of proptosis, pain with eye movement, or vision changes - orbital involvement is a surgical emergency."
  },
  {
    "diagnosis": "Retinal detachment",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit if trauma-related and globe rupture suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Dilated fundoscopic exam (gold standard), ocular ultrasound (B-scan) if view obscured, OCT",
    "notes": "Sudden flashes, floaters, and a curtain-like visual field defect are an ophthalmologic emergency requiring same-day evaluation."
  },
  {
    "diagnosis": "Retinitis pigmentosa",
    "category": "Ophthalmologic",
    "bloodTests": "Genetic testing (multiple gene panels - RHO, RPGR, etc.)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Electroretinogram (ERG, gold standard - diminished/absent response), visual field testing, fundus exam (bone-spicule pigmentation), OCT",
    "notes": "Progressive night blindness and peripheral vision loss; ERG confirms diagnosis before fundus changes are visible."
  },
  {
    "diagnosis": "Subconjunctival hemorrhage",
    "category": "Ophthalmologic",
    "bloodTests": "Coagulation panel (PT/INR, PTT) if recurrent or on anticoagulation, blood pressure check",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit if trauma with suspected globe rupture or orbital fracture",
    "mri": "Not typically indicated",
    "otherImagingTests": "Slit-lamp examination to exclude globe rupture",
    "notes": "Usually benign and self-limited; recurrent cases warrant coagulopathy or hypertension workup."
  },
  {
    "diagnosis": "Thyroid eye disease (Graves' ophthalmopathy)",
    "category": "Ophthalmologic",
    "bloodTests": "TSH, free T4, free T3, TSI (thyroid-stimulating immunoglobulin), TRAb (TSH receptor antibody)",
    "xray": "Not typically indicated",
    "ctScan": "CT orbits (assess extraocular muscle enlargement, optic nerve compression)",
    "mri": "MRI orbits if soft tissue detail needed",
    "otherImagingTests": "Visual field testing, exophthalmometry, slit-lamp examination",
    "notes": "Compressive optic neuropathy is a vision-threatening emergency requiring urgent orbital decompression evaluation."
  },
  {
    "diagnosis": "Traumatic hyphema",
    "category": "Ophthalmologic",
    "bloodTests": "Sickle cell screen (especially in at-risk populations, as sickling worsens outcomes), coagulation panel if bleeding diathesis suspected",
    "xray": "Not typically indicated",
    "ctScan": "CT orbit if globe rupture or orbital fracture suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Slit-lamp examination (grading of hyphema), intraocular pressure measurement, dilated fundus exam once safe",
    "notes": "Elevated intraocular pressure and rebleeding are key complications requiring close monitoring."
  },
  {
    "diagnosis": "Viral conjunctivitis",
    "category": "Ophthalmologic",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Slit-lamp examination, conjunctival PCR/viral culture in atypical or severe cases",
    "notes": "Highly contagious (often adenoviral); largely a clinical diagnosis, self-limited, supportive care is mainstay."
  },
  {
    "diagnosis": "Adrenal or gonadal tumor",
    "category": "Pediatric-specific",
    "bloodTests": "Sex hormone panel (testosterone, estradiol, DHEA-S), 17-OH progesterone, cortisol/ACTH, alpha-fetoprotein, beta-hCG",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis with contrast",
    "mri": "MRI abdomen/pelvis (preferred in children to limit radiation)",
    "otherImagingTests": "Abdominal/pelvic ultrasound (initial), bone age X-ray if precocious puberty",
    "notes": "Precocious puberty or virilization in a child warrants prompt hormonal and imaging workup for tumor."
  },
  {
    "diagnosis": "Autism spectrum disorder",
    "category": "Pediatric-specific",
    "bloodTests": "Genetic testing (chromosomal microarray, Fragile X), lead level, metabolic screen if regression",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain if regression, seizures, or dysmorphic features present",
    "otherImagingTests": "Audiometry (exclude hearing loss), standardized developmental/behavioral testing (ADOS)",
    "notes": "Clinical/behavioral diagnosis; genetic and audiologic evaluation help identify treatable comorbid/mimicking conditions."
  },
  {
    "diagnosis": "Bronchiolitis (RSV)",
    "category": "Pediatric-specific",
    "bloodTests": "RSV/viral respiratory PCR panel (nasopharyngeal swab)",
    "xray": "Chest X-ray only if diagnosis unclear or severe/atypical presentation",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry (assess hypoxia)",
    "notes": "Largely a clinical diagnosis in infants; chest X-ray not routinely needed and may lead to unnecessary antibiotic use."
  },
  {
    "diagnosis": "Central precocious puberty",
    "category": "Pediatric-specific",
    "bloodTests": "LH, FSH, GnRH stimulation test, estradiol/testosterone, TSH, IGF-1",
    "xray": "Bone age X-ray (left hand/wrist)",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain with pituitary protocol (rule out CNS lesion)",
    "otherImagingTests": "Pelvic ultrasound in girls (uterine/ovarian size)",
    "notes": "MRI brain mandatory in boys and in girls under age 6 to exclude CNS tumor."
  },
  {
    "diagnosis": "Cerebral palsy",
    "category": "Pediatric-specific",
    "bloodTests": "Metabolic/genetic workup if atypical presentation (ammonia, lactate, genetic panel)",
    "xray": "Hip X-ray (surveillance for subluxation)",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain (identifies periventricular leukomalacia, structural abnormalities)",
    "otherImagingTests": "Gait analysis, EEG if seizures present, hearing/vision screening",
    "notes": "Clinical diagnosis based on motor delay/abnormal tone; MRI helps identify etiology and prognosis."
  },
  {
    "diagnosis": "Genetic/metabolic syndrome (unspecified)",
    "category": "Pediatric-specific",
    "bloodTests": "Newborn metabolic screen, plasma amino acids, urine organic acids, ammonia, lactate, chromosomal microarray",
    "xray": "Skeletal survey if dysmorphic features",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain if neurodevelopmental concerns",
    "otherImagingTests": "Genetic testing (chromosomal microarray, whole exome sequencing), echocardiogram, ophthalmologic exam",
    "notes": "Multidisciplinary genetics referral is key; presentation varies widely by specific syndrome."
  },
  {
    "diagnosis": "Hirschsprung disease",
    "category": "Pediatric-specific",
    "bloodTests": "Not typically indicated",
    "xray": "Abdominal X-ray (dilated bowel loops, absence of rectal air)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Contrast enema (transition zone), rectal suction biopsy (gold standard - absent ganglion cells), anorectal manometry",
    "notes": "Rectal biopsy showing absent ganglion cells is gold standard; failure to pass meconium in 48 hours is a classic clue."
  },
  {
    "diagnosis": "Inadequate caloric intake",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, electrolytes, albumin/prealbumin, CRP, celiac panel, lead level",
    "xray": "Bone age X-ray if growth concern",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Growth chart review, detailed feeding/dietary history, stool studies if malabsorption suspected",
    "notes": "Plot on growth chart and assess feeding/psychosocial history before extensive lab workup."
  },
  {
    "diagnosis": "Intestinal atresia",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, electrolytes, blood gas, blood type and screen",
    "xray": "Abdominal X-ray (upright/supine) \u2014 'double bubble' sign in duodenal atresia",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Prenatal ultrasound, contrast upper GI study, abdominal ultrasound",
    "notes": "Prenatal polyhydramnios and postnatal bilious vomiting are classic clues; diagnosis often made antenatally by ultrasound."
  },
  {
    "diagnosis": "Intestinal malrotation with volvulus",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, lactate, electrolytes, blood gas, blood type and screen",
    "xray": "Abdominal X-ray (may show double bubble or nonspecific gas pattern)",
    "ctScan": "CT abdomen with contrast (if UGI unavailable/inconclusive)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Upper GI contrast series (gold standard, shows corkscrew sign/malposition of duodenojejunal junction), abdominal ultrasound with Doppler (whirlpool sign)",
    "notes": "Surgical emergency \u2014 bilious vomiting in an infant requires immediate upper GI series to rule out volvulus."
  },
  {
    "diagnosis": "Intussusception",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, electrolytes, blood gas, blood type and screen",
    "xray": "Abdominal X-ray (may show target sign or paucity of bowel gas)",
    "ctScan": "Not typically indicated (children \u2014 avoid radiation, ultrasound preferred)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Abdominal ultrasound (gold standard \u2014 target/donut sign), air or contrast enema (diagnostic and therapeutic)",
    "notes": "Classic triad of intermittent abdominal pain, vomiting, and 'currant jelly' stools; ultrasound is first-line, enema is therapeutic."
  },
  {
    "diagnosis": "Kawasaki disease",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, ESR, CRP, LFTs, albumin, urinalysis (sterile pyuria), BNP",
    "xray": "Chest X-ray",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Echocardiogram (baseline and follow-up to assess coronary artery aneurysms), EKG",
    "notes": "Clinical diagnosis (fever \u22655 days plus criteria); echocardiogram is essential to detect coronary artery aneurysms and guide IVIG timing."
  },
  {
    "diagnosis": "McCune-Albright syndrome",
    "category": "Pediatric-specific",
    "bloodTests": "Serum FSH/LH/estradiol (precocious puberty), GH/IGF-1, TSH/free T4, ACTH/cortisol, alkaline phosphatase, GNAS1 genetic testing",
    "xray": "Skeletal survey (polyostotic fibrous dysplasia \u2014 'ground glass' lesions)",
    "ctScan": "CT (craniofacial fibrous dysplasia evaluation)",
    "mri": "MRI (assess extent of fibrous dysplasia, pituitary evaluation)",
    "otherImagingTests": "Bone scan (extent of polyostotic involvement), pelvic ultrasound (ovarian cysts)",
    "notes": "Classic triad: polyostotic fibrous dysplasia, caf\u00e9-au-lait macules, precocious puberty (endocrinopathies)."
  },
  {
    "diagnosis": "Meningococcemia",
    "category": "Pediatric-specific",
    "bloodTests": "Blood cultures x2 (before antibiotics if possible), CBC, coagulation panel/DIC screen, CRP, procalcitonin, lactate, comprehensive metabolic panel",
    "xray": "Chest X-ray (if respiratory involvement)",
    "ctScan": "CT head (if altered mental status, before LP)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Lumbar puncture/CSF analysis and culture (if no contraindication), skin biopsy of petechial lesion for culture",
    "notes": "Life-threatening emergency \u2014 do NOT delay empiric antibiotics for imaging/LP; classic petechial/purpuric rash with rapid progression to shock (Waterhouse-Friderichsen syndrome)."
  },
  {
    "diagnosis": "Neonatal herpes simplex infection",
    "category": "Pediatric-specific",
    "bloodTests": "HSV PCR (blood, CSF, surface swabs), LFTs, CBC, coagulation panel",
    "xray": "Chest X-ray (if pneumonitis)",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain (if CNS involvement \u2014 encephalitis)",
    "otherImagingTests": "Lumbar puncture/CSF HSV PCR, skin/mucosal lesion swab for HSV PCR/culture, EEG (if seizures)",
    "notes": "Can present as skin-eye-mouth, CNS, or disseminated disease; empiric acyclovir should be started while awaiting confirmatory testing given high mortality of disseminated/CNS disease."
  },
  {
    "diagnosis": "Neonatal meningitis",
    "category": "Pediatric-specific",
    "bloodTests": "Blood cultures x2, CBC, CRP, procalcitonin, blood glucose",
    "xray": "Not typically indicated",
    "ctScan": "CT head (rarely needed prior to LP in neonates)",
    "mri": "MRI brain (if complications suspected \u2014 abscess, ventriculitis)",
    "otherImagingTests": "Lumbar puncture/CSF analysis (cell count, glucose, protein, culture, PCR) \u2014 diagnostic gold standard",
    "notes": "Nonspecific presentation (fever, lethargy, poor feeding) in neonates mandates low threshold for LP; empiric antibiotics should not be delayed."
  },
  {
    "diagnosis": "Neonatal sepsis",
    "category": "Pediatric-specific",
    "bloodTests": "Blood cultures x2, CBC with differential, CRP, procalcitonin, blood glucose, lactate",
    "xray": "Chest X-ray (if respiratory distress)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Lumbar puncture/CSF analysis, urine culture (catheterized specimen)",
    "notes": "Nonspecific presentation requires a full septic workup; empiric broad-spectrum antibiotics should be started promptly given rapid deterioration risk."
  },
  {
    "diagnosis": "Neonatal urinary tract infection",
    "category": "Pediatric-specific",
    "bloodTests": "Blood cultures, CBC, CRP (if systemically unwell)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Catheterized/suprapubic urinalysis and culture (gold standard, bag specimens unreliable), renal/bladder ultrasound, voiding cystourethrogram (if recurrent, evaluate VUR)",
    "notes": "Diagnosis requires catheterized or suprapubic urine specimen; renal ultrasound is recommended after first febrile UTI to exclude structural anomaly."
  },
  {
    "diagnosis": "Non-accidental trauma (child abuse)",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, coagulation panel (exclude bleeding disorder), LFTs/lipase (occult abdominal trauma), comprehensive metabolic panel",
    "xray": "Skeletal survey (detect occult/healing fractures of varying ages)",
    "ctScan": "CT head (if head trauma suspected), CT abdomen/pelvis (if abdominal trauma suspected)",
    "mri": "MRI brain (better characterizes subdural hematomas/shear injury, especially in subacute presentations)",
    "otherImagingTests": "Dilated fundoscopic exam (retinal hemorrhages \u2014 abusive head trauma), photographic documentation of injuries",
    "notes": "Fractures of varying ages, retinal hemorrhages, and injury inconsistent with developmental stage/history are red flags requiring mandatory reporting."
  },
  {
    "diagnosis": "Primary nocturnal enuresis",
    "category": "Pediatric-specific",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI spine if occult spinal dysraphism suspected (sacral dimple, neuro findings)",
    "otherImagingTests": "Urinalysis (exclude UTI/diabetes/proteinuria), renal/bladder ultrasound if secondary or refractory",
    "notes": "Common and usually self-resolving; workup is reserved for daytime symptoms, secondary enuresis, or neuro/urologic red flags."
  },
  {
    "diagnosis": "Pyloric stenosis",
    "category": "Pediatric-specific",
    "bloodTests": "Electrolytes (hypochloremic, hypokalemic metabolic alkalosis)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Abdominal ultrasound (test of choice - pyloric muscle thickness >3-4mm, length >15-17mm), palpable 'olive' mass on exam",
    "notes": "Classic presentation: projectile non-bilious vomiting in a 2-8 week old infant; ultrasound is diagnostic."
  },
  {
    "diagnosis": "Rett syndrome",
    "category": "Pediatric-specific",
    "bloodTests": "Genetic testing for MECP2 mutation",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain if atypical presentation to exclude other causes",
    "otherImagingTests": "EEG (may show epileptiform activity), developmental assessment",
    "notes": "Regression after normal early development in a girl, with loss of purposeful hand use and stereotypic hand-wringing, prompts MECP2 testing."
  },
  {
    "diagnosis": "Scarlet fever",
    "category": "Pediatric-specific",
    "bloodTests": "Rapid strep antigen test, throat culture, ASO titer if complications suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Sandpaper rash with strawberry tongue following streptococcal pharyngitis; treat promptly to prevent rheumatic fever."
  },
  {
    "diagnosis": "Toxic shock syndrome",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, blood cultures x2, CMP, CPK, coagulation panel, LFTs",
    "xray": "Chest X-ray if respiratory involvement",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Wound/vaginal cultures, urinalysis",
    "notes": "Clinical diagnosis based on CDC criteria (fever, rash, hypotension, multi-organ involvement); source control (removing tampon/packing) is critical."
  },
  {
    "diagnosis": "Transient synovitis",
    "category": "Pediatric-specific",
    "bloodTests": "CBC, ESR, CRP (used in Kocher criteria to differentiate from septic arthritis)",
    "xray": "Hip X-ray to exclude fracture/other pathology",
    "ctScan": "Not typically indicated",
    "mri": "MRI if diagnosis remains unclear after ultrasound and labs",
    "otherImagingTests": "Hip ultrasound (detects effusion), joint aspiration if septic arthritis cannot be excluded",
    "notes": "Kocher criteria (fever, non-weight bearing, ESR, WBC) help differentiate from septic arthritis, which requires urgent aspiration."
  },
  {
    "diagnosis": "Acute kidney injury",
    "category": "Post-surgical/wound complications",
    "bloodTests": "BMP (creatinine, BUN), urinalysis with microscopy, urine electrolytes/FENa, CK (if rhabdomyolysis), CBC",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis without contrast if obstruction suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Renal ultrasound (assess for obstruction/hydronephrosis)",
    "notes": "Renal ultrasound rules out obstructive causes; avoid nephrotoxic contrast when possible."
  },
  {
    "diagnosis": "Anastomotic leak",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC, CRP, lactate, blood cultures",
    "xray": "Abdominal X-ray (free air)",
    "ctScan": "CT abdomen/pelvis with oral/IV contrast (identify leak site)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Contrast enema/fluoroscopic study (water-soluble contrast) if suspected colorectal anastomosis leak",
    "notes": "Rising CRP/tachycardia post-op day 5-7 is a classic red flag prompting CT with contrast."
  },
  {
    "diagnosis": "Atelectasis",
    "category": "Post-surgical/wound complications",
    "bloodTests": "ABG if hypoxic",
    "xray": "Chest X-ray (volume loss, mediastinal shift)",
    "ctScan": "CT chest if X-ray equivocal or mass suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry",
    "notes": "Common postoperative complication; incentive spirometry and ambulation are key preventive/treatment measures."
  },
  {
    "diagnosis": "Bile duct injury/leak",
    "category": "Post-surgical/wound complications",
    "bloodTests": "LFTs (elevated bilirubin/alkaline phosphatase), CBC, CRP",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen with contrast",
    "mri": "MRCP (delineates biliary anatomy and leak site)",
    "otherImagingTests": "HIDA scan (confirms bile leak), ERCP (diagnostic and therapeutic - stenting)",
    "notes": "Post-cholecystectomy bile leak; HIDA scan or ERCP confirms and often allows therapeutic stent placement."
  },
  {
    "diagnosis": "Chronic post-surgical neuropathic pain",
    "category": "Post-surgical/wound complications",
    "bloodTests": "Not typically indicated",
    "xray": "X-ray of surgical site if hardware/structural issue suspected",
    "ctScan": "CT if structural cause suspected",
    "mri": "MRI of affected region (nerve entrapment, neuroma)",
    "otherImagingTests": "Nerve conduction studies/EMG, quantitative sensory testing, diagnostic nerve block",
    "notes": "Diagnosis largely clinical; nerve block response can help confirm neuropathic source."
  },
  {
    "diagnosis": "Enterocutaneous fistula",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC, CRP, albumin/prealbumin (nutritional status), electrolytes",
    "xray": "Fistulogram (contrast study of tract)",
    "ctScan": "CT abdomen/pelvis with contrast (identify tract, abscess, source)",
    "mri": "MRI if complex pelvic fistula (Crohn's-related)",
    "otherImagingTests": "Oral/rectal contrast studies, wound tract exploration",
    "notes": "CT fistulogram characterizes anatomy; nutritional optimization is critical before any surgical repair."
  },
  {
    "diagnosis": "Fascial dehiscence/evisceration",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC, CRP, blood cultures if infected, lactate",
    "xray": "Abdominal X-ray (free air, bowel gas pattern)",
    "ctScan": "CT abdomen/pelvis with contrast if diagnosis unclear",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bedside wound exploration/inspection",
    "notes": "Surgical emergency especially with visible bowel/omentum; cover with saline gauze and return to OR emergently."
  },
  {
    "diagnosis": "Gas gangrene",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC, CRP, CK, lactate, blood cultures x2, coagulation panel, electrolytes",
    "xray": "Plain X-ray of affected area (soft tissue gas)",
    "ctScan": "CT of affected area (soft tissue gas, fascial planes)",
    "mri": "MRI if diagnosis unclear and patient stable",
    "otherImagingTests": "Wound Gram stain and culture, surgical exploration (most definitive)",
    "notes": "Surgical emergency requiring immediate debridement and antibiotics; crepitus and pain out of proportion are red flags."
  },
  {
    "diagnosis": "Incisional hernia",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC if strangulation/incarceration suspected, lactate",
    "xray": "Abdominal X-ray (obstruction pattern if incarcerated)",
    "ctScan": "CT abdomen/pelvis with contrast (best for diagnosis, assess strangulation)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Physical exam (reducibility, cough impulse), bedside ultrasound",
    "notes": "CT best assesses for incarceration/strangulation, which constitutes a surgical emergency."
  },
  {
    "diagnosis": "Necrotizing fasciitis",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC, CRP, CPK, lactate, blood cultures, LRINEC score components (CRP, WBC, hemoglobin, sodium, creatinine, glucose)",
    "xray": "X-ray of affected area (may show gas in soft tissue)",
    "ctScan": "CT with contrast (assess fascial planes, gas tracking) \u2014 do not delay surgery for imaging",
    "mri": "MRI (if time permits, superior soft tissue detail but should not delay surgical debridement)",
    "otherImagingTests": "Surgical exploration (gold standard \u2014 'finger test'), Gram stain and culture of wound",
    "notes": "Surgical emergency \u2014 clinical suspicion (pain out of proportion, crepitus, rapidly spreading erythema) should prompt emergent surgical exploration rather than awaiting imaging."
  },
  {
    "diagnosis": "Postoperative hemorrhage",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC (serial hemoglobin/hematocrit), coagulation panel, type and crossmatch, lactate",
    "xray": "Not typically indicated",
    "ctScan": "CT angiography if source localization needed and patient stable",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bedside ultrasound (FAST) if intra-abdominal bleeding suspected, wound exploration",
    "notes": "Hemodynamic instability mandates return to OR without waiting for imaging."
  },
  {
    "diagnosis": "Postoperative ileus",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CMP (electrolytes), CBC",
    "xray": "Abdominal X-ray (dilated bowel loops, air-fluid levels)",
    "ctScan": "CT abdomen/pelvis with contrast if mechanical obstruction cannot be excluded",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Differentiate from mechanical bowel obstruction; CT is more definitive when clinical picture is unclear."
  },
  {
    "diagnosis": "Postoperative/hospital-acquired pneumonia",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC, blood cultures x2, sputum culture/Gram stain, procalcitonin",
    "xray": "Chest X-ray (initial test of choice)",
    "ctScan": "CT chest if X-ray equivocal or complications suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Cover for resistant organisms empirically given hospital-acquired setting."
  },
  {
    "diagnosis": "Seroma",
    "category": "Post-surgical/wound complications",
    "bloodTests": "Not typically indicated (CBC/CRP if infection suspected)",
    "xray": "Not typically indicated",
    "ctScan": "CT if deep/complex collection needs characterization",
    "mri": "Not typically indicated",
    "otherImagingTests": "Ultrasound of surgical site (confirms fluid collection, guides aspiration)",
    "notes": "Distinguish from abscess/hematoma clinically and by aspirate appearance; most resolve with observation or aspiration."
  },
  {
    "diagnosis": "Surgical site infection",
    "category": "Post-surgical/wound complications",
    "bloodTests": "CBC with differential, CRP, ESR, wound culture, blood cultures if systemic signs",
    "xray": "Not typically indicated",
    "ctScan": "CT of surgical site with contrast if deep space infection or abscess suspected",
    "mri": "MRI if suspected osteomyelitis or deep soft tissue involvement",
    "otherImagingTests": "Wound ultrasound to assess for fluid collection/abscess",
    "notes": "Superficial infections are clinical diagnoses; deep or organ-space infections require imaging to evaluate for abscess."
  },
  {
    "diagnosis": "Ureteral obstruction",
    "category": "Post-surgical/wound complications",
    "bloodTests": "BUN/creatinine, electrolytes, urinalysis, CBC if infection suspected",
    "xray": "KUB X-ray (may show radiopaque stone)",
    "ctScan": "CT abdomen/pelvis without contrast (gold standard for stone/obstruction)",
    "mri": "MRI urography if contrast/radiation contraindicated (e.g., pregnancy)",
    "otherImagingTests": "Renal ultrasound (first-line, especially in pregnancy, shows hydronephrosis)",
    "notes": "Obstruction with concurrent infection (obstructive pyelonephritis) is a urologic emergency requiring urgent decompression."
  },
  {
    "diagnosis": "Urinary retention",
    "category": "Post-surgical/wound complications",
    "bloodTests": "BUN/creatinine, urinalysis, PSA (if BPH-related, deferred until acute episode resolved)",
    "xray": "Not typically indicated",
    "ctScan": "CT abdomen/pelvis if obstructing mass or stone suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Bladder ultrasound (post-void residual volume), renal ultrasound if concern for hydronephrosis/obstructive uropathy",
    "notes": "Bladder ultrasound confirms retention and guides urgency of catheterization; distinguish acute from chronic retention."
  },
  {
    "diagnosis": "Acute psychosocial crisis",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "Toxicology screen, alcohol level, BMP, TSH (to exclude organic causes)",
    "xray": "Not typically indicated",
    "ctScan": "CT head only if new focal neurologic findings or trauma",
    "mri": "Not typically indicated",
    "otherImagingTests": "None routinely",
    "notes": "Suicide/self-harm risk assessment is the priority; rule out organic/medical causes of acute behavioral change."
  },
  {
    "diagnosis": "Anorexia nervosa",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "CBC, electrolytes (hypokalemia), phosphate/magnesium, glucose, LFTs, TSH, EKG-relevant electrolytes, amylase",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (bradycardia/QT prolongation), DEXA scan (bone density if chronic amenorrhea)",
    "notes": "Refeeding syndrome risk (hypophosphatemia) is a critical red flag when initiating nutrition."
  },
  {
    "diagnosis": "Anxiety disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, CBC, glucose, urine toxicology (exclude organic mimics: hyperthyroidism, hypoglycemia, stimulant use)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG if palpitations/chest pain to exclude cardiac cause",
    "notes": "Clinical diagnosis; exclude thyrotoxicosis, pheochromocytoma, and cardiac/pulmonary causes before attributing symptoms to anxiety."
  },
  {
    "diagnosis": "Attention-deficit/hyperactivity disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, lead level (children), CBC (baseline before stimulant therapy)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG before starting stimulant medication if cardiac history/risk factors present",
    "notes": "Clinical diagnosis based on standardized behavioral criteria (DSM-5); imaging/labs mainly exclude mimics and screen before treatment."
  },
  {
    "diagnosis": "Bipolar disorder, manic episode",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, urine toxicology, CBC, BMP, LFTs, lithium level (if on treatment)",
    "xray": "Not typically indicated",
    "ctScan": "CT head if new-onset psychosis/mania with atypical features or first episode over age 40",
    "mri": "MRI brain if focal neurologic signs or atypical presentation",
    "otherImagingTests": "None routinely",
    "notes": "Clinical diagnosis; labs mainly exclude substance-induced or organic (thyroid) causes of mania."
  },
  {
    "diagnosis": "Borderline personality disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "Urine toxicology, TSH (exclude organic mimics)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "None routinely; structured clinical interview/psychological assessment",
    "notes": "Clinical diagnosis based on pattern of instability in relationships, self-image, and affect; high self-harm risk requires ongoing safety assessment."
  },
  {
    "diagnosis": "Bulimia nervosa",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "Electrolytes (hypokalemia, metabolic alkalosis from vomiting), amylase (elevated with purging), magnesium, glucose",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (QT prolongation from electrolyte abnormalities), dental exam (enamel erosion)",
    "notes": "Hypokalemia from recurrent vomiting is a red flag for cardiac arrhythmia risk."
  },
  {
    "diagnosis": "Dissociative disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "Toxicology screen, TSH, glucose (rule out organic causes)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "MRI brain if organic cause (seizure, structural lesion) suspected",
    "otherImagingTests": "EEG if seizure/temporal lobe epilepsy in differential, structured clinical interview (SCID-D)",
    "notes": "Diagnosis of exclusion after ruling out organic/neurologic and substance-related causes."
  },
  {
    "diagnosis": "Generalized anxiety disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, CBC, glucose, urine toxicology if substance use suspected",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Validated screening tool (GAD-7), EKG if palpitations/cardiac symptoms present",
    "notes": "Diagnosis of exclusion for organic causes (thyroid, cardiac, substance-induced) plus clinical criteria."
  },
  {
    "diagnosis": "Major depressive disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, CBC, comprehensive metabolic panel, vitamin B12/folate, vitamin D (exclude organic causes)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated (unless atypical features/focal neuro signs)",
    "otherImagingTests": "Standardized screening tools (PHQ-9), suicide risk assessment",
    "notes": "Clinical diagnosis based on DSM-5 criteria; always screen for suicidal ideation and rule out organic/medication-induced causes."
  },
  {
    "diagnosis": "Mild cognitive impairment",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "CBC, TSH, vitamin B12, folate, comprehensive metabolic panel, HIV/syphilis serology (if risk factors)",
    "xray": "Not typically indicated",
    "ctScan": "CT head (exclude structural causes)",
    "mri": "MRI brain (assess atrophy, vascular changes, exclude other pathology)",
    "otherImagingTests": "Neuropsychological testing (MoCA, MMSE), amyloid PET (research/select cases)",
    "notes": "Distinguished from dementia by preserved functional independence; annual monitoring is recommended as it can progress to dementia."
  },
  {
    "diagnosis": "Obsessive-compulsive disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, CBC (exclude organic causes if atypical)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Standardized screening tools (Y-BOCS)",
    "notes": "Clinical diagnosis based on DSM-5 criteria; consider PANDAS in abrupt-onset pediatric cases following streptococcal infection."
  },
  {
    "diagnosis": "Panic disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, CBC, glucose, troponin/D-dimer if cardiac/PE mimics need exclusion",
    "xray": "Chest X-ray if pulmonary cause suspected",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG to exclude arrhythmia/cardiac cause",
    "notes": "Diagnosis of exclusion; rule out thyroid, cardiac, and pulmonary mimics before attributing to panic disorder."
  },
  {
    "diagnosis": "Post-traumatic stress disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Standardized screening tools (PCL-5, CAPS-5)",
    "notes": "Clinical diagnosis per DSM-5 criteria requiring trauma exposure and characteristic symptom clusters for >1 month."
  },
  {
    "diagnosis": "Postpartum depression",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH (exclude postpartum thyroiditis), CBC",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Edinburgh Postnatal Depression Scale screening",
    "notes": "Screen all postpartum women; distinguish from transient 'baby blues' by duration/severity, and urgently exclude psychosis/suicidality."
  },
  {
    "diagnosis": "Postpartum psychosis",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, CBC, CMP, toxicology screen, calcium (exclude organic causes)",
    "xray": "Not typically indicated",
    "ctScan": "CT/MRI brain if focal neuro findings or atypical presentation",
    "mri": "MRI brain if organic cause suspected",
    "otherImagingTests": "Psychiatric evaluation",
    "notes": "Psychiatric emergency with risk of infanticide/suicide - requires immediate inpatient psychiatric admission."
  },
  {
    "diagnosis": "Pseudodementia (depression-related cognitive impairment)",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "TSH, B12, folate, CBC, CMP (exclude organic causes of cognitive decline)",
    "xray": "Not typically indicated",
    "ctScan": "CT head if structural cause needs exclusion",
    "mri": "MRI brain to exclude neurodegenerative/structural disease",
    "otherImagingTests": "Formal neuropsychiatric testing, Geriatric Depression Scale, MMSE/MoCA",
    "notes": "Depressed patients often report cognitive complaints out of proportion to objective deficits; treat depression and reassess."
  },
  {
    "diagnosis": "Schizophrenia",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "CBC, CMP, TSH, urine toxicology, B12/folate (exclude organic/substance causes)",
    "xray": "Not typically indicated",
    "ctScan": "CT/MRI brain if first-episode psychosis or atypical features to exclude organic cause",
    "mri": "MRI brain for first-episode psychosis workup",
    "otherImagingTests": "Not typically indicated",
    "notes": "Clinical diagnosis per DSM-5 requiring symptoms >6 months; organic causes must be excluded in first-episode psychosis."
  },
  {
    "diagnosis": "Somatic symptom disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "CBC, CMP, TSH \u2014 targeted to exclude organic disease based on presenting symptoms",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Structured psychiatric interview, validated screening tools (PHQ-15, SSD-12)",
    "notes": "Diagnosis of exclusion requiring judicious workup to rule out organic disease without excessive testing."
  },
  {
    "diagnosis": "Substance use disorder",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "Urine drug screen, blood alcohol level, LFTs, CBC",
    "xray": "Not typically indicated",
    "ctScan": "CT head if altered mental status or trauma",
    "mri": "Not typically indicated",
    "otherImagingTests": "Structured clinical interview using DSM-5 criteria, validated screening tools (AUDIT, DAST-10)",
    "notes": "Diagnosis is clinical per DSM-5 criteria; toxicology screening supports but does not replace clinical assessment."
  },
  {
    "diagnosis": "Substance-induced psychosis",
    "category": "Psychiatric/Mental Health",
    "bloodTests": "Urine drug screen, blood alcohol level, CBC, electrolytes, TSH",
    "xray": "Not typically indicated",
    "ctScan": "CT head if focal neuro findings or trauma to exclude organic cause",
    "mri": "Not typically indicated",
    "otherImagingTests": "Structured psychiatric interview, collateral history for temporal relationship to substance use",
    "notes": "Distinguishing from primary psychotic disorder requires temporal correlation with substance use and resolution with abstinence."
  },
  {
    "diagnosis": "ACE inhibitor-induced cough",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated",
    "xray": "Chest X-ray to exclude other causes if cough persistent",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "None; diagnosis by resolution after drug discontinuation",
    "notes": "Clinical diagnosis of exclusion; cough resolves within days to weeks of stopping ACE inhibitor."
  },
  {
    "diagnosis": "Acute bronchitis",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated",
    "xray": "Chest X-ray only if pneumonia suspected (fever, tachypnea, focal findings)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "None routinely",
    "notes": "Clinical diagnosis; chest X-ray helps exclude pneumonia, not routinely needed."
  },
  {
    "diagnosis": "Acute pulmonary edema",
    "category": "Respiratory",
    "bloodTests": "BNP/NT-proBNP, troponin, BMP, ABG, CBC",
    "xray": "Chest X-ray (Kerley B lines, cephalization, bat-wing infiltrates)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG, echocardiogram (assess ejection fraction/valvular disease), lung ultrasound (B-lines)",
    "notes": "Chest X-ray and BNP support diagnosis; echocardiogram identifies underlying cardiac etiology."
  },
  {
    "diagnosis": "Asthma",
    "category": "Respiratory",
    "bloodTests": "Eosinophil count, total IgE, allergen-specific IgE",
    "xray": "Chest X-ray (exclude other causes, usually normal in asthma)",
    "ctScan": "CT chest if atypical/refractory presentation",
    "mri": "Not typically indicated",
    "otherImagingTests": "Spirometry with bronchodilator response (diagnostic - reversible obstruction), peak flow monitoring, methacholine challenge",
    "notes": "Spirometry showing reversible airflow obstruction (FEV1 improvement >12%) confirms diagnosis."
  },
  {
    "diagnosis": "Bronchiectasis",
    "category": "Respiratory",
    "bloodTests": "Sputum culture and sensitivity, CBC, immunoglobulin levels, alpha-1 antitrypsin, sweat chloride test (cystic fibrosis), ANCA/RF if autoimmune cause suspected",
    "xray": "Chest X-ray (tram-track/ring shadows)",
    "ctScan": "High-resolution CT chest (gold standard)",
    "mri": "Not typically indicated",
    "otherImagingTests": "PFTs/spirometry (obstructive pattern)",
    "notes": "High-resolution CT chest is gold standard for diagnosis, showing bronchial dilation and wall thickening."
  },
  {
    "diagnosis": "COPD (chronic obstructive pulmonary disease)",
    "category": "Respiratory",
    "bloodTests": "ABG, CBC, alpha-1 antitrypsin level, BNP (if cardiac overlap suspected)",
    "xray": "Chest X-ray (hyperinflation, flattened diaphragms, bullae)",
    "ctScan": "CT chest (high-resolution, for emphysema/bullae characterization or lung cancer screening)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Spirometry with post-bronchodilator response (gold standard), DLCO, pulse oximetry, echocardiogram if cor pulmonale suspected",
    "notes": "Spirometry showing FEV1/FVC <0.70 post-bronchodilator is diagnostic."
  },
  {
    "diagnosis": "Chronic bronchitis",
    "category": "Respiratory",
    "bloodTests": "CBC, alpha-1 antitrypsin (if young/nonsmoker), sputum culture if exacerbation",
    "xray": "Chest X-ray (baseline, exclude other causes)",
    "ctScan": "CT chest if malignancy or bronchiectasis suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Spirometry (obstructive pattern)",
    "notes": "Clinical diagnosis: productive cough >3 months in 2 consecutive years."
  },
  {
    "diagnosis": "Community-acquired pneumonia",
    "category": "Respiratory",
    "bloodTests": "CBC, CRP, procalcitonin, blood cultures (if severe/hospitalized), sputum culture, urinary Legionella/pneumococcal antigen",
    "xray": "Chest X-ray (gold standard for diagnosis - infiltrate)",
    "ctScan": "CT chest if X-ray inconclusive or complications suspected",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry, blood gas if respiratory distress",
    "notes": "CURB-65 or PSI score guides severity and disposition."
  },
  {
    "diagnosis": "Croup (laryngotracheobronchitis)",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated (clinical diagnosis)",
    "xray": "Neck X-ray AP view (steeple sign, if diagnosis uncertain)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry, direct laryngoscopy if atypical/severe",
    "notes": "Clinical diagnosis based on barking cough and stridor; imaging rarely needed and steeple sign is not sensitive."
  },
  {
    "diagnosis": "Cystic fibrosis",
    "category": "Respiratory",
    "bloodTests": "Newborn screening (immunoreactive trypsinogen), genetic testing (CFTR mutation panel)",
    "xray": "Chest X-ray (bronchiectasis, hyperinflation)",
    "ctScan": "CT chest (bronchiectasis assessment)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Sweat chloride test (gold standard), spirometry, sputum culture (Pseudomonas surveillance), fecal elastase (pancreatic insufficiency)",
    "notes": "Sweat chloride test >60 mmol/L confirms diagnosis; genetic testing supports and identifies mutation-specific therapy eligibility."
  },
  {
    "diagnosis": "Diaphragmatic paralysis",
    "category": "Respiratory",
    "bloodTests": "CK, ANA/inflammatory markers if myopathic cause suspected",
    "xray": "Chest X-ray (elevated hemidiaphragm)",
    "ctScan": "CT chest (mass/phrenic nerve compression)",
    "mri": "MRI cervical spine if phrenic nerve root cause suspected",
    "otherImagingTests": "Fluoroscopic sniff test (paradoxical diaphragm movement), pulmonary function tests (supine vs upright), phrenic nerve conduction study",
    "notes": "Sniff test under fluoroscopy demonstrates paradoxical upward movement of paralyzed hemidiaphragm."
  },
  {
    "diagnosis": "Foreign body aspiration/upper airway obstruction",
    "category": "Respiratory",
    "bloodTests": "ABG if respiratory compromise",
    "xray": "Chest X-ray (inspiratory/expiratory or lateral decubitus), soft tissue neck X-ray",
    "ctScan": "CT chest (low-dose) if diagnosis uncertain and patient stable",
    "mri": "Not typically indicated",
    "otherImagingTests": "Rigid or flexible bronchoscopy (diagnostic and therapeutic gold standard), pulse oximetry",
    "notes": "Complete airway obstruction is immediately life-threatening; bronchoscopy is both diagnostic and therapeutic."
  },
  {
    "diagnosis": "Interstitial lung disease",
    "category": "Respiratory",
    "bloodTests": "ANA, RF, anti-CCP, myositis panel, ANCA, precipitin panel (hypersensitivity pneumonitis), ACE level",
    "xray": "Chest X-ray (reticular pattern)",
    "ctScan": "High-resolution CT chest (gold standard - ground-glass, honeycombing, reticulation patterns)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulmonary function tests (restrictive pattern, reduced DLCO), bronchoscopy with bronchoalveolar lavage/biopsy, 6-minute walk test, surgical lung biopsy if unclear",
    "notes": "HRCT chest is the gold standard imaging test; radiographic pattern guides diagnosis and prognosis."
  },
  {
    "diagnosis": "Laryngitis",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Laryngoscopy if symptoms persist beyond 2-3 weeks or red flags present",
    "notes": "Usually self-limited viral illness; persistent hoarseness beyond 2-3 weeks requires laryngoscopy to exclude malignancy."
  },
  {
    "diagnosis": "Obstructive sleep apnea",
    "category": "Respiratory",
    "bloodTests": "TSH (exclude hypothyroidism), CBC (secondary polycythemia), HbA1c/lipid panel (metabolic syndrome screening)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Polysomnography (gold standard, apnea-hypopnea index), home sleep apnea testing, ENT exam (assess airway anatomy)",
    "notes": "Polysomnography is the diagnostic gold standard; untreated OSA increases cardiovascular and metabolic risk."
  },
  {
    "diagnosis": "Post-infectious cough",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated",
    "xray": "Chest X-ray if cough >3-4 weeks or red flags to exclude alternative cause",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "PFTs if persistent to assess for reactive airway component",
    "notes": "Self-limited, typically resolving within 8 weeks; imaging reserved for atypical or prolonged courses."
  },
  {
    "diagnosis": "Pulmonary arteriovenous malformation",
    "category": "Respiratory",
    "bloodTests": "Pulse oximetry/ABG (hypoxemia, orthodeoxia), hereditary hemorrhagic telangiectasia (HHT) genetic testing if suspected",
    "xray": "Chest X-ray (may show rounded opacity)",
    "ctScan": "CT chest with contrast (test of choice, defines feeding vessel)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Contrast (bubble) echocardiogram for screening/right-to-left shunt, pulmonary angiography for embolization planning",
    "notes": "Associated with HHT; risk of paradoxical embolism and stroke - screen family members if HHT confirmed."
  },
  {
    "diagnosis": "Pulmonary hypertension",
    "category": "Respiratory",
    "bloodTests": "BNP/NT-proBNP, autoimmune panel (ANA, RF) if connective tissue disease suspected, HIV test, LFTs",
    "xray": "Chest X-ray (enlarged pulmonary arteries, RV enlargement)",
    "ctScan": "CT chest (high-resolution) to evaluate for underlying lung disease; CT pulmonary angiography to exclude chronic thromboembolic disease",
    "mri": "Cardiac MRI to assess RV function",
    "otherImagingTests": "Echocardiogram (screening test), right heart catheterization (gold standard for diagnosis/hemodynamics), V/Q scan, PFTs, 6-minute walk test",
    "notes": "Right heart catheterization is required for definitive diagnosis and hemodynamic classification."
  },
  {
    "diagnosis": "Recurrent laryngeal nerve palsy (mediastinal/lung mass)",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated",
    "xray": "Chest X-ray to screen for mediastinal/lung mass",
    "ctScan": "CT chest with contrast (evaluate mediastinum along nerve course)",
    "mri": "MRI neck/chest if CT equivocal",
    "otherImagingTests": "Laryngoscopy (direct visualization of vocal cord paralysis)",
    "notes": "Unilateral vocal cord palsy with hoarseness mandates imaging of the entire nerve course from skull base to aortopulmonary window to exclude malignancy."
  },
  {
    "diagnosis": "Vocal cord dysfunction",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated",
    "xray": "Chest X-ray to exclude other causes",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Laryngoscopy (gold standard, shows paradoxical vocal cord adduction during inspiration), pulmonary function tests with flow-volume loop (truncated inspiratory loop)",
    "notes": "Often misdiagnosed as refractory asthma; laryngoscopy during symptomatic episode confirms paradoxical cord movement."
  },
  {
    "diagnosis": "Vocal cord nodules",
    "category": "Respiratory",
    "bloodTests": "Not typically indicated",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Laryngoscopy/videostroboscopy (gold standard, bilateral symmetric nodules)",
    "notes": "Associated with vocal overuse/abuse; voice therapy is first-line before considering surgery."
  },
  {
    "diagnosis": "Acetaminophen (paracetamol) overdose",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Serum acetaminophen level (4h post-ingestion, plot on Rumack-Matthew nomogram), LFTs, INR/PT, renal function, ABG/lactate, salicylate level, pregnancy test",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "None routinely; serial LFT/INR monitoring",
    "notes": "N-acetylcysteine should be started based on nomogram or history without waiting for confirmatory level if timing uncertain."
  },
  {
    "diagnosis": "Acute alcohol intoxication",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Serum ethanol level, glucose, electrolytes, osmolal gap, acetaminophen/salicylate levels, ketones",
    "xray": "Not typically indicated",
    "ctScan": "CT head if trauma or altered mental status out of proportion to level",
    "mri": "Not typically indicated",
    "otherImagingTests": "None routinely",
    "notes": "Hypoglycemia is a key treatable complication; consider co-ingestion and trauma workup."
  },
  {
    "diagnosis": "Alcohol withdrawal syndrome",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Electrolytes (Mg, phosphate, K), glucose, LFTs, ethanol level, thiamine level (clinical), CIWA-Ar scoring",
    "xray": "Not typically indicated",
    "ctScan": "CT head if seizure or focal deficits/trauma",
    "mri": "Not typically indicated",
    "otherImagingTests": "None routinely",
    "notes": "Delirium tremens is life-threatening; monitor for seizures and give thiamine before glucose to prevent Wernicke's."
  },
  {
    "diagnosis": "Anticholinergic toxicity",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Acetaminophen/salicylate levels, BMP, CK (if agitation/rigidity), urine toxicology",
    "xray": "Not typically indicated",
    "ctScan": "CT head if altered mental status with trauma/atypical features",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (QRS/QTc prolongation from co-ingestants)",
    "notes": "\"Mad as a hatter, blind as a bat, dry as a bone\" toxidrome; distinguish from sympathomimetic toxicity by dry skin/absent diaphoresis."
  },
  {
    "diagnosis": "Arsenic poisoning",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "24-hour urine arsenic level, whole blood arsenic, CBC, LFTs, renal function",
    "xray": "Abdominal X-ray (radiopaque material if acute ingestion)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (QT prolongation), nerve conduction studies (chronic peripheral neuropathy)",
    "notes": "24-hour urine arsenic is diagnostic gold standard; chelation therapy for confirmed toxic exposure."
  },
  {
    "diagnosis": "Benzodiazepine overdose",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Urine toxicology screen, acetaminophen/salicylate levels (co-ingestion), ABG",
    "xray": "Chest X-ray if aspiration suspected",
    "ctScan": "CT head if altered mental status disproportionate to suspected dose",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry, EKG",
    "notes": "Flumazenil reversal is generally avoided due to seizure risk, especially with co-ingestants or chronic use."
  },
  {
    "diagnosis": "Benzodiazepine withdrawal",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "BMP, glucose, urine toxicology",
    "xray": "Not typically indicated",
    "ctScan": "CT head if seizure with atypical features",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG monitoring",
    "notes": "Abrupt discontinuation can cause life-threatening seizures; requires gradual taper or cross-titration."
  },
  {
    "diagnosis": "Carbon monoxide poisoning",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Carboxyhemoglobin level (co-oximetry), ABG, lactate, troponin, CBC",
    "xray": "Chest X-ray (if pulmonary edema suspected)",
    "ctScan": "CT/MRI brain if altered mental status persists (for delayed neurologic sequelae)",
    "mri": "MRI brain (basal ganglia changes in severe poisoning)",
    "otherImagingTests": "EKG, pulse CO-oximetry (note: standard pulse ox is unreliable)",
    "notes": "Hyperbaric oxygen for severe poisoning; standard pulse oximetry gives falsely normal SpO2."
  },
  {
    "diagnosis": "Ethylene glycol poisoning",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Serum ethylene glycol level, osmolar gap, anion gap, ABG/VBG, electrolytes, BUN/creatinine, lactate, ethanol level",
    "xray": "Not typically indicated",
    "ctScan": "CT head if altered mental status/seizure",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urinalysis (calcium oxalate crystals), Wood's lamp exam of urine, EKG (QT prolongation from hypocalcemia)",
    "notes": "High anion gap plus high osmolar gap metabolic acidosis; treat with fomepizole, consider hemodialysis."
  },
  {
    "diagnosis": "Lead poisoning",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Venous blood lead level (diagnostic), CBC with peripheral smear (basophilic stippling, microcytic anemia), iron studies, free erythrocyte protoporphyrin",
    "xray": "Abdominal X-ray (if paint chip ingestion suspected), long bone X-ray (lead lines in children)",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Blood lead level is the definitive diagnostic test; basophilic stippling on peripheral smear is a classic clue."
  },
  {
    "diagnosis": "Methanol poisoning",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Serum methanol level, osmolal gap, anion gap metabolic acidosis panel, ethanol level, lactate, electrolytes, arterial blood gas",
    "xray": "Not typically indicated",
    "ctScan": "CT head (if altered mental status or concern for cerebral edema/putaminal necrosis)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Ophthalmologic exam/fundoscopy (optic disc hyperemia \u2014 retinal toxicity)",
    "notes": "Elevated osmolal gap with anion gap metabolic acidosis and visual disturbance ('snowstorm vision') is classic; fomepizole and hemodialysis are treatment mainstays."
  },
  {
    "diagnosis": "Neuroleptic malignant syndrome",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "CPK (markedly elevated), CBC (leukocytosis), LFTs, renal function, electrolytes",
    "xray": "Not typically indicated",
    "ctScan": "CT head (exclude alternative causes of altered mental status)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Not typically indicated",
    "notes": "Classic tetrad: fever, rigidity ('lead-pipe'), autonomic instability, altered mental status following antipsychotic use; medical emergency requiring immediate drug discontinuation and cooling."
  },
  {
    "diagnosis": "Opioid overdose",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Urine drug screen, serum acetaminophen/salicylate levels (co-ingestion), arterial blood gas, comprehensive metabolic panel",
    "xray": "Chest X-ray (if aspiration/pulmonary edema suspected)",
    "ctScan": "CT head (if trauma or prolonged altered mental status)",
    "mri": "Not typically indicated",
    "otherImagingTests": "Pulse oximetry, EKG (QT monitoring with certain opioids like methadone)",
    "notes": "Classic triad: miosis, respiratory depression, altered mental status; naloxone is both diagnostic and therapeutic \u2014 response confirms diagnosis."
  },
  {
    "diagnosis": "Opioid withdrawal",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Urine drug screen, comprehensive metabolic panel, pregnancy test (if applicable)",
    "xray": "Not typically indicated",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Clinical Opiate Withdrawal Scale (COWS) assessment",
    "notes": "Clinical diagnosis (rhinorrhea, lacrimation, piloerection, GI symptoms, myalgia); not typically life-threatening unlike alcohol/benzodiazepine withdrawal."
  },
  {
    "diagnosis": "Salicylate toxicity",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Serum salicylate level (serial), ABG (mixed respiratory alkalosis/metabolic acidosis), electrolytes, glucose, coagulation panel",
    "xray": "Chest X-ray if pulmonary edema/ARDS suspected",
    "ctScan": "Not typically indicated",
    "mri": "Not typically indicated",
    "otherImagingTests": "Urine pH monitoring (guide alkalinization therapy)",
    "notes": "Classic triad: tachypnea/respiratory alkalosis early, anion gap metabolic acidosis later; urinary alkalinization enhances elimination."
  },
  {
    "diagnosis": "Serotonin syndrome",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "CK (rhabdomyolysis), CMP, CBC, coagulation panel if severe, serotonergic drug levels if available",
    "xray": "Not typically indicated",
    "ctScan": "CT head if altered mental status needs exclusion of other causes",
    "mri": "Not typically indicated",
    "otherImagingTests": "EKG (monitor for arrhythmia)",
    "notes": "Clinical diagnosis (Hunter criteria) - triad of altered mental status, autonomic instability, and neuromuscular abnormalities (clonus, hyperreflexia) after serotonergic drug exposure."
  },
  {
    "diagnosis": "Sympathomimetic toxicity (cocaine, amphetamines)",
    "category": "Toxicology/Overdose/Substance withdrawal",
    "bloodTests": "Urine drug screen, CPK, troponin, electrolytes, glucose, CBC, ABG if severe",
    "xray": "Chest X-ray if pulmonary edema or aspiration suspected",
    "ctScan": "CT head if focal neuro deficits or severe headache (rule out stroke/hemorrhage)",
    "mri": "Not typically indicated",
    "otherImagingTests": "12-lead EKG, continuous cardiac monitoring, core temperature monitoring (hyperthermia)",
    "notes": "Hyperthermia, agitation, and hypertensive emergency are life-threatening; avoid unopposed beta-blockade with cocaine toxicity."
  }
];
