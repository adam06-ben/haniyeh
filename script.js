function createHearts() {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight - 50 + "px";
    heart.style.animationDuration = (2 + Math.random() * 3) + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }
}

function createFlowers() {
  const flowers = ["🌸", "🌺", "🌼", "🌷"];
  const flower = document.createElement("div");
  flower.className = "flower";
  flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
  flower.style.left = Math.random() * window.innerWidth + "px";
  flower.style.animationDuration = (4 + Math.random() * 4) + "s";
  document.body.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 7000);
}

setInterval(createFlowers, 500);
