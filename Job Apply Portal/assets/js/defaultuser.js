
// predata
if (!localStorage.getItem("maniportal")) {
    const preaddusersusers = [
        {"name":"manikandan","email":"manikandarajnataraj@gmail.com","password":"1234","role":"user","appliedJobs":[]},
        {"name":"praveena","email":"praveenavts@gmail.com","password":"1234","role":"admin","appliedJobs":[]},
        {"name":"Anubala","email":"anuvts@gmail.com","password":"1234","role":"user","appliedJobs":[]},
        {"name":"Anubala","email":"Anubalavts@gmail.com","password":"1234","role":"user","appliedJobs":[]},

        // ✅ Added new accounts
        {"name":"Suresh","email":"suresh123@gmail.com","password":"1234","role":"user","appliedJobs":[]},
        {"name":"Divya","email":"divyavts@gmail.com","password":"1234","role":"user","appliedJobs":[]},
        {"name":"Ravi","email":"ravivts@gmail.com","password":"1234","role":"admin","appliedJobs":[]},
        {"name":"Meena","email":"meenavts@gmail.com","password":"1234","role":"user","appliedJobs":[]}
    ];

    localStorage.setItem("maniportal", JSON.stringify(preaddusersusers));
    console.log("users are added")


}


// ==============================
// pre added jobs

if(!localStorage.getItem("maniportal_alljobs")){

const preaddjobs=
[{"id":1755588798840,"title":"Java Developer","category":"IT","company":"VTS","location":"Tenkasi","salary":"12lpa","description":"Backend:Java\nDB:MySQL"},

    {"id":1755588802673,"title":"PHP Developer","category":"IT","company":"Softlinks","location":"Chennai","salary":"10lpa","description":"Front-end Developer\n"},

    {"id":1755588804639,"title":"HTML Developer","category":"IT","company":"STALLIONi","location":"Annur","salary":"4lpa","description":"Frontend Developer"},

    {"id":1755588808149,"title":"UI/UX Developer","category":"IT","company":"Acccenture","location":"Chennai","salary":"8lpa","description":"Need 1 year of experience"},

    {"id":1755841586871,"title":"Dot Net Developer","category":"IT","company":"VTS","location":"Annur","salary":"12lpa","description":"Dot end , Angular, JS"}];

    localStorage.setItem("maniportal_alljobs", JSON.stringify(preaddjobs));
    console.log("jobs are added")

}