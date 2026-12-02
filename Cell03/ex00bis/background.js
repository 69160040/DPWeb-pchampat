$(function () {
  function getRandomHexColor() {
    const hex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");
    return `#${hex}`;
  }

  $("#color-btn").on("click", function () {
    $("body").css("background-color", getRandomHexColor());
  });
});
