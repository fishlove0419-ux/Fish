(function () {
  'use strict';

  var DATA_URL = 'data/weeks.json';
  var root = document.getElementById('week');
  var tabsEl = document.getElementById('wktabs');

  function getParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (e) {
      return null;
    }
  }

  function renderTabs(weeks, activeId) {
    tabsEl.innerHTML = weeks.map(function (w, i) {
      var active = w.id === activeId ? ' active' : '';
      var latest = (w.isLatest || i === 0) ? '<span class="wk-latest">최근</span>' : '';
      return '<a class="wktab' + active + '" href="?w=' + encodeURIComponent(w.id) + '"' +
        (active ? ' aria-current="page"' : '') + '>' +
        '<b>' + w.label + '</b>' + latest +
        '<span class="wk-range">(' + w.range + ')</span></a>';
    }).join('');
  }

  function renderTop(t) {
    var brk = '';
    if (t.break && t.break.length) {
      brk = '<div class="break">' + t.break.map(function (b) {
        return '<div class="row"><span class="chn">' + b.chn + '</span>' +
          '<span class="bar"><i style="width:' + b.pct + '%"></i></span>' +
          '<span class="val">' + b.val + '</span></div>';
      }).join('') + '</div>';
    }
    return '<article class="top">' +
      '<span class="rank">' + t.rank + '</span>' +
      '<h3>' + t.title + '<span class="title-sub">' + t.sub + '</span></h3>' +
      '<div class="total"><span class="num">' + t.total + '</span><span class="lbl">' + t.totalLabel + '</span></div>' +
      brk +
      '<p class="note">' + t.note + '</p>' +
      '</article>';
  }

  function renderChannels(groups) {
    var rows = groups.map(function (g) {
      return '<tr class="grp"><td colspan="4">' + g.group + '</td></tr>' +
        g.rows.map(function (r) {
          return '<tr>' +
            '<td class="name">' + r.name + '</td>' +
            '<td data-l="게시·확인">' + r.post + '</td>' +
            '<td data-l="반응·수치">' + r.react + '</td>' +
            '<td class="remark" data-l="비고">' + r.remark + '</td>' +
            '</tr>';
        }).join('');
    }).join('');
    return '<div class="tablecard"><table class="cmp"><thead><tr><th>채널</th><th>이번 주 게시·확인</th><th>이번 주 반응·수치</th><th>비고</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function renderDetail(d) {
    var facts = '';
    if (d.facts && d.facts.length) {
      facts = '<div class="facts">' + d.facts.map(function (f) {
        return '<div class="fact"><span class="k">' + f.k + '</span><span class="v">' + f.v + '</span></div>';
      }).join('') + '</div>';
    }
    return '<article class="ch" id="' + d.id + '">' +
      '<div class="ch-head"><h3>' + d.name + '</h3><span class="ch-handle">' + d.handle + '</span></div>' +
      facts + d.body + '</article>';
  }

  function renderUnknowns(list) {
    return '<div class="tablecard"><table class="cmp"><thead><tr><th>항목</th><th>까닭</th></tr></thead><tbody>' +
      list.map(function (u) {
        return '<tr><td class="name">' + u.item + '</td><td data-l="까닭">' + u.reason + '</td></tr>';
      }).join('') +
      '</tbody></table></div>';
  }

  function renderPlans(list) {
    return list.map(function (p) {
      return '<div class="plan ' + (p.cls || '') + '">' +
        '<span class="tag">' + p.tag + '</span>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.body + '</p></div>';
    }).join('');
  }

  function renderConfirmed(list) {
    return '<ul class="done">' + list.map(function (c) {
      return '<li><span class="when">' + c.when + '</span>' +
        '<div><b>' + c.what + '</b>' + (c.note ? '<span class="sub">' + c.note + '</span>' : '') + '</div></li>';
    }).join('') + '</ul>';
  }

  function renderWeek(w) {
    var stats = w.stats.map(function (s) {
      return '<div class="stat"><span class="k">' + s.k + '</span><span class="v">' + s.v + '</span><span class="n">' + s.n + '</span></div>';
    }).join('');

    var chips = '<nav class="chips" aria-label="채널 바로가기">' + w.details.map(function (d) {
      return '<a href="#' + d.id + '">' + (d.chip || d.name) + '</a>';
    }).join('') + '</nav>';

    var details = w.details.map(renderDetail).join('');

    var unknownSection = w.unknowns && w.unknowns.length
      ? '<section id="unknown">' +
          '<div class="sec-head"><span class="sec-num">4</span><h2>이번 조사에서 확인하지 못한 항목</h2></div>' +
          '<p class="sec-desc">수치를 지어내지 않고 비워 둔 자리입니다. 다음 회차에 먼저 채울 목록입니다.</p>' +
          renderUnknowns(w.unknowns) +
        '</section>'
      : '';

    var audit = w.audit
      ? '<div class="audit" id="audit">' +
          '<h3>🔍 원본 데이터 검산 (시트 합계 · 공란 경고)</h3>' +
          '<p class="a-sub">' + (w.audit.sub || '') + '</p>' +
          w.audit.html +
          (w.audit.alert ? '<div class="red-alert">' + w.audit.alert + '</div>' : '') +
        '</div>'
      : '';

    root.innerHTML =
      '<header class="hero">' +
        '<span class="kicker">' + w.kicker + '</span>' +
        '<h1>엘땅고 강남본점<br>전채널 주간 마케팅 성과' +
          '<span class="sub">유튜브 · 스레드 · 티스토리 · 네이버 플레이스·예약·블로그·카페·클립 · 인스타그램 · 구글 비즈니스 프로필 · 당근 · 카카오 · 공식 사이트</span>' +
        '</h1>' +
        '<p class="lede">' + w.lede + '</p>' +
        '<div class="stats">' + stats + '</div>' +
        '<p class="stamp">' + w.stamp + '</p>' +
      '</header>' +

      '<nav class="toc" aria-label="목차">' +
        '<a href="#top3">① 반응 상위 3편</a>' +
        '<a href="#channels">② 채널 한눈에</a>' +
        '<a href="#detail">③ 채널별 상세</a>' +
        '<a href="#unknown">④ 미확인 항목</a>' +
        '<a href="#next">⑤ 이번 주 관찰과 다음 주</a>' +
        '<a href="#confirmed">⑥ 확인된 예약·예정</a>' +
      '</nav>' +

      '<section id="top3">' +
        '<div class="sec-head"><span class="sec-num">1</span><h2>이번 주 반응 상위 3편</h2></div>' +
        '<p class="sec-desc">' + w.range + ' 확인값 기준입니다. 같은 주제의 유튜브 쇼츠·롱폼 조회는 합산했고, 스레드는 조회 지표가 없어 좋아요·댓글 건수로 적었습니다.</p>' +
        w.top3.map(renderTop).join('') +
        '<p class="tnote">' + (w.topNote || '') + '</p>' +
      '</section>' +

      '<section id="channels">' +
        '<div class="sec-head"><span class="sec-num">2</span><h2>채널 한눈에 비교</h2></div>' +
        '<p class="sec-desc">영상 채널 / 글·커뮤니티·검색 채널 / 전환·예약 채널로 나눠 이번 주 확인한 값만 적었습니다. \'미확인\'은 수치를 지어내지 않고 비워 둔 자리입니다.</p>' +
        renderChannels(w.channels) +
      '</section>' +

      '<section id="detail">' +
        '<div class="sec-head"><span class="sec-num">3</span><h2>채널별 상세와 인사이트</h2></div>' +
        '<p class="sec-desc">편별 수치를 그대로 옮기고 그 아래에 핵심 분석을 적었습니다. 제목을 누르면 그 영상·글로 바로 갑니다.</p>' +
        chips + details +
      '</section>' +

      unknownSection +

      '<section id="next">' +
        '<div class="sec-head"><span class="sec-num">5</span><h2>이번 주 관찰과 다음 주 방향</h2></div>' +
        '<p class="sec-desc">확인된 수치에서 바로 읽히는 것만 적었습니다. 다음 주에 고를 세 갈래와 관찰입니다.</p>' +
        renderPlans(w.plans) +
      '</section>' +

      '<section id="confirmed">' +
        '<div class="sec-head"><span class="sec-num">6</span><h2>확인된 예약·예정</h2></div>' +
        '<p class="sec-desc">이번 조사에서 예약·일정으로 확인된 것과 업로드 대기 중인 초안입니다.</p>' +
        renderConfirmed(w.confirmed) +
        '<p class="tnote">' + (w.confirmedNote || '') + '</p>' +
      '</section>' +

      audit +

      '<footer class="wkfoot"><p>' + (w.footNote || '') + '</p></footer>';
  }

  function showError(message) {
    root.innerHTML = '<div class="hero"><span class="kicker">불러오기 실패</span><h1>주차 데이터를 불러오지 못했습니다</h1><p class="lede">' +
      message + '</p></div>';
  }

  fetch(DATA_URL, { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      var weeks = (data && data.weeks) ? data.weeks : [];
      if (!weeks.length) throw new Error('weeks 배열이 비어 있습니다.');
      var wanted = getParam('w');
      var week = weeks.filter(function (w) { return w.id === wanted; })[0] || weeks[0];

      renderTabs(weeks, week.id);
      renderWeek(week);

      document.title = '엘땅고 강남본점 전채널 주간 마케팅 성과 · ' + week.title;
      var desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', '엘땅고 강남본점 ' + week.range + ' 전채널 주간 마케팅 성과 리포트');

      if (window.location.hash) {
        var target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    })
    .catch(function (err) {
      showError('data/weeks.json을 읽지 못했습니다 (' + (err && err.message ? err.message : err) + '). 파일이 있는지 확인해 주세요.');
    });
})();
