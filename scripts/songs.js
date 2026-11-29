/* =========================================
   SONGS PAGE: YOUTUBE IFRAME API CONTROL
   ========================================= */
let players = [];

window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
  const iframes = document.querySelectorAll(".yt");
  if (!iframes.length || typeof YT === "undefined") return;

  iframes.forEach((frame, index) => {
    players[index] = new YT.Player(frame, {
      events: {
        onReady: (event) => syncVideoTitle(event, frame),
        onStateChange: (event) => handleStateChange(event, index),
      },
    });
  });
};

function syncVideoTitle(event, frame) {
  const card = frame.closest(".song-card");
  const titleEl = card?.querySelector(".song-title");
  if (!titleEl || !event?.target?.getVideoData) return;

  const data = event.target.getVideoData();
  if (data && data.title) {
    titleEl.textContent = data.title;
  }
}

function handleStateChange(event, activeIndex) {
  const cards = document.querySelectorAll(".song-card");

  if (event.data === YT.PlayerState.PLAYING) {
    players.forEach((player, idx) => {
      if (idx !== activeIndex && typeof player.pauseVideo === "function") {
        player.pauseVideo();
      }
    });

    cards.forEach((card, idx) => {
      card.classList.toggle("is-playing", idx === activeIndex);
      const badge = card.querySelector(".playing-status");
      if (badge) {
        badge.textContent = idx === activeIndex ? "Now playing" : "Ready to play";
      }
    });
  } else if (
    event.data === YT.PlayerState.PAUSED ||
    event.data === YT.PlayerState.ENDED
  ) {
    const activeCard = cards[activeIndex];
    if (activeCard) {
      activeCard.classList.remove("is-playing");
      const badge = activeCard.querySelector(".playing-status");
      if (badge) badge.textContent = "Ready to play";
    }
  }
}
