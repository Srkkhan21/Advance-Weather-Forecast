const bar = document.getElementById('bar');
const progressInfo = document.getElementById('progress-info');
const progressBox = document.getElementById('progress-box');
const checkBtn = document.getElementById('check-weather-btn');

const stages = [
  { percent: 20, text: "Searching location..." },
  { percent: 40, text: "Analyzing the clouds..." },
  { percent: 60, text: "Extracting forecast info..." },
  { percent: 80, text: "Gathering latest information..." },
  { percent: 100, text: "I Don't Know! Just look outside yourself 😒", isFinal: true }
];

let index = 0;

function updateProgress() {
  if (index < stages.length) {
    const stage = stages[index];
    bar.style.width = stage.percent + "%";
    progressInfo.textContent = stage.text;

    if (stage.isFinal) {
      progressInfo.classList.add('finalResult');
    }

    index++;
    setTimeout(updateProgress, 3000);
  }
}

checkBtn.addEventListener("click", () => {
  progressBox.style.display = "flex";
  index = 0;
  bar.style.width = "0%";
  progressInfo.classList.remove('finalResult');
  progressInfo.textContent = "Initializing...";
  updateProgress();
});
