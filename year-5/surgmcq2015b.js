// Surgery II Final (Ploy).docx, 2015-B. Answer key pending.
const myQuestionBank = [
  {
    id: "surg2015b-mcq-1",
    number: "1",
    marks: 1,
    question:
      "1. Male, 60 years old, with paroxysmal abdominal pain accompanied by frequent vomiting, stopped exhausting and defecation for 8 hours. Two years ago, a partial gastrectomy was performed for duodenal ulcer perforation. Physical examination: a slight abdominal swelling, the most likely diagnosis of upper abdominal tenderness is ( )",
    options: [
      "A. Adhesive intestinal obstruction",
      "B. Intussusception",
      "C. Mesenteric vascular embolization",
      "D. Gastrointestinal anastomotic obstruction",
      "E. Abdominal hernia",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 185",
    explanation:
      "Adhesions (พังผืด) are fibrous bands that can form after abdominal surgery. They may kink or trap bowel loops and cause mechanical obstruction. This patient previously had gastric surgery and now has colicky pain, vomiting, distension and obstipation (inability to pass stool or flatus).<br>Intussusception and hernia are other mechanical causes; anastomotic obstruction often presents differently depending on location. CT helps establish transition point and signs of ischemia. Persistent severe pain, peritonitis or shock suggest possible strangulation and require urgent management.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Postoperative adhesive obstruction",
        root: { text: "Prior abdominal surgery", tone: "blue" },
        branches: [
          [
            { text: "Scar bands form" },
            { text: "Bowel loop kinks or trapped" },
            { text: "Obstruction: colic, vomiting, obstipation" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-2",
    number: "2",
    marks: 1,
    question: "2. The most meaningful examination for this patient is ( )",
    options: [
      "A. Fecal occult blood test",
      "B. Gastric acid determination",
      "C. Gastroscopy",
      "D. Abdominal B ultrasound",
      "E. Blood carcinoembry antigen assay",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2015-B, paragraph 193, shared stem paragraph 192",
    caseText:
      "Male, 62 years old, 3 years of gastric ulcer, frequent episodes of abdominal pain in the recent one year, irregular and with weight loss.",
    explanation:
      "New irregular pain and weight loss in an older patient with a gastric ulcer are alarm features for gastric cancer. Gastroscopy (upper GI endoscopy) directly visualizes the gastric lining and enables biopsy of a suspicious ulcer.<br>Fecal occult blood detects bleeding but not its cause. Acid determination, ultrasound and CEA cannot reliably exclude or confirm gastric malignancy. A suspicious ulcer needs histologic assessment rather than reliance on symptoms alone.",
  },
  {
    id: "surg2015b-mcq-3",
    number: "3",
    marks: 1,
    question:
      "3. Patient's fecal occult blood test (+), gastric acid pH6.0, abdominal B-ultrasound: liver parenchyma uniform, gastroscope showed: found an ulcer in gastric sinus, with diameter 3cm and edge bulge, the most suitable treatment is ( )",
    options: [
      "A. Radical gastrectomy",
      "B. Subtotal gastrectomy",
      "C. Celiac artery embolization chemotherapy",
      "D. Gastrojejunostomy",
      "E. Systemic intravenous chemotherapy",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source:
      "Surgery II Final (Ploy).docx, 2015-B, paragraph 200, shared stem paragraph 192",
    caseText:
      "Male, 62 years old, 3 years of gastric ulcer, frequent episodes of abdominal pain in the recent one year, irregular and with weight loss.",
    explanation:
      "<b>Unscored — diagnosis and stage are missing.</b> A large irregular ulcer with raised edges and weight loss is suspicious for ulcerated gastric cancer. The preceding endoscopy should include biopsies; the question does not provide pathology or staging.<br>If a localized resectable gastric cancer were confirmed, oncologic gastrectomy with appropriate lymphadenectomy (sometimes subtotal/distal gastrectomy depending on site) may be curative. “Radical” and “subtotal” describe different aspects of the operation and can overlap. Treatment may also include perioperative systemic therapy. It is unsafe to infer a particular operation from ulcer appearance alone.",
    visualExplanation: [
      {
        type: "callout",
        tone: "amber",
        text: "Need histology and staging before deciding on the extent and intent of gastrectomy.",
      },
    ],
  },
  {
    id: "surg2015b-mcq-4",
    number: "4",
    marks: 1,
    question:
      "4. The patient refused surgery and returned home on his own. After 6 months, he developed vomiting, Spitting food, and did not contain bile. CT examination: 'Multiple circular low-density lesions in the liver', the TNM staging at this time is ( )",
    options: [
      "A. Stage II",
      "B. Stage IIIa",
      "C. Stage IIIb",
      "D. Stage IV",
      "E. Stage Ib",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source:
      "Surgery II Final (Ploy).docx, 2015-B, paragraph 207, shared stem paragraph 192",
    caseText:
      "Male, 62 years old, 3 years of gastric ulcer, frequent episodes of abdominal pain in the recent one year, irregular and with weight loss.",
    explanation:
      "If the gastric lesion is malignant and the multiple liver lesions are metastases, they represent distant spread (M1), hence stage IV irrespective of primary tumor depth or local lymph nodes.<br>Vomiting retained food without bile suggests gastric outlet obstruction at or near the pylorus. CT low-density liver lesions are suspicious in this context but require characterization; not every low-density lesion is metastatic.",
    visualExplanation: [
      {
        type: "table",
        title: "TNM staging meaning",
        headers: ["Letter", "What it describes"],
        rows: [
          ["T", "Local primary tumor extent"],
          ["N", "Regional lymph nodes"],
          ["M", "Distant metastasis"],
          ["M1 gastric cancer", "Stage IV"],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-5",
    number: "5",
    marks: 1,
    question: "5. The most appropriate treatment at this time is ( )",
    options: [
      "A. Radical gastrectomy",
      "B. Subtotal gastrectomy + liver metastases resection",
      "C. Palliative surgery",
      "D. High dose chemotherapy",
      "E. Radiotherapy",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 214",
    explanation:
      "The case now suggests metastatic gastric cancer with gastric outlet obstruction. The historical surgical answer is palliative surgery, aiming to relieve symptoms rather than cure distant disease. A bypass such as gastrojejunostomy can allow food to pass beyond an obstruction.<br>Modern palliation may instead use endoscopic stenting or other procedures depending on prognosis and fitness; systemic therapy is important for eligible patients. Radical surgery or routine resection of multiple liver metastases is generally not the best approach. Confirm diagnosis and goals of care.",
  },
  {
    id: "surg2015b-mcq-6",
    number: "6",
    marks: 1,
    question:
      "6. Which is the classical feature of a perforated peptic ulcer: ( )",
    options: [
      "A. Succussion splash on examination",
      "B. A long antecedent history",
      "C. Shoulder tip pain",
      "D. Rebound tenderness",
      "E. Active bowel sounds",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 220",
    explanation:
      "Perforation means a full-thickness hole in the stomach or duodenum. Acid and intestinal contents escape into the peritoneal cavity, causing abrupt severe abdominal pain, guarding, rigidity and rebound tenderness (pain when pressure is released).<br>Shoulder-tip pain may occur when diaphragmatic irritation is referred through the phrenic nerve, but is less consistent. Some patients have no known ulcer history. Succussion splash suggests retained gastric contents; active bowel sounds are less typical with diffuse peritonitis.",
  },
  {
    id: "surg2015b-mcq-7",
    number: "7",
    marks: 1,
    question:
      "7. The most common bacterial cause of secondary peritonitis is ( )",
    options: [
      "A. Escherichia coli",
      "B. Pseudomonas aeruginosa",
      "C. Proteus",
      "D. Bacteroides",
      "E. Streptococcus",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 227",
    explanation:
      "Secondary peritonitis follows leakage or infection from an abdominal organ. Enteric bacteria enter the normally sterile peritoneal cavity. Escherichia coli is the classic common aerobic Gram-negative organism, and Bacteroides fragilis and other anaerobes are often present.<br>Therefore actual management needs source control and appropriate broad-spectrum antimicrobial coverage, not treatment directed only at E. coli. Organism distribution depends on site and prior healthcare exposure.",
  },
  {
    id: "surg2015b-mcq-8",
    number: "8",
    marks: 1,
    question: "8. Major symptom of peritonitis ( )",
    options: [
      "A. Obvious abdominal distension",
      "B. Severe abdominal colic",
      "C. Abdominal movable voiced sound",
      "D. Abdominal rumbling sound weakening or disappearance",
      "E. Peritoneal irritation sign",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 234",
    explanation:
      "The parietal peritoneum is supplied by somatic nerves, so inflammation causes localized or diffuse tenderness and involuntary guarding. Rebound tenderness and rigid muscles are peritoneal irritation signs.<br>Reduced bowel sounds can occur from reflex ileus, and distension may follow. Colicky pain is more typical of bowel obstruction rather than the constant pain of peritonitis. Although the stem says symptom, the intended best option is the clinical sign complex.",
    visualExplanation: [
      {
        type: "table",
        title: "Peritoneal signs",
        headers: ["Sign", "Meaning"],
        rows: [
          ["Tenderness", "Pain with palpation"],
          ["Rebound", "Pain when pressure released"],
          ["Guarding", "Muscle tightening to protect inflamed peritoneum"],
          ["Rigidity", "Involuntary sustained abdominal wall tension"],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-9",
    number: "9",
    marks: 1,
    question:
      "9. A male who is 25 years old, suddenly feel upper abdominal pain. Examination: Blood pressure 130/80 mmHg, pulse 110 times/min. Physical examination: board-like rigidity, abdominal rumbling sound disappearance. Blood test: hemoglobin 120 g/L, leukocyte 8.0*10^9/L. The first check that should be taken is ( )",
    options: [
      "A. Abdominal orthostatic X-ray plain film",
      "B. Abdominal B ultrasound",
      "C. Abdominal puncture",
      "D. Abdominal CT",
      "E. Abdominal MRI",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 241",
    explanation:
      "Sudden severe upper abdominal pain and board-like rigidity suggest perforated peptic ulcer. An erect radiograph can show free gas under the diaphragm (pneumoperitoneum), the classic initial exam finding.<br><b>Current distinction:</b> CT is more sensitive and preferred when promptly available for suspected perforation; an X-ray may be negative despite perforation. The 2015 paper likely expects the traditional erect plain film. Urgent clinical assessment and surgical management must not be delayed if unstable.",
  },
  {
    id: "surg2015b-mcq-10",
    number: "10",
    marks: 1,
    question: "10. Direct inguinal hernia commonly seen in ( )",
    options: [
      "A. Girls",
      "B. Boys",
      "C. Femoral hernia",
      "D. Aged female",
      "E. Aged male",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 248",
    explanation:
      "A direct inguinal hernia passes through Hesselbach triangle medial to the inferior epigastric vessels. Age-related tissue weakening contributes to an acquired defect, making it more typical in older men.<br>Indirect hernias use the deep inguinal ring and may occur in younger patients with persistent processus vaginalis, although both types occur in adults.",
  },
  {
    id: "surg2015b-mcq-11",
    number: "11",
    marks: 1,
    question:
      "11. Lichtenstein tension-free herniaoplasty involves placement of a mesh ( )",
    options: [
      "A. Under the external oblique aponeurosis, posterior to spermatic cord",
      "B. Under the external oblique aponeurosis, anterior to spermatic cord",
      "C. Under the Scarpa's fascia, anterior to spermatic cord",
      "D. Under the Scarpa's fascia, posterior to peritoneum",
      "E. Under the transverse fascia, posterior to peritoneum",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 255",
    explanation:
      "Lichtenstein hernioplasty is an open tension-free mesh repair. The mesh lies beneath the external oblique aponeurosis and posterior to the spermatic cord, covering the inguinal floor and reinforcing the posterior wall.<br>Tension-free means the defect is reinforced without forcing the patient's tissue edges together under excessive tension. This differs from older sutured tissue repairs; mesh suitability depends on field and patient factors.",
    visualExplanation: [
      {
        type: "table",
        title: "Anatomical order in open Lichtenstein repair",
        headers: ["Layer", "Relationship"],
        rows: [
          ["External oblique aponeurosis", "Superficial covering"],
          ["Spermatic cord", "Passes anterior to mesh"],
          ["Mesh", "Reinforces posterior wall / floor"],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-12",
    number: "12",
    marks: 1,
    question:
      "12. A 71 years old male patient diagnosed as left side incarcerated inguinal hernia, during the operation the doctor find this patient suffered from Richter hernia, it means ( )",
    options: [
      "A. The contained viscera is a part of the circumference of bowel",
      "B. The contained viscera is Meckel diverticulum",
      "C. The wall of a viscus forms a portion of the hernia sac",
      "D. The contained viscera is the omentum",
      "E. The contained viscera is small intestine",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 262",
    explanation:
      "Richter hernia traps only a portion of the bowel wall circumference rather than an entire loop. Because the lumen can remain partly patent, complete bowel obstruction may be absent even while the trapped wall becomes ischemic.<br>A Littre hernia contains a Meckel diverticulum; a sliding hernia has a viscus forming part of the sac wall. These distinctions are high yield because strangulation can occur without classic obstructive symptoms.",
    visualExplanation: [
      {
        type: "table",
        title: "Named hernias",
        headers: ["Name", "Defining content"],
        rows: [
          ["Richter", "Part of bowel circumference"],
          ["Littre", "Meckel diverticulum"],
          ["Sliding", "Viscus contributes to hernia sac wall"],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-13",
    number: "13",
    marks: 1,
    question:
      "13. For abdominal CT, select the injuries it reliably identifies: ( )",
    options: [
      "A. Diaphragmatic injury",
      "B. Injury of the small intestine",
      "C. Minor lacerations of liver and spleen",
      "D. Subcapsular hematomas of liver and spleen",
      "E. Retroperitoneal (pelvic and visceral) vascular extravasation",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 269",
    explanation:
      "<b>Unscored — several choices are reliable CT findings.</b> Contrast-enhanced CT is particularly useful for solid organ lacerations, subcapsular hematomas and active vascular extravasation. It can also detect many diaphragm and bowel injuries, but some subtle injuries are missed.<br>The options include at least three well-supported answers (liver/spleen lacerations, subcapsular hematomas, vascular extravasation), yet this bank does not specify multiple-choice scoring. Bowel injury can require serial assessment despite a nondiagnostic scan. Reference: WSES blunt bowel trauma guidance.",
    visualExplanation: [
      {
        type: "callout",
        tone: "amber",
        text: "Do not force a single answer for this multi-answer-style question.",
      },
    ],
  },
  {
    id: "surg2015b-mcq-14",
    number: "14",
    marks: 1,
    question:
      "14. An unsuspecting victim is struck forcefully in the upper abdomen by a mugger with a baseball bat, choosing the abdominal organ most likely to be injured: ( )",
    options: [
      "A. Small intestine",
      "B. Large intestine",
      "C. Stomach",
      "D. Liver",
      "E. Great vessels",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 276",
    explanation:
      "The liver is a large solid organ in the upper abdomen, supplied by portal and arterial vessels. Blunt impact can cause laceration or internal bleeding. The spleen is another common injured solid organ but is not among the listed choices.<br>Hollow-viscus injury and vascular injury remain possible depending on the impact and clinical findings. Actual diagnosis requires trauma assessment and appropriate imaging; not every upper abdominal blow injures the liver.",
  },
  {
    id: "surg2015b-mcq-15",
    number: "15",
    marks: 1,
    question:
      "15. Correct statements regarding blunt trauma to the liver include which of the following? ( )",
    options: [
      "A. Hepatic artery ligation for control of bleeding is associated with decreased morbidity and mortality",
      "B. The incidence of intraabdominal infections is significantly lower in patients with abdominal drains",
      "C. Intracaval shunting has dramatically improved survival among patients with hepatic vein injuries",
      "D. Nonanatomic hepatic debridement, with removal of the injured fragments only, is preferable to resection along anatomic planes",
      "E. Major hepatic lacerations that are sutured closed will result in intrahepatic hematomas, hemobilia, and bile fistulas",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 283",
    explanation:
      "The best principle among the options is preservation of viable liver tissue: selective removal of devitalized fragments when surgery is necessary rather than extensive formal hepatic resection. The first operative goals in major trauma are control of bleeding and bile leakage with resuscitation.<br>Routine arterial ligation, drains and intracaval shunts do not universally improve outcomes. Closing deep lacerations can sometimes trap blood or bile, but complications are not inevitable. Stable patients may often be managed nonoperatively with monitoring and selective embolization when indicated. Reference: WSES liver trauma guideline 2020.",
  },
  {
    id: "surg2015b-mcq-16",
    number: "16",
    marks: 1,
    question: "16. What's Signs and Symptoms of a Dislocation? ( )",
    options: [
      "A. Deformity or abnormal appearance",
      "B. Pain and tenderness aggravated by movement",
      "C. Loss of normal function",
      "D. Joint may be locked in one position, Swelling of the joint",
      "E. ALL",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 290",
    explanation:
      "Dislocation means complete loss of normal contact between articulating joint surfaces; subluxation is partial loss of contact. Displacement can distort the contour and cause pain, swelling, restricted movement or a locked posture.<br>All listed findings can occur, although not every one must be present. Check distal circulation and nerve function, and assess associated fractures before and after appropriate reduction.",
  },
  {
    id: "surg2015b-mcq-17",
    number: "17",
    marks: 1,
    question:
      "17. What's Indications for vertebroplasty/kyphoplasty for vertebral fracture? ( )",
    options: [
      "A. Osteoporosis new fracture in aged patients",
      "B. Violence fracture",
      "C. Pain on percussion",
      "D. Middle column compromise fracture",
      "E. Fracture in Thoracic 4 and above",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 297",
    explanation:
      "Vertebroplasty injects bone cement into a vertebral body; balloon kyphoplasty creates a cavity with a balloon before cement filling and may restore some height. These procedures are used selectively for painful osteoporotic compression fractures.<br>A recent osteoporotic fracture alone is not sufficient: persistent severe localized pain despite appropriate management and imaging confirmation are important. High-energy unstable fractures, posterior element/column compromise or neurological deficits require different assessment and often stabilization rather than simple cement injection.",
    visualExplanation: [
      {
        type: "table",
        title: "Vertebral augmentation",
        headers: ["Procedure", "Basic distinction"],
        rows: [
          ["Vertebroplasty", "Cement injected into fractured vertebral body"],
          ["Kyphoplasty", "Balloon creates cavity before cement injection"],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-18",
    number: "18",
    marks: 1,
    question:
      "18. Unstable pelvic fractures with hemorrhagic shock have potential sources of blood loss ( )",
    options: [
      "A. Fractured bone surfaces",
      "B. Pelvic venous plexus",
      "C. Pelvic arterial injury",
      "D. Extra pelvic sources\u2014chest, abdomen, multiple extremity, external",
      "E. All",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 304",
    explanation:
      "Unstable pelvic fractures can bleed from cancellous bone surfaces, torn pelvic venous plexuses or injured arteries. Pelvic bleeding may be concealed in the retroperitoneum and can be extensive.<br>Do not anchor on the pelvis: chest, abdominal, long-bone and external bleeding may coexist. All listed sources must be considered in trauma resuscitation. Pelvic stabilization and definitive hemorrhage control depend on injury and hemodynamic status.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Potential hemorrhage sources",
        root: { text: "Unstable pelvic fracture + shock", tone: "blue" },
        branches: [
          [{ text: "Fracture surfaces" }],
          [{ text: "Pelvic veins" }],
          [{ text: "Pelvic arteries" }],
          [{ text: "Associated extra-pelvic injury" }],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-19",
    number: "19",
    marks: 1,
    question:
      "19. For shoulder joint dislocation, which type is the most common? ( )",
    options: [
      "A. Anterior",
      "B. Posterior",
      "C. Inferior",
      "D. None",
      "E. Upward",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 311",
    explanation:
      "The glenohumeral joint has a shallow socket and large range of motion. Most dislocations are anterior, commonly with the arm abducted and externally rotated. Posterior dislocations are less common and classically associated with seizures or electric injury, though other mechanisms occur.<br>Direction matters for diagnosis and management; examine axillary nerve sensation and distal circulation, and assess for associated fracture.",
  },
  {
    id: "surg2015b-mcq-20",
    number: "20",
    marks: 1,
    question:
      "20. When are early abnormal x-ray findings present after onset of the disease for acute hematogenous osteomyelitis in children: ( )",
    options: [
      "A. 1 week",
      "B. 2 week",
      "C. 3 months",
      "D. 1 month",
      "E. 2 months",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 318",
    explanation:
      "Plain X-rays cannot immediately show early marrow infection. Bone loss and periosteal reaction need time to develop; characteristic osseous changes usually become detectable around two weeks (sometimes later). Soft tissue swelling can be visible earlier.<br>The question likely refers to abnormal bony findings rather than early soft-tissue swelling. Never delay suspected osteomyelitis treatment until X-rays change; MRI detects marrow edema much earlier.",
  },
  {
    id: "surg2015b-mcq-21",
    number: "21",
    marks: 1,
    question:
      "21. The most common etiological factor to acute hematogenous osteomyelitis ( )",
    options: [
      "A. Diplococcus pneumoniae",
      "B. Haemolyticus diplococcus",
      "C. Staphylococcus albus",
      "D. Haemolyticus staphylococci",
      "E. Group A streptococci",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 325",
    explanation:
      "<b>Unscored — standard organism is absent as written.</b> Staphylococcus aureus is the most common cause of acute hematogenous osteomyelitis. Staphylococcus albus usually denotes coagulase-negative staphylococci. “Haemolyticus staphylococci” could be an older or mistranslated term referring to hemolytic staphylococci, but Staphylococcus haemolyticus is a different named species.<br>Without source confirmation, it is not reliable to equate that option with S. aureus. In children infection often seeds long-bone metaphyses via blood; cultures are important.",
    visualExplanation: [
      {
        type: "callout",
        tone: "amber",
        text: "Correct concept: Staphylococcus aureus. The original terminology needs clarification.",
      },
    ],
  },
  {
    id: "surg2015b-mcq-22",
    number: "22",
    marks: 1,
    question:
      "22. The most important diagnosis basis in the early stage of acute hematogenous osteomyelitis ( )",
    options: [
      "A. Severe general toxic symptoms",
      "B. Affected extremity local persistent violent pain and unwillingness to move",
      "C. The metaphyseal region obvious deep tenderness",
      "D. The white blood count increase",
      "E. Aspiration obtain pus from marrow, find purulent bacteria",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 332",
    explanation:
      "Pus obtained from the infected marrow with identification of a causative organism gives direct evidence of infection. Pain, metaphyseal tenderness, fever and leukocytosis are important clues but are neither unique nor universally present.<br>In modern care, obtain blood cultures and assess inflammatory markers; MRI is useful early. Sampling is valuable when feasible, but antibiotics must not be dangerously delayed in a sick child while waiting for aspiration. The exam tests the strongest etiologic evidence.",
  },
  {
    id: "surg2015b-mcq-23",
    number: "23",
    marks: 1,
    question: "23. Risk Factors for Septic Arthritis ( )",
    options: [
      "A. Diabetes Mellitus",
      "B. Immunosuppression",
      "C. Bacteremia",
      "D. Prosthetic joint",
      "E. All",
    ],
    answerIndex: 4,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 339",
    explanation:
      "Septic arthritis means infection inside a joint. Microbes can seed the synovium through blood or enter directly during trauma/procedures. Diabetes and immunosuppression impair defense, bacteremia provides a route of entry, and a prosthetic joint provides a surface for biofilm.<br>All listed factors increase risk. Acute painful swollen joints need urgent evaluation with synovial fluid analysis and appropriate treatment, because cartilage can be rapidly damaged.",
  },
  {
    id: "surg2015b-mcq-24",
    number: "24",
    marks: 1,
    question:
      "24. What's WRONG about the description of prosthetic joint infection? ( )",
    options: [
      "A. Biofilm plays an important role in the mechanism of prosthetic joint infection.",
      "B. Once prosthetic joint infection appears, both acute or chronic, the prosthesis must be taken out.",
      "C. Before bacteria culture, antibiotics should be discontinued for 2 weeks.",
      "D. The common cause of late onset infection is from hematogenous.",
      "E. The prosthetic joint infection is one of the serious complications of joint replacement.",
    ],
    answerIndex: 1,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 346",
    explanation:
      "A prosthetic joint infection (PJI) involves organisms that may form a biofilm on implant surfaces, making antimicrobial eradication difficult. The claim that every infected prosthesis must be removed is incorrect: selected acute infections may be managed with debridement, antibiotics and implant retention (DAIR).<br>Chronic infections more often need revision or removal. Withholding antibiotics before cultures may increase yield if clinically safe and under specialist guidance; never delay necessary therapy in sepsis. Late infections may arise through hematogenous spread.",
    visualExplanation: [
      {
        type: "table",
        title: "PJI treatment concept",
        headers: ["Situation", "Possible approach"],
        rows: [
          [
            "Selected early acute infection; stable implant",
            "Debridement + antibiotics + implant retention",
          ],
          [
            "Chronic infection / loose implant",
            "Revision or removal often necessary",
          ],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-25",
    number: "25",
    marks: 1,
    question: "25. The most common complication of spinal fracture is ( )",
    options: [
      "A. Nerve injury",
      "B. Fracture nonunion",
      "C. Infection",
      "D. Fever",
      "E. Pulmonary embolism",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 353",
    explanation:
      "Spinal fracture can injure the spinal cord, conus or nerve roots via displacement, canal compromise, swelling or associated hematoma. Weakness, sensory loss and bladder/bowel dysfunction are concerning.<br>Nerve injury is the most characteristic complication among the choices, although it is not universal and “most common” depends on injury population. Nonunion, thromboembolism and infection may occur in specific settings.",
  },
  {
    id: "surg2015b-mcq-26",
    number: "26",
    marks: 1,
    question:
      "26. The common complication of fracture of the lower 1/3 of tibia is ( )",
    options: [
      "A. Injury of posterior tibial artery",
      "B. Injury of peroneal nerve",
      "C. Delayed union and nonunion",
      "D. Osteofascial compartment syndrome",
      "E. Infection",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 360",
    explanation:
      "Delayed union means the fracture heals more slowly than expected; nonunion means it fails to unite. The tibial shaft, especially distal region, has a limited soft tissue envelope and can have compromised blood supply after fracture.<br>Adequate stability, perfusion and absence of infection are essential for healing. Compartment syndrome and neurovascular injury are also important acute complications but delayed/nonunion is the classic location-associated exam answer.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Why a fracture may not unite",
        root: { text: "Fracture + compromised local perfusion", tone: "blue" },
        branches: [
          [
            { text: "Reduced oxygen / nutrient delivery" },
            { text: "Impaired callus and bone repair" },
            { text: "Delayed union or nonunion" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-27",
    number: "27",
    marks: 1,
    question: "27. Phalen test is always used for diagnosis of ( ).",
    options: [
      "A. Carpal tunnel syndrome",
      "B. Tennis elbow",
      "C. Frozen shoulder",
      "D. Shoulder joint dislocation",
      "E. Trigger finger or thumb",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 367",
    explanation:
      "Phalen test involves wrist flexion to provoke paresthesia in the median nerve distribution. Carpal tunnel syndrome is median nerve compression under the flexor retinaculum at the wrist.<br>Typical symptoms involve thumb, index, middle and radial ring finger, with possible thenar weakness. A positive test supports the diagnosis but is not perfect; clinical assessment and additional testing as appropriate are needed.",
  },
  {
    id: "surg2015b-mcq-28",
    number: "28",
    marks: 1,
    question: "28. X-ray findings of primary malignant bone tumor: ( )",
    options: [
      "A. Bone destruction, border dim, obvious periosteal reaction",
      "B. Bone destruction, border dim, no periosteal reaction",
      "C. Bone destruction, border clear, periosteal reaction",
      "D. Bone destruction, border clear, no periosteal reaction",
      "E. Bone destruction, border dim, periosteal reaction",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 374",
    explanation:
      "<b>Unscored — overlapping options.</b> Aggressive malignant bone tumors commonly show poorly defined borders, a wide transition zone, cortical destruction and aggressive periosteal reaction. However, not all malignant lesions have a conspicuous periosteal reaction and aggressive infection can look similar.<br>The choices “bone destruction, border dim, obvious periosteal reaction” and “bone destruction, border dim, periosteal reaction” are effectively overlapping. Neither wording creates a unique valid choice. Histology is required for a bone tumor diagnosis.",
    visualExplanation: [
      {
        type: "table",
        title: "Bone lesion radiographic pattern",
        headers: ["Typical slow-growing", "Typical aggressive"],
        rows: [
          ["Well-defined margin", "Poorly defined / wide transition zone"],
          ["Cortex may remodel", "Cortical destruction"],
          [
            "Absent or solid reaction",
            "Sometimes interrupted or aggressive periosteal reaction",
          ],
        ],
      },
      { type: "callout", tone: "amber", text: "Unscored: A and E overlap." },
    ],
  },
  {
    id: "surg2015b-mcq-29",
    number: "29",
    marks: 1,
    question:
      "29. Which of the following is NOT complication of a fracture ( )",
    options: [
      "A. Fat embolism",
      "B. Infection",
      "C. Liver cirrhosis",
      "D. Shock",
      "E. Stress ulcer",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 381",
    explanation:
      "Fractures can lead to early hemorrhagic shock, infection (especially open fractures), and fat embolism syndrome after some long-bone or pelvic injuries. Serious trauma may also cause stress-related mucosal injury.<br>Liver cirrhosis is chronic fibrosis and nodular remodeling from long-term hepatic disease; it is not a direct complication of a fracture.",
  },
  {
    id: "surg2015b-mcq-30",
    number: "30",
    marks: 1,
    question:
      "30. What is NOT true about lumbar intervertebral disc herniation? ( )",
    options: [
      "A. Degeneration of intervertebral disc herniation begins from 30 years of age.",
      "B. Degeneration is due to repeated labor activity.",
      "C. Leg pain is referred pain in intervertebral disc herniation.",
      "D. Pain of back is aggravated by injury.",
      "E. Straight leg raising test and strengthening test are highly predictive in intervertebral disc herniation.",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 388",
    explanation:
      "The intended distinction is radicular pain versus referred pain. A herniated lumbar disc can irritate a spinal nerve root, producing radiating dermatomal leg pain, sometimes with sensory changes, weakness or altered reflexes.<br>Somatic referred pain is pain felt away from its source without necessarily involving a nerve root. Straight-leg raise can reproduce radicular symptoms, especially with L5/S1 involvement. Disc degeneration timing and causes vary and repetitive labor is not a sole cause, so the other statements should not be memorized as absolute rules.",
  },
  {
    id: "surg2015b-mcq-31",
    number: "31",
    marks: 1,
    question: "31. Which one is NOT belong to acute severe pancreatitis? ( )",
    options: [
      "A. Level of serum amylase > 10,000 unit",
      "B. Pancreatic necrosis",
      "C. Peripancreatic abscess",
      "D. Complicated with MODS",
      "E. CT severity index is more than 6 points",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 395",
    explanation:
      "A high serum amylase supports diagnosis in context but the absolute level does not correlate reliably with severity. Pancreatitis severity is determined by organ failure and complications, not a threshold such as 10,000 units.<br>Necrosis, collections/infected necrosis and high CT severity scores indicate local disease burden; multiple organ dysfunction is particularly serious. Under revised Atlanta, severe acute pancreatitis requires persistent organ failure for more than 48 hours; local complications without persistent organ failure are moderately severe. Older terminology such as pancreatic abscess is imprecise.",
    visualExplanation: [
      {
        type: "table",
        title: "Revised Atlanta severity",
        headers: ["Category", "Definition"],
        rows: [
          ["Mild", "No organ failure or local/systemic complications"],
          ["Moderately severe", "Transient organ failure and/or complications"],
          ["Severe", "Persistent organ failure beyond 48 hours"],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-33",
    number: "33",
    marks: 1,
    question: "33. About treatment of HCC, which one is true ( )",
    options: [
      "A. Radiofrequency ablation for huge HCC is a potentially curative treatment",
      "B. TACE is the first choice of treatments for HCC",
      "C. Liver transplantation is the best treatment for end-stage HCC patients",
      "D. Only less than 20% of HCC at first diagnosis are eligible for resection",
      "E. None of above is true",
    ],
    answerIndex: 3,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 402",
    explanation:
      "The intended historical statement is that only a minority of HCC patients are suitable for resection at diagnosis because of tumor extent or poor hepatic reserve. The exact “less than 20%” is not a universal current estimate; screening, treatment selection and population matter.<br>Radiofrequency ablation is best for selected small tumors rather than huge HCC. TACE is stage-specific, not first-line for every patient. Liver transplantation is considered for selected tumor burden and liver disease, not unrestricted end-stage tumor spread. Modern decisions require tumor staging and liver function/portal hypertension assessment.",
    visualExplanation: [
      {
        type: "table",
        title: "HCC treatment concepts",
        headers: ["Modality", "Typical role"],
        rows: [
          [
            "Resection",
            "Selected localized resectable disease; adequate reserve",
          ],
          ["Ablation", "Selected small tumors"],
          ["Transplant", "Selected early-stage HCC and liver disease"],
          ["TACE", "Selected nonresectable liver-limited disease"],
          ["Systemic therapy", "Selected advanced disease"],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-34",
    number: "34",
    marks: 1,
    question:
      "34. The clinic manifestations of chronic pancreatitis do not include ( )",
    options: [
      "A. Jaundice",
      "B. Diarrhea",
      "C. Anemia",
      "D. Abdominal pain",
      "E. Ascites",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 409",
    explanation:
      "Chronic pancreatitis causes progressive fibrosis and loss of pancreatic tissue. Recurrent or chronic epigastric pain is typical; exocrine insufficiency produces maldigestion, steatorrhea (greasy stools) and weight loss. Endocrine damage may cause diabetes.<br>Jaundice can develop from biliary obstruction and pancreatic ascites from duct leak, although these are less common. Anemia is nonspecific and not usually listed as a characteristic manifestation; it can occur indirectly from nutrition or other conditions. The negative question is not an absolute clinical exclusion.",
  },
  {
    id: "surg2015b-mcq-35",
    number: "35",
    marks: 1,
    question: "35. Which statement is NOT true? ( )",
    options: [
      "A. AFP is the specific tumor marker of HCC",
      "B. CA19-9 is most important tumor marker for carcinoma of the pancreas",
      "C. Charcot triad is the characterized clinical manifestation of AOSC",
      "D. Whipple triad is the characterized clinical manifestation of SAP",
      "E. None of above is true",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 416",
    explanation:
      "<b>Unscored — multiple statements are misleading.</b> Whipple triad describes hypoglycemia: compatible symptoms, documented low glucose, and symptom resolution after glucose correction. It is not a triad of severe acute pancreatitis (SAP). Charcot triad describes acute cholangitis; severe suppurative cholangitis may add shock and altered mental status (Reynolds pentad).<br>AFP is associated with HCC but is not specific, and CA19-9 supports pancreatic cancer evaluation without being diagnostic. Thus at least the Whipple and AFP statements are problematic if read literally. The likely traditional answer is the Whipple statement; the original wording cannot support a unique reliable key.",
    visualExplanation: [
      {
        type: "table",
        title: "High-yield clinical triads and markers",
        headers: ["Term", "Association"],
        rows: [
          ["Charcot triad", "Fever, RUQ pain, jaundice"],
          ["Reynolds pentad", "Charcot triad + shock + confusion"],
          [
            "Whipple triad",
            "Hypoglycemia symptoms, low glucose, correction relieves symptoms",
          ],
          ["AFP / CA19-9", "Associated markers, not independently specific"],
        ],
      },
      {
        type: "callout",
        tone: "amber",
        text: "Unscored: multiple inaccurate statements.",
      },
    ],
  },
  {
    id: "surg2015b-mcq-36a",
    number: "36",
    marks: 1,
    question:
      "36 (a). Male, 46y. Abdominal pain with nausea and vomiting for 15 hours after heavy meal. T 38.5\u2103, WBC 12\u00d7109/L, serum amylase: 610U/dl. The most likely diagnosis is ( )",
    options: [
      "A. Acute cholecystitis",
      "B. Acute gastroenteritis",
      "C. Acute pancreatitis",
      "D. Duodenal ulcer",
      "E. Acute gastric perforation",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 423",
    explanation:
      "Acute pancreatitis follows pancreatic acinar injury and premature digestive enzyme activation, causing inflammation and upper abdominal pain, often with vomiting. The historical stem emphasizes high amylase after a heavy meal.<br>Current diagnosis usually requires two of typical pain, serum lipase/amylase about three times the upper reference limit, or characteristic imaging. The older U/dL result lacks a reference interval; it supports exam intent rather than proving the diagnosis. Cholecystitis, ulcer perforation and other causes remain important differentials.",
  },
  {
    id: "surg2015b-mcq-36b",
    number: "36",
    marks: 1,
    question:
      "36 (b). What's the characteristic manifestations of acute hemorrhagic necrotic pancreatitis? ( )",
    options: [
      "A. Hypocalcemia",
      "B. Enteroplegia",
      "C. Ascites",
      "D. Jaundice",
      "E. High urine amylase",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 431",
    explanation:
      "In necrotizing pancreatitis, lipase releases free fatty acids from damaged fat. They can bind calcium to form insoluble soaps (saponification), contributing to low serum calcium; systemic inflammation and other factors also contribute.<br>Ileus, ascites and jaundice can occur, but hypocalcemia is the classic biochemical clue among the options. Severe disease is defined by persistent organ failure, not calcium alone. Assess ionized calcium and overall clinical status when indicated.",
    visualExplanation: [
      {
        type: "diagram",
        title: "Pancreatitis and hypocalcemia",
        root: { text: "Pancreatic enzyme leakage", tone: "blue" },
        branches: [
          [
            { text: "Fat necrosis / free fatty acids" },
            { text: "Calcium binds fatty acids" },
            { text: "Hypocalcemia may develop" },
          ],
        ],
      },
    ],
  },
  {
    id: "surg2015b-mcq-37",
    number: "37",
    marks: 1,
    question: "37. Charcot's triad sign is ( )",
    options: [
      "A. Biliary colic, intermittent chills and fever, jaundice",
      "B. Biliary colic, shock, jaundice",
      "C. Intermittent chills, fever, jaundice",
      "D. Intermittent chills, jaundice, shock",
      "E. Biliary colic, shock, intermittent chills",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 438",
    explanation:
      "Charcot triad is fever (often chills), biliary/right upper quadrant pain and jaundice. It suggests infection of an obstructed biliary system. Typical choledocholithiasis can obstruct bile drainage and predispose to ascending infection.<br>Shock and altered mental status are additional features of Reynolds pentad and suggest severe cholangitis. Not all patients show the complete triad.",
    visualExplanation: [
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
    id: "surg2015b-mcq-38",
    number: "38",
    marks: 1,
    question:
      "38. What are the clinical manifestations of portal hypertension? ( )",
    options: [
      "A. Spider angioma",
      "B. Liver palms",
      "C. Subcutaneous varicose vein of abdominal wall",
      "D. Ascites",
      "E. All of the above",
    ],
    answerIndex: null,
    answerStatus: "pending",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 445",
    explanation:
      "<b>Unscored — multiple manifestations and mixed mechanisms.</b> Portal hypertension can produce abdominal wall collaterals, varices, splenomegaly and ascites. Spider angiomas and palmar erythema are peripheral stigmata of chronic liver dysfunction and hormonal/vascular changes, not specific direct manifestations of portal hypertension.<br>Both abdominal wall varices and ascites are correct; “all” mixes portal pressure with broader cirrhosis signs. If asked for direct clinical consequences of increased portal pressure, choose those related to collateralization or congestion.",
    visualExplanation: [
      {
        type: "table",
        title: "Separate portal pressure from liver dysfunction",
        headers: ["Portal hypertension", "Broader cirrhosis stigmata"],
        rows: [
          ["Varices and abdominal wall collaterals", "Spider angiomas"],
          ["Congestive splenomegaly", "Palmar erythema"],
          ["Ascites (multifactorial)", "Jaundice / impaired hepatic synthesis"],
        ],
      },
      {
        type: "callout",
        tone: "amber",
        text: "Unscored: C and D are both reasonable; E is not specifically attributable to portal hypertension.",
      },
    ],
  },
  {
    id: "surg2015b-mcq-39",
    number: "39",
    marks: 1,
    question:
      "39. Clinical manifestation of primary liver cancer NOT include. ( )",
    options: [
      "A. Left hypochondrial pain",
      "B. Jaundice",
      "C. Edema",
      "D. Weight loss",
      "E. Right hypochondrial pain",
    ],
    answerIndex: 0,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 452",
    explanation:
      "The liver is largely in the right upper abdomen, so RUQ pain is the more typical discomfort associated with liver cancer. Weight loss, jaundice and edema/ascites can occur, especially with advanced malignancy or underlying cirrhosis.<br>Left hypochondrial pain is the least typical of these options, not impossible, particularly with an enlarged left lobe or another cause. HCC may be asymptomatic when detected by surveillance.",
  },
  {
    id: "surg2015b-mcq-40",
    number: "40",
    marks: 1,
    question:
      "40. The most common histological type of pancreatic cancer is ( )",
    options: [
      "A. Fiber cell adenocarcinoma",
      "B. Mucinous carcinoma",
      "C. Ductal carcinoma",
      "D. Acinic cell carcinoma",
      "E. Multiform adenoma",
    ],
    answerIndex: 2,
    answerStatus: "provisional",
    source: "Surgery II Final (Ploy).docx, 2015-B, paragraph 459",
    explanation:
      "Pancreatic ductal adenocarcinoma (PDAC) arises from the pancreatic ductal epithelial lineage and accounts for the great majority of pancreatic cancers. Head tumors may cause obstructive jaundice; body/tail lesions may present with pain or weight loss later.<br>Acinar cell carcinoma, neuroendocrine and other pancreatic malignancies are less common and biologically distinct. Imaging and tissue diagnosis when indicated establish the type; CA19-9 is supportive rather than diagnostic.",
  },
];
Object.defineProperty(myQuestionBank, "mcqImportHistory", {
  value: {
    paperId: "surg2015b",
    legacy: { "mcq-v1:4e6432c:18748": ["4e6432c:18748"] },
  },
});
