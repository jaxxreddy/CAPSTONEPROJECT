window.onload = function() {

  setTimeout(function() {

    document.getElementById("splash").style.opacity = "0";
    document.querySelector(".navbar").style.opacity = "1";

    setTimeout(function() {
      document.getElementById("splash").style.display = "none";
    }, 800);

  }, 2500);

}