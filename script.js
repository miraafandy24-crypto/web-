document.addEventListener("DOMContentLoaded", function () {

  const chips = document.querySelectorAll(".chip");
  const messages = document.querySelectorAll(".chip-message");

  chips.forEach(chip => {
    chip.addEventListener("click", () => {

      messages.forEach(m => m.style.display = "none");

      const id = chip.getAttribute("data-target");
      const box = document.getElementById(id);

      if (box) {
        box.style.display = "block";
      }

    });
  });

});