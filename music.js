
  var VIDEO_ID = 'LUjn3RpkcKY';  // Justin Bieber - Mistletoe (video chính thức)
  var START_SECONDS = 10;        // giây bắt đầu: chỉnh cho khớp đúng câu hát đầu

  var player, ready = false, wanted = false;

  function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
      videoId: VIDEO_ID,
      width: 260, height: 200,
      playerVars: { autoplay: 1, playsinline: 1, start: START_SECONDS, rel: 0 },
      events: {
        onReady: function () { ready = true; if (wanted) playMusic(); else player.playVideo(); },
        onStateChange: function (e) {
          // Trình duyệt cho tự phát: mở thiệp luôn, không cần chạm
          if (e.data === YT.PlayerState.PLAYING && window.openCard) openCard(true);
          if (e.data === YT.PlayerState.ENDED) playMusic();
        }
      }
    });
  }

  function playMusic() {
    wanted = true;
    if (!ready) return;
    player.unMute();
    player.seekTo(START_SECONDS, true);
    player.playVideo();
  }

  document.getElementById('musicBtn').onclick = function () {
    if (!ready) return;
    if (player.getPlayerState() === YT.PlayerState.PLAYING) player.pauseVideo();
    else player.playVideo();
  };
