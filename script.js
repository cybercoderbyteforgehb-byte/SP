document.addEventListener("DOMContentLoaded", () => {
  // 1. Password Configuration
  const CORRECT_PASSWORD = "billi";

  // DOM Elements
  const unlockBtn = document.getElementById("unlockBtn");
  const passInput = document.getElementById("passInput");
  const passError = document.getElementById("passError");
  const restartBtn = document.getElementById("restartBtn");
  const musicSelect = document.getElementById("musicSelect");
  const player = document.getElementById("player");
  const floatingBg = document.getElementById("floatingBg");

  // Page Switcher Function
  function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
      page.classList.add("hidden");
      page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.classList.remove("hidden");
      targetPage.classList.add("active");
    }
  }

  // Password Unlock Logic
  function checkPassword() {
    const inputVal = passInput.value.trim().toLowerCase();
    if (inputVal === CORRECT_PASSWORD) {
      passError.classList.add("hidden");
      startCountdown();
    } else {
      passError.classList.remove("hidden");
    }
  }

  if (unlockBtn) unlockBtn.addEventListener("click", checkPassword);
  if (passInput) {
    passInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") checkPassword();
    });
  }

  // Countdown Logic (3 -> 2 -> 1 -> Surprise)
  function startCountdown() {
    showPage("page-countdown");
    let count = 3;
    const countNumDisplay = document.getElementById("countdownNumber");
    const countTextDisplay = document.getElementById("countdownText");

    if (countNumDisplay) countNumDisplay.textContent = count;
    if (countTextDisplay) countTextDisplay.textContent = "Get Ready! 🥰";

    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        if (countNumDisplay) countNumDisplay.textContent = count;
      } else if (count === 0) {
        if (countNumDisplay) countNumDisplay.textContent = "💖🎁🎉";
        if (countTextDisplay) countTextDisplay.textContent = "Surprise! ✨";
      } else {
        clearInterval(interval);
        showPage("page-wishes");
      }
    }, 1000);
  }

  // Next & Back Buttons Navigation
  document.querySelectorAll(".next-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const nextPage = this.getAttribute("data-next");
      showPage(nextPage);
    });
  });

  document.querySelectorAll(".back-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const backPage = this.getAttribute("data-back");
      showPage(backPage);
    });
  });

  // Replay/Restart Button
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      if (passInput) passInput.value = "";
      if (player) {
        player.pause();
        player.src = "";
      }
      showPage("page-password");
    });
  }

  // 🎵 MUSIC SELECTION & PLAYBACK LOGIC (Yahan Music Code Hai!) 🎵
  const themeAnimations = {
    butterflies: ["🦋", "✨", "🌸", "🦋", "✨", "🌸", "🦋", "✨", "🎀", "💖"],
    hearts: ["❤️", "💖", "💕", "💘", "❤️", "💖", "💕", "💘", "🥰", "✨"],
    flowers: ["🌸", "🌺", "🌷", "🌻", "🌹", "🌸", "🌺", "🌷", "✨", "💖"],
    teddies: ["🧸", "🐼", "🧸", "🐼", "🧸", "🐼", "🧸", "🐼", "✨", "💖"],
    sparkles: ["✨", "🎉", "🎊", "⭐", "✨", "🎉", "🎊", "⭐", "🎈", "💖"]
  };

  if (musicSelect && player) {
    musicSelect.addEventListener("change", function() {
      const selectedOption = this.options[this.selectedIndex];
      const effect = selectedOption.getAttribute("data-effect");

      if (this.value) {
        player.src = this.value;
        player.load();
        
        // Play song with browser autoplay restriction handling
        const playPromise = player.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Autoplay blocked by browser. User must click play controls.", error);
          });
        }
      } else {
        player.pause();
        player.src = "";
      }

      // Update background emojis dynamically
      if (effect && themeAnimations[effect] && floatingBg) {
        const icons = themeAnimations[effect];
        const floatItems = floatingBg.querySelectorAll(".floating");
        floatItems.forEach((item, index) => {
          item.textContent = icons[index % icons.length];
        });
      }
    });
  }
});