// ================= HEADER =================

const header = document.createElement("header");

header.setAttribute("style",
  
  "background:#4CAF50; color:white; padding:20px; font-size:24px; text-align:center; font-family:sans-serif;");

document.body.appendChild(header);

// ================= NAVIGATION =================

const nav = document.createElement("nav");

nav.setAttribute("style", 

  "background:#333; padding:12px 0; text-align:center; position:sticky; top:0; z-index:1000;");

document.body.appendChild(nav);

const ul = document.createElement("ul");

ul.setAttribute("style", "list-style:none; padding:0; margin:0;");

nav.appendChild(ul);

const navItems = [

  { text: "Home", url: "#home" },

  { text: "Chapters", url: "#chapters" },

  { text: "Contact", url: "#contact" },

  { text: "About Me", url: "#about me" }
];

navItems.forEach(item => {

  const li = document.createElement("li");

  li.setAttribute("style", "display:inline; margin:0 15px;");

  const a = document.createElement("a");

  a.textContent = item.text;

  a.href = item.url;

  a.setAttribute("style", "text-decoration:none; color:white; font-weight:bold; font-family:sans-serif;");

  li.appendChild(a);

  ul.appendChild(li);

});


// ================= SIDE MENU =================

const menuBtn = document.createElement("button");

menuBtn.textContent = "☰ Menu";

menuBtn.setAttribute("style", 
  
  "position:fixed; top:20px; left:20px; padding:10px; z-index:1001; cursor:pointer;");

document.body.appendChild(menuBtn);

const sideNav = document.createElement("div");

sideNav.setAttribute("style", "position:fixed; top:0; left:-200px; width:200px; height:100%; background:#f4f4f4; padding-top:60px; transition:0.3s; z-index:1000; box-shadow:2px 0 5px rgba(0,0,0,0.2);");

document.body.appendChild(sideNav);

navItems.forEach(item => {

  const link = document.createElement("a");

  link.textContent = item.text;

  link.href = item.url;

  link.setAttribute("style", "display:block; padding:15px; text-decoration:none; color:#333; font-family:sans-serif;");

  sideNav.appendChild(link);
});
let menuOpen = false;

menuBtn.addEventListener("click", function () {

  sideNav.style.left = menuOpen ? "-200px" : "0";

  menuOpen = !menuOpen;

});
// ================= MAIN CONTAINER =================

const main = document.createElement("main");

main.setAttribute("style",

   "padding:20px; display:flex; flex-direction:column; align-items:center; min-height:100vh; font-family:sans-serif; background:#f0f2f5;");

   document.body.appendChild(main);

// ================= HOME SECTION =================

const homeSection = document.createElement("section");

homeSection.id = "home"

homeSection.style.cssText = "padding:60px; text-align:center; background:white; border-radius:12px; margin-top:20px; box-shadow:0 4px 10px rgba(0,0,0,0.1); width:80%; max-width:700px;";

homeSection.innerHTML = "<h1>Welcome to JAVASCRIPT</h1>";

main.appendChild(homeSection);


// ================= CHAPTERS SELECTION =================

const chaptersSection = document.createElement("section");

chaptersSection.id = "chapters";

chaptersSection.style.cssText = "display:none; padding:30px; border-radius:15px; background:white; width:350px; text-align:center; box-shadow:0 5px 15px rgba(0,0,0,0.1);";

main.appendChild(chaptersSection);

const chTitle = document.createElement("h3");

chTitle.textContent = "All Chapter";

chaptersSection.appendChild(chTitle);

["Chapter 7", "Chapter 8","Chapter9"].forEach(ch => {

  const btn = document.createElement("button");

  btn.textContent = ch;

  btn.style.cssText = "display:block; width:100%; margin:12px 0; padding:15px; background:#4CAF50; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:bold;";

  btn.onclick = () => openChapter(ch);

  chaptersSection.appendChild(btn);
});


// ================= CHAPTER 7 (OBJECTS & ARRAYS) =================

const chapter7 = document.createElement("section");

chapter7.id = "chapter7";

chapter7.style.cssText = "display:none; width:90%; max-width:800px; padding:30px; background:white; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.1);";

main.appendChild(chapter7);

const res7 = document.createElement("div");

res7.style.cssText = "padding:20px; background:#f9f9f9; border:1px solid #ddd; border-radius:10px; margin-bottom:15px; min-height:60px; text-align:center;";

res7.innerHTML = "<strong>Result will appear here...</strong>";

chapter7.appendChild(res7);

const grid7 = document.createElement("div");

grid7.style.cssText = "display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px;";

chapter7.appendChild(grid7);

function createBtn7(txt, fn) {

  const b = document.createElement("button");

  b.textContent = txt;

  b.style.cssText = "padding:10px; background:#4CAF50; color:white; border:none; border-radius:5px; cursor:pointer;";

  b.onclick = fn;

  grid7.appendChild(b);
}

// Ch 7 Examples

createBtn7("1. Array Student List", () => res7.innerHTML = "Students: " + ["Ayaan", "Hodan", "Yusuf"].join(", "));

createBtn7("2. push/pop Method", () => res7.innerHTML = "Action: Push 'IT', then Pop 'IT'");

createBtn7("3. Object Course Info", () => res7.innerHTML = "Course: JavaScript, Duration: 4 Months");

createBtn7("4. Update Property", () => res7.innerHTML = "Status updated to: 'In-Progress'");

createBtn7("5. for...in Loop", () => res7.innerHTML = "Key-Value: username: user01, role: Admin");

createBtn7("6. Constructor Function", () => res7.innerHTML = "Created Employee: Hassan (Manager)");
createBtn7("7. ES6 Class", () => res7.innerHTML = "Account: Mandeq, Balance: $1000");

createBtn7("8. Keys & Values", () => res7.innerHTML = "Object Keys: title, price, id");

createBtn7("9. JSON Parsing", () => res7.innerHTML = "Converted JSON: {name: 'Mandeq'}");

createBtn7("10. Nested Objects", () => res7.innerHTML = "Found: Book Title: JS Basics");

createBtn7("11. Array map Method", () => res7.innerHTML = "Mapped Students: " + ["Ayaan","Hodan","Yusuf"].map(s => s.toUpperCase()).join(", "));

createBtn7("12. Array filter Method", () => res7.innerHTML = "Filtered Students: " + ["Ayaan","Hodan","Yusuf"].filter(s => s.startsWith("H")).join(", "));

createBtn7("13. Array find Method", () => res7.innerHTML = "Found Student: " + ["Ayaan","Hodan","Yusuf"].find(s => s==="Yusuf"));

createBtn7("14. Object Destructuring", () => res7.innerHTML = "Destructured: name=Mandeq, course=JS");

createBtn7("15. Spread Operator", () => res7.innerHTML = "Combined Arrays: " + [...["Ayaan","Hodan"], ..."Yusuf"].join(", "));

createBtn7("16. Default Parameters", () => res7.innerHTML = "Hello: Mandeq (Role: Guest)");

// ================= CHAPTER 8 (25 DOM EXAMPLES) =================

const chapter8 = document.createElement("section");

chapter8.id = "chapter8";

chapter8.style.cssText = "display:none; width:90%; max-width:850px; padding:30px; background:white; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.1);";

main.appendChild(chapter8);

const res8 = document.createElement("div");

res8.style.cssText = "padding:20px; background:#e3f2fd; border:2px dashed #2196F3; border-radius:10px; margin-bottom:15px; min-height:100px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center;";

res8.innerHTML = "<em>Click buttons below to test DOM...</em>";

chapter8.appendChild(res8);

const grid8 = document.createElement("div");

grid8.style.cssText = "display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px;";

chapter8.appendChild(grid8);

function createBtn8(txt, fn) {

  const b = document.createElement("button");

  b.textContent = txt;

  b.style.cssText = "padding:10px; background:#2196F3; color:white; border:none; border-radius:5px; cursor:pointer; font-size:12px;";

  b.onclick = fn;

  grid8.appendChild(b);
}

// 17 DOM Examples
createBtn8("1. DOM Tree Structure", () => res8.innerHTML = "DOM Hierarchy: Window > Document > HTML");

createBtn8("2. getElementById", () => res8.innerHTML = "ID Result: " + document.getElementById("home").id);

createBtn8("3. getElementsByTagName", () => res8.innerHTML = "Tag Count (Section): " + document.getElementsByTagName("section").length);

createBtn8("4. getElementsByClassName", () => res8.innerHTML = "Searching for class elements...");

createBtn8("5. querySelector", () => res8.innerHTML = "Header content: " + document.querySelector("header").textContent);

createBtn8("6. querySelectorAll", () => res8.innerHTML = "Nav link count: " + document.querySelectorAll("nav a").length);

createBtn8("7. element.innerHTML", () => res8.innerHTML = "<strong style='color:red'>Updated with HTML!</strong>");

// EXAMPLE 8 - UPDATED TO TEXT ATTRIBUTE (NO IMAGE)

createBtn8("8. element.attribute", () => {

    res8.innerHTML = "<p id='attrText'>Hover over me!</p>";

    document.getElementById('attrText').title = "Kani waa tusaale qoraal ah (Title Attribute)";

    res8.innerHTML += "<em>(Title attribute was set to the text above)</em>";
});

createBtn8("9. element.style", () => { res8.style.color = "blue"; res8.style.fontWeight = "bold"; res8.innerHTML = "Style changed to Blue Bold"; });

createBtn8("10. textContent", () => res8.textContent = "Safe Text Content (No HTML)");

createBtn8("11. setAttribute", () => { res8.setAttribute("data-info", "custom"); res8.innerHTML = "Custom data attribute set!"; });

createBtn8("12. document.createElement", () => { const n = document.createElement("span"); n.textContent=" New Span Element"; res8.appendChild(n); });

createBtn8("13. element.remove()", () => { res8.innerHTML = "Disappearing..."; setTimeout(()=>res8.innerHTML="Box Cleared!", 800); });

createBtn8("14. removeChild", () => { if(res8.firstChild) res8.removeChild(res8.firstChild); });

createBtn8("15. appendChild", () => { const d = document.createElement("div"); d.textContent="Added Child"; res8.appendChild(d); });

createBtn8("16. replaceChild", () => { const n = document.createElement("b"); n.textContent="REPLACED NODE"; res8.replaceChild(n, res8.firstChild); });

createBtn8("17. insertBefore", () => { const i = document.createElement("u"); i.textContent="Inserted Start "; res8.insertBefore(i, res8.firstChild); });
// 18. cloneNode
createBtn8("18. cloneNode", () => {

    const clone = res8.cloneNode(true);

    clone.style.border = "2px solid green";

    clone.style.marginTop = "10px";

    res8.appendChild(clone);

    res8.innerHTML += "<em>(Cloned the box above)</em>";
});

// 19. classList.add

createBtn8("19. classList.add", () => {

    res8.classList.add("highlight");

    res8.style.background = "#fff3e0";

    res8.innerHTML = "Class 'highlight' added!";
});

// 20. classList.remove

createBtn8("20. classList.remove", () => {

    res8.classList.remove("highlight");

    res8.style.background = "#e3f2fd";

    res8.innerHTML = "Class 'highlight' removed!";
});

// 21. toggle class

createBtn8("21. classList.toggle", () => {

    res8.classList.toggle("active");

    res8.style.border = res8.classList.contains("active") ? "2px solid orange" : "2px dashed #2196F3";

    res8.innerHTML = "Class 'active' toggled!";
});

// 22. insertAdjacentHTML

createBtn8("22. insertAdjacentHTML", () => {

    res8.insertAdjacentHTML("beforeend", "<p style='color:purple'>Inserted with insertAdjacentHTML</p>");
});

// 23. insertAdjacentText

createBtn8("23. insertAdjacentText", () => {

    res8.insertAdjacentText("afterbegin", "Inserted Text → ");

});

// 24. closest

createBtn8("24. closest", () => {

    const closestSection = res8.closest("section");

    res8.innerHTML = "Closest section ID: " + (closestSection ? closestSection.id : "none");
});

// 25. matches

createBtn8("25. matches", () => {

    const isSection = res8.matches("section");

    res8.innerHTML = "Does this div match 'section'? " + isSection;
});

// ================= CHAPTER 9 (EVENTS & VALIDATIONS) =================

const chapter9 = document.createElement("section");

chapter9.id = "chapter9";

chapter9.style.cssText = "display:none; width:90%; max-width:850px; padding:30px; background:white; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.1);";

main.appendChild(chapter9);

const ch9Title = document.createElement("h2");

ch9Title.textContent = "Chapter 9: JavaScript Events & Validations";

ch9Title.style.cssText = "text-align:center; color:#2c3e50; margin-bottom:20px;";

chapter9.appendChild(ch9Title);

// Create container for Chapter 9 examples

const ch9Container = document.createElement("div");

ch9Container.style.cssText = "display:flex; flex-direction:column; gap:30px;";

chapter9.appendChild(ch9Container);

// 1. MOUSE EVENTS SECTION
const mouseSection = document.createElement("div");

mouseSection.style.cssText = "padding:20px; background:#f9f9f9; border-radius:10px; border-left:5px solid #3498db;";

const mouseTitle = document.createElement("h3");

mouseTitle.textContent = "1. Mouse Events (Click, Over, Out)";

mouseTitle.style.marginTop = "0";

mouseSection.appendChild(mouseTitle);

const box = document.createElement("div");

box.id = "box";

box.style.cssText = "width:200px; height:100px; background:#3498db; color:white; display:flex; align-items:center; justify-content:center; border-radius:10px; cursor:pointer; margin:15px 0; transition:0.3s;";

box.textContent = "Mouse hover me";

mouseSection.appendChild(box);

const mouseStatus = document.createElement("p");

mouseStatus.id = "mouseStatus";

mouseStatus.textContent = "";

mouseStatus.style.cssText = "color:#555; font-style:italic;";

mouseSection.appendChild(mouseStatus);

// Mouse event listeners

box.addEventListener('mouseover', function() {

    box.style.backgroundColor = '#2ecc71';

    box.textContent = "Mouse-Hover me!";
});

box.addEventListener('mouseout', function() {

    box.style.backgroundColor = '#3498db';

    box.textContent = "Mouse-Hover me";
});

box.addEventListener('click', function() {

    mouseStatus.textContent = "Xaaladda: Sanduuqa waa la riixay!";

    mouseStatus.style.color = "#2ecc71";

    mouseStatus.style.fontWeight = "bold";
});

ch9Container.appendChild(mouseSection);

// 2.FOCUS EVENTS SECTION

const keySection = document.createElement("div");

keySection.style.cssText = "padding:20px; background:#f9f9f9; border-radius:10px; border-left:5px solid #e67e22;";

const keyTitle = document.createElement("h3");

keyTitle.textContent = "2. Focus Events";

keyTitle.style.marginTop = "0";

keySection.appendChild(keyTitle);   

const inputField = document.createElement("input");

inputField.type = "text";

inputField.id = "inputField";

inputField.placeholder = "Type something...";

inputField.style.cssText = "width:100%; padding:12px; margin:15px 0; border:1px solid #ccc; border-radius:8px;";

keySection.appendChild(inputField);

const keyStatus = document.createElement("p");

keyStatus.id = "keyStatus";

keyStatus.style.cssText = "color:#555; font-style:italic;";

keySection.appendChild(keyStatus);    

// Keyboard & Focus event listeners

inputField.addEventListener('focus', function() {

    keyStatus.textContent = "Input field is focused.";

    keyStatus.style.color = "#2980b9";
});
inputField.addEventListener('blur', function() {

    keyStatus.textContent = "Input field lost focus.";

    keyStatus.style.color = "#c0392b";
} );
inputField.addEventListener('input', function() {

    keyStatus.textContent = "Input changed with value: " + inputField.value;

    keyStatus.style.color = "#27ae60";
});  
ch9Container.appendChild(keySection);

// 3. FORM VALIDATION SECTION

const formSection = document.createElement("div");

formSection.style.cssText = "padding:20px; background:#f9f9f9; border-radius:10px; border-left:5px solid #27ae60;";   

const formTitle = document.createElement("h3");

formTitle.textContent = "3. Form Validation";

formTitle.style.marginTop = "0";

formSection.appendChild(formTitle);

const form = document.createElement("form");

form.id = "sampleForm";

form.innerHTML = `

  <input type="text" id="fname" placeholder="First Name" style="width:100%; padding:12px; margin:8px 0; border:1px solid #ccc; border-radius:8px;">

  <input type="email" id="email" placeholder="Email Address" style="width:100%; padding:12px; margin:8px 0; border:1px solid #ccc; border-radius:8px;">

  <button type="submit" style="width:100%; padding:15px; background:#27ae60; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:bold;">Submit</button>
`;
formSection.appendChild(form);

const formMsg = document.createElement("p");

formMsg.id = "formMsg";

formMsg.style.cssText = "color:#555; font-style:italic; margin-top:10px;";

formSection.appendChild(formMsg);   

// Form submission event

form.addEventListener('submit', function(e) {     

    e.preventDefault(); 
    const email = document.getElementById('email').value.trim();
    let messages = [];
    if(fname === '' || fname.length < 3) {

        messages.push("Text input is empty.");
    }
    if(email === '' || !email.includes('@')) {

        messages.push("input changed with value.");
    }
    if(messages.length > 0) {

        formMsg.textContent = messages.join(" ");

        formMsg.style.color = "#e74c3c";

    } else {

        formMsg.textContent = "form submitted!.";

        formMsg.style.color = "#27ae60";
    }
});
ch9Container.appendChild(formSection);  

// 4. EVENT DELEGATION SECTION

const delegationSection = document.createElement("div");

delegationSection.style.cssText = "padding:20px; background:#f9f9f9; border-radius:10px; border-left:5px solid #9b59b6;";

const delegationTitle = document.createElement("h3");

delegationTitle.textContent = "4. Event Delegation (Habka Horumarsan)";

delegationTitle.style.marginTop = "5";

delegationSection.appendChild(delegationTitle);

const delegationDesc = document.createElement("p");

delegationDesc.style.cssText = "color:#555; margin-bottom:15px;";

delegationSection.appendChild(delegationDesc);

const parentList = document.createElement("ul");

parentList.id = "parentList";

parentList.style.cssText = "list-style:none; padding:0; margin:0;";

parentList.innerHTML = `

  <li style="padding:12px; margin:8px 0; background:#fff; border:2px solid #9b59b6; border-radius:8px; cursor:pointer; transition:0.2s;">Item 1 - Guji</li>

  <li style="padding:12px; margin:8px 0; background:#fff; border:2px solid #9b59b6; border-radius:8px; cursor:pointer; transition:0.2s;">Item 2 - Guji</li>

  <li style="padding:12px; margin:8px 0; background:#fff; border:2px solid #9b59b6; border-radius:8px; cursor:pointer; transition:0.2s;">Item 3 - Guji</li>
`;
delegationSection.appendChild(parentList);

// Event delegation listener

parentList.addEventListener('click', function(event) {

    if (event.target.tagName === 'LI') {

        alert("Waxaad dooratay: " + event.target.innerText);
        
        event.target.style.fontWeight = 'bold';

        event.target.style.color = '#e74c3c';

        event.target.style.background = '#fce4ec';
    }
});

ch9Container.appendChild(delegationSection);

// ===== Back Button Function =====

function addBackButton(chapterSection) {

    const backBtn = document.createElement("button");

    backBtn.textContent = "⬅ Back";

    backBtn.style.cssText = `

        padding:10px 20px;

        background:#f44336;

        color:white;

        border:none;

        border-radius:5px;

        cursor:pointer;

        margin-top:20px;
    `;
    backBtn.addEventListener("click", () => {

        chapterSection.style.display = "none";  

        showSection("chapters");
    });
    chapterSection.appendChild(backBtn);
}
// Add back buttons to chapters

addBackButton(chapter7);

addBackButton(chapter8);

addBackButton(chapter9);

// ================= CONTACT SECTION =================

const contactSection = document.createElement("section");

contactSection.id = "contact";

contactSection.style.cssText = 

"display:none; padding:40px; background:white; border-radius:15px; box-shadow:0 10px 25px rgba(0,0,0,0.1); width:90%; max-width:450px;";

main.appendChild(contactSection);

const cForm = document.createElement("form");

cForm.innerHTML = `

  <h2 style="text-align:center">Send a Message</h2>

  <input type="text" id="cName" placeholder="Full Name"  style="width:100%; padding:12px; margin:10px 0; border:1px solid #ddd; border-radius:8px;">

  <input type="email" id="cEmail" placeholder="Email Address" style="width:100%; padding:12px; margin:10px 0; border:1px solid #ddd; border-radius:8px;">

  <textarea id="cMsg" placeholder="How can I help you?"  style="width:100%; padding:12px; margin:10px 0; border:1px solid #ddd; border-radius:8px; height:100px;"></textarea>

  <button type="submit" style="width:100%; padding:15px; background:#4CAF50; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:bold;">Submit</button>
`;
contactSection.appendChild(cForm);

cForm.onsubmit = (e) => {

  e.preventDefault();

  alert("Mahadsanid " + document.getElementById("cName").value + "! Farriintaada waa la helay.");

  cForm.reset();
};

// ================= ABOUT SECTION (DHAMESTIRAN) =================

const aboutSection = document.createElement("section");

aboutSection.id = "about me";

aboutSection.style.cssText =

  "display:none; padding:40px; width:100%; display:flex; justify-content:center;";

main.appendChild(aboutSection);

// ===== WRAPPER =====

const aboutWrapper = document.createElement("div");

aboutWrapper.style.cssText =

  "max-width:850px; width:100%; background:#fff; padding:40px; border-radius:20px; box-shadow:0 10px 30px rgba(0,0,0,0.1); text-align:center; margin-left:auto; margin-right:auto;";

// ===== PHOTO =====
const photo = document.createElement("img");

photo.src = "IMG_0407.JPG";

photo.style.cssText =

  "width:180px; height:180px; border-radius:50%; object-fit:cover; border:6px solid #4CAF50; margin-bottom:20px; box-shadow:0 5px 15px rgba(0,0,0,0.2);";

// ===== TITLE =====

const bioTitle = document.createElement("h2");

bioTitle.textContent = "About Me";

bioTitle.style.color = "#2c3e50";


// ===== BIO TEXT =====

const bioText = document.createElement("p");

bioText.textContent =
  "I am Mandeq Ibrahim, a Computer Science & Information Technology Student. I am Focused on learning how software works, how websites are built ,and how Javascript connects logic with real user interfaces.";

  "line-height:1.6; color:#555; margin-bottom:30px; font-style:italic;";

// ===== INFO GRID =====

const infoGrid = document.createElement("div");

infoGrid.style.cssText =

  "display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:15px; text-align:left:space-between;";

const info = [

  ["Full Name", "Mandeq Ibraahim Abdulle"],

  ["Student ID", "CS1500952"],

  ["University", "Jazeera University"],

  ["Faculty", "CS & IT"],

  ["Class", "Cs15B"],

  ["Contact", "+252 613906775"],

  ["Email", "mandeqi763@gmail.com"],

  ["Skills", "HTML, CSS, JavaScript, A+, Python, Multimedia"],

  ["Location", "Mogadishu, Somalia"],

];

info.forEach(item => {

  const row = document.createElement("div");

  row.style.cssText =
  
    "background:#f9f9f9; padding:12px; border-radius:8px; border-left:5px solid #4CAF50; display:flex; justify-content:space-between;";

  row.innerHTML = `<strong>${item[0]}:</strong> <span style="color:#555">${item[1]}</span>`;

  infoGrid.appendChild(row);
});

// ===== SOCIAL BUTTONS =====

const linksWrapper = document.createElement("div");

linksWrapper.style.cssText =

  "margin-top:30px; display:flex; justify-content:center; gap:20px; flex-wrap:wrap;";

function createButton(text, url, bgColor) {

  const btn = document.createElement("a");

  btn.href = url;

  btn.textContent = text;

  btn.target = "_blank";

  btn.style.cssText = `

    padding:12px 28px;

    background:${bgColor};

    color:white;

    text-decoration:none;

    font-weight:600;

    border-radius:30px;

    font-family:Segoe UI, Arial, sans-serif;
    
    box-shadow:0 6px 15px rgba(0,0,0,0.2);

    transition:all 0.3s ease;
  `;

  btn.addEventListener("mouseenter", () => {

    btn.style.transform = "translateY(-4px)";

    btn.style.boxShadow = "0 10px 20px rgba(0,0,0,0.3)";

  });

  btn.addEventListener("mouseleave", () => {

    btn.style.transform = "translateY(0)";

    btn.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)";
  });

  return btn;
}

const saafloBtn = createButton(" Saaflo", "https://saaflo.com/#home", "#4CAF50");

const linkedinBtn = createButton(

  " Idman Saving Account",

  "https://icbank.so/idman-saving-account/",

  "#0A66C2"
);

linksWrapper.append(saafloBtn, linkedinBtn);

// ===== APPEND ALL =====

aboutWrapper.append(photo, bioTitle, bioText, infoGrid, linksWrapper);

aboutSection.appendChild(aboutWrapper);


// ================= FOOTER =================

const footer = document.createElement("footer");

footer.setAttribute("style", 

  "margin-top:auto; padding:20px; background:#333; color:white; text-align:center; width:100%;");

footer.innerHTML = "<p>© 2025 Prepared by Mandeq Ibrahim Abdulle - CS15B</p>";

document.body.appendChild(footer);


// ================= CORE LOGIC =================

function showSection(id) {

  document.querySelectorAll("main section").forEach(s => s.style.display = "none");

  const t = document.getElementById(id);

  if(t) {

    if(id === "about") t.style.display = "flex";

    else t.style.display = "block";

  }
}

function openChapter(ch) {

  if (ch === "Chapter 7") showSection("chapter7");

  else if (ch === "Chapter 8") showSection("chapter8");

  else if (ch === "Chapter9") showSection("chapter9");

}

document.querySelectorAll('nav a').forEach(l => {

  l.onclick = (e) => {
  
    e.preventDefault();

    showSection(l.getAttribute("href").substring(1));

  };
});