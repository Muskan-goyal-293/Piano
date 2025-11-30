let piano = document.querySelector(".piano");
let Aaudio = new Audio("./a.mp3");
let Baudio = new Audio("./b.mp3");
let Caudio = new Audio("./c.mp3");
let Daudio = new Audio("./d.mp3");
let Eaudio = new Audio("./e.mp3");
let Faudio = new Audio("./f.mp3");
let Gaudio = new Audio("./g.mp3");
let child = [...piano.children];
child.forEach((val) => {
  val.addEventListener("click", (dets) => {
    let id = dets.target.id;
    if (id == "B") {
      Baudio.currentTime = 0;
      Baudio.play();
    } else if (id == "A" || id == "As") {
      Aaudio.currentTime = 0;
      Aaudio.play();
    } else if (id == "C" || id == "Cs") {
      Caudio.currentTime = 0;
      Caudio.play();
    } else if (id == "D" || id == "Ds") {
      Daudio.currentTime = 0;
      Daudio.play();
    } else if (id == "E") {
      Eaudio.currentTime = 0;
      Eaudio.play();
    } else if (id == "F" || id == "Fs") {
      Faudio.currentTime = 0;
      Faudio.play();
    } else if (id == "G" || id == "Gs") {
      Gaudio.currentTime = 0;
      Gaudio.play();
    }
  });
});
