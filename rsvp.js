
  var $ = function (id) { return document.getElementById(id); };

  function drop(chars, size, secs) {
    var s = document.createElement('span');
    s.textContent = chars[Math.floor(Math.random() * chars.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = size + Math.random() * size + 'px';
    s.style.color = '#fff';
    s.style.animationDuration = secs + Math.random() * secs + 's';
    $('fx').appendChild(s);
    s.addEventListener('animationend', function () { s.remove(); });
  }
  setInterval(function () { drop(['❄', '❅', '•'], 10, 6); }, 350);

  function celebrate() {
    for (var i = 0; i < 60; i++) drop(['🎁', '🎄', '⭐', '🎅', '🔔'], 18, 2);
  }

  function showGuests(list) {
    $('count').textContent = list.length;
    $('guests').textContent = '';
    list.forEach(function (n) {
      var li = document.createElement('li');
      li.textContent = n;
      $('guests').appendChild(li);
    });
  }

  function busy(on) { $('yesBtn').disabled = $('noBtn').disabled = on; }

  function send(join) {
    var name = $('name').value.trim();
    if (!name) { $('msg').textContent = 'Bạn nhập họ tên giúp Santa nhé!'; return; }
    busy(true);
    $('msg').textContent = 'Đang gửi...';
    function done(list) {
      busy(false);
      showGuests(list);
      $('msg').textContent = join ? 'Đã ghi tên! Nhớ chuẩn bị quà nhé 🎁' : 'Đã ghi nhận. Hẹn bạn dịp sau nhé!';
      if (join) celebrate();
    }
    function fail() { busy(false); $('msg').textContent = 'Chưa gửi được, bạn thử lại nhé.'; }
    // text/plain để trình duyệt không chặn khi gọi sang Apps Script
    fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' },
                     body: JSON.stringify({ name: name, join: join }) })
      .then(function (r) { return r.json(); })
      .then(done)
      .catch(fail);
  }

  $('openBtn').onclick = function () { $('msg').textContent = ''; $('modal').hidden = false; $('name').focus(); };
  $('closeBtn').onclick = function () { $('modal').hidden = true; };
  $('yesBtn').onclick = function () { send(true); };
  $('noBtn').onclick = function () { send(false); };
  fetch(API_URL).then(function (r) { return r.json(); }).then(showGuests).catch(function () {});
