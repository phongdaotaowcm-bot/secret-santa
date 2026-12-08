
  (function () {
    var stage = document.getElementById('stage');
    var cover = document.getElementById('cover');
    var enter = document.getElementById('enterBtn');
    var opened = false, loaded = false;

    function add(name, cls, delay, anim, extra) {
      var m = META[name], c = document.createElement('canvas');
      c.width = m[2]; c.height = m[3];
      c.className = cls;
      c.style.left = m[0] / 10.8 + '%';
      c.style.top = m[1] / 13.5 + '%';
      c.style.width = m[2] / 10.8 + '%';
      c.style.height = m[3] / 13.5 + '%';
      c.style.setProperty('--d', delay + 's');
      if (anim) c.style.setProperty('--in', anim);
      if (extra) c.style.setProperty('--t', extra);
      stage.appendChild(c);
      return c;
    }

    function build(img) {
      function paint(c, x, y) { c.getContext('2d').drawImage(img, x, y, c.width, c.height, 0, 0, c.width, c.height); }
      function layer(name, cls, delay, anim, extra) {
        paint(add(name, cls, delay, anim, extra), META[name][4], META[name][5]);
      }
      var bg = document.createElement('canvas');
      bg.width = 1080; bg.height = 1350;
      bg.style.cssText = 'left:0;top:0;width:100%;height:100%';
      paint(bg, 0, 0);
      stage.appendChild(bg);

      for (var i = 0; i < 8; i++) layer('orn' + i, 'in orn', i * 0.08, '', (2.2 + (i % 3) * 0.4) + 's');
      layer('star', 'star', 0);
      layer('santa', 'santa', 0);
      layer('gifts', 'gifts', 0);
      layer('head', 'in', 0.1, 'up');
      layer('kicker', 'in wipe', 0.3);
      for (var k = 0; k < 11; k++) layer('L' + k, 'in letter', 0.6 + k * 0.09);
      layer('para', 'in', 1.4, 'up');
      layer('banner', 'in banner', 1.8);
      layer('step1', 'in', 2.2, 'left');
      layer('step2', 'in', 2.6, 'left');
      layer('step3', 'in', 3.0, 'right');
      layer('bubble', 'in bubble', 3.4);
      layer('date', 'in', 3.8, 'pop');
      layer('bellL', 'in bell', 3.9);
      layer('bellR', 'in bell', 3.9);
      layer('dressText', 'in', 4.2, 'left');
      layer('dot0', 'in dot', 4.4, 'pop');
      layer('dot1', 'in dot', 4.6, 'pop');
      layer('dot2', 'in dot', 4.8, 'pop');
      layer('merryL', 'in wipe', 5.0);
      layer('merryR', 'in wipe', 5.6);

      [[122,325],[968,326],[465,133],[556,585],[600,640],[60,420],[1000,640],[300,150],[790,200],[565,915]]
        .forEach(function (p, n) {
          var s = document.createElement('div');
          s.className = 'spark';
          s.style.left = p[0] / 10.8 + '%';
          s.style.top = p[1] / 13.5 + '%';
          s.style.setProperty('--d', (n * 0.37) + 's');
          stage.appendChild(s);
        });
    }

    // byTap = người xem tự chạm; auto = trình duyệt đã cho tự phát nhạc
    window.openCard = function (auto) {
      if (opened || !loaded) return;
      opened = true;
      cover.classList.add('hide');
      stage.classList.add('play');
      if (!auto) playMusic();
    };
    enter.onclick = function () { openCard(false); };

    window.loadStage = function (src) {
      var img = new Image();
      img.onload = function () {
        build(img);
        loaded = true;
        enter.disabled = false;
        enter.textContent = '🎁 Mở thiệp';
      };
      img.src = src;
    };

    loadStage('thiep-layers-2.webp');
  })();
