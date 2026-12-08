var VIDEO_ID = 'LUjn3RpkcKY';  // Justin Bieber - Mistletoe
var START_SECONDS = 4;         // câu hát đầu "It's the most beautiful time..."

var player, ready = false, wanted = false;

function onYouTubeIframeAPIReady() {
  player = new YT.Player('player', {
    videoId: VIDEO_ID,
    width: 260, height: 200,
    playerVars: { autoplay: 0, playsinline: 1, start: START_SECONDS, rel: 0 },
    events: {
      onReady: function () { ready = true; if (wanted) playMusic(); },
      onStateChange: function (e) { if (e.data === YT.PlayerState.ENDED) playMusic(); }
    }
  });
}

// Chỉ được gọi khi người xem bấm "Mở thiệp"
function playMusic() {
  wanted = true;
  if (!ready) return;
  player.unMute();
  player.loadVideoById({ videoId: VIDEO_ID, startSeconds: START_SECONDS });
}

document.getElementById('musicBtn').onclick = function () {
  if (!ready) return;
  if (player.getPlayerState() === YT.PlayerState.PLAYING) player.pauseVideo();
  else player.playVideo();
};
