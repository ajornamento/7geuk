// 원문의 고유명사를 종류별 색으로 표시합니다. 새 이름은 아래 목록에 "한자:우리말" 꼴로 추가하세요.
(function () {
  var groups = [
    ['pn-saint', '성경 인물·성인',
      '耶蘇:예수|若白:욥|聖葆:바오로|葆琭:바오로|厄勒臥略:그레고리오|厄勒卧略:그레고리오|契理瑣:요한 크리소스토모|若漢:요한|百爾納:베르나르도|亞吾斯丁:아우구스티노|博納文:보나벤투라|亞塞揑:미상|罷西略:바실리오|係辣戀:힐라리온|泥哥老:니콜라오|每塞:모세|沙哥博:야코보|法蘭濟:프란치스코|鐸敏我:도미니코|聖若盎:사도 요한|聖葉落泥:히에로니무스|日羅尼:예로니모|闇當:안토니오|瑪加略:마카리오|多瑪斯:토마스|邦薄:팜보(추정)|寄理瑪:미확정|意納爵:이냐시오|蘇瑣:미확정|拔剌諳:미확정|門難氏:미확정|亞得納斯:미확정|巴辣多:미확정|巴拏:미확정|巴孥:미확정|近達襪爾:미확정|理都:미확정|闇多泥:미확정|達未得:다윗|撒辣滿:솔로몬|撒落滿:솔로몬|意辣:미확정'],
    ['pn-person', '그 밖의 인물',
      '亞利思多:아리스토텔레스|亞利斯多:아리스토텔레스|亞利斯弟:아리스티포스|弟阿熱搦:디오게네스|默搦加:메네크라테스|費理薄:필리포스|塞搦加:세네카|色搦加:세네카|玻離隔:폴리클레이토스|辣第思老:라디슬라오|加當:카토(추정)|亞歷山:알렉산드로스|歷山:알렉산드로스|亞熱西老:아게실라오스|亞立山:알렉산드로스|達略:다리우스|覆濟:파브리키우스(추정)|加德:미확정'],
    ['pn-author', '저자·글쓴이',
      '龐迪我:판토하|迪我:판토하|龐子:판토하|崔淐:최창|吳歷:오력|漁山:오력(호)'],
    ['pn-place', '지명·단체',
      '中華:중국|江東:강동|西國:서양(나라)|死海:사해|篤洛撒:툴루즈|加爾加瑣:카르카손|耶穌會:예수회'],
    ['pn-faith', '종교 용어',
      '天主聖經:성경|天主堂:성전|天主:하느님|上主:하느님|天帝:하느님|天神:천사|邪魔:마귀|鬼魔:마귀|聖經:성경|天堂:천국|天國:하늘나라|地獄:지옥']
  ];
  var map = {};
  groups.forEach(function (g) {
    g[2].split('|').forEach(function (p) {
      var x = p.split(':');
      map[x[0]] = { cls: g[0], label: x[1] + ' (' + g[1] + ')' };
    });
  });
  // 긴 이름을 먼저 맞춥니다.
  var re = new RegExp(Object.keys(map).sort(function (a, b) { return b.length - a.length; }).join('|'), 'g');

  var style = document.createElement('style');
  style.textContent =
    ':root{--pn-saint:#1f5fbf;--pn-person:#1d7a45;--pn-author:#7b3fb0;--pn-place:#a85d00;--pn-faith:#c02a2a}' +
    '@media (prefers-color-scheme:dark){:root{--pn-saint:#8ab4f8;--pn-person:#7fd19b;--pn-author:#cba3f0;--pn-place:#f0b45e;--pn-faith:#ff8a80}}' +
    groups.map(function (g) {
      return 'body:not(.no-names) .' + g[0] + '{color:var(--' + g[0] + ')}.key.' + g[0] + '::before{content:"■ "}';
    }).join('') +
    '.pn-legend{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px;margin:8px 0}';
  document.head.appendChild(style);

  var found = false;
  // 강독 페이지는 원문 인용문, 사전은 "원문 표기" 칸에 색을 넣습니다.
  document.querySelectorAll('.card blockquote, main table:not(.voca) tbody tr td:first-child').forEach(function (el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var s = node.nodeValue, last = 0, m, frag = document.createDocumentFragment();
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var span = document.createElement('span');
        span.className = map[m[0]].cls;
        span.title = map[m[0]].label;
        span.textContent = m[0];
        frag.appendChild(span);
        last = re.lastIndex;
        found = true;
      }
      if (!last) return;
      frag.appendChild(document.createTextNode(s.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  });
  if (!found) return;

  var legend = document.createElement('div');
  legend.className = 'pn-legend';
  groups.forEach(function (g) {
    var k = document.createElement('span');
    k.className = 'key ' + g[0];
    k.textContent = g[1];
    legend.appendChild(k);
  });
  var h1 = document.querySelector('main h1');
  h1.parentNode.insertBefore(legend, h1.nextSibling);

  var bar = document.querySelector('.bar');
  if (bar) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = '이름 색 끄기';
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      var off = document.body.classList.toggle('no-names');
      b.setAttribute('aria-pressed', String(off));
      legend.hidden = off;
      legend.style.display = off ? 'none' : '';
    });
    bar.insertBefore(b, bar.querySelector('[data-size]'));
  }
})();
