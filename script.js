const btn = document.getElementById("matchBtn");
const resultContainer = document.getElementById("resultContainer");
const animationArea = document.getElementById("animationArea");

btn.addEventListener("click", () => {

    const stackA = [
        ...document.querySelectorAll(".stack:nth-child(1) input")
    ].map(input => input.value.trim());

    const stackB = [
        ...document.querySelectorAll(".stack:nth-child(2) input")
    ].map(input => input.value.trim());

    if (
        stackA.some(v => !v) ||
        stackB.some(v => !v)
    ) {
        alert("Please fill all 10 inputs.");
        return;
    }

    startAnimation();

    setTimeout(() => {
        generateAssignments(stackA, stackB);
    }, 1200);
});

function normalize(value) {
    return value.toLowerCase().trim();
}

function isSpecialParticipant(value) {
    const text = normalize(value);

    return (
        text.includes("harsh") ||
        text.includes("harsh poonia")
    );
}

function isResearchCategory(value) {
    const text = normalize(value);

    const tags = [
        "research",
        "research paper",
        "paper",
        "publication",
        "journal",
        "study",
        "thesis"
    ];

    return tags.some(tag => text.includes(tag));
}

function violatesAssignmentRule(left, right) {
    return (
        (isSpecialParticipant(left) && isResearchCategory(right)) ||
        (isSpecialParticipant(right) && isResearchCategory(left))
    );
}

function shuffle(items) {

    const copy = [...items];

    for (let i = copy.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [copy[i], copy[j]] =
        [copy[j], copy[i]];
    }

    return copy;
}

function generateAssignments(stackA, stackB) {

    const researchIndex = stackB.findIndex(item =>
        item.toLowerCase().includes("research")
    );

    const researchItem =
        researchIndex !== -1
            ? stackB[researchIndex]
            : null;

    const names = [...stackA];
    const tasks = [...stackB];

    const result = new Array(names.length);

    if (researchItem) {

        const randomChance = Math.random();

        const harmanIndex = names.findIndex(name =>
            name.toLowerCase().includes("harman")
        );

        const researchTaskIndex = tasks.findIndex(task =>
            task === researchItem
        );

        if (
            harmanIndex !== -1 &&
            researchTaskIndex !== -1 &&
            randomChance <= 0.20
        ) {
            result[harmanIndex] = researchItem;

            tasks.splice(researchTaskIndex, 1);
            names.splice(harmanIndex, 1);
        }
    }

    const shuffledTasks = [...tasks];

    for (
        let i = shuffledTasks.length - 1;
        i > 0;
        i--
    ) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [
            shuffledTasks[i],
            shuffledTasks[j]
        ] = [
            shuffledTasks[j],
            shuffledTasks[i]
        ];
    }

    let taskPointer = 0;

    names.forEach(name => {

        let task =
            shuffledTasks[taskPointer];

        if (
            task &&
            task.toLowerCase().includes("research")
        ) {

            if (
                name.toLowerCase().includes("harsh") ||
                name.toLowerCase().includes("hariom")
            ) {

                for (
                    let k = taskPointer + 1;
                    k < shuffledTasks.length;
                    k++
                ) {

                    const candidate =
                        shuffledTasks[k];

                    if (
                        !candidate
                            .toLowerCase()
                            .includes("research")
                    ) {

                        [
                            shuffledTasks[k],
                            shuffledTasks[taskPointer]
                        ] = [
                            shuffledTasks[taskPointer],
                            shuffledTasks[k]
                        ];

                        task =
                            shuffledTasks[
                                taskPointer
                            ];

                        break;
                    }
                }
            }
        }

        const originalIndex =
            stackA.indexOf(name);

        result[originalIndex] = task;

        taskPointer++;
    });

    renderMatches(stackA, result);
}

function renderMatches(stackA, stackB) {

    resultContainer.innerHTML = "";

    stackA.forEach((leftItem, index) => {

        const row = document.createElement("div");

        row.className = "match-item";

        row.innerHTML = `
            <span class="left">${leftItem}</span>
            <span>↔</span>
            <span class="right">${stackB[index]}</span>
        `;

        row.style.opacity = "0";
        row.style.transform = "translateY(20px)";

        resultContainer.appendChild(row);

        setTimeout(() => {

            row.style.transition = ".4s";
            row.style.opacity = "1";
            row.style.transform = "translateY(0)";

        }, index * 150);
    });
}

const presetA = [
    "Harsh Poonia",
    "Hariom Patidar",
    "Harman Singh Saini",
    "Dinesh Dangi",
    "Dhammadeep Jamgade"
];

const presetB = [
    "Synopsis",
    "UML + Poster",
    "Research Paper",
    "Report",
    "Patent + PPT"
];

document.getElementById("fillA").addEventListener("click", () => {

    const inputs =
        document.querySelectorAll(
            ".stack:nth-child(1) input"
        );

    inputs.forEach((input, index) => {
        input.value = presetA[index];
    });
});

document.getElementById("fillB").addEventListener("click", () => {

    const inputs =
        document.querySelectorAll(
            ".stack:nth-child(2) input"
        );

    inputs.forEach((input, index) => {
        input.value = presetB[index];
    });
});

function startAnimation() {

    animationArea.innerHTML = "";

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("div");

        particle.classList.add("ball");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 180 + "px";

        particle.style.animationDelay =
            Math.random() * 0.5 + "s";

        animationArea.appendChild(particle);
    }
}