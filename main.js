const giftBtn = document.getElementById("giftBtn");
const audio = document.getElementById("bgMusic");

giftBtn.addEventListener("click", () => {
  // Hiện lời chúc
  alert("🎉 Bất ngờ chưaaa! Chúc bạn thật nhiều niềm vui và hạnh phúc ❤️");

  // Phát nhạc khi click
  audio.play().catch(()=>{});

  // Tạo nhiều trái tim rơi
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    document.body.appendChild(heart);

    heart.style.left = Math.random() * 100 + "vw";      // vị trí ngang
    const size = 10 + Math.random() * 20;
    heart.style.width = size + "px";
    heart.style.height = size + "px";
    heart.style.backgroundColor = `hsl(${Math.random()*360}, 100%, 70%)`; // màu ngẫu nhiên
    heart.style.animationDuration = (3 + Math.random() * 3) + "s"; // tốc độ rơi khác nhau

    setTimeout(() => heart.remove(), 6000); // tự xóa sau 6s
  }
});
const style = document.createElement("style");
style.innerHTML = `
.heart {
  position: fixed;
  top: 0;
  clip-path: polygon(
    50% 0%,
    61% 8%,
    68% 21%,
    71% 34%,
    61% 50%,
    50% 62%,
    39% 50%,
    29% 34%,
    32% 21%,
    39% 8%
  );
  opacity: 0.9;
  animation: fall linear forwards;
}

@keyframes fall {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}
`;
document.head.appendChild(style);

