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

// ローディング完了時の動作レシピ***************************************
function onAllLoaded() {
  const loadingView = document.getElementById("loding");
  const loadingState = document.getElementById("lodingText");

  // まずloadedクラスを挿入し最初にやりたい動きをする
  loadingView.classList.add("loaded");
  loadingState.textContent = "読み込み完了";

  // 1.2秒後ローディング画面をどける。（猶予を持たせるのは読み込み完了動作をしっかりするため。でも邪魔にならない長さにする。）
  setTimeout(() => {
    loadingView.classList.add("finish");
  }, 1200);
}

// 共通html読込********************************************************************************
document.addEventListener("DOMContentLoaded", async () => {
  // @ts-ignore
  const loadHTML = async (selector, file) => {
    const target = document.querySelector(selector);
    // もしセレクターが存在しなければ中止
    if (!target) return;
    try {
      // fileをファッチするまで待つ動作を代入
      const response = await fetch(file);
      // ファッチ出来たらファッチしたファイルをテキストに変換しhtmlに代入
      if (response.ok) {
        const data = await response.text();
        target.innerHTML = data;
      }
    } catch (error) {
      console.error("HTMLの読み込みに失敗しました", error);
    }
  };

  // 読み込みhtml内にjs動作を置かなければいけないので、それらの処理はhtmlを読み込むまで待たせる
  await loadHTML("#header", "./common/header.html");
  await loadHTML("#footer", "./common/footer.html");

  setTime();
  // ↓setTimeを1分ごとに繰り返す
  setInterval(setTime, 60000);
  hum();
  toTop();
});

// slideshow******************************************************************************************
const slides = document.querySelectorAll("#mainVisual .slide");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

if (slides.length > 0 && prev && next) {
  let current = 0;
  let timer = null;

  function slide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }
  // 4秒ごとに繰り返し

  function autoPlay() {
    if (timer) clearInterval(timer);

    timer = setInterval(() => {
      // current番目のslidesからactiveクラスを取り除きcurretに1を足すことでつぎのslidesに移る。% slides.lengthとすることで計算結果が合計数と同じになったら0にする。
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, 4000);
  }

  function reset() {
    clearInterval(timer);
    autoPlay();
  }

  next.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    slide(current);
    autoPlay();
  });

  prev.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    slide(current);
    autoPlay();
  });

  autoPlay();
}

// nowtime***************************************************
function setTime() {
  const hour = new Date().getHours();
  const times = document.querySelectorAll("#status, #sp-status");
  // ↑2つのidを取得しているのはスマホ画面にした時に別表示と入れ替えているため。

  times.forEach(function (time) {
    // もし取得した時間が10以上であり17未満だった場合openというテキストを入れ、文字色を青に。そうでないならcloseにし黒にする
    if (hour >= 10 && hour < 17) {
      time.textContent = "OPEN";
      time.style.color = "#4386dc";
    } else {
      time.textContent = "CLOSE";
      time.style.color = "#333";
    }
  });
}

// ハンバーガーメニューの開閉***************************************************
function hum() {
  const menu = document.getElementById("hummenu");
  const nav = document.getElementById("humnav");

  // メニューボタンがクリックされるたびにボタンとナビにopenクラスを付けたり外したりするだけのシンプルな機構。頑張るのはcssだけ。
  menu.addEventListener("click", function () {
    menu.classList.toggle("open");
    nav.classList.toggle("open");
  });
}

// totopの表示***************************************************
function toTop() {
  const totop = document.getElementById("totop");
  const hei = 200;
  // ↑heiに入れてるのは基準となるpx数。

  // windowを監視し、scrollが発生したら、発生した量に応じて付け外しする。
  window.addEventListener("scroll", () => {
    totop.classList.toggle("active", window.scrollY > hei);
  });
}
