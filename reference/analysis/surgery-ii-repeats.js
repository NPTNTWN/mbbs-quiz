// PDF pages refer to SURGERY II FINAL COMBINED.pdf. DOCX paragraphs refer to Surgery II Final (Ploy).docx.
document.currentScript.referenceData = {
    subject: "Surgery II", revision: 2, status: "complete",
    papers: [
        {"id":"external2015a","label":"2015 A","active":false},
        {"id":"surg2015b","label":"2015 B","active":true},
        {"id":"surg2016","label":"2016","active":true},
        {"id":"surg2017","label":"2017","active":true},
        {"id":"surg2018","label":"2018","active":true},
        {"id":"surg2020a","label":"2020 A","active":true},
        {"id":"surg2021a","label":"2021 A","active":true}
    ],
    groups: [
        {
            id: "liver-diagnosis", title: "Liver mass: identify the diagnosis",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":26,"page":10,"variant":"A"},
                {"paperId":"surg2017","type":"MCQ","locator":31,"page":20,"variant":"A"},
                {"paperId":"surg2018","type":"MCQ","locator":37,"page":31,"variant":"A"},
                {"paperId":"surg2020a","type":"MCQ","locator":37,"paragraph":2064,"page":37},
                {"paperId":"surg2021a","type":"MCQ","locator":24,"paragraph":2297}
            ]
        },
        {
            id: "liver-lab", title: "Liver mass: select the laboratory test",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":27,"page":11,"variant":"A"},
                {"paperId":"surg2017","type":"MCQ","locator":32,"page":21},
                {"paperId":"surg2018","type":"MCQ","locator":38,"page":31,"variant":"A"}
            ]
        },
        {
            id: "liver-imaging", title: "Liver mass: select diagnostic imaging",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":28,"page":11,"variant":"A"},
                {"paperId":"surg2017","type":"MCQ","locator":33,"page":21},
                {"paperId":"surg2018","type":"MCQ","locator":39,"page":31,"variant":"A"}
            ]
        },
        {
            id: "liver-treatment", title: "Liver mass: select treatment",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":29,"page":11,"variant":"A"},
                {"paperId":"surg2017","type":"MCQ","locator":34,"page":21,"variant":"A"},
                {"paperId":"surg2018","type":"MCQ","locator":40,"page":31},
                {"paperId":"surg2020a","type":"MCQ","locator":39,"paragraph":2078,"page":38}
            ]
        },
        {
            id: "portal-pressure", title: "Portal hypertension: identify the false statement",
            refs: [
                {"paperId":"surg2017","type":"MCQ","locator":4,"page":15,"variant":"A"},
                {"paperId":"surg2018","type":"MCQ","locator":4,"page":24,"variant":"A"}
            ]
        },
        {
            id: "vertebral-treatment", title: "T12 fracture after a fall: select treatment",
            refs: [
                {"paperId":"surg2017","type":"MCQ","locator":15,"page":17,"variant":"A"},
                {"paperId":"surg2018","type":"MCQ","locator":16,"page":26,"variant":"A"}
            ]
        },
        {
            id: "cholangitis", title: "Acute cholangitis: recognize the presentation",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":19,"page":3,"variant":"A"},
                {"paperId":"surg2017","type":"MCQ","locator":19,"page":18,"variant":"A"},
                {"paperId":"surg2018","type":"MCQ","locator":12,"page":26,"variant":"A"}
            ]
        },
        {
            id: "inguinal-landmark", title: "Indirect inguinal hernia: identify the operative landmark",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":9,"page":7},
                {"paperId":"surg2017","type":"MCQ","locator":8,"page":16},
                {"paperId":"surg2020a","type":"MCQ","locator":11,"paragraph":1878,"page":34}
            ]
        },
        {
            id: "pancreatic-operation", title: "Pancreatic-head mass: select the operation",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":18,"page":3,"variant":"A"},
                {"paperId":"surg2016","type":"MCQ","locator":17,"page":8,"variant":"A"},
                {"paperId":"surg2018","type":"MCQ","locator":11,"page":25}
            ]
        },
        {
            id: "thyroid-complication", title: "Thyroidectomy: identify the early complication",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":23,"page":10},
                {"paperId":"surg2017","type":"MCQ","locator":24,"page":19},
                {"paperId":"surg2021a","type":"MCQ","locator":20,"paragraph":2269}
            ]
        },
        {
            id: "hip-tb", title: "Hip tuberculosis: recognize the diagnosis",
            refs: [
                {"paperId":"surg2017","type":"MCQ","locator":13,"page":17},
                {"paperId":"surg2018","type":"MCQ","locator":20,"page":27},
                {"paperId":"surg2018","type":"Written","locator":"long-2","page":32,"scope":"Diagnosis only"},
                {"paperId":"surg2020a","type":"MCQ","locator":22,"paragraph":1954}
            ]
        },
        {
            id: "adhesive-obstruction", title: "Adhesive intestinal obstruction: diagnosis, investigations and management",
            refs: [
                {"paperId":"external2015a","type":"Written","locator":"case-1","page":5},
                {"paperId":"surg2017","type":"MCQ","locator":38,"page":22,"variant":null,"scope":"Diagnosis"},
                {"paperId":"surg2017","type":"MCQ","locator":39,"page":22,"variant":null,"scope":"Supporting examinations"},
                {"paperId":"surg2017","type":"MCQ","locator":40,"page":22,"variant":null,"scope":"Management"},
                {"paperId":"surg2017","type":"Written","locator":"case-2","page":23,"scope":"Parts 1-3"},
                {"paperId":"surg2018","type":"Written","locator":"case-1","page":32,"scope":"Part 1, combined prompt"}
            ]
        },
        {
            id: "hot-knee", title: "Hot knee after injection: diagnosis, investigations and treatment",
            refs: [
                {"paperId":"surg2016","type":"Written","locator":"long-2","page":14,"scope":"Parts 1-2 only"},
                {"paperId":"surg2017","type":"Written","locator":"case-1","page":23,"scope":"Parts 1-3"}
            ]
        },
        {
            id: "liver-written", title: "Primary liver cancer: outline the diagnosis",
            refs: [
                {"paperId":"surg2017","type":"Written","locator":"long-1","page":22,"scope":"Diagnosis only"},
                {"paperId":"surg2018","type":"Written","locator":"long-1","page":32},
                {"paperId":"surg2021a","type":"Written","locator":"long-1","paragraph":2430}
            ]
        },
        {
            id: "vertebral-indications", title: "Vertebral fracture: indications for vertebroplasty or kyphoplasty",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":5,"page":1,"variant":"A"},
                {"paperId":"surg2016","type":"MCQ","locator":5,"page":6,"variant":"A"},
                {"paperId":"surg2015b","type":"MCQ","locator":17,"paragraph":297,"variant":"A"}
            ]
        },
        {
            id: "cancer-prevention", title: "Cancer prevention: define secondary prevention",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":8,"page":2},
                {"paperId":"surg2016","type":"MCQ","locator":11,"page":7}
            ]
        },
        {
            id: "surgical-oncology", title: "Surgical oncology: identify the correct principle",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":9,"page":2,"variant":"A"},
                {"paperId":"surg2016","type":"MCQ","locator":12,"page":7,"variant":"A"}
            ]
        },
        {
            id: "chemotherapy", title: "Perioperative chemotherapy: identify its purpose",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":10,"page":2,"variant":null,"scope":"Matching stem; options C-E missing"},
                {"paperId":"surg2016","type":"MCQ","locator":13,"page":8}
            ]
        },
        {
            id: "hematemesis", title: "Hematemesis: select the test to identify the cause",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":17,"page":2,"variant":"A"},
                {"paperId":"surg2016","type":"MCQ","locator":14,"page":8,"variant":"A"}
            ]
        },
        {
            id: "pancreatitis-test", title: "Postprandial upper abdominal pain: select the preferred examination",
            refs: [
                {"paperId":"external2015a","type":"MCQ","locator":20,"page":3,"variant":"A"},
                {"paperId":"surg2018","type":"MCQ","locator":13,"page":26,"variant":"A"}
            ]
        },
        {
            id: "bile-duct", title: "Common bile duct exploration: state the indications",
            refs: [
                {"paperId":"external2015a","type":"Written","locator":"short-2","page":5,"scope":null,"variant":"A"},
                {"paperId":"surg2016","type":"Written","locator":"long-1","page":14,"scope":null,"variant":"A"},
                {"paperId":"surg2015b","type":"Written","locator":"long-1","paragraph":475,"variant":"A"},
                {"paperId":"surg2020a","type":"Written","locator":"short-2","paragraph":2096}
            ]
        },
        {
            id: "incarceration", title: "Incarcerated inguinal hernia: recognize the diagnosis",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":35,"page":12},
                {"paperId":"surg2020a","type":"MCQ","locator":5,"paragraph":1836,"page":33}
            ]
        },
        {
            id: "gallstones", title: "Right upper quadrant pain with gallstones: select the first test",
            refs: [
                {"paperId":"surg2018","type":"MCQ","locator":14,"page":26},
                {"paperId":"surg2020a","type":"MCQ","locator":18,"paragraph":1926,"page":36}
            ]
        },
        {
            id: "burst-imaging", title: "T12 burst fracture: select the next investigation",
            refs: [
                {"paperId":"surg2017","type":"MCQ","locator":27,"page":20,"variant":"A"},
                {"paperId":"surg2020a","type":"MCQ","locator":36,"paragraph":2057,"page":37},
                {"paperId":"surg2021a","type":"MCQ","locator":30,"paragraph":2342,"variant":"A"}
            ]
        },
        {
            id: "charcot-components", title: "Charcot triad: identify the components",
            refs: [
                {"paperId":"surg2015b","type":"MCQ","locator":37,"paragraph":438,"variant":"A"},
                {"paperId":"surg2016","type":"MCQ","locator":1,"page":6,"variant":"A"}
            ]
        },
        {
            id: "porter-diagnosis", title: "Porter case: diagnose spinal fracture with cord injury",
            refs: [
                {"paperId":"surg2017","type":"MCQ","locator":26,"page":19,"variant":"A"},
                {"paperId":"surg2020a","type":"MCQ","locator":35,"paragraph":2050},
                {"paperId":"surg2021a","type":"MCQ","locator":29,"paragraph":2335,"variant":"A"}
            ]
        },
        {
            id: "cubital-nerve", title: "Cubital tunnel syndrome: identify the nerve",
            refs: [
                {"paperId":"surg2018","type":"MCQ","locator":7,"page":25},
                {"paperId":"surg2020a","type":"MCQ","locator":9,"paragraph":1864}
            ]
        },
        {
            id: "humerus-radial", title: "Humeral shaft fracture: recognize radial nerve injury",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":21,"page":9},
                {"paperId":"surg2020a","type":"MCQ","locator":23,"paragraph":1961,"scope":"Nerve injury decision"}
            ]
        },
        {
            id: "osteomyelitis-organism", title: "Acute hematogenous osteomyelitis: identify the common organism",
            refs: [
                {"paperId":"surg2020a","type":"MCQ","locator":10,"paragraph":1871},
                {"paperId":"surg2021a","type":"MCQ","locator":2,"paragraph":2139}
            ]
        },
        {
            id: "breast-skin", title: "Breast cancer: identify the skin change from lymphatic obstruction",
            refs: [
                {"paperId":"surg2020a","type":"MCQ","locator":1,"paragraph":1808},
                {"paperId":"surg2021a","type":"MCQ","locator":8,"paragraph":2182}
            ]
        },
        {
            id: "mammography", title: "Identify the diagnostic application of mammography",
            refs: [
                {"paperId":"surg2020a","type":"MCQ","locator":2,"paragraph":1815},
                {"paperId":"surg2021a","type":"MCQ","locator":9,"paragraph":2189}
            ]
        },
        {
            id: "breast-drainage", title: "Breast lymphatics: identify the main drainage destination",
            refs: [
                {"paperId":"surg2020a","type":"MCQ","locator":3,"paragraph":1822},
                {"paperId":"surg2021a","type":"MCQ","locator":10,"paragraph":2196}
            ]
        },
        {
            id: "anal-fissure", title: "Anal fissure: diagnose the presented case",
            refs: [
                {"paperId":"surg2020a","type":"MCQ","locator":14,"paragraph":1899},
                {"paperId":"surg2021a","type":"MCQ","locator":19,"paragraph":2261}
            ]
        },
        {
            id: "volvulus-diagnosis", title: "Obstruction case: interpret the beak sign",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":38,"page":13},
                {"paperId":"surg2021a","type":"MCQ","locator":34,"paragraph":2372}
            ]
        },
        {
            id: "volvulus-investigation", title: "Obstruction case: identify the unnecessary investigation",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":39,"page":13},
                {"paperId":"surg2021a","type":"MCQ","locator":35,"paragraph":2380}
            ]
        },
        {
            id: "volvulus-treatment", title: "Obstruction case: select treatment",
            refs: [
                {"paperId":"surg2016","type":"MCQ","locator":40,"page":13},
                {"paperId":"surg2021a","type":"MCQ","locator":36,"paragraph":2387}
            ]
        },
        {
            id: "ulcer-perforation-written", title: "Rheumatoid arthritis case: diagnose perforated ulcer and cite evidence",
            refs: [
                {"paperId":"surg2016","type":"Written","locator":"case-1","page":14,"scope":"Part 1"},
                {"paperId":"surg2020a","type":"Written","locator":"case-1","paragraph":2109},
                {"paperId":"surg2021a","type":"Written","locator":"case-1","paragraph":2438}
            ]
        }
    ]
};
