// safariでも:activeが効くように
document.addEventListener("touchstart", function () {}, true);

// loading*********************************************************
document.addEventListener("DOMContentLoaded", () => {
  const images = Array.from(document.images);

  //
  const wait = new Promise((resolve) => setTimeout(resolve, 800));

  const loader = new Promise((resolve) => {
    const total = images.length;

    // もし画像がなかったら完了判定に
    if (total === 0) return resolve();

    let count = 0;

    // checkProfressという変数に、countに1ずつ足していってすべて完了になった時を判定
    const checkProgress = () => {
      count += 1;
      if (count === total) resolve();
    };

    // 取得したimgを取り出し、読み込みに関する処理を実行する
    images.forEach((img) => {
      if (img.complete) {
        checkProgress();
      } else {
        img.addEventListener("load", checkProgress, { once: true });
        img.addEventListener("error", checkProgress, { once: true });
      }
    });
  });

  // 猶予と読み込みどちらも終わったら実行
  Promise.all([wait, loader]).then(() => {
    onAllLoaded();
  });
});

// ローディング完了時の動作レシピ
function onAllLoaded() {
  const loadingView = document.getElementById("loding");
  const loadingState = document.getElementById("lodingText");

  loadingView.classList.add("loaded");
  loadingState.textContent = "読み込み完了";

  setTimeout(() => {
    loadingView.classList.add("finish");
  }, 800);
}

// 共通html読込
document.addEventListener("DOMContentLoaded", async () => {
  // @ts-ignore
  const loadHTML = async (selector, file) => {
    const target = document.querySelector(selector);
    if (!target) return;
    try {
      const response = await fetch(file);
      if (response.ok) {
        const data = await response.text();
        target.innerHTML = data;
      }
    } catch (error) {
      console.error("HTMLの読み込みに失敗しました", error);
    }
  };

  await loadHTML("#header", "./common/header.html");
  await loadHTML("#footer", "./common/footer.html");

  setTime();
  setInterval(setTime, 60000);
  hum();
  toTop();
});

// slideshow
let current = 0;

setInterval(function () {
  const slides = document.querySelectorAll("#mainVisual .slide");

  if (slides.length === 0) {
    return;
  }

  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 4000);

// nowtime
function setTime() {
  const hour = new Date().getHours();
  const times = document.querySelectorAll("#status, #sp-status");

  times.forEach(function (time) {
    if (hour >= 10 && hour < 17) {
      time.textContent = "OPEN";
      time.style.color = "#4386dc";
    } else {
      time.textContent = "CLOSE";
      time.style.color = "#333";
    }
  });
}

// hummenu
function hum() {
  const menu = document.getElementById("hummenu");
  const nav = document.getElementById("humnav");

  menu.addEventListener("click", function () {
    menu.classList.toggle("open");
    nav.classList.toggle("open");
  });
}

// totopの表示
function toTop() {
  const totop = document.getElementById("totop");
  const hei = 200;

  window.addEventListener("scroll", () => {
    totop.classList.toggle("active", window.scrollY > hei);
  });
}
