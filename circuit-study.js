const reading = document.querySelector("#reading");
const chapterNav = document.querySelector("#chapter-nav");
const chapterId = chapter => `chapter-${chapter.number}`;
const topicEntries = circuitChapters.flatMap(chapter => chapter.topics.map(topic => ({ chapter, topic })));
const topicIds = new Map(topicEntries.map(entry => [entry.topic.id, entry]));
const aliases = new Map([
  ["top", "overview"], ["flashlight", "voltage-current"], ["bill", "electric-bill"],
  ["calculator", "electric-bill"], ["quiz", "electric-bill"]
]);

const foundations = [
  ["전하와 전하량", "C · 쿨롬", "호스를 지나는 물과 그동안 지나간 물의 총량을 떠올려 봐.", "금속 전선에서는 전자가 움직여. 그 이동을 전하량으로 나타낼 수 있어. 1A가 1초 동안 일정하게 흐르면 한 지점을 1C가 지나가.", "charge"],
  ["전압", "V · 볼트", "호스 양 끝의 수압 차이처럼, 두 지점을 비교하는 값이야.", "건전지의 +극과 −극 사이에 6V가 있다면 전하 1C당 에너지 차이가 6J야. 스위치가 열려 있어도 전압은 남을 수 있어.", "voltage-current"],
  ["전류", "A · 암페어", "호스 한 지점에서 초당 지나가는 물의 양과 닮았어.", "전류는 회로 한 지점에서 초당 지나가는 전하량이야. 같은 220V에서도 전기포트와 조명에 흐르는 전류는 다를 수 있어.", "voltage-current"],
  ["전기저항", "Ω · 옴", "같은 수압 차이에서 좁고 긴 호스를 지나는 물이 줄어드는 모습을 떠올려 봐.", "같은 전압을 걸었을 때 저항이 크면 전류는 작아. 같은 재료의 전선이라면 길수록 저항이 크고 굵을수록 작아.", "topic-1-1"],
  ["전력", "W · 와트", "물이 물레방아를 돌리며 에너지를 전달하는 속도와 닮았어.", "저항이 전기를 열로 바꾸는 장면에서 1W는 1초에 1J를 전달하는 속도야. 가열 중인 1,500W 전기포트는 10W 조명보다 순간적으로 더 많은 전력을 써.", "topic-1-3"],
  ["전력량", "Wh · 와트시", "물레방아가 켜져 있는 동안 전달한 전체 에너지에 해당해.", "전력을 일정하게 쓰면 에너지는 전력×시간이야. 고지서의 kWh는 검침 기간에 집에서 쓴 에너지의 양이야.", "electric-bill"]
];

function intro() {
  return `<div class="cover">
    <span class="eyebrow">회로이론 입문</span>
    <h1>우리 집 전기부터</h1>
    <p class="lead">콘센트에는 220V가 걸려 있고, 전기포트에는 1,500W가 적혀 있어. 고지서에는 또 kWh가 나와. 세 숫자가 같은 전기를 어떻게 다르게 설명하는지부터 보자.</p>
    <a class="button" href="#chapter-1">1장 직류회로 읽기</a>
  </div>
  <section class="reading-section" aria-labelledby="story-title">
    <h2 id="story-title">손전등에서 일어나는 일</h2>
    <ol class="sequence">
      <li><strong>스위치가 열려 있어</strong><span>건전지 양단에 전압이 있어. 전구로 한 바퀴 돌아오는 길이 끊겨 있어 전류는 0이야.</span></li>
      <li><strong>스위치를 닫아</strong><span>회로가 이어져 전하가 움직여. 전압과 회로의 저항이 전류 크기를 정해.</span></li>
      <li><strong>전구가 켜져</strong><span>전구는 전기 에너지를 빛과 열로 바꿔. 전력은 바꾸는 속도, 전력량은 켜 둔 동안 바꾼 에너지의 양이야.</span></li>
    </ol>
  </section>
  <section class="reading-section"><h2>여섯 가지 개념 한눈에 보기</h2>
    <div class="foundation-grid">${foundations.map(([title, unit, analogy, description, link]) =>
      `<section><h3>${title} <small>${unit}</small></h3><p class="analogy">${analogy}</p><p>${description}</p><a href="#${link}">${title} 더 읽기</a></section>`).join("")}</div>
  </section>
  ${billSection()}
  <div class="pager"><a class="button" href="#chapter-1">1장 직류회로 읽기</a><a href="#curriculum">전체 목차</a></div>`;
}

function billSection() {
  return `<section class="reading-section bill" id="electric-bill">
    <span class="eyebrow">생활 속 회로이론</span>
    <h2>전기요금 고지서의 kWh</h2>
    <p>예시 고지서에 <strong>240kWh</strong>와 <strong>45,000원</strong>이 적혀 있다면, 앞의 숫자는 검침 기간 동안 집에서 쓴 에너지, 뒤의 숫자는 요금을 합산한 청구액이야. 소비전력과 사용시간을 알면 가전 하나가 사용량에 얼마나 보탰는지 알 수 있어.</p>
    <div class="table-wrap"><table><thead><tr><th scope="col">가전</th><th scope="col">소비전력</th><th scope="col">30일 사용 시간</th><th scope="col">사용량</th></tr></thead><tbody><tr><th scope="row">전기포트</th><td>1.5kW</td><td>10분 × 30일 = 5시간</td><td>7.5kWh</td></tr><tr><th scope="row">LED 전등</th><td>0.01kW</td><td>5시간 × 30일 = 150시간</td><td>1.5kWh</td></tr></tbody></table></div>
    <p>LED를 30배 오래 썼어도, 전기포트가 켜져 있을 때 전기를 쓰는 속도가 150배 높아서 전기포트 쪽 사용량이 더 많아. 7.5kWh는 240kWh의 약 3.1%야. 청구액은 기본요금과 사용 구간, 조정 항목 등이 반영되므로 사용량 비율과 같은 비율로 나뉘지는 않아.</p>
    <a href="#topic-1-3">전력과 전력량 읽기</a>
  </section>`;
}

function contents() {
  return `<span class="eyebrow">회로이론</span><h1>전체 목차</h1><p class="lead">각 장의 사례로 시작해서 소제목별 원리로 들어가.</p>
  <div class="contents-grid">${circuitChapters.map(chapter =>
    `<section><a class="chapter-card" href="#${chapterId(chapter)}"><small>${chapter.number}장</small><h2>${chapter.title}</h2><p>${chapter.introduction}</p></a></section>`).join("")}</div>`;
}

function chapterPage(chapter) {
  const first = chapter.topics[0];
  return `<span class="eyebrow">${chapter.number}장 · ${chapter.title}</span>
    <h1>${chapter.introduction}</h1>
    <div class="chapter-prose">${chapter.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}</div>
    <section class="reading-section"><h2>이 장에서 배우는 개념</h2><ol class="topic-list">${chapter.topics.map(topic =>
      `<li><a href="#${topic.id}">${topic.title}</a></li>`).join("")}</ol></section>
    <div class="pager"><a class="button" href="#${first.id}">${first.title} 읽기</a><a href="#curriculum">전체 목차</a></div>`;
}

function topicPage({chapter, topic}) {
  const index = topicEntries.findIndex(entry => entry.topic.id === topic.id);
  const previous = topicEntries[index - 1];
  const next = topicEntries[index + 1];
  const previousId = previous?.chapter === chapter ? previous.topic.id : chapterId(chapter);
  const nextId = next && (next.chapter === chapter ? next.topic.id : chapterId(next.chapter));

  return `<a class="eyebrow chapter-back" href="#${chapterId(chapter)}">${chapter.number}장 · ${chapter.title}</a>
    <h1>${topic.title}</h1><p class="lead">${topic.scene}</p>
    <section class="reading-section"><h2>어떤 원리일까</h2><p>${topic.concept}</p><div class="formula">${topic.formula}</div></section>
    <section class="reading-section"><h2>현장에서 이렇게 읽어</h2><p>${topic.application}</p></section>
    <div class="pager"><a href="#${previousId}">이전 읽기</a><a href="#${chapterId(chapter)}">이 장 목차</a>
    ${next ? `<a class="button" href="#${nextId}">다음 · ${next.chapter === chapter ? next.topic.title : next.chapter.title}</a>` : '<a class="button" href="#curriculum">전체 목차</a>'}</div>`;
}

chapterNav.innerHTML = circuitChapters.map(chapter =>
  `<a class="nav-link" href="#${chapterId(chapter)}"><span>${chapter.number}장</span> ${chapter.title}</a>`
).join("");

function renderPage() {
  const hash = location.hash.slice(1);
  const route = aliases.get(hash) || hash;
  const chapter = circuitChapters.find(item => chapterId(item) === route);
  const entry = topicIds.get(route);
  const current = entry?.chapter ?? chapter;
  let navTarget = "overview";
  if (entry) {
    reading.innerHTML = topicPage(entry);
  } else if (chapter) {
    reading.innerHTML = chapterPage(chapter);
  } else if (route === "curriculum") {
    reading.innerHTML = contents();
    navTarget = route;
  } else {
    reading.innerHTML = intro();
  }
  if (current) navTarget = chapterId(current);
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.hash === `#${navTarget}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (route === "electric-bill") {
    const bill = document.querySelector("#electric-bill");
    bill.tabIndex = -1;
    bill.focus();
    bill.scrollIntoView();
  } else {
    reading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", renderPage);
renderPage();
