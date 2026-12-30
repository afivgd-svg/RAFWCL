
let list = [
    ["Antic's Counter", "https://antics-counter.pages.dev/logo.png", "https://antics-counter.pages.dev/"]
];

for (let i = 0; i < list.length; i++) {
    let counter = list[i]
    createBox(i + 1, counter[0], counter[1], counter[2])

    const container = document.getElementById("list-container");
    const text = document.createElement("p");
    text.innerHTML = "More coming soon!";
    text.style = `
	    justify-self: center;
    `;
    container.appendChild(text);
}

function createBox(rank, name, logo, link) {
    const divBox = document.createElement("a");
    divBox.href = link;
    divBox.target = "_blank";
    divBox.rel = "noopener noreferrer";
    divBox.classList.add("box");

    const text = document.createElement("p");
    text.innerHTML = `#${rank} -  <img src="${logo}" style="width: 55px; height: 55px; border-radius: 15px; box-shadow: 0px 0px 15px 3px rgba(0,0,0,0.3);"> ${name}`;
    text.style = `
        width: 100%;
        display: flex;
        align-items: center;
        position: absolute;
        left: 14px;
        gap: 20px;
    `;
    divBox.appendChild(text);

    const container = document.getElementById("list-container");
    container.appendChild(divBox);
    console.log("added: " + name);
}
