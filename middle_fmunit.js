// 약수와 배수: ① 왜 배울까(카드 5장) ④ 단원평가(13문제, 인쇄해서 풀고 정답지로 스스로 채점)
// 왜 배울까는 문제 없는 카드라 복습은 open형(middle.html FMX_HOME에 'fm-why'를 등록해 fmcard 단원으로 붙인다).
// 단원평가는 채점 화면에서 학생이 직접 ○/✕를 고르고, ✕ 문제만 복습 예약(self형)을 받는다.
(function(){
  function fr(n, d){ return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  var W0 = '<div style="font-size:.84rem;color:#e2e8f0;line-height:1.85">', W1 = '</div>';
  var Y = '#fde68a', B = '#7dd3fc', G = '#86efac';
  function hl(t, c){ return '<b style="color:' + (c || Y) + '">' + t + '</b>'; }
  function box(html, c){ return '<div style="background:rgba(0,0,0,.25);border-left:3px solid ' + (c || B) + ';border-radius:8px;padding:.6rem .8rem;margin:.6rem 0">' + html + '</div>'; }
  var CARD = {tagColor: B, bg: 'rgba(125,211,252,.07)', bd: 'rgba(125,211,252,.3)'};
  function card(o){ var c = {}; for(var k in CARD) c[k] = CARD[k]; for(var j in o) c[j] = o[j]; return c; }

  // ── ① 왜 배울까 ──
  var GAN = ['갑','을','병','정','무','기','경','신','임','계'], JI = ['자','축','인','묘','진','사','오','미','신','유','술','해'];
  function ganjiGrid(){
    var h = '<div style="overflow-x:auto;margin:.6rem 0"><table style="border-collapse:collapse;font-size:.72rem;margin:0 auto;text-align:center">';
    h += '<tr><td></td>' + JI.map(function(j){ return '<td style="padding:2px 4px;color:' + B + '">' + j + '</td>'; }).join('') + '</tr>';
    GAN.forEach(function(g, i){
      h += '<tr><td style="padding:2px 6px;color:' + Y + '">' + g + '</td>';
      JI.forEach(function(j, k){
        var on = (i % 2) === (k % 2);
        h += '<td style="width:20px;height:20px;border:1px solid rgba(255,255,255,.12);' + (on ? 'background:rgba(134,239,172,.35)' : '') + '">' + (i === 0 && k === 1 ? '✕' : '') + '</td>';
      });
      h += '</tr>';
    });
    return h + '</table></div><div style="font-size:.74rem;color:#94a3b8;text-align:center">초록 칸 = 실제로 있는 해(60개) · ✕ = 갑축</div>';
  }
  function teeth(n, met){
    var h = '<div style="display:flex;flex-wrap:wrap;gap:3px;margin:.4rem 0">';
    for(var i = 1; i <= n; i++){
      var on = met.indexOf(i) >= 0;
      h += '<span style="display:inline-block;min-width:24px;padding:2px 0;text-align:center;border-radius:5px;font-size:.72rem;' + (on ? 'background:rgba(134,239,172,.4);color:#fff' : 'background:rgba(255,255,255,.06);color:#64748b') + '">' + i + '</span>';
    }
    return h + '</div>';
  }
  // 작은 바퀴(12개)의 1번 톱니가 만나는 큰 바퀴 톱니 번호: 0, 12, 24, … 번째 칸 → (12k mod n) + 1
  function meetList(a, n){ var s = []; for(var k = 0; k < n; k++){ var v = (a * k) % n + 1; if(s.indexOf(v) < 0) s.push(v); } return s; }

  var WHY = [
    card({tag: '🌏 1/5 — 60년마다 돌아오는 해',
      body: W0 + hl('2026년은 \'병오년\'이에요.') + '<br><br>해마다 붙는 이름은 두 글자예요.'
        + box(hl('앞 글자') + ' 10개: ' + GAN.join(' ') + '<br>→ 10년마다 한 바퀴', Y)
        + box(hl('뒤 글자', B) + ' 12개(띠): ' + JI.join(' ') + '<br>→ 12년마다 한 바퀴', B)
        + hl('병오년은 몇 년 뒤에 다시 올까요?') + W1,
      ask: '💭 병오년은 몇 년 뒤에 다시 올까?',
      choices: [
        {label: '10 × 12 = 120년 뒤', reaction: '두 글자를 곱하면 120이 맞아요. 그런데 \'병\'은 10년마다, \'오\'는 12년마다 돌아와요. 120년보다 먼저 둘이 함께 돌아오는 때는 없을까요?'},
        {label: '12년 뒤 (띠가 같아지니까)', reaction: '12년 뒤에는 띠(뒤 글자)는 \'오\'로 같아져요. 하지만 앞 글자는 12년 동안 한 바퀴를 돌고 2칸 더 가서 \'무\'가 돼요. 12년 뒤는 무오년이에요.'},
        {label: '60년 뒤', reaction: '앞 글자는 10, 20, 30, …년 뒤에, 뒤 글자는 12, 24, 36, …년 뒤에 돌아와요. 둘이 처음으로 함께 돌아오는 때를 찾으면 돼요.'}
      ],
      ans: hl('60년 뒤, 2086년', G) + '<br>앞 글자가 돌아오는 때: 10, 20, 30, 40, 50, ' + hl('60') + ', …<br>뒤 글자가 돌아오는 때: 12, 24, 36, 48, ' + hl('60') + ', …<br>둘이 함께 돌아오는 첫 때 = 10과 12의 ' + hl('최소공배수 60') + '<br><br>그래서 60번째 생일을 \'한 바퀴 돌아왔다\'는 뜻으로 ' + hl('환갑(회갑)') + '이라고 불러요.'}),
    card({tag: '🌏 2/5 — 120가지가 아니라 60가지뿐인 이유',
      body: W0 + '앞 글자 10개와 뒤 글자 12개로 짝을 지으면 10 × 12 = 120가지가 나올 것 같아요.<br>그런데 실제로 쓰는 이름은 ' + hl('60개뿐') + '이에요.<br>\'갑축\'년은 한 번도 없었고, 앞으로도 오지 않아요.'
        + ganjiGrid() + '<br>' + hl('왜 절반만 만날까요?') + W1,
      ans: '갑자년에서 시작하면 한 해가 지날 때마다 두 글자가 ' + hl('함께 한 칸씩') + ' 움직여요.<br>10과 12는 둘 다 짝수라서, 앞 글자 번호와 뒤 글자 번호의 ' + hl('홀짝이 늘 같아요') + '.<br>갑(1번째, 홀수)과 축(2번째, 짝수)은 홀짝이 달라서 만나지 못해요.<br><br>'
        + box('10과 12의 ' + hl('최대공약수가 2') + ' → 만나는 짝 = 120 ÷ 2 = 60<br>그리고 60은 10과 12의 ' + hl('최소공배수', G) + '예요.<br><br>' + hl('최대공약수가 클수록 만나는 짝이 줄어들어요.', G), G)}),
    card({tag: '⚙️ 3/5 — 톱니바퀴는 왜 서로소를 좋아할까',
      body: W0 + '톱니 ' + hl('12개') + '인 작은 바퀴와 톱니 ' + hl('18개', B) + '인 큰 바퀴가 맞물려 돌아요.<br>작은 바퀴의 ★톱니 하나는 큰 바퀴의 어느 톱니들과 만날까요?<br><br>'
        + hl('큰 바퀴를 17개로 바꾸면 어떻게 달라질까요?') + W1,
      ans: hl('큰 바퀴가 18개일 때', B) + ' — ★톱니가 만나는 톱니 (초록)' + teeth(18, meetList(12, 18))
        + '18개 중 ' + hl('3개') + '하고만 계속 만나요. 12와 18의 최대공약수가 6이라서 18 ÷ 6 = 3이에요.<br><br>'
        + hl('큰 바퀴가 17개일 때', B) + teeth(17, meetList(12, 17))
        + hl('17개 모두') + '와 차례로 만나요. 12와 17은 공약수가 1뿐인 ' + hl('서로소', G) + '이기 때문이에요.<br><br>'
        + box('기계를 만드는 사람들은 이 성질을 써요. 맞물리는 두 톱니 수를 서로소로 맞추면 모든 톱니가 골고루 만나서 몇몇 톱니만 닳는 것을 줄일 수 있어요. 공학에서는 이렇게 맞춘 톱니를 hunting tooth라고 불러요.', G)}),
    card({tag: '🦗 4/5 — 13년, 17년마다 나타나는 매미',
      body: W0 + '북아메리카 동부에는 ' + hl('13년') + ' 또는 ' + hl('17년') + '마다 한꺼번에 땅 위로 나오는 매미(주기매미)가 있어요.<br>13과 17은 둘 다 ' + hl('소수') + '예요. 우연일까요?<br><br>'
        + '<table style="border-collapse:collapse;font-size:.78rem;margin:.4rem auto;text-align:center">'
        + '<tr><td style="padding:4px 8px;color:#94a3b8">천적이 나타나는 주기</td><td style="padding:4px 8px">2년</td><td style="padding:4px 8px">3년</td><td style="padding:4px 8px">4년</td><td style="padding:4px 8px">6년</td></tr>'
        + '<tr><td style="padding:4px 8px;color:' + Y + '">매미가 12년 주기라면</td><td>12년</td><td>12년</td><td>12년</td><td>12년</td></tr>'
        + '<tr><td style="padding:4px 8px;color:' + G + '">매미가 17년 주기라면</td><td>34년</td><td>51년</td><td>68년</td><td>102년</td></tr>'
        + '</table><div style="font-size:.74rem;color:#94a3b8;text-align:center">표의 수 = 매미와 천적이 같은 해에 나타나는 간격(최소공배수)</div><br>'
        + hl('표를 보고, 주기가 소수이면 무엇이 좋은지 생각해 보세요.') + W1,
      ans: '12는 약수가 많아서 2·3·4·6년 주기 천적과 모두 12년마다 마주쳐요.<br>17은 약수가 1과 17뿐이라서, 어떤 천적과도 최소공배수가 커져요. 그만큼 드물게 마주쳐요.<br><br>'
        + box('⚠️ 다만 이것은 과학자들이 내놓은 ' + hl('여러 가설 중 하나') + '예요. 다른 주기의 매미와 섞이지 않기 위해서라는 가설도 있고, 아직 확실히 밝혀지지 않았어요.<br>수학이 자연을 설명할 \'후보\'를 만들어 준 예라고 보면 돼요.', Y)}),
    card({tag: '🧭 5/5 — 중학생의 눈으로 정리',
      body: W0
        + box(hl('최대공약수') + ' — 둘을 똑같이 나누는 가장 큰 단위<br>' + hl('최소공배수', B) + ' — 두 주기가 처음 다시 만나는 때', Y)
        + hl('최대공약수가 \'만남의 모양\'을 정해요', G) + '<br>'
        + '• 최대공약수가 1(서로소)이면 가장 늦게 만나지만, 모든 짝을 다 만나요. (12와 17 → 17개 모두)<br>'
        + '• 최대공약수가 크면 빨리 만나지만, 만나는 짝이 적어요. (10과 12 → 120가지 중 60가지, 12와 18 → 18개 중 3개)<br><br>'
        + hl('분수에서도 같아요', G) + '<br>• 통분할 때는 분모의 최소공배수: ' + fr(1, 4) + ' + ' + fr(1, 6) + ' = ' + fr(3, 12) + ' + ' + fr(2, 12) + '<br>• 약분할 때는 분자와 분모의 최대공약수: ' + fr(12, 18) + ' = ' + fr(2, 3) + ' (6으로 나눔)<br><br>'
        + hl('왜 그런지는 소인수분해로 보면 보여요', G) + '<br>12 = 2² × 3, 18 = 2 × 3²<br>둘이 함께 가진 소인수 2 × 3 = 6이 최대공약수예요. → 🔬 소인수분해의 동굴<br><br>'
        + '이제 ' + hl('② 개념 이해하기') + '로 가 볼까요?' + W1})
  ];
  document.addEventListener('DOMContentLoaded', function(){ if(typeof CARD_DATA !== 'undefined') CARD_DATA['fm-why'] = WHY; });

  // ── ④ 단원평가 ──
  // area: a 기본(1–5) · b 활용(6–9) · c 발전(10–13). 자기 판단 안내에 쓴다.
  var Q = [
    {star: 1, area: 'a', q: '다음 중 옳지 않은 것은?<br>① 1은 모든 자연수의 약수이다.<br>② 어떤 수의 배수는 끝없이 많다.<br>③ 두 수의 공약수는 최대공약수의 약수이다.<br>④ 두 수의 공배수는 최소공배수의 배수이다.<br>⑤ 두 자연수의 최소공배수는 항상 두 수의 곱과 같다.',
      a: '⑤', s: '4와 6의 최소공배수는 12이고, 곱은 24예요. 최소공배수가 두 수의 곱과 같은 것은 두 수가 서로소일 때뿐이에요.'},
    {star: 1, area: 'a', q: '72의 약수의 개수를 구하시오.',
      a: '12개', s: '72 = 2³ × 3²<br>약수의 개수 = (3 + 1) × (2 + 1) = 12개<br>(1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72)'},
    {star: 2, area: 'a', q: '두 수 2² × 3 × 5, 2 × 3² × 7의 최대공약수와 최소공배수를 각각 구하시오.',
      a: '최대공약수 6, 최소공배수 1260', s: '최대공약수: 공통인 소인수 2, 3을 지수가 작은 쪽으로 → 2 × 3 = 6<br>최소공배수: 모든 소인수를 지수가 큰 쪽으로 → 2² × 3² × 5 × 7 = 1260'},
    {star: 2, area: 'a', q: '48과 72의 공약수는 모두 몇 개인지 구하시오.',
      a: '8개', s: '공약수는 최대공약수의 약수예요.<br>48 = 2⁴ × 3, 72 = 2³ × 3² → 최대공약수 2³ × 3 = 24<br>24의 약수: 1, 2, 3, 4, 6, 8, 12, 24 → 8개'},
    {star: 2, area: 'a', q: '세 수 12, 18, 30의 최대공약수와 최소공배수를 각각 구하시오.',
      a: '최대공약수 6, 최소공배수 180', s: '12 = 2² × 3, 18 = 2 × 3², 30 = 2 × 3 × 5<br>최대공약수 = 2 × 3 = 6<br>최소공배수 = 2² × 3² × 5 = 180'},
    {star: 3, area: 'b', q: '어떤 자연수로 39를 나누어도, 63을 나누어도 나머지가 3이다. 이러한 수 중 가장 큰 수를 구하시오.',
      a: '12', s: '39 − 3 = 36, 63 − 3 = 60은 어떤 수로 나누어떨어져요. → 어떤 수는 36과 60의 공약수<br>가장 큰 수 = 최대공약수 12<br>(나머지 3보다 커야 하는데 12 > 3이므로 맞아요)'},
    {star: 3, area: 'b', q: '4로 나누어도, 6으로 나누어도, 9로 나누어도 1이 남는 자연수 중 가장 작은 세 자리 자연수를 구하시오.',
      a: '109', s: '(구하는 수) − 1은 4, 6, 9의 공배수 → 최소공배수 36의 배수<br>구하는 수 = 36 × □ + 1 → 37, 73, 109, …<br>가장 작은 세 자리 수: 109'},
    {star: 3, area: 'b', q: '가로 84cm, 세로 60cm인 직사각형 벽에 똑같은 크기의 정사각형 타일을 빈틈없이 붙이려고 한다. 타일을 가장 크게 할 때, 필요한 타일은 몇 장인지 구하시오.',
      a: '35장', s: '타일 한 변 = 84와 60의 최대공약수 = 12cm<br>가로 84 ÷ 12 = 7장, 세로 60 ÷ 12 = 5장 → 7 × 5 = 35장'},
    {star: 3, area: 'b', q: '두 버스가 각각 12분, 18분 간격으로 출발한다. 오전 7시에 두 버스가 동시에 출발했을 때, 오전 7시부터 오전 10시까지(7시와 10시 포함) 두 버스가 동시에 출발하는 횟수를 구하시오.',
      a: '6번', s: '동시에 출발하는 간격 = 12와 18의 최소공배수 = 36분<br>7:00, 7:36, 8:12, 8:48, 9:24, 10:00 → 6번'},
    {star: 3, area: 'c', big: true, q: '[서술형] 톱니가 24개인 톱니바퀴 A와 36개인 톱니바퀴 B가 맞물려 돌고 있다. 처음 맞물렸던 두 톱니가 다시 처음으로 맞물릴 때까지 A는 몇 바퀴 도는지 풀이 과정과 함께 구하시오.',
      a: '3바퀴', s: '① 두 바퀴가 지나간 톱니 수가 같아질 때 다시 맞물려요. → 24와 36의 공배수<br>② 처음으로 다시 맞물리는 때 = 최소공배수 72개<br>③ A는 72 ÷ 24 = 3바퀴 (B는 72 ÷ 36 = 2바퀴)<br>채점: ①②③을 모두 쓰면 정답, 답만 맞으면 반만 맞음'},
    {star: 4, area: 'c', q: '가로 6cm, 세로 8cm, 높이 4cm인 벽돌을 같은 방향으로 빈틈없이 쌓아서 가장 작은 정육면체를 만들려고 한다. 필요한 벽돌은 몇 개인지 구하시오.',
      a: '72개', s: '정육면체 한 모서리 = 6, 8, 4의 최소공배수 = 24cm<br>가로 24 ÷ 6 = 4개, 세로 24 ÷ 8 = 3개, 높이 24 ÷ 4 = 6개<br>4 × 3 × 6 = 72개'},
    {star: 4, area: 'c', q: '두 자리 자연수 A, B (A &lt; B)의 최대공약수가 8, 최소공배수가 96일 때, A + B의 값을 구하시오.',
      a: '56', s: 'A = 8 × a, B = 8 × b (a, b는 서로소, a &lt; b)<br>최소공배수 8 × a × b = 96 → a × b = 12 → (a, b) = (1, 12) 또는 (3, 4)<br>(1, 12)이면 A = 8로 한 자리 수 → 안 됨<br>(3, 4)이면 A = 24, B = 32 → A + B = 56'},
    {star: 4, area: 'c', q: '두 분수 ' + fr(4, 15) + ', ' + fr(6, 35) + ' 중 어느 것에 곱해도 그 결과가 자연수가 되는 가장 작은 기약분수를 구하시오.',
      a: fr(105, 2), s: '곱한 결과가 자연수가 되려면<br>• 구하는 분수의 분자는 15와 35의 공배수<br>• 구하는 분수의 분모는 4와 6의 공약수<br>가장 작으려면 분자는 최소공배수 105, 분모는 최대공약수 2 → ' + fr(105, 2) + '<br>확인: ' + fr(4, 15) + ' × ' + fr(105, 2) + ' = 14, ' + fr(6, 35) + ' × ' + fr(105, 2) + ' = 9'}
  ];
  var AREA = {a: '1~5번 기본', b: '6~9번 활용', c: '10~13번 발전'};
  function stars(n){ return '★★★★'.slice(0, n); }

  // ── 인쇄 창(기존 카드 인쇄와 같은 방식: 새 창에 쓰고 학생이 인쇄 버튼을 누른다) ──
  var PRINT_CSS = '*{box-sizing:border-box;margin:0;padding:0}'
    + 'body{font-family:"Noto Sans KR",sans-serif;background:#fff;color:#111;padding:18px;font-size:13px;line-height:1.7}'
    + 'h1{font-size:17px;text-align:center;margin-bottom:6px}'
    + '.meta{display:flex;justify-content:space-between;gap:10px;border:1px solid #444;border-radius:6px;padding:6px 10px;margin-bottom:12px;font-size:12px}'
    + '.meta span{flex:1}'
    + '.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
    + '.q{border:1px solid #bbb;border-radius:6px;padding:8px 10px;min-height:190px;break-inside:avoid;page-break-inside:avoid}'
    + '.q.big{min-height:260px}'
    + '.q .hd{display:flex;justify-content:space-between;margin-bottom:2px}.q .no{font-weight:700}.q .st{font-size:11px;color:#777}'
    + '.ans{display:grid;grid-template-columns:44px 1fr;gap:4px 10px;border-top:1px solid #ccc;padding:8px 0;break-inside:avoid;page-break-inside:avoid}'
    + '.ans .no{font-weight:700}.ans .a{font-weight:700}.ans .s{grid-column:2;font-size:12px;color:#333}'
    + '.judge{border:1px solid #444;border-radius:6px;padding:8px 12px;margin-top:12px;font-size:12px}'
    + '.frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 3px;font-size:.92em;line-height:1.3}'
    + '.frac .num{border-bottom:1.2px solid currentColor;padding:0 4px 1px}.frac .den{padding:1px 4px 0}'
    + '.print-btn{display:block;margin:0 auto 14px;padding:8px 24px;background:#2563eb;color:#fff;border:none;border-radius:6px;font-size:14px;cursor:pointer}'
    + '@media print{.print-btn{display:none}body{padding:0}@page{size:A4;margin:12mm}}';
  function judgeText(){
    return '<div class="judge"><b>스스로 판단하기</b><br>'
      + '• 1~5번(기본)에서 2개 이상 틀렸다면 → ② 개념 이해하기와 기본 퀴즈를 다시 보세요.<br>'
      + '• 6~9번(활용)에서 2개 이상 틀렸다면 → 서랍으로 찾기·단서 따라 풀기로 "무엇을 찾는 문제인지"부터 다시 연습하세요.<br>'
      + '• 10~13번(발전)에서 2개 이상 틀렸다면 → ⑤ 발전문제를 천천히 풀어 보세요.<br>'
      + '• 11개 이상 맞았다면 → 잘 이해했어요. ⑤ 발전문제로 넘어가세요.</div>';
  }
  function openPrint(title, body){
    var w = window.open('', '_blank');
    if(!w){ alert('인쇄 창을 열 수 없어요. 팝업 차단을 풀고 다시 눌러 주세요.'); return; }
    w.document.write('<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' + title + '</title>'
      + '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap" rel="stylesheet"><style>' + PRINT_CSS + '</style></head><body>'
      + '<button class="print-btn" onclick="window.print()">🖨️ 인쇄하기</button>' + body + '</body></html>');
    w.document.close();
  }
  function sheetHTML(){
    return '<h1>단원평가 — 약수와 배수</h1>'
      + '<div class="meta"><span>이름:</span><span>날짜:</span><span>맞은 개수:&nbsp;&nbsp;&nbsp;&nbsp;/ 13</span></div>'
      + '<div class="grid">' + Q.map(function(x, i){
        return '<div class="q' + (x.big ? ' big' : '') + '"><div class="hd"><span class="no">' + (i + 1) + '.</span><span class="st">' + stars(x.star) + '</span></div>' + x.q + '</div>';
      }).join('') + '</div>'
      + '<p style="margin-top:10px;font-size:12px;color:#555">다 풀었으면 앱의 단원평가 화면에서 "채점하기"를 눌러 스스로 채점하세요.</p>';
  }
  function answerHTML(){
    return '<h1>단원평가 — 약수와 배수 · 정답과 풀이</h1>'
      + Q.map(function(x, i){ return '<div class="ans"><span class="no">' + (i + 1) + '번</span><span class="a">' + x.a + '</span><div class="s">' + x.s + '</div></div>'; }).join('')
      + judgeText();
  }
  window.fmTestPrint = function(){ openPrint('단원평가 — 약수와 배수', sheetHTML()); };
  window.fmTestPrintAns = function(){ openPrint('단원평가 정답과 풀이 — 약수와 배수', answerHTML()); };


  // ── ③ 기본 퀴즈: 계산하지 않고 "무엇을 구하는 문제인가"만 고른다(사용자 원칙 2026-12-22: 계산은 하지 않는다) ──
  // 보기 6개는 순서를 섞지 않는다(여섯 개념을 나란히 비교하게). x = 약수·배수 보기에 쓰는 수(문제가 한쪽만 물을 때 그 수).
  var FMK_KIND = ['div', 'cd', 'gcd', 'mul', 'cm', 'lcm'];
  var FMK = [
    {a: 12, b: 18, x: 12, k: 'div', q: '사과 12개와 귤 18개가 있다. 사과만 친구들에게 남김없이 똑같이 나누어 주려고 한다. 나누어 줄 수 있는 친구 수를 모두 구하시오.', c: '"사과만" → 수 하나(12)만 봐요. 남김없이 똑같이 나누는 수 → 약수'},
    {a: 12, b: 18, x: 12, k: 'cd', q: '사과 12개와 귤 18개를 친구들에게 각각 남김없이 똑같이 나누어 주려고 한다. 나누어 줄 수 있는 친구 수를 모두 구하시오.', c: '두 가지를 모두 남김없이 나누고, "모두" 구해요 → 공약수'},
    {a: 12, b: 18, x: 12, k: 'gcd', q: '사과 12개와 귤 18개를 친구들에게 각각 남김없이 똑같이 나누어 주려고 한다. 최대 몇 명에게 나누어 줄 수 있는가?', c: '두 가지를 모두 남김없이 나누고, "최대"를 구해요 → 최대공약수'},
    {a: 8, b: 12, x: 8, k: 'mul', q: '버스는 8분마다, 지하철은 12분마다 출발한다. 첫차가 떠난 뒤 버스가 출발하는 때(몇 분 뒤)를 모두 구하시오.', c: '"버스가" → 수 하나(8)만 봐요. 8분마다 되풀이 → 배수'},
    {a: 8, b: 12, x: 8, k: 'cm', q: '버스는 8분마다, 지하철은 12분마다 출발한다. 동시에 출발한 뒤 다시 동시에 출발하는 때를 모두 구하시오.', c: '둘이 다시 만나는 때를 "모두" 구해요 → 공배수'},
    {a: 8, b: 12, x: 8, k: 'lcm', q: '버스는 8분마다, 지하철은 12분마다 출발한다. 동시에 출발한 뒤 처음으로 다시 동시에 출발하는 때는 몇 분 뒤인가?', c: '"처음으로 다시" 만나는 때 → 최소공배수'},
    {a: 20, b: 30, x: 20, k: 'gcd', q: '가로 20cm, 세로 30cm인 종이를 남는 부분 없이 똑같은 정사각형으로 자르려고 한다. 가장 큰 정사각형의 한 변의 길이는?', c: '가로와 세로를 모두 남김없이 나누고, "가장 큰" → 최대공약수'},
    {a: 6, b: 10, x: 6, k: 'cm', q: '가로 6cm, 세로 10cm인 카드를 같은 방향으로 빈틈없이 이어 붙여 정사각형을 만들려고 한다. 만들 수 있는 정사각형의 한 변의 길이를 모두 구하시오.', c: '이어 붙여서 가로와 세로가 같아지는 길이를 "모두" → 공배수'},
    {a: 15, b: 25, x: 15, k: 'cd', q: '어떤 수로 15를 나누어도, 25를 나누어도 나누어떨어진다. 어떤 수를 모두 구하시오.', c: '두 수를 모두 나누어떨어지게 하는 수를 "모두" → 공약수'},
    {a: 16, b: 24, x: 16, k: 'lcm', q: '16으로 나누어도, 24로 나누어도 나누어떨어지는 수 중 가장 작은 수는?', c: '16으로도 24로도 나누어떨어지는 수 = 공배수, 그중 "가장 작은" → 최소공배수'},
    {a: 6, b: 9, x: 6, k: 'mul', q: '운동장 한 바퀴를 민지는 6분, 서준이는 9분에 돈다. 출발점에서 동시에 출발했을 때, 민지가 출발점을 지나는 때를 모두 구하시오.', c: '"민지가" → 수 하나(6)만 봐요. 6분마다 되풀이 → 배수'},
    {a: 36, b: 27, x: 27, k: 'div', q: '연필 36자루와 지우개 27개가 있다. 지우개만 남김없이 똑같이 묶음으로 나누어 담으려고 한다. 한 묶음에 담을 수 있는 지우개 수를 모두 구하시오.', c: '"지우개만" → 수 하나(27)만 봐요. 남김없이 똑같이 나누기 → 약수'},
    {a: 20, b: 30, x: 20, k: 'lcm', q: '톱니가 20개인 톱니바퀴 A와 30개인 톱니바퀴 B가 맞물려 돈다. 처음 맞물린 톱니가 다시 처음으로 맞물릴 때까지 지나간 톱니 수는?', c: '"다시 처음으로" 맞물리는 때 → 최소공배수'},
    {a: 42, b: 56, x: 42, k: 'gcd', q: '가로 42m, 세로 56m인 직사각형 땅의 둘레에 같은 간격으로 나무를 심으려고 한다. 네 모퉁이에는 꼭 심고, 간격은 될 수 있는 대로 넓게 한다. 이때 간격은?', c: '가로와 세로를 똑같은 간격으로 남김없이 나누고, "될 수 있는 대로 넓게" → 최대공약수'}
  ];
  function fmkChoices(p){
    var ab = p.a + '와 ' + p.b + '의 ';
    if(/[013678]$/.test(String(p.a))) ab = p.a + '과 ' + p.b + '의 ';
    return [p.x + '의 약수', ab + '공약수', ab + '최대공약수', p.x + '의 배수', ab + '공배수', ab + '최소공배수'];
  }
  function fmkShuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // 10문제: 여섯 종류에서 한 문제씩 먼저 뽑고 나머지 4문제는 남은 것에서 무작위
  window.fmkGenQs = function(){
    var pool = fmkShuffle(FMK), pick = [];
    FMK_KIND.forEach(function(k){ var i = pool.findIndex(function(p){ return p.k === k; }); pick.push(pool.splice(i, 1)[0]); });
    pick = fmkShuffle(pick.concat(pool.slice(0, 4)));
    return pick.map(function(p){
      var ch = fmkChoices(p);
      return {type: 'fm', subtype: 'kind', story: p.q, answer: ch[FMK_KIND.indexOf(p.k)], choices: ch, clue: p.c};
    });
  };
  window.fmkExplain = function(q){
    return '<b style="color:var(--yellow)">단서</b><br>' + q.clue + '<br><br>정답: <b style="color:var(--yellow)">' + q.answer + '</b><br><span style="color:#94a3b8;font-size:.85em">계산은 하지 않아요. 무엇을 구하는 문제인지 알아내는 것이 이 퀴즈의 목표예요.</span>';
  };

  // ── 화면 ──
  var MARK = {};
  function mount(){
    if(document.getElementById('fm-test')) return;
    var d = document.createElement('div');
    d.id = 'fm-test'; d.className = 'screen';
    d.innerHTML = '<div style="width:100%;max-width:620px">'
      + '<div class="nav-bar" style="max-width:620px"><button class="nav-back" onclick="goBack()">← 돌아가기</button>'
      + '<h2 style="flex:1;font-family:\'Jua\',sans-serif;font-size:.95rem;text-align:center;color:#fbbf24">📋 단원평가 — 약수와 배수</h2><div style="width:60px"></div></div>'
      + '<div style="background:var(--card2);border-radius:12px;padding:14px 16px;font-size:.84rem;line-height:1.8;color:#e2e8f0">'
      + '<b style="color:#fde68a">13문제 · 종이에 풀어요</b><br>지금까지 공부한 내용을 잘 이해했는지 스스로 확인하는 시험이에요.<br>'
      + '① 문제지를 인쇄해서 풀어요.<br>② 다 풀면 아래 "채점하기"를 눌러 한 문제씩 스스로 채점해요.<br>③ 결과를 보고 다음에 무엇을 할지 정해요.</div>'
      + '<div style="display:flex;gap:8px;margin-top:12px">'
      + '<button class="btn btn-ghost" style="flex:1 1 0;width:auto;min-width:0;padding:12px 8px;font-size:.9rem" onclick="fmTestPrint()">🖨️ 문제지 인쇄</button>'
      + '<button class="btn btn-ghost" style="flex:1 1 0;width:auto;min-width:0;padding:12px 8px;font-size:.9rem" onclick="fmTestPrintAns()">🖨️ 정답·풀이 인쇄</button></div>'
      + '<button class="btn btn-ghost" id="fmt-start" style="width:100%;margin-top:10px;padding:12px 8px;font-size:.9rem" onclick="fmTestGrade()">✅ 다 풀었어요. 채점하기</button>'
      + '<div id="fmt-grade"></div></div>';
    var anchor = document.getElementById('factmult');
    anchor.parentNode.insertBefore(d, anchor.nextSibling);
  }
  window.fmTestOpen = function(){ mount(); showScreen('fm-test'); };
  window.fmTestGrade = function(){
    MARK = {};
    document.getElementById('fmt-start').style.display = 'none';
    document.getElementById('fmt-grade').innerHTML = '<div style="font-size:.8rem;color:#94a3b8;margin:12px 0 6px">내 답과 정답을 비교해서 ○ 또는 ✕를 눌러요. 틀린 문제는 복습을 예약할 수 있어요.</div>'
      + Q.map(function(x, i){
        return '<div style="background:var(--card);border-radius:12px;padding:12px 14px;margin-bottom:8px">'
          + '<div style="display:flex;align-items:center;gap:8px"><b style="font-family:Jua,sans-serif;color:#fde68a">' + (i + 1) + '번</b>'
          + '<span style="flex:1;color:#e2e8f0">정답: <b>' + x.a + '</b></span>'
          + '<button class="btn btn-ghost" id="fmt-o' + i + '" style="width:auto;padding:6px 14px" onclick="fmTestMark(' + i + ',1)">○</button>'
          + '<button class="btn btn-ghost" id="fmt-x' + i + '" style="width:auto;padding:6px 14px" onclick="fmTestMark(' + i + ',0)">✕</button></div>'
          + '<details style="margin-top:6px"><summary style="cursor:pointer;font-size:.8rem;color:#7dd3fc">풀이 보기</summary>' + W0 + x.s + W1 + '</details>'
          + '<div id="fmt-rv' + i + '"></div></div>';
      }).join('')
      + '<div id="fmt-judge"></div>';
  };
  window.fmTestMark = function(i, ok){
    MARK[i] = ok;
    document.getElementById('fmt-o' + i).style.background = ok ? 'rgba(134,239,172,.3)' : '';
    document.getElementById('fmt-x' + i).style.background = ok ? '' : 'rgba(248,113,113,.3)';
    document.getElementById('fmt-rv' + i).innerHTML = ok ? '' : mrCardBox('fmtest', 'q-' + (i + 1), '이 문제를 나중에 다시 풀어 볼까요?');
    var done = Object.keys(MARK).length, el = document.getElementById('fmt-judge');
    if(done < Q.length){ el.innerHTML = '<div style="text-align:center;font-size:.8rem;color:#94a3b8;margin:8px 0">' + done + ' / ' + Q.length + '문제 채점</div>'; return; }
    fmPathMark('test');
    var right = 0, miss = {a: 0, b: 0, c: 0};
    Q.forEach(function(x, k){ if(MARK[k]) right++; else miss[x.area]++; });
    var tips = [];
    if(miss.a >= 2) tips.push('1~5번(기본)에서 ' + miss.a + '개 틀렸어요 → ② 개념 이해하기와 기본 퀴즈를 다시 보세요.');
    if(miss.b >= 2) tips.push('6~9번(활용)에서 ' + miss.b + '개 틀렸어요 → 서랍으로 찾기·단서 따라 풀기로 "무엇을 찾는 문제인지"부터 다시 연습하세요.');
    if(miss.c >= 2) tips.push('10~13번(발전)에서 ' + miss.c + '개 틀렸어요 → ⑤ 발전문제를 천천히 풀어 보세요.');
    if(right >= 11) tips.push('잘 이해했어요. ⑤ 발전문제로 넘어가세요.');
    if(!tips.length) tips.push('틀린 문제의 풀이를 다시 읽고, 복습을 예약해 두세요.');
    el.innerHTML = '<div style="background:rgba(253,230,138,.08);border:1px solid rgba(253,230,138,.35);border-radius:12px;padding:14px 16px;margin-top:6px;color:#e2e8f0;font-size:.86rem;line-height:1.8">'
      + '<b style="font-family:Jua,sans-serif;color:#fde68a;font-size:1rem">맞은 개수 ' + right + ' / ' + Q.length + '</b><br>'
      + Object.keys(AREA).map(function(k){ var n = Q.filter(function(x){ return x.area === k; }).length; return AREA[k] + ' ' + (n - miss[k]) + ' / ' + n; }).join(' · ')
      + '<br><br>' + tips.map(function(t){ return '• ' + t; }).join('<br>') + '</div>';
  };

  // 복습: 틀린 문제를 self형 편지로 보낸다(정원에서 내 답을 쓰고 풀이와 비교)
  MR_UNITS['fmtest'] = {make: function(id){
    var m = /^q-(\d+)$/.exec(id), x = m && Q[+m[1] - 1]; if(!x) return null;
    return {spec: {kind: 'self'}, q: mrSnapWrap(W0 + '<b style="color:#fde68a">약수와 배수 단원평가 ' + m[1] + '번</b><br>' + x.q + W1), s: mrSnapWrap(W0 + '정답: <b>' + x.a + '</b><br>' + x.s + W1)};
  }};

  // ── 단원 허브 ①~⑤: 어디까지 했는지 표시하고 "여기부터"를 다음 단계에 붙인다(잠그지는 않는다) ──
  // ① 왜 배울까 마지막 장을 봄 ② 개념 방 하나 완료(armFM) 또는 소인수분해로 다시 보기 마지막 장 ③ 기본 퀴즈 끝까지 ④ 단원평가 채점 끝
  var PATH_KEY = 'toro_fm_path_v1';
  function pathGet(){ try { return JSON.parse(localStorage.getItem(PATH_KEY) || '{}') || {}; } catch(e){ return {}; } }
  function fmPathMark(k){ var p = pathGet(); if(p[k]) return; p[k] = 1; try { localStorage.setItem(PATH_KEY, JSON.stringify(p)); } catch(e){} }
  window.fmPathMark = fmPathMark;
  window.fmPathRefresh = function(){
    var p = pathGet(), arm = {};
    try { arm = JSON.parse(localStorage.getItem('armFM') || '{}') || {}; } catch(e){}
    var done = {1: !!p.why, 2: !!p.concept || Object.keys(arm).some(function(k){ return arm[k]; }), 3: !!p.quiz, 4: !!p.test, 5: false};
    var here = 0;
    for(var n = 1; n <= 5; n++) if(!done[n]){ here = n; break; }
    document.querySelectorAll('#factmult .fp-step').forEach(function(st){
      var n = +st.dataset.step, num = st.querySelector('.fp-num'), head = st.querySelector('.fp-head');
      st.classList.toggle('fp-done', done[n]); st.classList.toggle('fp-here', n === here);
      num.textContent = done[n] ? '✓' : n;
      var tag = head.querySelector('.fp-tag');
      if(n === here && !tag) head.insertAdjacentHTML('beforeend', '<span class="fp-tag">여기부터</span>');
      if(n !== here && tag) tag.remove();
    });
  };
  window.addEventListener('load', function(){
    var rc = renderCard;
    renderCard = function(){
      rc.apply(this, arguments);
      if(CS.cur !== CS.cards.length - 1) return;
      if(CS.set === 'fm-why') fmPathMark('why');
      if(CS.set === 'fm-prime-link') fmPathMark('concept');
    };
    var sr = showResult;
    showResult = function(){
      if(ST.topic === 'fm' && !ST.hardMode) fmPathMark('quiz');
      return sr.apply(this, arguments);
    };
  });
})();
