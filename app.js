// ==============================
// STUDENT INFORMATION
// ==============================

const studentForm = document.getElementById("studentForm");

if(studentForm){

    studentForm.addEventListener("submit",function(e){

        e.preventDefault();

        const student = {

            name: document.getElementById("name").value,
            roll: document.getElementById("roll").value,
            college: document.getElementById("college").value,
            branch: document.getElementById("branch").value,
            year: document.getElementById("year").value,
            email: document.getElementById("email").value,
            mobile: document.getElementById("mobile").value

        };


        localStorage.setItem(
            "student",
            JSON.stringify(student)
        );


        window.location.href="academics.html";

    });

}



// ==============================
// ACADEMIC DETAILS
// ==============================

const academicForm=document.getElementById("academicForm");


if(academicForm){

    academicForm.addEventListener("submit",function(e){

        e.preventDefault();


        const academic={

            cgpa:document.getElementById("cgpa").value,
            percentage:document.getElementById("percentage").value,
            backlogs:document.getElementById("backlogs").value,
            attendance:document.getElementById("attendance").value

        };


        localStorage.setItem(
            "academic",
            JSON.stringify(academic)
        );


        window.location.href="coding.html";


    });

}



// ==============================
// CODING DETAILS
// ==============================

const codingForm=document.getElementById("codingForm");


if(codingForm){

    codingForm.addEventListener("submit",function(e){

        e.preventDefault();


        const coding={

            language:document.getElementById("language").value,
            dsa:document.getElementById("dsa").value,
            leetcode:document.getElementById("leetcode").value,
            hackerrank:document.getElementById("hackerrank").value,
            github:document.getElementById("github").value

        };


        localStorage.setItem(
            "coding",
            JSON.stringify(coding)
        );


        window.location.href="aptitude.html";


    });

}
// ==============================
// APTITUDE DETAILS
// ==============================

const aptitudeForm=document.getElementById("aptitudeForm");


if(aptitudeForm){

    aptitudeForm.addEventListener("submit",function(e){

        e.preventDefault();


        const aptitude={

            quantitative:document.getElementById("quantitative").value,
            logical:document.getElementById("logical").value,
            verbal:document.getElementById("verbal").value

        };


        localStorage.setItem(
            "aptitude",
            JSON.stringify(aptitude)
        );


        window.location.href="interview.html";


    });

}




// ==============================
// INTERVIEW DETAILS
// ==============================

const interviewForm=document.getElementById("interviewForm");


if(interviewForm){

    interviewForm.addEventListener("submit",function(e){

        e.preventDefault();


        const interview={

            technical:document.getElementById("technical").value,
            hr:document.getElementById("hr").value,
            communication:document.getElementById("communication").value

        };


        localStorage.setItem(
            "interview",
            JSON.stringify(interview)
        );


        window.location.href="resume.html";


    });

}





// ==============================
// RESUME DETAILS
// ==============================

const resumeForm=document.getElementById("resumeForm");


if(resumeForm){

    resumeForm.addEventListener("submit",function(e){

        e.preventDefault();


        const resume={

            ats:document.getElementById("ats").value,
            projects:document.getElementById("projects").value,
            certifications:document.getElementById("certifications").value,
            internship:document.getElementById("internship").value

        };


        localStorage.setItem(
            "resume",
            JSON.stringify(resume)
        );


        window.location.href="../dashboard.html";


    });

}
// ==============================
// DASHBOARD DATA
// ==============================

const studentData = JSON.parse(localStorage.getItem("student"));
const academicData = JSON.parse(localStorage.getItem("academic"));
const codingData = JSON.parse(localStorage.getItem("coding"));
const aptitudeData = JSON.parse(localStorage.getItem("aptitude"));
const interviewData = JSON.parse(localStorage.getItem("interview"));
const resumeData = JSON.parse(localStorage.getItem("resume"));



// ==============================
// DISPLAY STUDENT NAME
// ==============================

const studentName = document.getElementById("studentName");

if(studentName && studentData){

    studentName.innerHTML = studentData.name;

}



// ==============================
// SCORE VARIABLES
// ==============================

let academicScore = 0;
let codingScore = 0;
let aptitudeScore = 0;
let interviewScore = 0;
let resumeScore = 0;



// ==============================
// ACADEMIC SCORE
// ==============================

if(academicData){

    academicScore =
    (Number(academicData.cgpa)/10)*100;


    const cgpaValue=document.getElementById("cgpaValue");

    if(cgpaValue){

        cgpaValue.innerHTML=academicData.cgpa;

    }

}



// ==============================
// CODING SCORE
// ==============================

if(codingData){

    let dsa=Number(codingData.dsa);
    let leetcode=Number(codingData.leetcode);
    let github=Number(codingData.github);


    codingScore=Math.min(

        ((dsa/200)*50)+
        ((leetcode/150)*30)+
        ((github/10)*20),

        100

    );


    const codingValue=document.getElementById("codingValue");


    if(codingValue){

        codingValue.innerHTML=
        Math.round(codingScore)+"%";

    }

}



// ==============================
// APTITUDE SCORE
// ==============================

if(aptitudeData){

    aptitudeScore=(

        Number(aptitudeData.quantitative)+
        Number(aptitudeData.logical)+
        Number(aptitudeData.verbal)

    )/3;


    const aptitudeValue=document.getElementById("aptitudeValue");


    if(aptitudeValue){

        aptitudeValue.innerHTML=
        Math.round(aptitudeScore)+"%";

    }

}



// ==============================
// INTERVIEW SCORE
// ==============================

if(interviewData){

    interviewScore=(

        Number(interviewData.technical)+
        Number(interviewData.hr)+
        Number(interviewData.communication)

    )/3;


    const interviewValue=document.getElementById("interviewValue");


    if(interviewValue){

        interviewValue.innerHTML=
        Math.round(interviewScore)+"%";

    }

}



// ==============================
// RESUME SCORE
// ==============================

if(resumeData){

    resumeScore=Number(resumeData.ats);


    const resumeValue=document.getElementById("resumeValue");


    if(resumeValue){

        resumeValue.innerHTML=
        resumeScore+"%";

    }

}



// ==============================
// OVERALL SCORE
// ==============================


let overallScore=Math.round(

    academicScore*0.25+
    codingScore*0.25+
    aptitudeScore*0.20+
    interviewScore*0.15+
    resumeScore*0.15

);



// ==============================
// PERFORMANCE SUMMARY
// ==============================


const academicDisplay=document.getElementById("academicScore");

if(academicDisplay){

    academicDisplay.innerHTML=
    Math.round(academicScore)+" / 100";

}


const codingDisplay=document.getElementById("codingScore");

if(codingDisplay){

    codingDisplay.innerHTML=
    Math.round(codingScore)+" / 100";

}


const aptitudeDisplay=document.getElementById("aptitudeScore");

if(aptitudeDisplay){

    aptitudeDisplay.innerHTML=
    Math.round(aptitudeScore)+" / 100";

}


const interviewDisplay=document.getElementById("interviewScore");

if(interviewDisplay){

    interviewDisplay.innerHTML=
    Math.round(interviewScore)+" / 100";

}


const resumeDisplay=document.getElementById("resumeScore");

if(resumeDisplay){

    resumeDisplay.innerHTML=
    Math.round(resumeScore)+" / 100";

}



const overallDisplay=document.getElementById("overallScore");

if(overallDisplay){

    overallDisplay.innerHTML=
    overallScore+"%";

}
// ==============================
// READINESS LEVEL
// ==============================

let readinessText="";


if(overallScore >= 90){

    readinessText="Excellent 🟢";

}
else if(overallScore >= 75){

    readinessText="Good 🟡";

}
else if(overallScore >= 60){

    readinessText="Average 🟠";

}
else{

    readinessText="Needs Improvement 🔴";

}



const readiness=document.getElementById("readinessLevel");


if(readiness){

    readiness.innerHTML=readinessText;

}



// ==============================
// STRENGTHS & IMPROVEMENTS
// ==============================


let strengths=[];
let improvements=[];



if(academicScore>=75){

    strengths.push("📚 Strong academic performance");

}
else{

    improvements.push("📚 Improve CGPA and academic consistency");

}




if(codingScore>=75){

    strengths.push("💻 Good coding skills");

}
else{

    improvements.push("💻 Practice more DSA problems and coding challenges");

}




if(aptitudeScore>=75){

    strengths.push("🧠 Good aptitude preparation");

}
else{

    improvements.push("🧠 Improve quantitative and logical reasoning");

}




if(interviewScore>=75){

    strengths.push("🎤 Good interview preparation");

}
else{

    improvements.push("🎤 Practice mock interviews and communication");

}




if(resumeScore>=75){

    strengths.push("📄 Strong resume profile");

}
else{

    improvements.push("📄 Improve projects, certificates and ATS score");

}




// ==============================
// DISPLAY STRENGTHS
// ==============================


const strengthList=document.getElementById("strengths");


if(strengthList){

    strengthList.innerHTML="";


    strengths.forEach(function(item){

        let li=document.createElement("li");

        li.innerHTML=item;

        strengthList.appendChild(li);

    });

}




// ==============================
// DISPLAY IMPROVEMENTS
// ==============================


const improvementList=document.getElementById("improvements");


if(improvementList){

    improvementList.innerHTML="";


    improvements.forEach(function(item){

        let li=document.createElement("li");

        li.innerHTML=item;

        improvementList.appendChild(li);

    });

}




// ==============================
// COMPANY ELIGIBILITY
// ==============================


const companies=document.getElementById("companies");


if(companies){

    companies.innerHTML="";


    if(overallScore>=85){

        companies.innerHTML+=
        "<li>🏢 Google</li>";

        companies.innerHTML+=
        "<li>🏢 Microsoft</li>";

        companies.innerHTML+=
        "<li>🏢 Amazon</li>";

    }


    else if(overallScore>=70){

        companies.innerHTML+=
        "<li>🏢 TCS</li>";

        companies.innerHTML+=
        "<li>🏢 Infosys</li>";

        companies.innerHTML+=
        "<li>🏢 Wipro</li>";

    }


    else{

        companies.innerHTML+=
        "<li>Improve skills to unlock company eligibility</li>";

    }

}




// ==============================
// RECOMMENDATIONS
// ==============================


const recommendations=
document.getElementById("recommendations");


if(recommendations){

    recommendations.innerHTML="";


    improvements.forEach(function(item){

        let li=document.createElement("li");

        li.innerHTML="💡 "+item;

        recommendations.appendChild(li);

    });

}
