

function generate() {
  // Get input values
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  let summary = document.getElementById("summary").value;
  let skills = document.getElementById("skills").value;
  let education = document.getElementById("education").value;
  let experience = document.getElementById("experience").value;

  // Set resume content
  document.getElementById("rName").innerText = name || "Your Name";
  document.getElementById("rContact").innerText =
    `${email || "Email"} | ${phone || "Phone"} | ${address || "Location"}`;

  document.getElementById("rSummary").innerText = summary;
  document.getElementById("rEducation").innerText = education;
  document.getElementById("rExperience").innerText = experience;

  // Skills list
  let skillsList = document.getElementById("rSkills");
  skillsList.innerHTML = ""; // clear old skills

  let skillsArray = skills.split(",");
  skillsArray.forEach(skill => {
    let li = document.createElement("li");
    li.innerText = skill.trim();
    skillsList.appendChild(li);
  });
}
