// Surgery II Final (Ploy).docx, 2020-A (2025). Answer key pending.
const myQuestionBank = [
  {
    id: "surg2020a-mcq-1",
    number: "1",
    marks: 1,
    question:
      "1. Breast cancer may occur when the lymphatic vessels of the skin are blocked by tumor thrombus:",
    options: [
      "A. Skin depression",
      "B. Orange peel sign (Peau d'orange)",
      "C. Eczematous changes in nipples",
      "D. Inverted nipple",
      "E. Breast abscess",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1808",
    explanation:
      "Peau d’orange (orange-peel skin) results from dermal lymphatic obstruction by tumor cells. Edema raises skin between tethered hair follicles, producing tiny pits. Skin dimpling instead suggests traction on Cooper ligaments; eczema-like nipple change suggests Paget disease. The skin sign is concerning but not unique to cancer.",
  },
  {
    id: "surg2020a-mcq-2",
    number: "2",
    marks: 1,
    question: "2. Which tumors have diagnostic value using mammography:",
    options: [
      "A. Thyroid cancer",
      "B. Breast cancer",
      "C. Liver cancer",
      "D. Gastric cancer",
      "E. Kidney cancer",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1815",
    explanation:
      "Mammography uses low-dose X-rays to detect breast masses, architectural distortion and microcalcifications. Ultrasound complements it in evaluating cystic versus solid lesions; biopsy establishes histology when needed. It is not the dedicated test for other organs.",
  },
  {
    id: "surg2020a-mcq-3",
    number: "3",
    marks: 1,
    question: "3. Where does 75% of breast lymphatic fluid flow to:",
    options: [
      "A. Axillary lymph nodes",
      "B. Supraclavicular lymph nodes",
      "C. Subclavian lymph nodes",
      "D. Parasternal lymph nodes",
      "E. Interthoracic lymph nodes",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1822",
    explanation:
      "Axillary means armpit. Most breast lymph drains toward axillary nodes, especially the lateral breast. Medial regions also drain to parasternal nodes. This explains the importance of axillary and sentinel nodes in breast cancer staging; individual pathways vary.",
  },
  {
    id: "surg2020a-mcq-4",
    number: "4",
    marks: 1,
    question:
      "4. The narrative of a direct inguinal hernia is correct in the following:",
    options: [
      "A. The contents of the hernia protrude lateral through the inferior abdominal artery",
      "B. It is more common in young men",
      "C. Easy to develop incarceration and strangulation",
      "D. No surgical treatment is required",
      "E. Hernia mass appears while standing with the deep ring pressed",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1829",
    explanation:
      "A direct inguinal hernia pushes through the weakened posterior wall in Hesselbach's triangle, medial to the inferior epigastric vessels. Pressing the deep ring blocks the usual route of an indirect hernia but not the direct defect. Therefore a bulge can reappear on standing or coughing despite ring pressure.<br>Direct hernias are more frequent in older men and generally have a wider neck, so strangulation is less frequent than in some other hernias, but still possible. Management is individualized; “no surgery required” is not universally true. The bedside compression test is imperfect.",
    visualExplanation: [
      {
        type: "table",
        title: "Direct vs indirect inguinal hernia",
        headers: ["Feature", "Direct", "Indirect"],
        rows: [
          ["Neck vs inferior epigastric vessels", "Medial", "Lateral"],
          ["Route", "Hesselbach triangle", "Deep inguinal ring"],
          ["Scrotal extension", "Less common", "Can extend to scrotum"],
          [
            "Deep ring occlusion",
            "May still protrude",
            "May prevent protrusion",
          ],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-5",
    number: "5",
    marks: 1,
    question:
      "5. A 60-year-old male with an abdominal mass accompanied by pain for 2 hours. He has a history of diagnosed inguinal hernia for more than 10 years without surgical treatment. Today, during a cough, the hernia suddenly enlarged, became hard, and could not be reduced, with tenderness. The most likely diagnosis is:",
    options: [
      "A. Strangulated hernia",
      "B. Incarcerated hernia",
      "C. Femoral hernia",
      "D. Indirect hernia",
      "E. Simple hernia",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1836",
    explanation:
      "Incarceration (ไส้เลื่อนติดค้าง) describes a hernia that cannot be reduced. Strangulation means the trapped contents have compromised blood supply. The cough raised abdominal pressure and made the long-standing hernia suddenly painful and irreducible.<br>Tenderness raises concern for evolving strangulation; do not assume that short duration excludes ischemia. However, the stem does not prove vascular compromise, so acutely irreducible (historically incarcerated) is the best descriptive diagnosis. Urgent surgical assessment is necessary; avoid forceful reduction if strangulation is suspected.",
    visualExplanation: [
      {
        type: "table",
        title: "Hernia complications",
        headers: ["State", "Meaning"],
        rows: [
          ["Reducible", "Contents can return"],
          ["Incarcerated", "Contents trapped / irreducible"],
          ["Obstructed", "Bowel lumen blocked"],
          ["Strangulated", "Blood supply compromised"],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-6",
    number: "6",
    marks: 1,
    question: "6. Which organ injury would tend to or mainly cause shock?",
    options: [
      "A. Liver",
      "B. Small intestine",
      "C. Stomach",
      "D. Colon",
      "E. Rectum",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1843",
    explanation:
      "The liver is highly vascular, receiving portal venous and hepatic arterial blood. Injury can cause extensive internal hemorrhage, reducing circulating volume and organ perfusion (hemorrhagic shock).<br>Hollow-organ injury, such as small-bowel perforation, more typically causes leakage and peritonitis, with possible later septic shock. Both mechanisms may coexist; any major abdominal trauma requires assessment of circulation and bleeding.",
  },
  {
    id: "surg2020a-mcq-7",
    number: "7",
    marks: 1,
    question: "7. What is the main cause of bacterial liver abscess?",
    options: [
      "A. Bacteria invade through the biliary tract",
      "B. Invade through the hepatic artery",
      "C. Invade through the portal vein",
      "D. Invade through the lymphatic vessel",
      "E. Invade through the near organs",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1850",
    explanation:
      "Pyogenic means pus-producing. Bacteria can ascend an obstructed or infected biliary system into the liver, causing a localized collection of pus. Biliary disease is a major common source of pyogenic liver abscess.<br>Other routes include portal spread from appendicitis/diverticulitis, hematogenous spread through the hepatic artery, direct extension and cryptogenic infection. The relative frequency varies by region and population.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Routes to a liver abscess",
        root: { text: "Bacteria reach liver", tone: "blue" },
        branches: [
          [{ text: "Biliary tract (ascending infection)" }],
          [{ text: "Portal vein (abdominal infection)" }],
          [{ text: "Hepatic artery (bacteremia)" }],
          [{ text: "Pus collection" }],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-8",
    number: "8",
    marks: 1,
    question: "8. Which of the following tests can diagnose liver cancer?",
    options: [
      "A. AFP determination",
      "B. CT examination",
      "C. Liver puncture needle aspiration cytology",
      "D. Selective abdominal angiography",
      "E. Liver MRI",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1857",
    explanation:
      "<b>No unique answer.</b> Multiphasic contrast CT and contrast MRI can establish HCC noninvasively in appropriately at-risk patients with a characteristic enhancement pattern. Tissue sampling can also establish a diagnosis when indicated. Hence CT, MRI and needle sampling are not mutually exclusive answers.<br>AFP is supportive but neither perfectly sensitive nor specific. Selective angiography is not the routine primary diagnostic test today. The stem needs clarification regarding the best initial test, confirmatory test, or whether histology is required. Reference: AASLD 2023 HCC guidance.",
    visualExplanation: [
      {
        type: "table",
        title: "Diagnostic methods for HCC",
        headers: ["Test", "Role"],
        rows: [
          ["AFP", "Supportive marker, not diagnostic alone"],
          [
            "Multiphasic CT / MRI",
            "Characteristic vascular pattern in at-risk patients",
          ],
          [
            "Biopsy / pathology",
            "Used when imaging or clinical context is insufficient",
          ],
        ],
      },
      {
        type: "callout",
        tone: "amber",
        text: "Unscored: multiple diagnostic tests are valid depending on context.",
      },
    ],
  },
  {
    id: "surg2020a-mcq-9",
    number: "9",
    marks: 1,
    question:
      "9. Which of the following is related to the onset of cubital tunnel syndrome?",
    options: [
      "A. Radial nerve",
      "B. Median nerve",
      "C. Ulnar nerve",
      "D. Sciatic nerve",
      "E. Femoral nerve",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1864",
    explanation:
      "Cubital means elbow. The ulnar nerve passes behind the medial epicondyle (“funny bone”) and through the cubital tunnel. Compression causes numbness in the little finger and ulnar half of the ring finger, sometimes with intrinsic hand weakness.<br>Median nerve compression at the wrist instead causes carpal tunnel syndrome. Repeated elbow flexion or pressure can aggravate cubital tunnel symptoms.",
  },
  {
    id: "surg2020a-mcq-10",
    number: "10",
    marks: 1,
    question:
      "10. Which organism is the most common one in acute hematogenous osteomyelitis?",
    options: [
      "A. Staphylococcus epidermidis",
      "B. Type A Streptococcus hemolyticus",
      "C. Staphylococcus aureus",
      "D. Fungal infection",
      "E. Streptococcus pneumoniae",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1871",
    explanation:
      "Osteomyelitis means infection of bone and marrow; hematogenous means spread via blood. Staphylococcus aureus is the commonest overall organism and may seed long-bone metaphyses in children. Other pathogens depend on age, exposures and immune status; cultures help identify the organism.",
  },
  {
    id: "surg2020a-mcq-11",
    number: "11",
    marks: 1,
    question:
      "11. A 23-year-old male presents with a reducible right inguinal mass that has been present for 2 years. Upon physical examination, the mass can be manually reduced and does not reappear when pressure is applied over the internal ring, with no tenderness. The most likely finding during surgery would be:",
    options: [
      "A. The abdominal wall at the site of the direct hernia triangle is thin",
      "B. The hernial sac neck is located lateral to the inferior epigastric artery",
      "C. The cecum is part of the hernial sac",
      "D. The contents of the hernia often include the greater omentum",
      "E. The spermatic cord is positioned anterior and lateral to the hernial sac",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1878",
    explanation:
      "The mass is reducible and does not reappear when the deep ring is compressed, suggesting indirect inguinal hernia. Its sac enters the deep ring lateral to the inferior epigastric vessels and may follow the spermatic cord toward the scrotum.<br>A direct hernia enters through the posterior wall medial to these vessels, so deep-ring pressure generally does not prevent it. The bedside test alone is not definitive, but the vessel relationship is the key operative distinction.",
  },
  {
    id: "surg2020a-mcq-12",
    number: "12",
    marks: 1,
    question:
      "12. A 65-year-old male with a right inguinal mass for 3 years, which disappears when lying down, suddenly became irreducible 12 hours ago, and presented with right lower abdominal pain. On physical examination: T 38\u00b0C, P 100 beats per minute, a 4x3 cm mass in the right inguinal region with significant tenderness, and tenderness and muscle rigidity in the right lower abdomen. The correct treatment measure is:",
    options: [
      "A. Urgently perform Lichtenstein's procedure",
      "B. Urgently perform Bassini's procedure",
      "C. Resect the necrotic bowel and perform high ligation of the hernial sac",
      "D. Resect the necrotic bowel followed by hernia repair",
      "E. Administer analgesics and then attempt manual reduction",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1885",
    explanation:
      "Painful irreducibility, fever, tachycardia and abdominal rigidity suggest strangulation with possible necrosis or peritonitis. Urgent exploration is needed. If bowel is nonviable, resect it and undertake appropriate hernia repair.<br>Do not perform forced manual reduction when ischemia is suspected. High ligation alone is not always adequate in adults. The choice of mesh versus tissue repair depends on contamination, viability and operative findings; these cannot be inferred fully before exploration.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Suspected strangulated hernia",
        root: { text: "Urgent operative assessment", tone: "blue" },
        branches: [
          [
            { text: "Assess bowel perfusion" },
            { text: "Resect nonviable bowel if present" },
            { text: "Appropriate hernia repair based on field" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-13",
    number: "13",
    marks: 1,
    question:
      "13. A 65-year-old male presented with sudden severe pain in the lower right abdomen due to coughing 15 hours ago, accompanied by swelling and pain in the right scrotum. The right inguinal region showed a pear-shaped protrusion that could not be manually reduced. He underwent emergency surgery, during which it was found that the incarcerated bowel had necrotized. The appropriate surgical procedure to be adopted is:",
    options: [
      "A. Tension-free hernioplasty",
      "B. High ligation of the hernial sac",
      "C. Bassini repair",
      "D. Hernioplasty with mesh",
      "E. Ferguson repair",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1892",
    explanation:
      "<b>Likely historical exam answer:</b> high ligation of the hernia sac after managing the necrotic bowel. Older teaching avoids definitive mesh hernioplasty when the sac is grossly contaminated, and sometimes defers reinforcement.<br>Necrotic bowel requires resection; the offered procedures do not explicitly address this. In modern practice necrosis alone does not automatically preclude mesh in a clean-contaminated field, whereas frank pus or fecal contamination changes repair choices. The specific field and patient factors determine whether immediate tissue repair, selected mesh repair or delayed repair is appropriate. Do not treat high ligation alone as a universal adult hernia operation.",
  },
  {
    id: "surg2020a-mcq-14",
    number: "14",
    marks: 1,
    question:
      "14. A male patient, 32 years old, with a chief complaint of anal pain during and after defecation, physical examination shows an ulcer in the lower portion of the anal canal. The patient may be diagnosed with:",
    options: [
      "A. Prolapse of the Rectum",
      "B. Hemorrhoids",
      "C. Anal fissure",
      "D. Rectal cancer",
      "E. Perianal abscess",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1899",
    explanation:
      "A fissure is a split in the anal lining. Trauma from hard stool can cause a tear, and sphincter spasm reduces local blood flow, prolonging healing. Sharp pain with and after defecation is classic. Internal hemorrhoids more often cause painless bleeding; thrombosed external hemorrhoids can be painful.",
  },
  {
    id: "surg2020a-mcq-15",
    number: "15",
    marks: 1,
    question:
      "15. A male patient encountered a car accident, where his abdomen hit the steering wheel, and showed signs of peritonitis. Which organ injury may happen to this patient?",
    options: [
      "A. Liver",
      "B. Kidney",
      "C. Spleen",
      "D. Small intestine",
      "E. Rectum",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1906",
    explanation:
      "Blunt steering-wheel impact can crush bowel against the spine, cause sudden pressure rise, or tear mesentery. Small-bowel perforation can release intestinal contents, provoking peritonitis (tenderness, guarding and rebound).<br>Liver and spleen trauma more often cause hemorrhage; they can also irritate the peritoneum. Renal injury is usually retroperitoneal. Peritonitis after blunt trauma is concerning for intra-abdominal injury requiring urgent trauma evaluation.",
  },
  {
    id: "surg2020a-mcq-16",
    number: "16",
    marks: 1,
    question:
      "16. A 65-year-old male experiences abdominal pain, jaundice, and loses 5 kg in the recent one month. A CT scan reveals a mass in the head of the pancreas; both common bile duct and pancreatic duct are markedly dilated. What is the most likely diagnosis?",
    options: [
      "A. Type 2 diabetes mellitus",
      "B. Acute pancreatitis",
      "C. Chronic pancreatitis",
      "D. Pancreatic neuroendocrine tumor",
      "E. Pancreatic adenocarcinoma",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1913",
    explanation:
      "The pancreatic head sits next to the distal common bile duct and duodenum. A mass here can obstruct both the common bile duct and main pancreatic duct, producing the double-duct sign. Jaundice, weight loss and older age make pancreatic adenocarcinoma the leading diagnosis.<br>Other causes (chronic pancreatitis, ampullary cancer, other tumors) can also produce a double-duct pattern; it is not diagnostic alone. Pancreatic-protocol CT/MRI and tissue assessment when indicated establish the diagnosis.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Double-duct sign",
        root: { text: "Pancreatic head mass", tone: "blue" },
        branches: [
          [{ text: "Common bile duct obstructed" }, { text: "Jaundice" }],
          [
            { text: "Pancreatic duct obstructed" },
            { text: "Upstream duct dilation" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-17",
    number: "17",
    marks: 1,
    question:
      "17. Male, 58 years old, diagnosed with liver cirrhosis. The health care provider orders lactulose for the patient with hepatic encephalopathy. The nurse will monitor effectiveness of this medication by assessing what?",
    options: [
      "A. Relief of constipation",
      "B. Relief of abdominal pain",
      "C. Decreased liver enzymes",
      "D. Decreased ammonia levels",
      "E. Increased appetite",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1919",
    explanation:
      "Lactulose promotes elimination of nitrogenous substances from the gut and acidifies colonic contents, favoring conversion of ammonia (NH₃) into less absorbable ammonium (NH₄⁺). The intended laboratory answer is decreased ammonia.<br><b>Clinical distinction:</b> in hepatic encephalopathy, assess improvements in orientation, alertness and asterixis, together with appropriate stool frequency and avoidance of dehydration. Blood ammonia alone is not a reliable marker of response. The question omits the best clinical outcome.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Lactulose",
        root: { text: "Nonabsorbed carbohydrate reaches colon", tone: "blue" },
        branches: [
          [
            { text: "Colonic fermentation lowers pH" },
            { text: "Less absorbable ammonium and increased stool clearance" },
            { text: "Lower intestinal ammonia burden" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-18",
    number: "18",
    marks: 1,
    question:
      "18. Male, 50 years old. Right upper quadrant pain for 3 hours, vomiting. Significant past history included chronic cholecystolithiasis. Physical examination: T 37\u00b0C, slight tenderness in the right upper abdomen. The first preferred test is:",
    options: [
      "A. Blood test",
      "B. Plain X-ray test",
      "C. Ultrasound",
      "D. PTC",
      "E. ERCP",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1926",
    explanation:
      "Cholecystolithiasis means gallstones in the gallbladder. Ultrasound can show mobile echogenic stones with posterior acoustic shadowing, gallbladder wall thickening, fluid or duct dilation.<br>This is the preferred first imaging test for suspected biliary colic or cholecystitis. Blood tests complement imaging; X-ray misses many stones. PTC and ERCP are invasive biliary procedures reserved for specific diagnostic/therapeutic indications.",
  },
  {
    id: "surg2020a-mcq-19",
    number: "19",
    marks: 1,
    question:
      "19. A 35-year-old male with a history of heavy alcohol consumption is admitted with suspected acute pancreatitis. His serum amylase is elevated at 1500 U/L. Which of the following imaging studies is most appropriate for determining the presence and extent of pancreatic necrosis?",
    options: [
      "A. Ultrasound of the abdomen",
      "B. Contrast-enhanced computed tomography (CECT)",
      "C. MRCP",
      "D. Plain abdominal X-ray",
      "E. Chest radiograph",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1933",
    explanation:
      "Necrosis means tissue death. Contrast-enhanced CT assesses pancreatic perfusion: viable tissue enhances, while necrotic tissue may fail to enhance. It also evaluates peripancreatic collections and complications.<br>Early scanning can underestimate necrosis, so contrast CT is not routine on arrival in an otherwise clear acute pancreatitis diagnosis. It is used when complications/severity need clarification or recovery is delayed, often after about 72 hours. Ultrasound is preferred early for biliary etiology; MRCP evaluates ducts.",
  },
  {
    id: "surg2020a-mcq-20",
    number: "20",
    marks: 1,
    question:
      "20. A 54-year-old patient admitted with diabetes mellitus, malnutrition, osteomyelitis, cholecystic polypus, and alcohol abuse has a serum amylase level of 280 U/L and a serum lipase level of 310 U/L. To what condition does the nurse attribute these findings?",
    options: [
      "A. Malnutrition",
      "B. Osteomyelitis",
      "C. Alcohol abuse",
      "D. Diabetes mellitus",
      "E. Cholecystic polypus",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1940",
    explanation:
      "Heavy alcohol use is the strongest listed risk factor for pancreatic inflammation and explains why the exam associates these enzyme findings with alcohol abuse. Alcohol-related acinar injury and changes in pancreatic secretion may contribute to pancreatitis.<br>However, isolated enzyme elevations do not establish pancreatitis or prove its cause. Use the local upper reference limit and clinical picture. A diagnosis usually needs two of characteristic pain, ≥3-fold serum enzyme elevation, or characteristic imaging. Diabetes and other illnesses may also elevate enzymes.",
  },
  {
    id: "surg2020a-mcq-21",
    number: "21",
    marks: 1,
    question:
      "21. A 45-year-old male patient presents with severe neck pain and radiating pain down his right arm. MRI reveals a herniated cervical disc at C6-C7 level compressing the nerve root. Which of the following treatments is NOT recommended in this case?",
    options: [
      "A. Physical therapy",
      "B. Pain medication",
      "C. Cervical traction",
      "D. Neck muscle strengthening exercises",
      "E. Immediate surgical fusion of the cervical spine",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1947",
    explanation:
      "A C6–C7 disc herniation commonly affects the C7 nerve root, causing arm pain and possible triceps weakness/middle-finger sensory change. Without major or progressive neurological deficit, conservative care is often tried first.<br>Appropriate analgesia, guided physiotherapy, and selected traction/exercises may help. Immediate fusion is not routinely required solely because MRI shows root compression. Severe or progressive weakness, spinal cord signs or refractory disabling symptoms change the decision. Exercises must be individualized.",
  },
  {
    id: "surg2020a-mcq-22",
    number: "22",
    marks: 1,
    question:
      "22. Child, female, 7 years old. Left hip pain, limping for over 60 days, accompanied by fatigue, low-grade fever, and weight loss. A soft mass measuring 3cm x 3cm can be felt in the left inguinal region. No tenderness. X-ray shows narrowing of the hip joint space and marginal bone destruction. The most likely diagnosis is:",
    options: [
      "A. Hip osteoarthritis",
      "B. Chronic osteomyelitis of upper femur",
      "C. Rheumatic hip joint",
      "D. Tuberculosis of hip joint",
      "E. Acute suppurative hip arthritis",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1954",
    explanation:
      "Hip tuberculosis is a chronic infection of the joint. Insidious pain, limp, fatigue, low fever, weight loss and a relatively painless inguinal mass suggest a cold abscess: a collection with less acute heat/redness than typical pyogenic infection.<br>Tuberculous arthritis can gradually destroy cartilage and marginal bone, narrowing joint space. Acute suppurative arthritis more often progresses over days with severe pain and systemic illness; it is still important to exclude. Imaging and synovial tissue/fluid for microbiology and histology confirm TB.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Osteoarticular TB",
        root: { text: "Hematogenous seeding", tone: "blue" },
        branches: [
          [
            { text: "Chronic granulomatous inflammation" },
            { text: "Synovial and bone destruction" },
            { text: "Cold abscess / joint-space narrowing" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-23",
    number: "23",
    marks: 1,
    question:
      "23. A 35-year-old male patient fell from a height, causing a deformity of the right upper limb. Physical examination reveals swelling, tenderness, and angular deformity in the middle part of the right upper arm, radial side of the dorsum of hand with sensory deficit, and inability to extend the wrist. The most likely diagnosis is:",
    options: [
      "A. Shoulder dislocation",
      "B. Right humeral shaft fracture with radial nerve injury",
      "C. Forearm bone fracture",
      "D. Ulnar shaft fracture with median nerve injury",
      "E. Elbow dislocation",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1961",
    explanation:
      "The radial nerve runs along the spiral groove of the humeral shaft. A midshaft fracture may stretch or injure it. Damage weakens wrist/finger extensors, producing wrist drop, and can reduce sensation over the dorsal radial hand (especially first dorsal web space).<br>This combination localizes the injury to the humeral shaft and radial nerve. Document distal pulses and nerve function before and after treatment; nerve recovery and exploration depend on the injury type.",
    visualExplanation: [
      {
        type: "table",
        title: "Upper-limb nerve clues",
        headers: ["Nerve", "Classic dysfunction"],
        rows: [
          ["Radial", "Wrist drop; dorsoradial hand sensory loss"],
          [
            "Median",
            "Thenar weakness; palmar thumb/index/middle sensory changes",
          ],
          [
            "Ulnar",
            "Intrinsic hand weakness; little/ring finger sensory changes",
          ],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-24",
    number: "24",
    marks: 1,
    question:
      "24. Male, 39 years old. After falling, the right shoulder joint cannot move for 1 hour. Physical examination: right shoulder with square shoulder deformity, elastic fixation, glenoid emptiness, positive Dugas sign. No obvious abnormalities in sensation, movement, and blood circulation. What is the most likely diagnosis?",
    options: [
      "A. Fracture of surgical neck of humerus",
      "B. Dislocation of the shoulder joint",
      "C. Humeral shaft fracture",
      "D. Rotator cuff injury",
      "E. Supracondylar fracture of humerus",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1968",
    explanation:
      "The humeral head is displaced from the glenoid socket. Loss of normal rounded contour creates a square shoulder; the joint may feel empty and movement is restricted. Dugas sign means inability to bring the elbow to the chest while the hand rests on the opposite shoulder.<br>Anterior dislocation is the most common type, but direction is confirmed with imaging. In actual trauma, do not force provocative testing; check axillary nerve sensation, circulation and associated fractures before and after reduction.",
  },
  {
    id: "surg2020a-mcq-25",
    number: "25",
    marks: 1,
    question:
      "25. A 19-year-old male presents concerned about a hard painless swelling in his distal femur present for years. Workup reveals an exostosis of medullary and cortical bone with a cartilaginous cap growing from the epiphyseal growth plate into the metaphyseal region. This finding is most consistent with which bone tumor?",
    options: [
      "A. Osteosarcoma",
      "B. Giant cell tumor",
      "C. Osteochondroma",
      "D. Ewing's Sarcoma",
      "E. Enchondroma",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1975",
    explanation:
      "Osteochondroma is a benign bony outgrowth capped by cartilage. Its cortex and medullary cavity are continuous with the parent bone, unlike many other surface tumors. It often develops near growth plates and grows away from the joint.<br>Long-standing painless hard swelling in an adolescent is typical. New pain or enlargement after skeletal maturity warrants evaluation. Osteosarcoma is usually destructive and aggressive; enchondroma is a cartilage lesion within bone rather than an exostosis.",
  },
  {
    id: "surg2020a-mcq-26",
    number: "26",
    marks: 1,
    question: "26. The most likely type of hernia for this patient is:",
    options: [
      "A. Indirect inguinal hernia",
      "B. Femoral hernia",
      "C. Umbilical hernia",
      "D. Direct inguinal hernia",
      "E. Ventral incisional hernia",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1984, shared stem paragraph 1983",
    caseText:
      "A 50-year-old male presents with a hemispherical protrusion at the inguinal triangle, which is easily reducible and has not descended into the scrotum. The mass is non-transilluminant, leading to a primary consideration of direct inguinal hernia.",
    explanation:
      "Hesselbach triangle is bounded by the lateral rectus border, inferior epigastric vessels and inguinal ligament. A direct hernia emerges through the posterior wall medial to the inferior epigastric vessels.<br>A broad hemispherical bulge that seldom reaches the scrotum is classically direct. Non-transillumination helps distinguish a hernia from some fluid-containing lesions, but is not diagnostic by itself.",
  },
  {
    id: "surg2020a-mcq-27",
    number: "27",
    marks: 1,
    question:
      "27. Which of the following is NOT a typical characteristic of direct inguinal hernia for this patient?",
    options: [
      "A. Common in the elderly",
      "B. Protrudes through the direct hernia triangle",
      "C. Seldom enters the scrotum",
      "D. Hernial sac neck is medial to the inferior epigastric artery",
      "E. Spermatic cord is anterolateral to the hernia sac",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1991, shared stem paragraph 1983",
    caseText:
      "A 50-year-old male presents with a hemispherical protrusion at the inguinal triangle, which is easily reducible and has not descended into the scrotum. The mass is non-transilluminant, leading to a primary consideration of direct inguinal hernia.",
    explanation:
      "<b>No clearly incorrect choice.</b> Direct inguinal hernia is common in older men, protrudes through Hesselbach triangle, seldom extends to the scrotum, and lies medial to inferior epigastric vessels. The sac usually lies posterior and medial to the spermatic cord, so the cord can indeed be anterolateral to the sac.<br>All listed statements are therefore compatible with traditional direct hernia anatomy. The NOT question needs correction or an official source explanation.",
    visualExplanation: [
      {
        type: "callout",
        tone: "amber",
        text: "Unscored: the listed cord relationship is not reliably false.",
      },
    ],
  },
  {
    id: "surg2020a-mcq-28",
    number: "28",
    marks: 1,
    question:
      "28. During surgical treatment for this patient, special care should be taken not to damage which structure?",
    options: [
      "A. Inferior epigastric artery",
      "B. Artery within the spermatic cord",
      "C. Cecum or sigmoid colon",
      "D. Vein within the spermatic cord",
      "E. Iliohypogastric nerve and ilioinguinal nerve",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 1998, shared stem paragraph 1983",
    caseText:
      "A 50-year-old male presents with a hemispherical protrusion at the inguinal triangle, which is easily reducible and has not descended into the scrotum. The mass is non-transilluminant, leading to a primary consideration of direct inguinal hernia.",
    explanation:
      "The ilioinguinal and iliohypogastric nerves run near the inguinal operative field. Injury or entrapment in sutures can cause chronic pain, numbness or paresthesia in the groin and nearby skin. Identifying vulnerable nerves and avoiding entrapment is important.<br>The inferior epigastric vessels and structures of the spermatic cord also require protection; the nerve pair is the classic intended option in this question.",
  },
  {
    id: "surg2020a-mcq-29",
    number: "29",
    marks: 1,
    question:
      "29. If surgical treatment is performed, the most commonly used traditional surgical technique is:",
    options: [
      "A. Shouldice method",
      "B. Ferguson method",
      "C. Halsted method",
      "D. McVay method",
      "E. Bassini method",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2007, shared stem paragraph 2005",
    caseText:
      "Female, 51 years old. A mid-right inguinal mass for 3 years. The mass diminishes when lying flat. Four hours ago, after lifting heavy objects, the mass suddenly enlarged, accompanied by aching pain that gradually worsened. One hour ago, she experienced intermittent colicky pain in the right lower abdomen. Physical examination: Appears in distress, hyperactive bowel sounds with audible borborygmi. A 3cm x 3cm mass palpable below the right inguinal region, significantly tender, without pulsation, unsuccessful in manual reduction while lying flat.",
    explanation:
      "A tender irreducible mass below the inguinal region in a woman suggests femoral hernia. The narrow femoral ring creates a relatively high risk of strangulation.<br>McVay repair is the traditional Cooper ligament technique that can close the femoral defect as well as reinforce the inguinal region. Modern approaches often use mesh when suitable; this question asks specifically about the traditional method.",
    visualExplanation: [
      {
        type: "table",
        title: "Groin hernia location",
        headers: ["Type", "Relation to inguinal ligament"],
        rows: [
          ["Inguinal", "Above ligament"],
          ["Femoral", "Below ligament; medial to femoral vein"],
        ],
      },
    ],
  },
  {
    id: "surg2020a-mcq-30",
    number: "30",
    marks: 1,
    question:
      "30. After handling the hernia sac, the generally accepted practice is to repair and suture the transected inguinal ligament onto:",
    options: [
      "A. The pubic crest fascia",
      "B. The anterior rectus sheath of the external oblique muscle below the spermatic cord",
      "C. The posterior spermatic cord and conjoint tendon",
      "D. The posterior spermatic cord and external oblique aponeurosis",
      "E. The anterior spermatic cord and conjoint tendon",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2014, shared stem paragraph 2005",
    caseText:
      "Female, 51 years old. A mid-right inguinal mass for 3 years. The mass diminishes when lying flat. Four hours ago, after lifting heavy objects, the mass suddenly enlarged, accompanied by aching pain that gradually worsened. One hour ago, she experienced intermittent colicky pain in the right lower abdomen. Physical examination: Appears in distress, hyperactive bowel sounds with audible borborygmi. A 3cm x 3cm mass palpable below the right inguinal region, significantly tender, without pulsation, unsuccessful in manual reduction while lying flat.",
    explanation:
      "<b>Unscored — the wording and anatomical options are unclear.</b> For a traditional femoral repair, the pectineal (Cooper) ligament on the superior pubic ramus is an important strong anchoring structure. An older approach may involve dividing a constricting ligament and reconstructing the defect.<br>The answer “pubic crest fascia” may be an imprecise translation of a pectineal attachment, but is not a clear synonym. The other answers refer to spermatic cord and structures that do not fit the female femoral hernia case. Avoid memorizing an uncertain surgical attachment as fact.",
    visualExplanation: [
      {
        type: "callout",
        tone: "amber",
        text: "Clarification needed: original surgical textbook wording for the transected ligament and its attachment.",
      },
    ],
  },
  {
    id: "surg2020a-mcq-31",
    number: "31",
    marks: 1,
    question:
      "31. For the treatment plan of this patient, the most appropriate choice is:",
    options: [
      "A. Observation and waiting, with regular follow-up examinations",
      "B. Immediate non-surgical treatment, such as manual reduction",
      "C. Open surgical repair using synthetic materials",
      "D. Emergency laparoscopic surgery for hernia sac excision and repair",
      "E. Elective surgery using traditional open repair techniques",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2021, shared stem paragraph 2005",
    caseText:
      "Female, 51 years old. A mid-right inguinal mass for 3 years. The mass diminishes when lying flat. Four hours ago, after lifting heavy objects, the mass suddenly enlarged, accompanied by aching pain that gradually worsened. One hour ago, she experienced intermittent colicky pain in the right lower abdomen. Physical examination: Appears in distress, hyperactive bowel sounds with audible borborygmi. A 3cm x 3cm mass palpable below the right inguinal region, significantly tender, without pulsation, unsuccessful in manual reduction while lying flat.",
    explanation:
      "This patient has a tender irreducible suspected femoral hernia with colicky abdominal pain and hyperactive bowel sounds, concerning for bowel obstruction. Urgent operative assessment is indicated; observation and elective repair are inappropriate.<br>The option explicitly specifying emergency surgery is the best listed choice. Laparoscopy can assess bowel viability and repair the defect in selected cases, while open surgery may be preferable in other situations. Mesh suitability depends on contamination and findings; urgent surgery does not mean one mandatory technique.",
  },
  {
    id: "surg2020a-mcq-32",
    number: "32",
    marks: 1,
    question: "32. What is the first diagnosis to consider?",
    options: [
      "A. Gluteus maximus injury",
      "B. Sciatic nerve injury",
      "C. Femoral neck fracture",
      "D. Femoral shaft fracture",
      "E. Supracondylar fracture",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2028, shared stem paragraph 2027",
    caseText:
      "A 58-year-old man suffered his left hip injury. He was in good condition in the past. During physical examination, lower limb shortening, external rotation deformity of 45\u00b0, and lower limb axial percussion pain were inspected.",
    explanation:
      "After hip trauma, a shortened, externally rotated leg with axial loading pain suggests a proximal femoral fracture. A displaced femoral neck fracture is intracapsular and can disrupt blood supply to the femoral head.<br>Intertrochanteric fracture can cause similar signs but is not listed; imaging distinguishes them. Avoid repeatedly provoking axial pain once fracture is suspected.",
  },
  {
    id: "surg2020a-mcq-33",
    number: "33",
    marks: 1,
    question: "33. Which of the following is preferred at the emergency site?",
    options: [
      "A. Plain X-ray",
      "B. Computed Tomography (CT)",
      "C. Magnetic Resonance Imaging (MRI)",
      "D. Electromyography",
      "E. Ultrasound",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2035, shared stem paragraph 2027",
    caseText:
      "A 58-year-old man suffered his left hip injury. He was in good condition in the past. During physical examination, lower limb shortening, external rotation deformity of 45\u00b0, and lower limb axial percussion pain were inspected.",
    explanation:
      "Plain hip/pelvis radiographs are the first-line imaging study for suspected hip fracture. They show fracture location, displacement and alignment. If X-rays are negative or indeterminate but suspicion remains, MRI (or CT when appropriate) helps detect an occult fracture.<br>Ultrasound and electromyography are not the first investigations for suspected bony injury.",
  },
  {
    id: "surg2020a-mcq-34",
    number: "34",
    marks: 1,
    question: "34. Which is NOT correct about treatment?",
    options: [
      "A. Bed rest",
      "B. Nonsteroidal anti-inflammatory medicine",
      "C. Surgical treatment",
      "D. Traction",
      "E. Bone marrow puncture",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2042, shared stem paragraph 2027",
    caseText:
      "A 58-year-old man suffered his left hip injury. He was in good condition in the past. During physical examination, lower limb shortening, external rotation deformity of 45\u00b0, and lower limb axial percussion pain were inspected.",
    explanation:
      "Bone marrow aspiration/puncture investigates hematologic or selected infectious diseases, not routine femoral neck fracture treatment. Analgesia and timely definitive management are needed; surgery often allows mobilization and reduces immobility-related complications.<br>Bed rest and traction may appear in older teaching as temporary measures, but prolonged bed rest and routine preoperative traction are not modern default care. NSAID use depends on renal function and bleeding risk.",
  },
  {
    id: "surg2020a-mcq-35",
    number: "35",
    marks: 1,
    question: "35. The most likely diagnosis is:",
    options: [
      "A. Lumbar disc herniation",
      "B. Cervical spondylotic radiculopathy",
      "C. Spinal tuberculosis",
      "D. Spinal tumor",
      "E. Spinal fracture with spinal cord injury",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2050, shared stem paragraph 2049",
    caseText:
      "A 40-year-old porter was injured in his chest and back by heavy objects. Physical examination: Tenderness at spinous processes between T12 and L1, increased distance between spinous processes, weakness of both lower limbs.",
    explanation:
      "Focal thoracolumbar tenderness and increased spacing between spinous processes suggest vertebral injury and possible posterior ligament disruption. Bilateral leg weakness indicates possible cord, conus or root injury. Urgent spinal trauma assessment and imaging are needed; chronic disc disease or tumor is less likely after this injury.",
  },
  {
    id: "surg2020a-mcq-36",
    number: "36",
    marks: 1,
    question:
      "36. The patient was finally diagnosed with T12 vertebral burst fracture and needs further treatment. Which examination is the most meaningful for evaluating the spinal cord?",
    options: [
      "A. MRI examination",
      "B. Abdominal B-ultrasound",
      "C. Electromyography",
      "D. ECG examination",
      "E. Coagulation time test",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2057, shared stem paragraph 2049",
    caseText:
      "A 40-year-old porter was injured in his chest and back by heavy objects. Physical examination: Tenderness at spinous processes between T12 and L1, increased distance between spinous processes, weakness of both lower limbs.",
    explanation:
      "A burst fracture may force vertebral fragments into the spinal canal. MRI shows cord/conus injury, compression, epidural bleeding and ligamentous injury. CT defines the bony fracture but is not among the choices. ECG or coagulation studies cannot assess spinal cord compression.",
  },
  {
    id: "surg2020a-mcq-37",
    number: "37",
    marks: 1,
    question: "37. The diagnosis is most likely:",
    options: [
      "A. Primary liver cancer (HCC)",
      "B. Liver cirrhosis",
      "C. Hepatic echinococcosis",
      "D. Hepatic hemangioma",
      "E. Bacterial liver abscess",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2064, shared stem paragraph 2063",
    caseText:
      "Male, 48 years old. Right upper quadrant pain for 2 months, HBsAg(+). A 5cm x 4cm mass was found in the left lobe of the liver by ultrasound, with cirrhosis and increased abdominal girth from ascites.",
    explanation:
      "Chronic hepatitis B and cirrhosis increase the risk of hepatocellular carcinoma (HCC). A new solid liver mass with weight loss or RUQ pain is concerning. In appropriate at-risk patients, arterial-phase hyperenhancement and later washout on multiphasic contrast CT/MRI may support noninvasive diagnosis. Ultrasound and AFP alone are insufficient.",
  },
  {
    id: "surg2020a-mcq-38",
    number: "38",
    marks: 1,
    question:
      "38. This fluid gathers in the abdomen (ascites) for which WRONG reason?",
    options: [
      "A. Decreased colloid oncotic pressure from liver inability to synthesize albumin",
      "B. Hyperaldosteronism related to damaged hepatocytes increasing sodium and fluid retention",
      "C. Portal hypertension pushing proteins from blood vessels into peritoneal cavity",
      "D. Oral fluid intake is overloaded",
      "E. Overactivity of enlarged spleen decreasing vascular pressure",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2071, shared stem paragraph 2063",
    caseText:
      "Male, 48 years old. Right upper quadrant pain for 2 months, HBsAg(+). A 5cm x 4cm mass was found in the left lobe of the liver by ultrasound, with cirrhosis and increased abdominal girth from ascites.",
    explanation:
      "<b>No unique wrong option.</b> Cirrhotic ascites results principally from portal hypertension, splanchnic vasodilation, reduced effective arterial circulating volume and renal sodium/water retention. Hypoalbuminemia can contribute to reduced oncotic pressure.<br>RAAS activation causes secondary hyperaldosteronism; limited hepatic metabolism may also contribute. Hypersplenism is a consequence of portal hypertension, not a primary mechanism of ascites. Excess oral fluid alone is also not the primary explanation; the statement about pushing proteins is imprecise. There are multiple problematic options in this NOT question.",
    visualExplanation: [
      {
        type: "diagram",
        title: "How cirrhosis produces ascites",
        root: {
          text: "Portal hypertension / splanchnic vasodilation",
          tone: "blue",
        },
        branches: [
          [
            { text: "Reduced effective arterial filling" },
            { text: "RAAS and ADH activation" },
            { text: "Sodium and water retention" },
          ],
          [
            { text: "Increased sinusoidal pressure" },
            { text: "Lymph formation / ascitic fluid" },
          ],
        ],
      },
      {
        type: "callout",
        tone: "amber",
        text: "Unscored: both excess oral fluid and hypersplenism are inadequate primary mechanisms.",
      },
    ],
  },
  {
    id: "surg2020a-mcq-39",
    number: "39",
    marks: 1,
    question:
      "39. A 5cm x 4cm mass was found in the left lobe of the liver with normal liver function. The preferred treatment is:",
    options: [
      "A. Surgical resection",
      "B. TACE",
      "C. Radiotherapy",
      "D. Systemic chemotherapy",
      "E. Radiofrequency ablation",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2078, shared stem paragraph 2063",
    caseText:
      "Male, 48 years old. Right upper quadrant pain for 2 months, HBsAg(+). A 5cm x 4cm mass was found in the left lobe of the liver by ultrasound, with cirrhosis and increased abdominal girth from ascites.",
    explanation:
      "<b>Conditional historical answer:</b> resection is a potentially curative treatment for a solitary technically resectable HCC in a patient with adequate liver reserve. A 5 cm lesion is generally less suited to standard small-tumor ablation.<br>The preceding case, however, mentions cirrhosis with ascites, which raises concern for portal hypertension and decompensation even if routine liver tests appear normal. Modern decisions require liver reserve, portal hypertension, performance status, tumor stage and future liver remnant assessment. Transplantation or other therapies may be more appropriate in selected patients. Do not treat normal enzymes alone as permission for resection.",
  },
  {
    id: "surg2020a-mcq-40",
    number: "40",
    marks: 1,
    question:
      "40. What are the most alarming complications for patients in the first 48 hours after surgical resection?",
    options: [
      "A. Fever",
      "B. Peritoneal suppurative infection",
      "C. Thrombosis",
      "D. Incision failure",
      "E. Acute liver failure",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2020-A (2025), paragraph 2085, shared stem paragraph 2063",
    caseText:
      "Male, 48 years old. Right upper quadrant pain for 2 months, HBsAg(+). A 5cm x 4cm mass was found in the left lobe of the liver by ultrasound, with cirrhosis and increased abdominal girth from ascites.",
    explanation:
      "Post-hepatectomy liver failure is the feared complication when remaining liver tissue cannot maintain synthetic, metabolic and detoxifying functions. Rising INR, bilirubin, lactate, hypoglycemia or encephalopathy may suggest deterioration; monitor trends and other causes.<br>In the first 48 hours, hemorrhage and hemodynamic instability are also major immediate concerns but are not offered. The formal ISGLS definition of post-hepatectomy liver failure uses elevated INR and bilirubin on or after postoperative day 5, so the exam's timing is imprecise. Among the options acute liver failure is the most alarming.",
  },
];
Object.defineProperty(myQuestionBank, "mcqImportHistory", {
  value: {
    paperId: "surg2020a",
    legacy: { "mcq-v1:253ff159:25380": ["253ff159:25380"] },
  },
});
