// 원문의 고유명사를 종류별 색으로 표시합니다. 새 이름은 아래 목록에 "한자:우리말" 꼴로 추가하세요.
(function () {
  var groups = [
    ['pn-saint', '성경 인물·성인',
      '耶蘇:예수|若白:욥|聖葆:바오로|葆琭:바오로|厄勒臥略:그레고리오|厄勒卧略:그레고리오|契理瑣:요한 크리소스토모|若漢:요한|百爾納:베르나르도|亞吾斯丁:아우구스티노|博納文:보나벤투라|亞塞揑:미상|罷西略:바실리오|係辣戀:힐라리온|泥哥老:니콜라오|每塞:모세|沙哥博:야코보|法蘭濟:프란치스코|鐸敏我:도미니코|聖若盎:사도 요한|聖葉落泥:히에로니무스|日羅尼:예로니모|逸羅尼:예로니모|闇當:안토니오|瑪加略:마카리오|多瑪斯:토마스|邦薄:팜보(추정)|寄理瑪:미확정|意納爵:이냐시오|蘇瑣:미확정|拔剌諳:미확정|門難氏:미확정|亞得納斯:미확정|巴辣多:미확정|巴拏:미확정|巴孥:미확정|近達襪爾:미확정|理都:미확정|闇多泥:미확정|達未得:다윗|撒辣滿:솔로몬|撒落滿:솔로몬|意辣:미확정|斯德望:스테파노|葆菉:바오로|保琭:바오로|若闇:요한|未曾德:빈첸시오|物達:유다|厄午莪:에우제니오|意撒白:이사벨|意撒:이사야(추정)|亞加爵:아그네스|白鐸落:바르톨로메오|多鳴:도미니코|得磨斯:토마스|盎薄削:암브로시오(추정)|穌瑣:미확정|若盎:미확정|暗弟卧:안토니오|多瑪:토마스|亞斯丁:아우구스티노|瑪爾丁:마르티노|則祭理亞:체칠리아|亞當:아담|厄襪:하와|落德:롯|意西鐸:이시도로|協落尼:히에로니무스(추정)|達尼:다니엘|亞納:하나니야|亞雜:아자리야|亞爾色:알츠(미확정)|耶穌契利斯督:예수 그리스도'],
    ['pn-person', '그 밖의 인물',
      '亞利思多:아리스토텔레스|亞利斯多:아리스토텔레스|亞利斯弟:아리스티포스|弟阿熱搦:디오게네스|默搦加:메네크라테스|費理薄:필리포스|塞搦加:세네카|色搦加:세네카|玻離隔:폴리클레이토스|辣第思老:라디슬라오|加當:카토(추정)|亞歷山:알렉산드로스|歷山:알렉산드로스|亞熱西老:아게실라오스|亞立山:알렉산드로스|歷刪:알렉산데르 5세(교황, 추정)|弟阿尼:디오니시우스(추정)|達略:다리우스|覆濟:파브리키우스(추정)|加德:미확정|瑣加德:소크라테스|所加德:소크라테스|拔辣多:플라톤|費理白:필리포스|亞立刪:알렉산드로스(추정)|亞勒山:알렉산드로스|則撒爾:카이사르|薄量:미확정|厄爾則:엘저(추정)|亞爾寄:미확정|多落陡:테오도로|得磨納:데모나|闇弟吾諾:안토니우스|弟阿熱:디오게네스(추정)|篤羅陡:테오도로(추정)|彼達卧辣:피타고라스|瑣加得:소크라테스|諾瑣王:미확정|厄彼:미확정|祓理斯:보리스|斤達:킨더|德默:데머|撒拔:사바|物斯罷則:우스파치|亞利斯多:아리스토텔레스|亞利斯:아리스토텔레스|驪姬:여희|納部郭:느부갓네살|被阿:베이아'],
    ['pn-author', '저자·글쓴이',
      '龐迪我:판토하|迪我:판토하|龐子:판토하|崔淐:최창|吳歷:오력|漁山:오력(호)|楊廷筠:양정균|楊淇園:양정균(호)|鄭圃居士:양정균(호)|鄭以偉:정이위|熊明遇:웅명우|陳亮采:진량채|彭端吾:팽단오|曹于汴:조우변|汪汝淳:왕여순|樊鼎遇:번정우|沙勿略顧:미확정|利瑪竇:마테오 리치|西泰利君:마테오 리치|西泰利氏:마테오 리치|利子:마테오 리치|利君:마테오 리치'],
    ['pn-place', '지명·단체',
      '中華:중국|江東:강동|西國:서양(나라)|死海:사해|篤洛撒:툴루즈|加爾加瑣:카르카손|耶穌會:예수회|以西巴尼亞:이스파니아|理爵國:이작국|中西國:중서국|大西:서양|西邦:서양(나라)|厄勒祭亞國:그리스(추정)|亞德納:아테네|辣則德:스파르타(추정)|利爵國:이작국|中西:미확정|小西洋:인도(추정)|中土:중국|瑣奪馬:소돔|罷爾西國:페르시아|罷爾西:페르시아|泰西:서양|歐邏巴:유럽|旌陽:정양(지명)|聖味增爵會:성 빈센트회(추정)'],
    ['pn-faith', '종교 용어',
      '天主聖經:성경|天主堂:성전|天主:하느님|上主:하느님|天帝:하느님|天神:천사|邪魔:마귀|鬼魔:마귀|聖經:성경|天堂:천국|天國:하늘나라|天域:하늘나라|地獄:지옥|佛氏:불교|佛教:불교|上帝:하느님|瑜珈:요가(추정)|神佛:신과 부처']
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
