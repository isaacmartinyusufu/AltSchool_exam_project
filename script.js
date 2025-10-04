window.onload = function () {
  let hours = 0;
  let minutes = 0;
  let seconds = 0;
  let tens = 0;
  let appendhours = document.querySelector("#hours");
  let appendminutes = document.querySelector("#minutes");
  let appendseconds = document.querySelector("#seconds");
  let appendtens = document.querySelector("#tens");
  let startBtn = document.querySelector("#start");
  let stopBtn = document.querySelector("#stop");
  let resetBtn = document.querySelector("#reset");
  let Interval;

  const startTimer = () => {
    tens++;
    if (tens <= 9) {
      appendtens.innerHTML = '0' + tens;
    }

    if (tens > 9) {
      appendtens.innerHTML = tens;
    }

    if (tens > 99) {
      seconds++;
      appendseconds.innerHTML = '0' + seconds;
      tens = 0;
      appendtens.innerHTML = '0' + 0;
    }

    if (seconds > 9) {
      appendseconds.innerHTML = seconds;
    }

    if (seconds > 59) {
      minutes++;
      appendminutes.innerHTML = '0' + minutes;
      seconds = 0;
      appendseconds.innerHTML = '0' + 0;
    }

      if (minutes > 9) {
      appendminutes.innerHTML = minutes;
    }

      if (minutes > 59) {
      hours++;
      appendhours.innerHTML = '0' + hours;
      minutes = 0;
      appendminutes.innerHTML = '0' + 0;
    }
  };

  startBtn.onclick = () => {
    clearInterval(Interval);
    Interval = setInterval(startTimer, 10);
  };

    stopBtn.onclick = () => {
    clearInterval(Interval);
  };

    resetBtn.onclick = () => {
    clearInterval(Interval);
    tens = '00'
    seconds = '00'
    minutes = '00'
    hours = '00'
    appendtens.innerHTML = tens
    appendseconds.innerHTML = seconds
    appendminutes.innerHTML = minutes
    appendhours.innerHTML = hours
  };
};
