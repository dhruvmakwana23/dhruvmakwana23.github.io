const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

// Data object: an array of the gallery images and their alt text

const images = [
  { filename: "pic1.jpg", alt: "Closeup of a human eye" },
  { filename: "pic2.jpg", alt: "Rock that looks like a wave" },
  { filename: "pic3.jpg", alt: "Purple and white pansies" },
  { filename: "pic4.jpg", alt: "Section of wall from a pharaoh's tomb" },
  { filename: "pic5.jpg", alt: "Large moth on a leaf" },
];

const baseURL =
  "https://mdn.github.io/shared-assets/images/examples/learn/gallery/";

// Loop through the images and add each one to the thumbnail bar

for (const image of images) {
  const newImage = document.createElement("img");
  newImage.src = baseURL + image.filename;
  newImage.alt = image.alt;
  // make the thumbnail focusable with the keyboard
  newImage.tabIndex = 0;
  thumbBar.appendChild(newImage);

  newImage.addEventListener("click", updateDisplayedImage);

  // Stretch goal: show the focused thumbnail when Enter/Return is pressed
  newImage.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      updateDisplayedImage(e);
    }
  });
}

// Display the activated thumbnail at full size

function updateDisplayedImage(e) {
  displayedImage.src = e.target.src;
  displayedImage.alt = e.target.alt;
}

// Wire up the Darken/Lighten button

btn.addEventListener("click", () => {
  if (btn.classList.contains("dark")) {
    btn.textContent = "Lighten";
    overlay.style.backgroundColor = "rgb(0 0 0 / 0.5)";
  } else {
    btn.textContent = "Darken";
    overlay.style.backgroundColor = "rgb(0 0 0 / 0)";
  }

  // Stretch goal: toggle the dark class with a single line of code
  btn.classList.toggle("dark");
});
