let minus = document.getElementById("minus");
let result = document.getElementById("result");
let plus = document.getElementById("plus");

plus.addEventListener("click", () => {
  if (result.innerText <= 9) {
    result.innerText++;
  } else {
    alert("End point");
  }
});

minus.addEventListener("click", () => {
  if (result.innerText >= 1) {
    result.innerText--;
  } else {
    alert("Start point");
  }
});

// Counter up start
let counter = document.querySelectorAll(".counter");

const test = Array.from(counter);

test.map((qunatity) => {
  let counter = 0;

  function count() {
    counter++;
    qunatity.innerHTML = counter;
    if (counter == qunatity.dataset.ok) {
      clearInterval(stop);
    }
  }

  let stop = setInterval(function () {
    count();
  }, 2000 / qunatity.dataset.ok);
});

// Counter up end
