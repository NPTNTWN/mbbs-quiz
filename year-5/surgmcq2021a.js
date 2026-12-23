// Surgery II Final (Ploy).docx, 2021-A (2026). Answer key pending.
const myQuestionBank = [
  {
    id: "surg2021a-mcq-1",
    number: "1",
    marks: 1,
    question:
      "1. Following a femoral neck fracture, what is the most serious common late complication?",
    options: [
      "A. Non-union",
      "B. Avascular necrosis of the femoral head",
      "C. Deep vein thrombosis (DVT)",
      "D. Hypostatic pneumonia",
      "E. Post-traumatic arthritis",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2132",
    explanation:
      "<b>Why?</b> Avascular necrosis (AVN, กระดูกตายจากการขาดเลือด) means bone tissue dies because its blood supply is interrupted. The femoral head is supplied primarily by retinacular branches of the medial femoral circumflex artery, which travel along the femoral neck. A displaced intracapsular fracture may tear these vessels.<br><b>Late consequences:</b> The head can collapse months or years later and develop secondary arthritis. Nonunion is another important late complication, but AVN is the classic feared complication because the joint surface itself can be destroyed. DVT and hypostatic pneumonia are complications of immobility rather than the characteristic late vascular consequence.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Why a femoral neck fracture threatens the hip",
        root: { text: "Displaced intracapsular fracture", tone: "blue" },
        branches: [
          [
            { text: "Retinacular blood vessels injured" },
            { text: "Femoral head ischemia" },
            { text: "Osteonecrosis and possible collapse" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-2",
    number: "2",
    marks: 1,
    question:
      "2. What is the most common causative organism of acute hematogenous osteomyelitis?",
    options: [
      "A. Staphylococcus aureus",
      "B. Streptococcus",
      "C. Pseudomonas aeruginosa",
      "D. Escherichia coli",
      "E. Anaerobic bacteria",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2139",
    explanation:
      "Osteomyelitis means infection of bone and marrow (osteo = bone; myelo = marrow). Hematogenous means the organism reaches bone via the bloodstream. Staphylococcus aureus is the commonest overall cause and adheres to bone structures. In children, bacteria frequently seed the metaphysis of long bones.<br>Other organisms matter in particular settings: Salmonella in sickle cell disease, Pseudomonas after some puncture wounds, and Gram-negative bacteria in selected patients. Blood and bone cultures help identify the actual organism.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Bloodborne bone infection",
        root: { text: "Bacteremia", tone: "blue" },
        branches: [
          [
            { text: "Bacteria seed bone" },
            { text: "Inflammation and pus" },
            { text: "Ischemia / potential necrotic bone" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-3",
    number: "3",
    marks: 1,
    question: "3. Which disease is the typical Charcot triad diagnostic of?",
    options: [
      "A. Acute cholecystitis",
      "B. Acute diverticulitis of the duodenum",
      "C. Acute pancreatitis",
      "D. Acute gastritis",
      "E. Acute cholangitis",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2146",
    explanation:
      "<b>Charcot triad:</b> fever (often chills), right upper quadrant pain and jaundice. Together they suggest acute ascending cholangitis, a bacterial infection of an obstructed bile duct.<br>A common cause is a CBD stone: obstruction raises biliary pressure and permits bacterial infection. In cholecystitis, inflammation is primarily in the gallbladder; marked jaundice is less characteristic. Hypotension and confusion added to Charcot triad form Reynolds pentad, indicating severe illness. The full triad is not always present. Suspected cholangitis needs urgent antibiotics and assessment for biliary drainage.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Mechanism of acute cholangitis",
        root: { text: "Obstructed bile duct", tone: "blue" },
        branches: [
          [
            { text: "Stagnant bile and increased pressure" },
            { text: "Bacterial infection" },
            { text: "Fever + RUQ pain + jaundice" },
          ],
        ],
      },
      {
        type: "acronym",
        title: "Charcot triad",
        rows: [
          { label: "F", text: "Fever / chills" },
          { label: "P", text: "Right upper quadrant pain" },
          { label: "J", text: "Jaundice" },
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-4",
    number: "4",
    marks: 1,
    question: "4. Type 1 of Mirizzi syndrome is:",
    options: [
      "A. No fistula present",
      "B. Fistula present defect smaller than 33% of the CBD diameter",
      "C. Defect 33%-66% of the CBD diameter",
      "D. Defect larger than 66% of the CBD diameter",
      "E. Defect larger than 76% of the CBD diameter",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2153",
    explanation:
      "Mirizzi syndrome occurs when a stone impacted in the gallbladder neck (Hartmann pouch) or cystic duct compresses the adjacent common hepatic duct from outside. Bile backs up, causing obstructive jaundice.<br>In type I the bile duct wall is still intact; there is no abnormal connection (fistula, รูเชื่อมผิดปกติ). With persistent inflammation and stone erosion a fistula can develop, forming later Csendes types. The paper says diameter, but classification traditionally describes the circumference of the bile duct wall involved.",
    visualExplanation: [
      {
        type: "table",
        title: "Csendes Mirizzi classification",
        headers: ["Type", "Anatomic change"],
        rows: [
          ["I", "External compression; no fistula"],
          ["II", "Fistula involving less than one-third of circumference"],
          ["III", "Fistula involving up to two-thirds"],
          ["IV", "Complete destruction of bile duct wall"],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-5",
    number: "5",
    marks: 1,
    question:
      "5. In traditional hernia repair surgery, the weakness or defect of the anterior or posterior wall of the inguinal canal is repaired after high ligation of the hernia sac. Which of the following repair methods is the repair method to strengthen the anterior wall?",
    options: [
      "A. Bassini repair",
      "B. Halsted repair",
      "C. McVay repair",
      "D. Ferguson repair",
      "E. Shouldice repair",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2160",
    explanation:
      "<b>Historical surgical anatomy:</b> Ferguson repair reinforces the anterior wall of the inguinal canal, with the spermatic cord remaining behind the repaired muscle-aponeurotic layer. Bassini, Halsted, McVay and Shouldice are classically taught as posterior-wall repairs or reconstructions, although their techniques differ.<br>The inguinal canal is an oblique passage through the lower abdominal wall. Its anterior wall is mainly external oblique aponeurosis; the posterior wall is mainly transversalis fascia. Modern hernia repair commonly uses mesh, depending on patient and surgical context; this question concerns older tissue techniques.",
    visualExplanation: [
      {
        type: "table",
        title: "Traditional hernia repairs",
        headers: ["Repair", "Exam association"],
        rows: [
          ["Ferguson", "Anterior reinforcement"],
          [
            "Bassini",
            "Posterior reinforcement with conjoint region to inguinal ligament",
          ],
          ["Shouldice", "Layered posterior reconstruction"],
          ["McVay", "Cooper ligament repair"],
          ["Halsted", "Posterior reconstruction / cord repositioning"],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-6",
    number: "6",
    marks: 1,
    question: "6. The most common cause of acute diffuse peritonitis is:",
    options: [
      "A. Liver rupture",
      "B. Ectopic pregnancy rupture",
      "C. Gangrenous appendicitis",
      "D. Gastrointestinal perforation",
      "E. Acute pancreatitis perforation",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2168",
    explanation:
      "The peritoneum is the membrane lining the abdominal cavity and covering many abdominal organs. Diffuse peritonitis means widespread inflammation of that membrane, most often in this surgical context from leakage of gastrointestinal contents after perforation.<br>Gastric acid, intestinal material and bacteria irritate the peritoneum, producing tenderness, guarding, rigidity and systemic infection. Gangrenous appendicitis can cause this after perforation, but is one specific cause within the broader category. Liver rupture and ectopic rupture primarily cause hemorrhage. The exact distribution of causes varies by population.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Secondary peritonitis",
        root: { text: "GI tract perforates", tone: "blue" },
        branches: [
          [
            { text: "Contents leak into peritoneal cavity" },
            { text: "Chemical and bacterial inflammation" },
            { text: "Diffuse guarding, sepsis risk" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-7",
    number: "7",
    marks: 1,
    question: "7. The most typical symptom of acute appendicitis is:",
    options: [
      "A. Nausea and vomiting",
      "B. Fatigue and headache",
      "C. Abdominal muscle tension",
      "D. Transferred right lower abdominal pain",
      "E. Elevated WBC count",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2175",
    explanation:
      "The characteristic symptom is migratory pain (transferred right lower abdominal pain). Early appendiceal distension stimulates visceral afferents around T10, so pain is poorly localized near the umbilicus. When inflammation reaches the nearby parietal peritoneum, somatic nerves localize pain to the right lower quadrant.<br>Nausea and vomiting are common but nonspecific. Muscle tension and leukocytosis are examination/laboratory findings rather than the characteristic symptom. Not every patient has this classic migration.",
    visualExplanation: [
      {
        type: "diagram",
        title: "How appendicitis pain migrates",
        root: { text: "Appendix inflamed", tone: "blue" },
        branches: [
          [
            { text: "Visceral pain near umbilicus" },
            { text: "Adjacent parietal peritoneum irritated" },
            { text: "Localized RLQ pain" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-8",
    number: "8",
    marks: 1,
    question:
      "8. Breast carcinoma may occur when the lymphatic vessels of the skin are blocked by tumor thrombus:",
    options: [
      "A. Orange peel skin",
      "B. Skin depression",
      "C. Eczematous changes in nipples",
      "D. Inverted nipple",
      "E. Breast lumps",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2182",
    explanation:
      "Peau d'orange is French for orange peel (ผิวคล้ายเปลือกส้ม). Tumor cells block skin lymphatic drainage, causing edema. Hair follicles and skin attachment points remain tethered while surrounding skin swells, so tiny pits become visible.<br>Contrast skin dimpling from traction on Cooper ligaments, nipple retraction from ductal/fibrotic tethering, and eczema-like nipple changes in Paget disease. Orange-peel change is concerning for breast malignancy but can also occur with other causes of edema.",
    visualExplanation: [
      {
        type: "table",
        title: "Breast cancer skin signs",
        headers: ["Finding", "Mechanism"],
        rows: [
          ["Peau d’orange", "Dermal lymphatic obstruction → edema"],
          ["Skin dimpling", "Traction on Cooper suspensory ligaments"],
          ["Nipple retraction", "Ductal/fibrotic tethering"],
          ["Eczematous nipple", "Consider mammary Paget disease"],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-9",
    number: "9",
    marks: 1,
    question: "9. Which site of tumor has diagnostic value using mammography:",
    options: [
      "A. Thyroid tumor",
      "B. Liver tumor",
      "C. Breast tumor",
      "D. Gastric tumor",
      "E. Kidney tumor",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2189",
    explanation:
      "Mammography (mammo = breast; graphy = imaging/recording) is a dedicated breast X-ray study. It detects suspicious masses, architectural distortion and microcalcifications, including lesions not easily felt on examination.<br>Ultrasound is complementary, especially for distinguishing solid from cystic lesions. A suspicious finding may need tissue sampling. Mammography is not the dedicated diagnostic modality for thyroid, liver, stomach or kidney tumors.",
  },
  {
    id: "surg2021a-mcq-10",
    number: "10",
    marks: 1,
    question: "10. The destination that 75% of breast lymphatic fluid flow to:",
    options: [
      "A. Parasternal lymph nodes",
      "B. Supraclavicular lymph nodes",
      "C. Subclavian lymph nodes",
      "D. Axillary lymph nodes",
      "E. Interthoracic lymph nodes",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2196",
    explanation:
      "Axillary means related to the armpit (รักแร้). Roughly three-quarters of breast lymph drainage passes toward axillary nodes, particularly from lateral regions. Medial breast lymph also drains toward parasternal (internal mammary) nodes. Drainage patterns overlap and vary.<br>This explains why axillary nodes are important in breast cancer staging and why sentinel lymph node assessment may be used in selected patients. It does not mean every tumor spreads first to the same node.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Major breast lymphatic pathways",
        root: { text: "Breast tissue", tone: "blue" },
        branches: [
          [
            { text: "Lateral drainage (about 75%)" },
            { text: "Axillary nodes" },
          ],
          [{ text: "Medial drainage" }, { text: "Parasternal nodes" }],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-11",
    number: "11",
    marks: 1,
    question:
      "11. A young male falls on his right side, resulting in right shoulder pain and limited movement. He is unable to touch his right elbow and palm to his chest simultaneously. What is the specific clinical sign present in this patient?",
    options: [
      "A. Dugas sign (+)",
      "B. Drawer test (+)",
      "C. Lasegue sign (+)",
      "D. Thomas sign (+)",
      "E. McMurray sign (+)",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2204",
    explanation:
      "Dugas sign is classically associated with glenohumeral dislocation. In the normal maneuver, the hand can rest on the opposite shoulder while the elbow comes toward the chest. Dislocation disrupts normal joint alignment and makes this difficult or impossible. The question's wording is imprecise but describes this sign.<br>Do not force painful movement in actual trauma; neurovascular assessment and appropriate radiographs are important. The other named tests examine different structures.",
    visualExplanation: [
      {
        type: "table",
        title: "Common orthopedic exam signs",
        headers: ["Test", "Main association"],
        rows: [
          ["Dugas", "Shoulder dislocation"],
          ["Drawer", "Knee cruciate ligament injury (context dependent)"],
          ["Lasègue / straight-leg raise", "Lumbosacral nerve root irritation"],
          ["Thomas", "Hip flexion contracture"],
          ["McMurray", "Meniscal injury"],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-12",
    number: "12",
    marks: 1,
    question:
      "12. A 27-year-old male office worker presents with recurrent swelling and pain in his left knee for 2 months without obvious cause. Previous X-rays showed 'no significant bony abnormality.' He was treated for 'synovitis' and underwent two joint aspirations, each yielding 60-80ml of yellow fluid. The swelling recurs intermittently. He is afebrile. Physical exam shows significant knee swelling without erythema or warmth, a positive patellar tap test, and mild tenderness around the knee. Which investigation is most diagnostic?",
    options: [
      "A. Left knee AP and lateral X-ray",
      "B. Left knee MRI",
      "C. Left knee CT",
      "D. Left knee Ultrasound",
      "E. Left knee joint aspiration for fluid analysis (cell count, biochemistry, acid-fast staining, and culture)",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2211",
    explanation:
      "A positive patellar tap means a sizable knee effusion: fluid in the joint lifts the patella away from the femur. Repeated swelling with no obvious trauma raises questions about chronic inflammatory or infectious monoarthritis, including tuberculosis.<br>The most etiologically useful listed test is aspiration for synovial fluid analysis, not simply another image. Cell count, differential, Gram stain/culture and crystal analysis help classify the fluid; mycobacterial studies are appropriate when TB is suspected. A negative acid-fast stain does not exclude TB, and synovial biopsy may be needed. MRI can show synovial or structural disease but cannot identify the organism by itself.",
    visualExplanation: [
      {
        type: "table",
        title: "What each test can tell us",
        headers: ["Investigation", "What it evaluates"],
        rows: [
          ["X-ray", "Bone and joint-space changes"],
          ["MRI", "Synovium, marrow, ligaments and soft tissue"],
          ["Ultrasound", "Effusion and aspiration guidance"],
          ["Synovial aspirate", "Cells, crystals and microbes"],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-13",
    number: "13",
    marks: 1,
    question:
      "13. A 19-year-old student has had pain in the distal right femur for 3 months, worse at night. Examination reveals a localized, warm, tender swelling on the medial side of the distal femur with dilated superficial veins and limited knee motion. X-ray shows a lytic lesion in the distal femur with a Codman triangle. What is the most likely diagnosis?",
    options: [
      "A. Chondrosarcoma",
      "B. Fibrosarcoma",
      "C. Osteosarcoma",
      "D. Giant Cell Tumor of bone",
      "E. Ewing's sarcoma",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2218",
    explanation:
      "Osteosarcoma is a malignant bone-forming tumor that produces osteoid (immature bone matrix). It often arises in the metaphysis of long bones around the knee in adolescents. Night pain, swelling, a destructive lesion and a Codman triangle are classic clues.<br>A Codman triangle is produced when an aggressive lesion rapidly lifts the periosteum away from the cortex. It is not unique to osteosarcoma. Ewing sarcoma is more often diaphyseal and may produce layered periosteal reaction; giant cell tumor is typically epiphyseal after growth plate closure. Imaging and biopsy are required for diagnosis.",
    visualExplanation: [
      {
        type: "table",
        title: "Bone tumors: exam patterns",
        headers: ["Tumor", "Typical pattern"],
        rows: [
          [
            "Osteosarcoma",
            "Adolescent; metaphysis around knee; aggressive periosteal reaction",
          ],
          [
            "Ewing sarcoma",
            "Child/adolescent; often diaphysis; layered periosteal reaction",
          ],
          ["Giant cell tumor", "Skeletally mature; epiphysis near joint"],
          ["Chondrosarcoma", "Usually older adults; cartilage-forming tumor"],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-14",
    number: "14",
    marks: 1,
    question:
      "14. A 30-year-old female presents with pain over the lateral aspect of the right elbow for 6 months. Physical exam reveals a positive Mills' sign. X-rays are normal. What is the key to both treatment and prevention of recurrence for this condition?",
    options: [
      "A. Local massage",
      "B. Functional exercise",
      "C. Early surgery",
      "D. Restriction of wrist movement",
      "E. Pharmacological therapy",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2225",
    explanation:
      "<b>Likely historical key: limiting provocative wrist motion.</b> A positive Mill's test suggests lateral epicondylitis (tennis elbow): pain where wrist extensor tendons, especially extensor carpi radialis brevis, attach at the lateral epicondyle.<br>Repeated gripping and resisted wrist extension can overload the tendon. Reducing painful repetitive loading addresses the trigger and helps prevent recurrence. This does not mean prolonged complete immobilization. Modern management includes activity modification followed by graded strengthening and flexibility work, so functional exercise is also important. Early surgery is not routine. The exam wording is less precise than current rehabilitation practice.",
  },

  {
    id: "surg2021a-mcq-15",
    number: "15",
    marks: 1,
    question:
      "15. A 45-year-old male patient presents with recent onset of neck pain accompanied by radiating pain and numbness in the right upper limb, particularly worsening after prolonged periods of working with his head down. Physical examination reveals decreased sensation in the C6 dermatome and weakness in the biceps brachii muscle on the right side. What is the most likely diagnosis for this patient?",
    options: [
      "A. Cervical spondylotic myelopathy",
      "B. Lumbar disc herniation",
      "C. Frozen shoulder",
      "D. Carpal tunnel syndrome",
      "E. Cubital tunnel syndrome",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2232",
    explanation:
      "<b>Correct clinical diagnosis: C6 cervical radiculopathy.</b><br>No exact correct option is provided. Option A may reflect an error in the question, because myelopathy and radiculopathy are different neurological conditions.<br><br><b>Diagnostic evidence:</b><br>1. Neck pain radiating into the upper limb suggests cervical nerve root involvement.<br>2. Reduced sensation in the C6 dermatome localizes the affected nerve root.<br>3. Biceps weakness supports C5-C6 motor involvement.<br><br><b>Mechanism:</b> Cervical disc herniation or degenerative foraminal narrowing may compress the C6 nerve root, commonly at the C5-C6 level.<br><br><b>Radiculopathy:</b> Nerve root dysfunction causing dermatomal sensory loss, myotomal weakness and reduced reflexes.<br><b>Myelopathy:</b> Spinal cord dysfunction, commonly associated with gait disturbance, hand clumsiness, hyperreflexia and pathological reflexes.<br><br>Carpal and cubital tunnel syndromes cannot adequately explain the combination of neck pain, C6 sensory loss and biceps weakness.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Clinical localization of C6 radiculopathy",
        root: {
          text: "C5-C6 disc pathology or foraminal narrowing",
          tone: "grey",
        },
        branches: [
          [
            {
              text: "C6 nerve root compression",
              tone: "amber",
            },
          ],
        ],
      },
      {
        type: "table",
        title: "C6 nerve root examination",
        headers: ["Function", "Typical finding"],
        rows: [
          ["Sensory", "Lateral forearm and thumb numbness"],
          ["Motor", "Biceps and wrist extension weakness"],
          ["Reflex", "Reduced brachioradialis reflex"],
        ],
      },
      {
        type: "table",
        title: "Radiculopathy vs myelopathy",
        headers: ["Feature", "Radiculopathy", "Myelopathy"],
        rows: [
          ["Structure", "Nerve root", "Spinal cord"],
          ["Pain", "Dermatomal radiation", "Variable"],
          ["Weakness", "Myotomal weakness", "Long-tract dysfunction"],
          [
            "Reflexes",
            "Reduced at affected root",
            "Often increased below lesion",
          ],
          [
            "Gait",
            "Usually preserved in cervical radiculopathy",
            "May be disturbed",
          ],
        ],
      },
      {
        type: "callout",
        text: "Unscored: cervical radiculopathy is the correct clinical diagnosis but is missing from the options.",
        tone: "amber",
      },
    ],
  },

  {
    id: "surg2021a-mcq-16",
    number: "16",
    marks: 1,
    question:
      "16. Male, 62 years old, reported recent poor sleep, weight loss, difficulty in urination, accompanied by discomfort in the upper abdomen. A mass in the right groin is gradually increasing and can enter the scrotum. Which symptom of the patient is related to the onset of this disease?",
    options: [
      "A. Difficulty in urination",
      "B. Discomfort in the upper abdomen",
      "C. Poor sleep",
      "D. Persistent hypertension",
      "E. Weight loss",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2240",
    explanation:
      "A groin mass extending into the scrotum suggests an inguinal hernia, classically an indirect hernia passing along the inguinal canal. Difficulty urinating can cause repeated straining, increasing intra-abdominal pressure and making a pre-existing hernia defect more apparent.<br>Other pressure-related factors include chronic cough, constipation and heavy straining. Not every groin hernia is caused by pressure alone; tissue weakness and anatomy also matter. Weight loss should be evaluated independently, not assumed to be the cause.",
  },
  {
    id: "surg2021a-mcq-17",
    number: "17",
    marks: 1,
    question:
      "17. A 34-year-old male was admitted to the hospital due to abdominal pain for one day. He experienced upper abdominal pain accompanied by fatigue, nausea, and vomiting. The pain then shifted to the umbilical region and finally localized to the right lower abdomen. One hour ago, the patient's abdominal pain suddenly lessened, followed by persistent full abdominal pain. Physical examination: T 39.5\u2103, acute appearance, full abdominal muscle tension, tenderness and rebound tenderness (+), especially in the right lower abdomen. Blood routine: WBC 18.5x10^9/L. The main anatomical basis for the change in the patient's condition is:",
    options: [
      "A. The appendiceal artery is a terminal vessel, leading to infarction, ischemia and necrosis",
      "B. The appendiceal vein drains into the portal vein, and bacterial emboli from the appendix can enter the liver via the portal vein",
      "C. The appendix mucosa and submucosa contain abundant lymphoid tissue, causing swelling and obstruction",
      "D. The appendix has slow peristalsis, and food residue and feces can become lodged, leading to necrosis",
      "E. The free edge of the appendiceal mesentery is shorter than the appendix, resulting in torsion and necrosis",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2247",
    explanation:
      "The sudden relief of localized pain followed by diffuse severe pain, fever, rebound and rigidity suggests appendix perforation with generalized peritonitis. The appendix is supplied by an appendicular artery running in the mesoappendix; it typically has limited collateral supply.<br>Luminal obstruction → increased pressure → impaired venous and arterial circulation → ischemia, gangrene and possible perforation. Lymphoid tissue swelling and fecaliths can initiate obstruction, but the question asks for the anatomical basis of the clinical deterioration: vulnerable terminal blood supply.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Appendicitis progresses to perforation",
        root: { text: "Luminal obstruction / inflammation", tone: "blue" },
        branches: [
          [
            { text: "Increased pressure and vascular compromise" },
            { text: "Ischemic gangrene" },
            { text: "Perforation → diffuse peritonitis" },
          ],
        ],
      },
    ],
  },

  {
    id: "surg2021a-mcq-18",
    number: "18",
    marks: 1,
    question:
      "18. A 48-year-old woman had abdominal pain for 8 hours. She had a history of duodenal ulcer. The X-ray of her abdomen showed free air under diaphragm. The likely diagnosis was NOT:",
    options: [
      "A. Perforation of duodenum",
      "B. Hysterorrhexis",
      "C. Torsion of ovarian pedicle",
      "D. Gallbladder perforation",
      "E. Perforation of gastric",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2254",
    explanation:
      "<b>Possible intended answer: C. Torsion of ovarian pedicle.</b><br>However, the question remains unscored because several options are not typical causes of pneumoperitoneum.<br><br><b>Clinical reasoning:</b> Free air under the diaphragm indicates pneumoperitoneum. In a patient with a history of duodenal ulcer, perforated peptic ulcer is the most likely actual diagnosis. Gas escapes from the gastrointestinal lumen into the peritoneal cavity.<br><br><b>A and E:</b> Duodenal and gastric perforations are classic causes of pneumoperitoneum.<br><b>B:</b> Hysterorrhexis means uterine rupture, which primarily causes hemorrhage.<br><b>C:</b> Ovarian pedicle torsion causes vascular obstruction, ischemia and potentially necrosis, rather than leakage of gastrointestinal gas.<br><b>D:</b> Gallbladder perforation usually causes bile leakage and biliary peritonitis, rather than free air. Rare exceptions exist.<br><br><b>Exam tip:</b> Pay attention to the word NOT. The question asks for an unlikely diagnosis, not the most likely diagnosis.",
    visualExplanation: [
      {
        title: "Perforation and pneumoperitoneum",
        src: "images/surg-q18-perforation-comparison.png",
        alt: "Comparison of abdominal conditions and mechanisms of pneumoperitoneum",
      },
      {
        type: "callout",
        text: "Remember: free air suggests leakage of gas, not simply leakage of acid, bile or blood.",
        tone: "blue",
      },
      {
        type: "callout",
        text: "Possible intended answer: C. This question remains unscored because B and D are also atypical causes of pneumoperitoneum.",
        tone: "amber",
      },
    ],
  },

  {
    id: "surg2021a-mcq-19",
    number: "19",
    marks: 1,
    question:
      "19. A male patient, 32 years old, with a chief complaint of anal pain during and after defecation, physical examination shows the ulcer in the lower portion of the anal canal. The patient may be diagnosed with:",
    options: [
      "A. Colon cancer",
      "B. Prolapse of the Rectum",
      "C. Hemorrhoids",
      "D. Anal fissure",
      "E. Rectal cancer",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2261",
    explanation:
      "A fissure is a split or tear (แผลปริ). An anal fissure is a tear of the anal canal lining, usually posterior midline. Hard stool can initiate injury. Internal anal sphincter spasm decreases perfusion and prolongs pain/healing.<br>The classic clue is sharp pain during stool passage that can persist afterward, sometimes with a small amount of bright red blood. Internal hemorrhoids more commonly cause painless bleeding, although thrombosed external hemorrhoids can hurt. Persistent atypical ulceration warrants evaluation.",
  },
  {
    id: "surg2021a-mcq-20",
    number: "20",
    marks: 1,
    question:
      "20. A 35-year-old woman diagnosed with hyperthyroidism undergoes subtotal thyroidectomy. After surgery, she develops neck swelling, dyspnea, and agitation. The most likely cause is:",
    options: [
      "A. Hypocalcemia",
      "B. Superior laryngeal nerve injury",
      "C. Thyroid storm",
      "D. Neck hematoma compressing the airway",
      "E. Postoperative infection",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2269",
    explanation:
      "A postoperative hematoma is an accumulation of blood in tissue. The neck is a confined space, so bleeding after thyroidectomy can compress the airway and cause edema, respiratory distress and agitation from hypoxia.<br>This is an airway emergency requiring immediate surgical and anesthetic help. Hypocalcemia more typically causes tingling, tetany or cramps; recurrent laryngeal nerve injury can cause voice changes or stridor but not an expanding neck swelling. Thyroid storm produces systemic hypermetabolic findings such as marked tachycardia and fever.",
    visualExplanation: [
      {
        type: "table",
        title: "Important thyroidectomy complications",
        headers: ["Complication", "Key clue"],
        rows: [
          ["Neck hematoma", "Neck swelling + breathing difficulty"],
          [
            "Recurrent laryngeal nerve injury",
            "Hoarseness; bilateral injury may obstruct airway",
          ],
          ["Hypocalcemia", "Perioral tingling, tetany"],
          [
            "Thyroid storm",
            "High fever, severe tachycardia, systemic deterioration",
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-21",
    number: "21",
    marks: 1,
    question:
      "21. Mr. Li, 25 years old, has had chills and remittent high fever for half a month, accompanied by right upper abdominal pain, enlargement of the right lobe of the liver with obvious tenderness. The white blood cell count is 18x10^9/L, and B-ultrasound shows a 5cm cystic hypoechoic area in the left hepatic region. The appropriate treatment is:",
    options: [
      "A. High-dose effective antibiotics",
      "B. High-dose metronidazole",
      "C. Percutaneous liver aspiration and drainage of pus",
      "D. Left hepatic lobectomy",
      "E. Exploratory laparotomy and incision drainage",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2276",
    explanation:
      "Prolonged fever, chills, high WBC count, RUQ pain and a hypoechoic cystic liver lesion suggest a liver abscess. A collection of pus is poorly cleared by antibiotics alone when large or persistent, so image-guided aspiration/drainage both obtains a culture and provides source control.<br>The best listed intervention for a symptomatic 5 cm suspected pyogenic abscess is percutaneous drainage, together with appropriate antibiotics (not drainage alone). Amoebic liver abscess may be treated differently, commonly with metronidazole followed by a luminal agent; the question does not establish amoebiasis. Surgery is reserved for specific complications or drainage failure.",
  },
  {
    id: "surg2021a-mcq-22",
    number: "22",
    marks: 1,
    question:
      "22. A 45-year-old male presents with upper abdominal pain for 4 days, accompanied by nausea and vomiting of a small amount of gastric contents. Physical examination reveals upper abdominal tenderness and suspected scleral icterus. The body temperature is 38\u2103, white blood cell count is 15x10^9/L, serum amylase is 64 Winslow units, and urine amylase is 326 Winslow units. The most likely diagnosis is:",
    options: [
      "A. Acute pancreatitis",
      "B. Acute cholecystitis",
      "C. Acute cholangitis",
      "D. Acute mesenteric lymphadenitis",
      "E. Perforated peptic ulcer",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2283",
    explanation:
      "<b>Likely intended diagnosis: acute pancreatitis.</b> Amylase digests starch and is released from injured pancreatic acinar cells. Several days after an episode, serum amylase may fall while urinary amylase remains raised. This delayed presentation and the historical urine measurement are the intended clues; jaundice can suggest biliary pancreatitis.<br>The reported Winslow units are archaic and lack a supplied reference interval. Do not convert them to modern U/L or conclude pancreatitis is confirmed. Acute cholangitis and cholecystitis remain alternatives.<br><b>Current diagnosis:</b> Two of three criteria are generally needed: typical pain, serum lipase/amylase at least about three times the upper reference limit, or characteristic imaging. Lipase is generally preferred. Reference: ACG 2024; RCPA manual, urinary amylase.",
    visualExplanation: [
      {
        type: "list",
        title: "Acute pancreatitis — usually 2 of 3",
        items: [
          "Characteristic acute epigastric pain",
          "Serum lipase / amylase ≥3 times upper reference limit",
          "Characteristic imaging findings",
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-23",
    number: "23",
    marks: 1,
    question:
      "23. A 42-year-old male underwent splenectomy and periesophageal devascularization for variceal bleeding due to portal hypertension one year ago. He has had melena for 2 days, 3 times a day, each time about 200ml. The hemoglobin is 80g/L, and blood pressure is 12/8kPa (90/60mmHg). The first consideration for examination is:",
    options: [
      "A. Emergency gastrointestinal barium meal examination",
      "B. Emergency gastroscopy",
      "C. Hemostasis first, then gastroscopy after the patient's condition improves",
      "D. Selective arteriography",
      "E. Percutaneous transhepatic portography and coronary vein embolization",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2290",
    explanation:
      "Melena means black, tarry stool caused by digested blood. This patient with portal hypertension and prior variceal bleeding has significant suspected upper GI hemorrhage. Gastroscopy can identify bleeding varices or another lesion and offer endoscopic hemostasis.<br><b>Sequence matters:</b> Blood pressure 90/60 requires immediate assessment and initial resuscitation. In suspected variceal bleeding, early vasoactive therapy and antibiotic prophylaxis are generally used, followed by urgent endoscopy when safely possible. The option “hemostasis first, then gastroscopy” is too ambiguous: endoscopy itself is often needed to achieve hemostasis and should not be delayed until bleeding has fully stopped. Contrast barium studies are inappropriate in active upper GI bleeding.<br>Reference: Baveno VII consensus.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Acute suspected variceal bleeding",
        root: { text: "Assess airway and circulation", tone: "blue" },
        branches: [
          [
            { text: "Initial resuscitation + indicated early medications" },
            { text: "Urgent endoscopy once safe" },
            { text: "Identify and treat the source" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-24",
    number: "24",
    marks: 1,
    question:
      "24. Male, 48 years old, Right upper quadrant pain for 2 month, HBsAg+, 5cm x 4cm mass was found in the left lobe of the liver by Ultrasound. The Diagnosis is most likely:",
    options: [
      "A. Liver cancer",
      "B. Liver cirrhosis",
      "C. Hepatic echinococcosis",
      "D. Hepatic hemangioma",
      "E. Bacterial liver abscess",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2297",
    explanation:
      "A positive HBsAg indicates current hepatitis B infection. A solid liver mass and persistent RUQ pain raise suspicion for hepatocellular carcinoma (HCC), a primary liver malignancy. Chronic HBV increases HCC risk even without established cirrhosis.<br>The exam's most likely diagnosis is liver cancer, but ultrasound does not establish histology. Multiphasic contrast CT/MRI can show arterial-phase hyperenhancement and later washout in appropriate at-risk patients; AFP is supportive, not diagnostic by itself. A hemangioma, abscess and other lesions remain possible until imaging evaluation.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Suspicious liver mass in HBV",
        root: { text: "HBV risk + liver lesion", tone: "blue" },
        branches: [
          [
            { text: "Multiphasic contrast CT or MRI" },
            { text: "Assess enhancement pattern and risk context" },
            { text: "Diagnosis / further evaluation" },
          ],
        ],
      },
    ],
  },

  {
    id: "surg2021a-mcq-25",
    number: "25",
    marks: 1,
    question:
      "25. A 49-year-old female with a history of schistosomiasis presents with fatigue and anorexia for 3 months. Physical examination: spleen palpable 5cm below the costal margin, hard in texture. Laboratory results: WBC 2.5x10^9/L, Plt 70x10^9/L, portal vein diameter 1.5cm. What type of portal hypertension does this patient have?",
    options: [
      "A. Prehepatic type",
      "B. Intrahepatic type (presinusoidal)",
      "C. Intrahepatic type (sinusoidal)",
      "D. Intrahepatic type (postsinusoidal)",
      "E. Posthepatic type",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2304",
    explanation:
      "Portal hypertension means raised pressure in the portal venous system. In schistosomiasis, eggs lodge in small portal vessels within the liver, triggering granulomatous inflammation and periportal fibrosis before blood reaches the hepatic sinusoids (presinusoidal).<br>Raised portal pressure congests the spleen; hypersplenism can contribute to leukopenia and thrombocytopenia. The association of prior schistosomiasis, splenomegaly, low WBC/platelets and enlarged portal vein fits this mechanism.<br>Cirrhosis typically causes sinusoidal resistance; portal vein thrombosis is prehepatic; hepatic vein obstruction and right-heart failure are outflow causes.",
    visualExplanation: [
      {
        type: "table",
        title: "Portal hypertension by obstruction site",
        headers: ["Site", "Example"],
        rows: [
          ["Prehepatic", "Portal vein thrombosis"],
          ["Intrahepatic presinusoidal", "Schistosomiasis"],
          ["Intrahepatic sinusoidal", "Cirrhosis"],
          ["Intrahepatic postsinusoidal", "Sinusoidal obstruction syndrome"],
          [
            "Posthepatic / outflow",
            "Budd–Chiari or right-heart failure (classification varies)",
          ],
        ],
      },
    ],
  },

  {
    id: "surg2021a-mcq-26",
    images: ["images/surg2021a_mcq26-28.jpg"],
    number: "26",
    marks: 1,
    question: "26. What is the most likely preliminary diagnosis?",
    options: [
      "A. L3-4 vertebral metastatic tumor",
      "B. L4 vertebral compression fracture",
      "C. L3-4 spinal tuberculosis",
      "D. L3-4 vertebral myeloma",
      "E. L3-4 vertebral eosinophilic granuloma",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2313, shared stem paragraph 2312",
    caseText:
      "A 38-year-old female presents to the outpatient department with 'low back pain for 6 months, worsened over the past 3 weeks.' She received acupuncture and physiotherapy at a local hospital with poor results. There is no history of trauma. Physical exam: slow gait, tenderness and percussion pain over the lumbar spine, limited flexion. Sensation and motor function in both lower limbs are normal. The X-ray film is shown below.",
    explanation:
      "The most likely preliminary diagnosis is L3-4 spinal tuberculosis (Pott disease).<br><b>Clinical clues:</b> Chronic progressive back pain, vertebral tenderness, percussion pain, limited lumbar flexion and no history of trauma.<br><b>Mechanism:</b> Mycobacterium tuberculosis spreads through the bloodstream to the vertebral bodies, causing inflammation, bone destruction and possible involvement of the adjacent intervertebral disc.<br><b>Typical imaging:</b> Adjacent vertebral endplate destruction, disc-space narrowing, paravertebral cold abscess and possible vertebral collapse.<br>Normal motor and sensory function does not exclude spinal tuberculosis. Metastatic tumors usually preserve the intervertebral disc initially.<br>This item remains unscored because the low-resolution radiograph does not establish the diagnosis. Further imaging and tissue sampling may be required for confirmation.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Pathogenesis of spinal tuberculosis",
        root: {
          text: "Hematogenous spread of Mycobacterium tuberculosis",
          tone: "blue",
        },
        branches: [
          [
            {
              text: "Infection of vertebral bodies",
            },
            {
              text: "Endplate and bone destruction",
              tone: "amber",
            },
            {
              text: "Disc-space narrowing and possible vertebral collapse",
              tone: "red",
            },
          ],
        ],
      },
      {
        type: "table",
        title: "Differential diagnosis",
        headers: ["Disease", "Typical clue"],
        rows: [
          [
            "Spinal tuberculosis",
            "Adjacent vertebral destruction and disc involvement",
          ],
          ["Metastatic tumor", "Disc space usually preserved initially"],
          ["Compression fracture", "Reduced vertebral body height"],
          ["Multiple myeloma", "Osteolytic bone lesions"],
          [
            "Eosinophilic granuloma",
            "May cause vertebra plana, especially in children",
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-27",
    images: ["images/surg2021a_mcq26-28.jpg"],
    number: "27",
    marks: 1,
    question:
      "27. Which imaging study is most significant for confirming the diagnosis?",
    options: [
      "A. Whole-body bone scan",
      "B. Whole-body PET-CT",
      "C. Full spine standing X-rays with dynamic views",
      "D. Lumbar spine CT and MRI",
      "E. Hip joint CT and MRI",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2320, shared stem paragraph 2312",
    caseText:
      "A 38-year-old female presents to the outpatient department with 'low back pain for 6 months, worsened over the past 3 weeks.' She received acupuncture and physiotherapy at a local hospital with poor results. There is no history of trauma. Physical exam: slow gait, tenderness and percussion pain over the lumbar spine, limited flexion. Sensation and motor function in both lower limbs are normal. The X-ray film is shown below.",
    explanation:
      "Lumbar spine CT and MRI are the most appropriate imaging investigations among the available options.<br><b>CT:</b> Demonstrates bone destruction, endplate erosion and vertebral structural abnormalities. It can also guide biopsy.<br><b>MRI:</b> Evaluates bone marrow, intervertebral discs, soft tissues, abscesses and neural compression. MRI is particularly sensitive for spinal infection.<br>Imaging supports the diagnosis, but definitive etiological confirmation may require tissue biopsy, histopathology and microbiological testing for Mycobacterium tuberculosis.",
    visualExplanation: [
      {
        type: "table",
        title: "Spine imaging roles",
        headers: ["Investigation", "Main strength"],
        rows: [
          [
            "X-ray",
            "Alignment, disc-space narrowing and gross bone destruction",
          ],
          ["CT", "Bone destruction, endplate erosion and biopsy guidance"],
          ["MRI", "Marrow, discs, abscesses and neural compression"],
          ["Biopsy", "Histopathological and microbiological confirmation"],
        ],
      },
      {
        type: "callout",
        tone: "blue",
        text: "Memory: CT = bone details. MRI = marrow, discs, nerves and soft tissues.",
      },
    ],
  },
  {
    id: "surg2021a-mcq-28",
    images: ["images/surg2021a_mcq26-28.jpg"],
    number: "28",
    marks: 1,
    question: "28. What is the preferred initial treatment option?",
    options: [
      "A. L4 corpectomy with artificial vertebral body replacement and fusion",
      "B. L4 vertebroplasty/kyphoplasty",
      "C. Intravenous broad-spectrum third-generation cephalosporins",
      "D. Radiotherapy combined with chemotherapy",
      "E. Standard anti-tuberculosis therapy",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2327, shared stem paragraph 2312",
    caseText:
      "A 38-year-old female presents to the outpatient department with 'low back pain for 6 months, worsened over the past 3 weeks.' She received acupuncture and physiotherapy at a local hospital with poor results. There is no history of trauma. Physical exam: slow gait, tenderness and percussion pain over the lumbar spine, limited flexion. Sensation and motor function in both lower limbs are normal. The X-ray film is shown below.",
    explanation:
      "Assuming spinal tuberculosis is the intended diagnosis in Q26, standard multidrug anti-tuberculosis therapy is the preferred initial treatment for uncomplicated disease.<br><b>Etiological treatment:</b> Isoniazid, rifampicin, pyrazinamide and ethambutol (HRZE), followed by continuation therapy according to guidelines and drug susceptibility.<br><b>Supportive treatment:</b> Analgesia, nutritional support, appropriate spinal protection and rehabilitation.<br><b>Surgical indications:</b> Significant neurological compression, spinal instability, severe progressive deformity, selected abscesses or failure of medical treatment.<br>In clinical practice, the diagnosis should be established and spinal stability assessed before selecting definitive treatment. This item remains unscored because it depends on the unconfirmed diagnosis in Q26.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Treatment strategy for spinal tuberculosis",
        root: {
          text: "Confirmed spinal tuberculosis",
          tone: "blue",
        },
        branches: [
          [
            {
              text: "Uncomplicated disease",
              tone: "green",
            },
            {
              text: "Standard multidrug anti-TB therapy",
              tone: "green",
            },
            {
              text: "Supportive care and rehabilitation",
            },
          ],
          [
            {
              text: "Neurological compression, instability or progressive deformity",
              tone: "amber",
            },
            {
              text: "Consider surgical intervention",
              tone: "red",
            },
            {
              text: "Continue appropriate anti-TB therapy",
            },
          ],
        ],
      },
      {
        type: "acronym",
        title: "First-line anti-tuberculosis drugs (HRZE)",
        rows: [
          {
            label: "H",
            text: "Isoniazid",
            detail: "Inhibits mycolic acid synthesis",
            tone: "blue",
          },
          {
            label: "R",
            text: "Rifampicin",
            detail: "Inhibits bacterial RNA synthesis",
            tone: "blue",
          },
          {
            label: "Z",
            text: "Pyrazinamide",
            detail: "Active against TB in acidic environments",
            tone: "blue",
          },
          {
            label: "E",
            text: "Ethambutol",
            detail: "Inhibits arabinogalactan synthesis",
            tone: "blue",
          },
        ],
      },
    ],
  },

  {
    id: "surg2021a-mcq-29",
    number: "29",
    marks: 1,
    question: "29. The most likely diagnosis is:",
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
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2335, shared stem paragraph 2334",
    caseText:
      "A 40-year-old porter was injured in his chest and back by heavy objects. Physical examination: tenderness at spinous processes between thoracic 12 and lumbar 1, increased distance between spinous processes, weakness of both lower limbs.",
    explanation:
      "A heavy-object injury with focal thoracolumbar tenderness, abnormal interspinous spacing and bilateral lower limb weakness suggests a vertebral fracture with spinal cord/conus or nerve-root injury. The widened gap can indicate disruption of posterior stabilizing ligaments.<br>Disc herniation and chronic spinal disease do not best explain the immediate trauma and focal deformity. The priority is spinal trauma assessment, maintaining appropriate spinal precautions and urgent imaging; the neurological injury level requires examination and imaging.",
  },
  {
    id: "surg2021a-mcq-30",
    number: "30",
    marks: 1,
    question:
      "30. The patient was finally diagnosed as thoracic 12 vertebral burst fracture and needs further treatment. Which examination is the most meaningful for the patient?",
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
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2342, shared stem paragraph 2334",
    caseText:
      "A 40-year-old porter was injured in his chest and back by heavy objects. Physical examination: tenderness at spinous processes between thoracic 12 and lumbar 1, increased distance between spinous processes, weakness of both lower limbs.",
    explanation:
      "A burst fracture results when axial loading breaks a vertebral body and may drive fragments backward into the canal. The patient has neurologic weakness, so MRI is the most meaningful listed test for assessing spinal cord/conus compression, edema, epidural bleeding and ligamentous injury.<br>CT is usually essential for defining fracture morphology but is not listed. ECG, coagulation testing and abdominal ultrasound may help associated trauma or preoperative assessment but cannot establish spinal canal and soft-tissue injury.",
  },
  {
    id: "surg2021a-mcq-31",
    number: "31",
    marks: 1,
    question: "31. The most likely diagnosis is:",
    options: [
      "A. Nodular goiter",
      "B. Thyroid adenoma",
      "C. Subacute thyroiditis",
      "D. Hashimoto thyroiditis",
      "E. Thyroid carcinoma",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2350, shared stem paragraph 2349",
    caseText:
      "A 45-year-old woman has had a right anterior neck mass for 2 years, which has enlarged rapidly in recent weeks. Physical examination reveals enlargement of the right thyroid lobe with a hard consistency and poor mobility. Enlarged ipsilateral cervical lymph nodes are palpable. There are no obvious signs of hyperthyroidism or hypothyroidism.",
    explanation:
      "A thyroid mass that becomes larger rapidly, feels hard, moves poorly and is associated with enlarged cervical nodes is concerning for thyroid malignancy. Normal thyroid function does not exclude cancer: many thyroid cancers do not secrete excess thyroid hormone.<br>Adenoma and nodular goiter are often benign and mobile; subacute thyroiditis typically causes pain/tenderness; Hashimoto disease often presents with diffuse thyroid changes. Ultrasound risk assessment, fine-needle aspiration where indicated and nodal assessment clarify diagnosis.",
  },
  {
    id: "surg2021a-mcq-32",
    number: "32",
    marks: 1,
    question: "32. The preferred treatment for this patient is:",
    options: [
      "A. Long-term oral antithyroid drug therapy",
      "B. Radioiodine therapy",
      "C. Thyroidectomy with cervical lymph node dissection",
      "D. Observation and follow-up only",
      "E. Hormone therapy",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2357, shared stem paragraph 2349",
    caseText:
      "A 45-year-old woman has had a right anterior neck mass for 2 years, which has enlarged rapidly in recent weeks. Physical examination reveals enlargement of the right thyroid lobe with a hard consistency and poor mobility. Enlarged ipsilateral cervical lymph nodes are palpable. There are no obvious signs of hyperthyroidism or hypothyroidism.",
    explanation:
      "The best listed treatment for a confirmed resectable thyroid carcinoma with nodal metastases is thyroid surgery with therapeutic cervical lymph node dissection. Extent depends on tumor histology, stage, local invasion and involved compartments.<br>Antithyroid drugs manage hyperthyroidism, not typical thyroid cancer. Radioiodine can be useful in selected differentiated cancers after surgery, not as a universal substitute. Observation alone is for selected low-risk disease rather than this concerning presentation. Rapid enlargement may also represent a distinct histology that changes management, so confirm diagnosis and plan with a specialist.",
  },
  {
    id: "surg2021a-mcq-33",
    number: "33",
    marks: 1,
    question:
      "33. The structure that must be most carefully protected during surgery is:",
    options: [
      "A. External jugular vein",
      "B. Recurrent laryngeal nerve",
      "C. External branch of the superior laryngeal nerve",
      "D. Common carotid artery",
      "E. Vagus nerve",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2364, shared stem paragraph 2349",
    caseText:
      "A 45-year-old woman has had a right anterior neck mass for 2 years, which has enlarged rapidly in recent weeks. Physical examination reveals enlargement of the right thyroid lobe with a hard consistency and poor mobility. Enlarged ipsilateral cervical lymph nodes are palpable. There are no obvious signs of hyperthyroidism or hypothyroidism.",
    explanation:
      "The recurrent laryngeal nerve (RLN) courses close to the thyroid, often in the tracheoesophageal groove, and supplies nearly all intrinsic laryngeal muscles except cricothyroid. Unilateral injury causes vocal fold dysfunction/hoarseness; bilateral injury can compromise the airway.<br>The external branch of the superior laryngeal nerve supplies cricothyroid and is also important to protect: injury reduces ability to produce high-pitched voice. Major vessels and parathyroid glands must also be preserved when appropriate. Among the choices the RLN is the classic most critical nerve.",
    visualExplanation: [
      {
        type: "table",
        title: "Laryngeal nerves in thyroid surgery",
        headers: ["Nerve", "Function", "Injury clue"],
        rows: [
          [
            "Recurrent laryngeal",
            "Most intrinsic laryngeal muscles",
            "Hoarseness; bilateral airway risk",
          ],
          [
            "External superior laryngeal",
            "Cricothyroid",
            "Weak high pitch / vocal fatigue",
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-34",
    number: "34",
    marks: 1,
    question: "34. The possible diagnosis of X-ray is:",
    options: [
      "A. Appendicitis",
      "B. Colon cancer",
      "C. Volvulus",
      "D. Gastric perforation",
      "E. Duodenal perforation",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2372, shared stem paragraph 2371",
    caseText:
      "A 70 year old male suffered from abdominal pain for 8 hours, accompanied by nausea and vomiting. The body temperature was 38.8\u2103, the heart rate was 110 times / min, the blood pressure was 108/63mmHg, the physical examination found Plate-like abdomen. The tenderness was mainly in the left lower abdomen, and the rebound pain was obvious. Blood routine WBC 18 x 10^9/L, Neutrophil percentage 85%. Abdominal X-ray showed beak sign:",
    explanation:
      "Volvulus means twisting of bowel around its mesenteric attachment. A twisted sigmoid colon can close the bowel lumen at two points, causing a closed-loop obstruction and compromising venous then arterial flow.<br>The “bird-beak” sign describes tapering of the bowel toward a twist, commonly seen on contrast studies or CT. Here it is stated in the text even though no image is attached. Older age and LLQ tenderness fit sigmoid volvulus. The rigidity and fever suggest ischemia or perforation rather than uncomplicated obstruction.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Why volvulus is dangerous",
        root: { text: "Bowel twists on mesentery", tone: "blue" },
        branches: [
          [
            { text: "Closed-loop obstruction" },
            { text: "Venous congestion / arterial compromise" },
            { text: "Ischemia and possible perforation" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-35",
    number: "35",
    marks: 1,
    question: "35. Which one is NOT needed for further inspection?",
    options: [
      "A. Abdominal puncture",
      "B. Abdominal CT",
      "C. Detection of pulmonary ventilation function",
      "D. Electrocardiogram",
      "E. Liver function, electrolyte",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2380, shared stem paragraph 2371",
    caseText:
      "A 70 year old male suffered from abdominal pain for 8 hours, accompanied by nausea and vomiting. The body temperature was 38.8\u2103, the heart rate was 110 times / min, the blood pressure was 108/63mmHg, the physical examination found Plate-like abdomen. The tenderness was mainly in the left lower abdomen, and the rebound pain was obvious. Blood routine WBC 18 x 10^9/L, Neutrophil percentage 85%. Abdominal X-ray showed beak sign:",
    explanation:
      "Formal pulmonary ventilation function testing (spirometry) is an elective respiratory assessment and would delay urgent management of likely ischemic volvulus with peritonitis. Basic cardiorespiratory assessment, ECG and laboratory tests help evaluate resuscitation and operative risk.<br>CT can clarify ischemia/perforation if the patient is stable and it does not delay surgery. Abdominal puncture is an older selective investigation, not routinely necessary when peritonitis is obvious; this is why the wording is imperfect. The clearest unnecessary listed investigation in this emergency is formal pulmonary function testing.",
  },
  {
    id: "surg2021a-mcq-36",
    number: "36",
    marks: 1,
    question: "36. Correct treatment is:",
    options: [
      "A. Abandonment of treatment",
      "B. Conservative treatment",
      "C. No treatment required",
      "D. Surgical treatment after conservative treatment",
      "E. Direct operation",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2387, shared stem paragraph 2371",
    caseText:
      "A 70 year old male suffered from abdominal pain for 8 hours, accompanied by nausea and vomiting. The body temperature was 38.8\u2103, the heart rate was 110 times / min, the blood pressure was 108/63mmHg, the physical examination found Plate-like abdomen. The tenderness was mainly in the left lower abdomen, and the rebound pain was obvious. Blood routine WBC 18 x 10^9/L, Neutrophil percentage 85%. Abdominal X-ray showed beak sign:",
    explanation:
      "A board-like abdomen, rebound tenderness, fever and tachycardia indicate peritonitis and potential bowel ischemia/perforation. Urgent surgery after initial resuscitation and antibiotics is the appropriate pathway, rather than delaying for a conservative trial.<br>In uncomplicated sigmoid volvulus without signs of ischemia or perforation, endoscopic detorsion may be used first followed by definitive surgical planning. Here the peritoneal signs change the treatment decision. “Direct operation” does not mean skipping essential resuscitation.",
    visualExplanation: [
      {
        type: "table",
        title: "Sigmoid volvulus treatment decision",
        headers: ["Presentation", "Management concept"],
        rows: [
          [
            "Stable, no ischemia or peritonitis",
            "Endoscopic detorsion; plan definitive treatment",
          ],
          [
            "Peritonitis, perforation or ischemia",
            "Urgent operative source control with resuscitation",
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-37",
    number: "37",
    marks: 1,
    question: "37. What is the most likely cause of confusion in this patient?",
    options: [
      "A. Hypoglycemic coma",
      "B. Cerebral hemorrhage",
      "C. Hepatorenal failure",
      "D. Hepatic encephalopathy",
      "E. Electrolyte disturbance",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2395, shared stem paragraph 2394",
    caseText:
      "A 56-year-old male is admitted with 'melena for 1 week and confusion for 2 days'. He has a 12-year history of hepatitis B-related liver cirrhosis. Physical examination: lethargic but responsive to verbal stimuli, icteric skin and sclera, abdominal distension, positive shifting dullness. Laboratory results: blood ammonia 120umol/L, ALT 85U/L, AST 102U/L, prothrombin time prolonged by 6 seconds.",
    explanation:
      "Hepatic encephalopathy (HE, ภาวะสมองทำงานผิดปกติจากโรคตับ) is a reversible spectrum of brain dysfunction due to liver insufficiency and/or portosystemic shunting. The history of cirrhosis, ascites, jaundice, melena and new confusion strongly suggests overt HE.<br>Ammonia is an important contributor but its blood concentration alone cannot diagnose or grade HE. Always consider hypoglycemia, infection, intracranial events, medications and electrolyte abnormalities in altered mental status. The prolonged prothrombin time also suggests impaired hepatic synthetic function.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Why cirrhosis can affect the brain",
        root: {
          text: "Liver dysfunction + portosystemic shunts",
          tone: "blue",
        },
        branches: [
          [
            { text: "Less detoxification of gut-derived substances" },
            { text: "Ammonia and other factors affect brain" },
            { text: "Confusion / altered consciousness" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-38",
    number: "38",
    marks: 1,
    question:
      "38. What is the most likely trigger for the above complication in this patient?",
    options: [
      "A. Infection",
      "B. Upper gastrointestinal bleeding",
      "C. Large-volume paracentesis",
      "D. Improper use of diuretics",
      "E. High-protein diet",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2402, shared stem paragraph 2394",
    caseText:
      "A 56-year-old male is admitted with 'melena for 1 week and confusion for 2 days'. He has a 12-year history of hepatitis B-related liver cirrhosis. Physical examination: lethargic but responsive to verbal stimuli, icteric skin and sclera, abdominal distension, positive shifting dullness. Laboratory results: blood ammonia 120umol/L, ALT 85U/L, AST 102U/L, prothrombin time prolonged by 6 seconds.",
    explanation:
      "Melena started before the confusion, making upper GI bleeding the most likely precipitant in this case. Blood in the intestine acts as a large nitrogen load. Gut processes generate ammonia from nitrogenous substrates, and a cirrhotic liver cannot adequately clear that load.<br>Infection, dehydration, constipation, electrolyte abnormalities, sedatives and excessive diuresis can also precipitate HE. Search for and correct these rather than treating an ammonia laboratory number alone.",
    visualExplanation: [
      {
        type: "diagram",
        title: "GI bleeding triggers HE",
        root: { text: "Blood enters GI tract", tone: "blue" },
        branches: [
          [
            { text: "Protein / nitrogen breakdown" },
            { text: "More ammonia production" },
            { text: "Impaired liver clearance" },
            { text: "Neurologic dysfunction" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-39",
    number: "39",
    marks: 1,
    question: "39. What is the primary emergency measure for this patient?",
    options: [
      "A. Ammonia-lowering therapy",
      "B. Intravenous hemostatic agents",
      "C. Abdominal paracentesis",
      "D. Intravenous branched-chain amino acids",
      "E. Artificial liver support therapy",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2409, shared stem paragraph 2394",
    caseText:
      "A 56-year-old male is admitted with 'melena for 1 week and confusion for 2 days'. He has a 12-year history of hepatitis B-related liver cirrhosis. Physical examination: lethargic but responsive to verbal stimuli, icteric skin and sclera, abdominal distension, positive shifting dullness. Laboratory results: blood ammonia 120umol/L, ALT 85U/L, AST 102U/L, prothrombin time prolonged by 6 seconds.",
    explanation:
      "Ammonia-lowering treatment, usually lactulose for overt HE when appropriate, is the best listed HE-directed measure. Lactulose is a nonabsorbed sugar metabolized in the colon; acidification favors conversion of NH₃ to less absorbable NH₄⁺, and laxation reduces intestinal nitrogen burden.<br><b>Clinical priority:</b> With active GI bleeding and confusion, assess airway and circulation urgently and treat the bleeding source and other precipitants alongside HE therapy. The option “IV hemostatic agents” alone does not describe adequate hemorrhage management. Rifaximin is commonly used as add-on therapy in selected cases. Do not delay evaluation of alternative causes of confusion.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Lactulose mechanism",
        root: { text: "Nonabsorbed lactulose reaches colon", tone: "blue" },
        branches: [
          [
            { text: "Bacterial fermentation lowers pH" },
            { text: "Less freely absorbed ammonia + stool clearance" },
            { text: "Reduced intestinal nitrogen load" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2021a-mcq-40",
    number: "40",
    marks: 1,
    question:
      "40. Which substance accumulation is mainly associated with the pathogenesis of hepatic encephalopathy in this patient?",
    options: [
      "A. Urea",
      "B. Creatinine",
      "C. Ammonia",
      "D. Bilirubin",
      "E. Albumin",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2021-A (2026), paragraph 2416, shared stem paragraph 2394",
    caseText:
      "A 56-year-old male is admitted with 'melena for 1 week and confusion for 2 days'. He has a 12-year history of hepatitis B-related liver cirrhosis. Physical examination: lethargic but responsive to verbal stimuli, icteric skin and sclera, abdominal distension, positive shifting dullness. Laboratory results: blood ammonia 120umol/L, ALT 85U/L, AST 102U/L, prothrombin time prolonged by 6 seconds.",
    explanation:
      "Ammonia is generated during nitrogen metabolism, including gut bacterial activity. A healthy liver converts much of it to urea for renal excretion. Cirrhosis and portosystemic shunting reduce this clearance.<br>In the brain, astrocytes convert ammonia and glutamate to glutamine, which contributes to osmotic and cellular stress; inflammation and altered neurotransmission also participate. Urea is a detoxification product rather than the principal substance implicated in HE. Bilirubin causes jaundice, creatinine reflects renal function, albumin reflects hepatic synthesis. Ammonia concentration does not perfectly correlate with HE severity.",
  },
];
Object.defineProperty(myQuestionBank, "mcqImportHistory", {
  value: {
    paperId: "surg2021a",
    legacy: { "mcq-v1:d759ed62:27056": ["d759ed62:27056"] },
  },
});
