function analyzeIdea(){

const idea =
document.getElementById("ideaInput").value;

if(!idea){
alert("Enter an idea first");
return;
}

document.getElementById("score").innerHTML="42/100";

document.getElementById("innovation").innerHTML=
"Moderately Unique";

document.getElementById("market").innerHTML=
"High Demand";

document.getElementById("readiness").innerHTML=
"78%";

document.getElementById("projects").innerHTML=
`
<li>Khanmigo</li>
<li>Quizlet AI</li>
<li>StudyFetch</li>
<li>ChatGPT Study Assistant</li>
`;

document.getElementById("unique").innerHTML=
`
<li>AI Career Guidance</li>
<li>Placement Prediction</li>
<li>Voice Learning Coach</li>
<li>Emotional Learning Support</li>
`;

document.getElementById("swot").innerHTML=
`
<p><strong>Strengths:</strong> High student demand</p>

<p><strong>Weaknesses:</strong> Competitive market</p>

<p><strong>Opportunities:</strong> Regional language support</p>

<p><strong>Threats:</strong> Established competitors</p>
`;
}