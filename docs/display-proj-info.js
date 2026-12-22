// D I P L A Y I N G   P R O J E C T S
// Source: https://www.youtube.com/watch?v=DfUHpQIjVsg

// Proj Info
const projectInfo = [ 
{
    id: 1,
    title: "Croc Bash",
    role: "Project Lead & Programmer",
    quip: "VR Wac-A-Mole game  | |  Arrrr some pirates are trying to steal yer treasure! Wack them before they get the chance!",
    summary: "This is a VR arcade game made in collaboration with Liminal VR through their Educational Partners Program. This game was designed as an experience meant to make users feel energetic and elevate their mood.",
    software: "Unity 2019, Liminal VR’s SDKs, Git/Github",
    duration: "6 months",
    teamSize: 5,
    tag: "Programming",
    iconImage: "components/graphics/temp-circ.png",
    displayImage: "assets/graphics/cb-cover.png",
    projectPageURL:"projects/crocbash.html",
    itchURL: ""
},
{
    id: 2,
    title: "Wicked Ruckus",
    role: "Project Lead & Gameplay Programmer",
    quip: "2D Fighting Game  | |  Have you ever wondered which monsters of folktales and urban legends were the strongest?",
    summary: "This is an urban myth-themed 2D fighting game. Two players connect locally, on the same machine, and battle each other to the death or until runs out. This game was created by a small team of one programmer (myself), one designer, three artists, and two audio designers. We drew inspiration from games like the arcade Street Fighter games and Injustice: Gods Among Us.",
    software: "Unity 2022, Git CLI/Github, Github Issues",
    duration: "6 months",
    teamSize: 7,
    tag: "Programming",
    iconImage: "components/graphics/temp-circ.png",
    displayImage: "assets/graphics/WRSS_PSCIf.png",
    projectPageURL:"projects/wicked-ruckus.html",
    itchURL: ""
},
{
    id: 3,
    title: "The Temple",
    role: "Level Designer",
    quip: "Greek myth-themed single-player FPS level | | Do you have what it takes to defeat the horror that lurks within this temple of Poseidon?",
    summary: "The Temple is a single-player level made for Quake. Its theming was inspired by a set of greco-roman architecture-style textures. This loose narrative of the enemies and monsters inside defending their temple from the player, who is breaking in and desecrating it, emerged from this greco-roman theming.",
    software: "TrenchBroom, Quakespasm, Github",
    duration: "2 months",
    teamSize: 1,
    tag: "Design",
    iconImage: "components/graphics/temp-circ.png",
    displayImage: "assets/graphics/TheTemplePSthmnl.png",
    projectPageURL:"projects/the-temple.html",
    itchURL: ""
},
{
    id: 4,
    title: "Burnout Buster",
    role: "Gameplay Programmer",
    quip: "2D rogue-like game!  | |  Oh no! The burnout is setting in! Can you stave off the executive dysfunction demons and get out of the burnout?!",
    summary: "This is a rogue-like PC game where the player has to fight off waves of enemies for as long as they can. The main mechanic of this game is a combat combo system that performs different attack moves based on the combination of buttons that are pressed. Pressing the left arrow key once triggers one attack while pressing it twice in a row will do a different one.",
    software: "MonoGame, Git/Github",
    duration: "4 months",
    teamSize: 1,
    tag: "Programming",
    iconImage: "components/graphics/temp-circ.png",
    displayImage: "assets/graphics/bb-cover.png",
    projectPageURL:"projects/burnout-buster.html",
    itchURL: ""
},
{
    id: 5,
    title: "The Writer's Nook",
    role: "Level Designer and Environment Artist",
    quip: "3D puzzle game  | |  Help your roommate find his forgotten glasses!",
    summary: "Your roommate, Sam, has rushed off somewhere but without his glasses. He's asked you to find them for him. Search his office for the glasses and just maybe you'll uncover where he was going in such a hurry.",
    software: "Autodesk Maya, Unreal 5",
    duration: "4 months",
    teamSize: 1,
    tag: "Design",
    iconImage: "components/graphics/temp-circ.png",
    displayImage: "assets/graphics/wn-coverimg.png",
    projectPageURL:"projects/writers-nook.html",
    itchURL: ""
},
    
];

// VARS
const projectContainer = document.querySelector("#projects-container");
const showAllProjsSwitch = document.querySelector("#switch4-all");
const showProgrammingProjsSwitch = document.querySelector("#switch4-programming");
const showDesignProcsSwitch = document.querySelector("#switch4-design");

//display all dynamic data
window.addEventListener("DOMContentLoaded", () => {
    displayProjInfo(projectInfo);
});



showAllProjsSwitch.addEventListener("click", (e) => {
    displayProjBasedOnInput("All");
});
showProgrammingProjsSwitch.addEventListener("click", (e) => {
    displayProjBasedOnInput("Programming");
});
showDesignProcsSwitch.addEventListener("click", (e) => {
    displayProjBasedOnInput("Design");
});



function displayProjBasedOnInput(input) {
    switch (input) {
        case "Programming":
            displayProjInfoBasedOnTag("Programming");
            break;
        case "Design":
            displayProjInfoBasedOnTag("Design");
            break;
        default:
            displayProjInfo(projectInfo);
    }
}

function displayProjInfoBasedOnTag(tag) {
    const projCategory = projectInfo.filter(function (data) {
        if (data.tag === tag) {
            return data;
        }
    });
    displayProjInfo(projCategory);
}

function displayProjInfo(projects) {
    let displayData = projects.map(function (categoryItems){
        return `<div class="project-entry">
                    <a href="${categoryItems.projectPageURL}">
                        <figure><img src="${categoryItems.displayImage}"/></figure>
                    </a>
                    <div class="proj-display-copy">
                        <h3>${categoryItems.title}</h3>
                        <p>
                            ${categoryItems.summary}
                        </p>
                        <p><a href="${categoryItems.projectPageURL}">See More...</a></p>
                    </div>
                </div>
        `;
    });
    displayData = displayData.join("");
    projectContainer.innerHTML = displayData;
}

