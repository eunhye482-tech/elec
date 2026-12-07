const writtenSource = "https://www.comcbt.com/cbt/page/13212/";
const practicalSources = {
  "2020년 1회": "https://www.moducbt.com/exam/pdf/27745",
  "2020년 2회": "https://www.moducbt.com/exam/pdf/27744",
  "2019년 3회": "https://www.moducbt.com/exam/pdf/27746"
};

// 회차와 문항 번호는 출처의 표기를 따른다. 실기 보기는 학습용으로 추가했다.
const circuitExams = {
  "exam-written": {
    label: "필기",
    items: [
      [69, "병렬저항", "저항값이 각각 10 Ω인 저항 다섯 개를 사용할 때, 연결 방식에 따라 얻을 수 있는 최소 합성저항은?", ["10 Ω", "5 Ω", "2 Ω", "0.5 Ω"], 2, "다섯 개를 모두 병렬로 연결하면 10 ÷ 5 = 2 Ω이야."],
      [73, "병렬회로", "20 Ω과 30 Ω을 병렬로 연결했다. 20 Ω 가지의 전류가 6 A라면 두 가지 전류의 합은?", ["3 A", "4 A", "9 A", "10 A"], 3, "공통 전압은 20 × 6 = 120 V야. 30 Ω 쪽에 120 ÷ 30 = 4 A가 흐르므로 합은 10 A야."],
      [66, "무효전력", "피상전력이 22 kVA이고 역률이 0.8인 부하의 무효전력 크기는?", ["11.5 kvar", "12.3 kvar", "13.2 kvar", "14.5 kvar"], 2, "sin θ = √(1 − 0.8²) = 0.6이므로 Q = 22 × 0.6 = 13.2 kvar야."],
      [75, "RC 시정수", "직렬 RC 회로에서 과도 전류가 줄어드는 속도와 시정수 τ = RC의 관계는?", ["τ와 관계없다", "τ가 클수록 빨리 줄어든다", "τ가 클수록 천천히 줄어든다", "1/τ가 클수록 천천히 줄어든다"], 2, "전류의 과도 성분은 exp(−t/τ)에 비례해 감소해. τ가 클수록 같은 시간 동안 감소하는 양이 작아."],
      [72, "정현파 평균값", "전류 i(t) = 3√2 sin(377t − 30°) A의 양의 반주기 평균값은?", ["1.35 A", "2.7 A", "4.35 A", "5.4 A"], 1, "정현파의 양의 반주기 평균은 최대값의 2/π배야. 따라서 (2/π) × 3√2 ≈ 2.7 A야."],
      [64, "복소전력", "실효값 페이저가 V = 120 + j90 V, I = 3 + j4 A인 회로의 역률은?", ["0.92", "0.94", "0.96", "0.98"], 2, "V에 전류의 켤레복소수 I*를 곱하면 720 − j210 VA야. 역률은 720 ÷ (150 × 5) = 0.96이야."],
      [65, "역률 개선", "단상 유도성 부하에 100 V를 걸면 30 A가 흐르고 1.8 kW를 소비한다. 병렬 콘덴서로 역률을 1로 맞추려면 용량성 리액턴스의 크기는 약 얼마인가?", ["2.1 Ω", "4.2 Ω", "6.3 Ω", "8.4 Ω"], 1, "부하의 무효전력은 √(3000² − 1800²) = 2400 var야. 콘덴서가 이를 상쇄하려면 Xc = 100² ÷ 2400 ≈ 4.2 Ω이야."],
      [70, "V결선", "용량이 같은 단상 변압기 두 대로 3상 V결선을 구성했다. 두 변압기의 정격용량 합에 대한 3상 출력용량의 비율은?", ["57.7%", "70.7%", "80.1%", "86.6%"], 3, "한 대 용량을 S라 하면 V결선 용량은 √3S야. 두 대 용량 합으로 나누면 √3S ÷ 2S ≈ 86.6%야."],
      [74, "라플라스 역변환", "F(s) = A/(s + α)에 대응하는 시간함수는?", ["α exp(At)", "A exp(αt)", "α exp(−At)", "A exp(−αt)"], 3, "1/(s + α)의 역변환인 exp(−αt)에 상수 A를 곱하면 돼."],
      [78, "평형 3상", "상 임피던스가 14 + j48 Ω인 평형 Δ부하에 선간전압 200 V를 공급했다. 3상 피상전력은?", ["1,200 VA", "1,384 VA", "2,400 VA", "4,157 VA"], 2, "Δ결선에서 상전압은 200 V야. 임피던스 크기는 50 Ω이므로 상전류는 4 A, 피상전력은 3 × 200 × 4 = 2,400 VA야."]
    ].map(([number, topic, prompt, choices, answer, explanation]) => ({
      number, topic, prompt, choices, answer, explanation, session: "2020년 3회", source: writtenSource
    }))
  },
  "exam-practical": {
    label: "실기",
    items: [
      ["2020년 2회", "3", "단상 전압강하", "수전단 전압이 220 V인 단상 선로에 역률 0.6의 부하전류 15 A가 흐른다. 선로 저항이 3 Ω일 때, 리액턴스를 무시한 근사 송전단 전압은?", ["220 V", "247 V", "265 V", "295 V"], 1, "유효 방향의 전압강하는 15 × 3 × 0.6 = 27 V야. 수전단 전압에 더하면 247 V야."],
      ["2020년 1회", "12", "3상 전압강하", "3상 3선식 선로의 송전단 선간전압은 6,600 V다. 한 선의 저항과 리액턴스가 각각 6 Ω, 8 Ω이고 부하의 지상 역률이 0.8이라면, 수전단 선간전압을 6,000 V 이상으로 유지할 때 최대 부하 유효전력은?", ["240 kW", "300 kW", "375 kW", "480 kW"], 1, "허용 전압강하는 600 V야. 600 = √3 × I × (6 × 0.8 + 8 × 0.6)에서 I를 구하고, √3 × 6000 × I × 0.8을 계산하면 300 kW야."],
      ["2019년 3회", "13", "전선 단면적", "단상 2선식에서 편도 27 m 구간에 30 A가 흐른다. 허용 전압강하가 2 V일 때 필요한 최소 표준 전선 단면적은? 계산에는 A = 35.6LI/(1000e)를 사용한다.", ["10 mm²", "14.4 mm²", "16 mm²", "25 mm²"], 2, "최소 계산 단면적은 35.6 × 27 × 30 ÷ (1000 × 2) = 14.418 mm²야. 이 값 이상인 가장 작은 표준 규격은 16 mm²야."],
      ["2019년 3회", "14", "피상전력", "설비용량 350 kW, 수용률 60%, 부하 역률 0.7인 수용가에 필요한 변압기 용량은?", ["147 kVA", "210 kVA", "300 kVA", "500 kVA"], 2, "최대 수용전력은 350 × 0.6 = 210 kW야. 역률로 나누면 210 ÷ 0.7 = 300 kVA야."]
    ].map(([session, number, topic, prompt, choices, answer, explanation]) => ({
      number, topic, prompt, choices, answer, explanation, session, source: practicalSources[session]
    }))
  }
};

circuitExams["exam-written"].items.push(...additionalWrittenQuestions);
circuitExams["exam-practical"].items.push(...additionalPracticalQuestions);

function renderCircuitExam(container, route) {
  const { label, items } = circuitExams[route];
  let index = 0;
  let score = 0;
  const practical = route === "exam-practical";
  container.innerHTML = `<h1>회로이론 기출 풀이</h1>
    <nav class="exam-modes" aria-label="시험 종류">
      <a href="#exam-written" ${practical ? "" : 'aria-current="page"'}>필기 ${circuitExams["exam-written"].items.length}문항</a>
      <a href="#exam-practical" ${practical ? 'aria-current="page"' : ""}>실기 ${circuitExams["exam-practical"].items.length}문항</a>
    </nav>
    ${practical ? '<p>실기 필답형 기출을 선택형으로 바꿨어. 원래 문제의 소문항은 한 문제씩 풀 수 있어.</p>' : ""}
    <section class="reading-section exam-card" aria-label="${label} 문제"></section>`;
  const card = container.querySelector(".exam-card");

  function showQuestion(moveFocus = false) {
    const item = items[index];
    card.innerHTML = `<p class="eyebrow">${label} · ${index + 1} / ${items.length} · ${item.topic}</p>
      <h2 tabindex="-1">${item.prompt}</h2>
      <div class="exam-options">${item.choices.map((choice, i) =>
        `<button type="button"><span>${i + 1}.</span> ${choice}</button>`
      ).join("")}</div>
      <div class="exam-feedback" role="status"></div>
      <div class="pager">
        <button class="button exam-next" type="button" hidden>${index + 1 === items.length ? "결과 보기" : "다음 문제"}</button>
        <a href="${item.source}" target="_blank" rel="noopener noreferrer">출처 · ${item.session} ${item.number}번</a>
      </div>`;
    if (moveFocus) card.querySelector("h2").focus();
    const options = [...card.querySelectorAll(".exam-options button")];
    const feedback = card.querySelector(".exam-feedback");
    const next = card.querySelector(".exam-next");
    options.forEach((option, chosen) => option.addEventListener("click", () => {
      const correct = chosen === item.answer;
      if (correct) score += 1;
      options.forEach(button => { button.disabled = true; });
      options[item.answer].classList.add(correct ? "exam-correct" : "exam-revealed");
      if (!correct) option.classList.add("exam-selected-wrong");
      feedback.classList.toggle("exam-wrong", !correct);
      feedback.innerHTML = `<strong>${correct ? "○ 정답" : `오답 · 정답은 ${item.answer + 1}번 ${item.choices[item.answer]}`}</strong><p>${item.explanation}</p>`;
      next.hidden = false;
      next.focus({ preventScroll: true });
    }));
    next.addEventListener("click", () => {
      index += 1;
      if (index < items.length) {
        showQuestion(true);
        return;
      }
      card.innerHTML = `<h2 tabindex="-1">${label} 풀이 완료</h2><p>${items.length}문제 중 ${score}문제 정답</p>
        <button class="button" type="button">처음부터 다시 풀기</button>`;
      card.querySelector("h2").focus();
      card.querySelector("button").addEventListener("click", () => {
        index = 0;
        score = 0;
        showQuestion(true);
      });
    });
  }
  showQuestion();
}
