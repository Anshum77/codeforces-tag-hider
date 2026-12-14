
const sideboxes = document.querySelectorAll(".sidebox");

const tagsBox = [...sideboxes].find(box => {
    const caption = box.querySelector(".caption");

    return caption?.textContent.includes("Problem tags");
});

if (tagsBox) {
    // Blur tags initially
    tagsBox.classList.add("cth-blurred");

    // Create toggle button
    const toggleButton = document.createElement("button");

    toggleButton.textContent = "Show Tags";
    toggleButton.className = "cth-toggle-button";
    toggleButton.type = "button";

    // Insert button above tags section
    tagsBox.insertAdjacentElement("beforebegin", toggleButton);

    // Handle button clicks
    toggleButton.addEventListener("click", () => {
        const isBlurred = tagsBox.classList.contains("cth-blurred");

        if (isBlurred) {
            tagsBox.classList.remove("cth-blurred");
            toggleButton.textContent = "Hide Tags";
        } else {
            tagsBox.classList.add("cth-blurred");
            toggleButton.textContent = "Show Tags";
        }
    });

    console.log("Codeforces Tag Hider initialized!");
}
