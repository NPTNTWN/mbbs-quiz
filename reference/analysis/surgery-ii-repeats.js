// Printed locators and page numbers refer to SURGERY II FINAL COMBINED.pdf.
document.currentScript.referenceData = (() => {
    function mcq(year, number, page, variant, scope) {
        return { year, type: "MCQ", locator: number, page, variant, scope };
    }
    function written(year, locator, page, scope, variant) {
        return { year, type: "Written", locator, page, scope, variant };
    }
    function group(id, title, ...refs) { return { id, title, refs }; }
    return {
        subject: "Surgery II", revision: 1, status: "complete",
        papers: [
            {year: 2015, active: false}, {year: 2016, active: true}, {year: 2017, active: true},
            {year: 2018, active: true}, {year: 2020, active: false}
        ],
        groups: [
            group("liver-diagnosis", "Liver mass: identify the diagnosis",
                mcq(2016,26,10,"A"), mcq(2017,31,20,"A"), mcq(2018,37,31,"A"), mcq(2020,37,37)),
            group("liver-lab", "Liver mass: select the laboratory test",
                mcq(2016,27,11,"A"), mcq(2017,32,21), mcq(2018,38,31,"A")),
            group("liver-imaging", "Liver mass: select diagnostic imaging",
                mcq(2016,28,11,"A"), mcq(2017,33,21), mcq(2018,39,31,"A")),
            group("liver-treatment", "Liver mass: select treatment",
                mcq(2016,29,11,"A"), mcq(2017,34,21,"A"), mcq(2018,40,31), mcq(2020,39,38)),
            group("portal-pressure", "Portal hypertension: identify the false statement",
                mcq(2017,4,15,"A"), mcq(2018,4,24,"A")),
            group("vertebral-treatment", "T12 fracture after a fall: select treatment",
                mcq(2017,15,17,"A"), mcq(2018,16,26,"A")),
            group("cholangitis", "Acute cholangitis: recognize the presentation",
                mcq(2015,19,3,"A"), mcq(2017,19,18,"A"), mcq(2018,12,26,"A")),
            group("inguinal-landmark", "Indirect inguinal hernia: identify the operative landmark",
                mcq(2016,9,7), mcq(2017,8,16), mcq(2020,11,34)),
            group("pancreatic-operation", "Pancreatic-head mass: select the operation",
                mcq(2015,18,3,"A"), mcq(2016,17,8,"A"), mcq(2018,11,25)),
            group("thyroid-complication", "Thyroidectomy: identify the early complication",
                mcq(2016,23,10), mcq(2017,24,19)),
            group("hip-tb", "Hip tuberculosis: recognize the diagnosis",
                mcq(2017,13,17), mcq(2018,20,27), written(2018,"long-2",32,"Diagnosis only")),
            group("adhesive-obstruction", "Adhesive intestinal obstruction: diagnosis, investigations and management",
                written(2015,"case-1",5), mcq(2017,38,22,null,"Diagnosis"),
                mcq(2017,39,22,null,"Supporting examinations"), mcq(2017,40,22,null,"Management"),
                written(2017,"case-2",23,"Parts 1-3"), written(2018,"case-1",32,"Part 1, combined prompt")),
            group("hot-knee", "Hot knee after injection: diagnosis, investigations and treatment",
                written(2016,"long-2",14,"Parts 1-2 only"), written(2017,"case-1",23,"Parts 1-3")),
            group("liver-written", "Primary liver cancer: outline the diagnosis",
                written(2017,"long-1",22,"Diagnosis only"), written(2018,"long-1",32)),
            group("vertebral-indications", "Vertebral fracture: indications for vertebroplasty or kyphoplasty",
                mcq(2015,5,1,"A"), mcq(2016,5,6,"A")),
            group("cancer-prevention", "Cancer prevention: define secondary prevention",
                mcq(2015,8,2), mcq(2016,11,7)),
            group("surgical-oncology", "Surgical oncology: identify the correct principle",
                mcq(2015,9,2,"A"), mcq(2016,12,7,"A")),
            group("chemotherapy", "Perioperative chemotherapy: identify its purpose",
                mcq(2015,10,2,null,"Matching stem; options C-E missing"), mcq(2016,13,8)),
            group("hematemesis", "Hematemesis: select the test to identify the cause",
                mcq(2015,17,2,"A"), mcq(2016,14,8,"A")),
            group("pancreatitis-test", "Postprandial upper abdominal pain: select the preferred examination",
                mcq(2015,20,3,"A"), mcq(2018,13,26,"A")),
            group("bile-duct", "Common bile duct exploration: state the indications",
                written(2015,"short-2",5,null,"A"), written(2016,"long-1",14,null,"A")),
            group("incarceration", "Incarcerated inguinal hernia: recognize the diagnosis",
                mcq(2016,35,12), mcq(2020,5,33)),
            group("gallstones", "Right upper quadrant pain with gallstones: select the first test",
                mcq(2018,14,26), mcq(2020,18,36)),
            group("burst-imaging", "T12 burst fracture: select the next investigation",
                mcq(2017,27,20), mcq(2020,36,37))
        ]
    };
})();
