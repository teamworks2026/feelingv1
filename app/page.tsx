"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import readXlsxFile from "read-excel-file";
import {
  dares,
  defaultQuestions,
  penalties,
  stages,
  topics,
  type Dare,
  type Depth,
  type Question,
  type StageId,
  type TopicId,
} from "./data";

type GameCard = Question | Dare;
type View = "setup" | "game" | "result" | "manager";
type Mode = "mixed" | "truth" | "dare";

type LibraryPatch = {
  version: 1;
  questionUpserts: Question[];
  deletedQuestionIds: string[];
};

function isLibraryPatch(value: unknown): value is LibraryPatch {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<LibraryPatch>;
  return candidate.version === 1 && Array.isArray(candidate.questionUpserts) && Array.isArray(candidate.deletedQuestionIds);
}

const EMPTY_PATCH: LibraryPatch = { version: 1, questionUpserts: [], deletedQuestionIds: [] };
const LIBRARY_KEY = "tronglong-question-library-v1";

type PlayerState = {
  name: string;
  score: number;
  skips: number;
  strikes: number;
};

const depthOptions: { id: Depth; name: string; note: string }[] = [
  { id: 1, name: "Mở lời", note: "Nhẹ nhàng" },
  { id: 2, name: "Thật lòng", note: "Rõ nhu cầu" },
  { id: 3, name: "Đào sâu", note: "Dễ tổn thương" },
  { id: 4, name: "Sự thật khó", note: "Cần nhiều an toàn" },
];

const modeOptions: { id: Mode; label: string; icon: string; note: string }[] = [
  { id: "mixed", label: "Thật & Thách", icon: "✦", note: "70% thật, 30% thách" },
  { id: "truth", label: "Chỉ Thật", icon: "◌", note: "Đi sâu bằng trò chuyện" },
  { id: "dare", label: "Chỉ Thách", icon: "⚡", note: "Kết nối bằng hành động" },
];

function shuffled<T>(items: T[]): T[] {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [next[index], next[swap]] = [next[swap], next[index]];
  }
  return next;
}

function topicFor(id: TopicId) {
  return topics.find((topic) => topic.id === id) ?? topics[0];
}

function buildDeck(
  questions: Question[],
  stage: StageId,
  selectedTopics: TopicId[],
  maxDepth: Depth,
  allowSensitive: boolean,
  mode: Mode,
  roundCount: number,
): GameCard[] {
  const truthPool = questions.filter(
    (card) =>
      card.stages.includes(stage) &&
      selectedTopics.includes(card.topic) &&
      card.depth <= maxDepth &&
      (allowSensitive || !card.sensitive),
  );
  const darePool = dares.filter(
    (card) =>
      card.stages.includes(stage) &&
      selectedTopics.includes(card.topic) &&
      card.depth <= maxDepth &&
      (allowSensitive || !card.sensitive),
  );

  if (mode === "truth") return shuffled(truthPool).slice(0, roundCount);
  if (mode === "dare") return shuffled(darePool).slice(0, roundCount);

  const dareCount = Math.min(darePool.length, Math.max(1, Math.round(roundCount * 0.3)));
  const truthCount = Math.min(truthPool.length, roundCount - dareCount);
  const mixed = [
    ...shuffled(truthPool).slice(0, truthCount),
    ...shuffled(darePool).slice(0, dareCount),
  ];
  return shuffled(mixed).slice(0, roundCount);
}

export default function Home() {
  const [view, setView] = useState<View>("setup");
  const [playerOne, setPlayerOne] = useState("Bạn");
  const [playerTwo, setPlayerTwo] = useState("Người ấy");
  const [stage, setStage] = useState<StageId>("on-dinh");
  const [mode, setMode] = useState<Mode>("mixed");
  const [maxDepth, setMaxDepth] = useState<Depth>(3);
  const [roundCount, setRoundCount] = useState(20);
  const [selectedTopics, setSelectedTopics] = useState<TopicId[]>(topics.map((topic) => topic.id));
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [allowSensitive, setAllowSensitive] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);

  const [players, setPlayers] = useState<[PlayerState, PlayerState]>([
    { name: "Bạn", score: 0, skips: 0, strikes: 0 },
    { name: "Người ấy", score: 0, skips: 0, strikes: 0 },
  ]);
  const [deck, setDeck] = useState<GameCard[]>([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [revealed, setRevealed] = useState(false);
  const [followUpIndex, setFollowUpIndex] = useState<number | null>(null);
  const [rulePenalized, setRulePenalized] = useState(false);
  const [activePenalty, setActivePenalty] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const [libraryPatch, setLibraryPatch] = useState<LibraryPatch>(EMPTY_PATCH);

  useEffect(() => {
    let frame: number | undefined;
    try {
      const stored = window.localStorage.getItem(LIBRARY_KEY);
      if (!stored) return;
      const parsed = JSON.parse(stored) as LibraryPatch;
      if (parsed.version === 1 && Array.isArray(parsed.questionUpserts) && Array.isArray(parsed.deletedQuestionIds)) {
        frame = window.requestAnimationFrame(() => setLibraryPatch(parsed));
      }
    } catch {
      window.localStorage.removeItem(LIBRARY_KEY);
    }
    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  const questions = useMemo(() => {
    const merged = new Map(defaultQuestions.map((question) => [question.id, question]));
    for (const question of libraryPatch.questionUpserts) merged.set(question.id, question);
    for (const id of libraryPatch.deletedQuestionIds) merged.delete(id);
    return [...merged.values()];
  }, [libraryPatch]);

  function saveLibraryPatch(next: LibraryPatch) {
    setLibraryPatch(next);
    window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(next));
  }

  const availableCount = useMemo(
    () =>
      questions.filter(
        (question) =>
          question.stages.includes(stage) &&
          selectedTopics.includes(question.topic) &&
          question.depth <= maxDepth &&
          (allowSensitive || !question.sensitive),
      ).length +
      dares.filter(
        (dare) =>
          dare.stages.includes(stage) &&
          selectedTopics.includes(dare.topic) &&
          dare.depth <= maxDepth &&
          (allowSensitive || !dare.sensitive),
      ).length,
    [allowSensitive, maxDepth, questions, selectedTopics, stage],
  );

  const current = deck[cardIndex];
  const currentTopic = current ? topicFor(current.topic) : topics[0];

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 1800);
  }

  function toggleTopic(id: TopicId) {
    setSelectedTopics((currentTopics) =>
      currentTopics.includes(id)
        ? currentTopics.filter((topic) => topic !== id)
        : [...currentTopics, id],
    );
  }

  function startGame() {
    const nextDeck = buildDeck(
      questions,
      stage,
      selectedTopics,
      maxDepth,
      allowSensitive,
      mode,
      roundCount,
    );
    if (!nextDeck.length) {
      showToast("Hãy chọn thêm chủ đề hoặc giảm bộ lọc.");
      return;
    }
    setPlayers([
      { name: playerOne.trim() || "Bạn", score: 0, skips: 0, strikes: 0 },
      { name: playerTwo.trim() || "Người ấy", score: 0, skips: 0, strikes: 0 },
    ]);
    setDeck(nextDeck);
    setCardIndex(0);
    setTurn(0);
    resetCardState();
    setView("game");
  }

  function resetCardState() {
    setRevealed(false);
    setFollowUpIndex(null);
    setRulePenalized(false);
  }

  function advanceCard() {
    setActivePenalty(null);
    if (cardIndex >= deck.length - 1) {
      setView("result");
      return;
    }
    setCardIndex((index) => index + 1);
    setTurn((currentTurn) => (currentTurn === 0 ? 1 : 0));
    resetCardState();
  }

  function applyOutcome(scoreDelta: number, skipped: boolean, strike: boolean) {
    const currentPlayer = players[turn];
    const nextStrikes = currentPlayer.strikes + (strike ? 1 : 0);
    setPlayers((currentPlayers) => {
      const next = [...currentPlayers] as [PlayerState, PlayerState];
      next[turn] = {
        ...next[turn],
        score: next[turn].score + scoreDelta,
        skips: next[turn].skips + (skipped ? 1 : 0),
        strikes: nextStrikes,
      };
      return next;
    });

    if (strike && nextStrikes > 0 && nextStrikes % 3 === 0) {
      setActivePenalty(penalties[Math.floor(Math.random() * penalties.length)].prompt);
      return;
    }
    advanceCard();
  }

  function swapPenalty() {
    const alternatives = penalties.filter((penalty) => penalty.prompt !== activePenalty);
    setActivePenalty(alternatives[Math.floor(Math.random() * alternatives.length)].prompt);
  }

  function markRuleViolation() {
    if (rulePenalized) return;
    setPlayers((currentPlayers) => {
      const next = [...currentPlayers] as [PlayerState, PlayerState];
      next[turn] = { ...next[turn], score: next[turn].score - 1 };
      return next;
    });
    setRulePenalized(true);
    showToast("Đã trừ 1 điểm cho lượt này.");
  }

  if (view === "game" && current) {
    const isTruth = current.kind === "truth";
    const activePlayer = players[turn];
    const progress = ((cardIndex + 1) / deck.length) * 100;

    return (
      <main className="app-shell game-view">
        <header className="game-topbar">
          <button className="icon-button" onClick={() => setView("setup")} aria-label="Về màn hình thiết lập">←</button>
          <div className="round-progress">
            <div><span>LƯỢT {cardIndex + 1}</span><strong>{cardIndex + 1}/{deck.length}</strong></div>
            <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
          </div>
          <button className="icon-button" onClick={() => setRulesOpen(true)} aria-label="Xem luật chơi">?</button>
        </header>

        <section className="scoreboard" aria-label="Bảng điểm">
          {players.map((player, index) => (
            <article className={turn === index ? "active" : ""} key={`${player.name}-${index}`}>
              <div className="avatar">{player.name.slice(0, 1).toUpperCase()}</div>
              <div><span>{turn === index ? "ĐANG CHƠI" : "CHỜ LƯỢT"}</span><strong>{player.name}</strong></div>
              <b>{player.score}<small>đ</small></b>
            </article>
          ))}
        </section>

        <section className="card-zone" style={{ "--topic": currentTopic.color } as React.CSSProperties}>
          <div className="turn-label"><i /> Lượt của <strong>{activePlayer.name}</strong></div>
          <button
            className={`conversation-card ${revealed ? "is-revealed" : ""}`}
            onClick={() => setRevealed(true)}
            aria-label={revealed ? current.prompt : "Chạm để mở thẻ"}
          >
            {!revealed ? (
              <span className="card-back">
                <i className="halo halo-one" /><i className="halo halo-two" />
                <span className="heart-glyph">♡</span>
                <span className="brand-small">TRONG LÒNG CÓ GÌ?</span>
                <strong>Chạm để mở</strong>
                <small>Không phán xét · Không ngắt lời</small>
              </span>
            ) : (
              <span className="card-front">
                <span className="card-kicker"><i>{currentTopic.icon}</i>{currentTopic.short}<b>{isTruth ? "THẬT" : "THÁCH"}</b></span>
                <span className="card-number">{isTruth ? "CÂU HỎI" : "THỬ THÁCH"} · {current.id.split("-").slice(-1)[0]}</span>
                <strong>{current.prompt}</strong>
                {isTruth && <em>Mục tiêu: {current.goal}</em>}
                <span className="depth-meter">
                  {Array.from({ length: 4 }, (_, index) => <i className={index < current.depth ? "on" : ""} key={index} />)}
                  Mức {current.depth}
                </span>
                {current.sensitive && <span className="sensitive-note">Nội dung riêng tư · Bạn luôn có quyền bỏ qua</span>}
                {!isTruth && current.consentRequired && <span className="consent-note">Cần sự đồng thuận · Từ chối không mất điểm</span>}
              </span>
            )}
          </button>

          {revealed && isTruth && followUpIndex !== null && (
            <div className="followup-card">
              <span>ĐÀO SÂU {followUpIndex + 1}/2</span>
              <p>{current.followUps[followUpIndex]}</p>
              <div>
                <button disabled={followUpIndex === 0} onClick={() => setFollowUpIndex(0)}>←</button>
                <button disabled={followUpIndex === 1} onClick={() => setFollowUpIndex(1)}>→</button>
              </div>
            </div>
          )}

          {revealed && (
            <div className="play-actions">
              {isTruth ? (
                <>
                  <button className="primary-action" onClick={() => applyOutcome(followUpIndex === null ? 2 : 3, false, false)}>
                    <span>✓</span>{followUpIndex === null ? "Đã trả lời · +2" : "Đã trả lời sâu · +3"}
                  </button>
                  <button className="secondary-action" onClick={() => setFollowUpIndex(followUpIndex === null ? 0 : followUpIndex === 0 ? 1 : null)}>
                    <span>↳</span>{followUpIndex === null ? "Hỏi sâu hơn" : "Đóng câu phụ"}
                  </button>
                  <button className="ghost-action" onClick={() => applyOutcome(0, true, !current.sensitive)}>
                    Bỏ qua {current.sensitive ? "· không phạt" : "· +1 lượt phạt"}
                  </button>
                </>
              ) : (
                <>
                  <button className="primary-action" onClick={() => applyOutcome(current.points, false, false)}>
                    <span>✓</span>Đã hoàn thành · +{current.points}
                  </button>
                  <button className="ghost-action" onClick={() => applyOutcome(current.consentRequired ? 0 : -1, true, !current.consentRequired)}>
                    {current.consentRequired ? "Không đồng ý · 0 điểm" : "Không hoàn thành · -1"}
                  </button>
                </>
              )}
              <button className="rule-button" disabled={rulePenalized} onClick={markRuleViolation}>
                {rulePenalized ? "Đã ghi nhận vi phạm ở thẻ này" : "Ghi nhận vi phạm luật · -1"}
              </button>
            </div>
          )}
        </section>

        <footer className="game-reminder"><span>☾</span><p><strong>Lắng nghe trước khi phản hồi.</strong> Câu trả lời không được dùng để công kích về sau.</p></footer>

        {activePenalty && (
          <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Hình phạt kết nối">
            <section className="penalty-modal">
              <span className="penalty-icon">✦</span>
              <p>ĐỦ 3 LƯỢT BỎ QUA</p>
              <h2>Phạt kết nối</h2>
              <blockquote>{activePenalty}</blockquote>
              <button className="primary-action" onClick={advanceCard}>Đã xong · Chơi tiếp</button>
              <button className="secondary-action" onClick={swapPenalty}>Đổi hình phạt</button>
              <small>Hình phạt không ép tiếp xúc, chụp ảnh hay tiết lộ điều riêng tư.</small>
            </section>
          </div>
        )}

        {rulesOpen && <RulesModal onClose={() => setRulesOpen(false)} />}
        {toast && <div className="toast">{toast}</div>}
      </main>
    );
  }

  if (view === "result") {
    const winner = players[0].score === players[1].score ? null : players[0].score > players[1].score ? players[0] : players[1];
    return (
      <main className="app-shell result-view">
        <section className="result-card">
          <span className="result-mark">♡</span>
          <p>VÁN CHƠI ĐÃ KHÉP LẠI</p>
          <h1>{winner ? `${winner.name} dẫn điểm` : "Hai người hòa điểm"}</h1>
          <span className="result-note">Điều đáng giữ lại không phải người thắng, mà là điều hai người vừa hiểu thêm.</span>
          <div className="result-scores">
            {players.map((player) => (
              <article key={player.name}>
                <strong>{player.name}</strong><b>{player.score} điểm</b><small>{player.skips} lần bỏ qua</small>
              </article>
            ))}
          </div>
          <button className="primary-action" onClick={startGame}>Chơi lại cùng thiết lập</button>
          <button className="secondary-action" onClick={() => setView("setup")}>Đổi thiết lập</button>
        </section>
      </main>
    );
  }

  if (view === "manager") {
    return (
      <QuestionManager
        activeQuestions={questions}
        patch={libraryPatch}
        onPatchChange={saveLibraryPatch}
        onBack={() => setView("setup")}
      />
    );
  }

  return (
    <main className="app-shell setup-view">
      <header className="hero">
        <div className="hero-topline"><span>TRÒ CHƠI DÀNH CHO HAI NGƯỜI</span><div><button onClick={() => setView("manager")}>Quản lý câu hỏi</button><button onClick={() => setRulesOpen(true)}>Luật chơi</button></div></div>
        <div className="hero-symbol"><i>♡</i></div>
        <p className="eyebrow">MỖI CÂU HỎI · MỘT ĐIỀU ĐƯỢC HIỂU</p>
        <h1>Trong lòng<br/><em>có gì?</em></h1>
        <p className="hero-copy">Không hỏi cho có. Không ép phải trả lời.<br/>Chỉ là hai người, gần nhau thêm một chút.</p>
        <div className="content-counts"><span><b>{questions.length}</b> câu Thật</span><i /><span><b>{dares.length}</b> thử thách</span><i /><span><b>{penalties.length}</b> hình phạt</span></div>
      </header>

      <section className="setup-section names-section">
        <div className="section-title"><span>01</span><div><p>AI ĐANG NGỒI CẠNH NHAU?</p><h2>Gọi tên hai người</h2></div></div>
        <div className="name-fields">
          <label><span>NGƯỜI THỨ NHẤT</span><input value={playerOne} maxLength={24} onChange={(event) => setPlayerOne(event.target.value)} placeholder="Tên của bạn" /></label>
          <i>♡</i>
          <label><span>NGƯỜI THỨ HAI</span><input value={playerTwo} maxLength={24} onChange={(event) => setPlayerTwo(event.target.value)} placeholder="Tên người ấy" /></label>
        </div>
      </section>

      <section className="setup-section">
        <div className="section-title"><span>02</span><div><p>HAI NGƯỜI ĐANG Ở ĐÂU?</p><h2>Chọn giai đoạn hiện tại</h2></div></div>
        <div className="stage-grid">
          {stages.map((item) => (
            <button className={stage === item.id ? "selected" : ""} key={item.id} onClick={() => setStage(item.id)}>
              <i>{item.icon}</i><span><strong>{item.name}</strong><small>{item.note}</small></span><b>{stage === item.id ? "✓" : ""}</b>
            </button>
          ))}
        </div>
      </section>

      <section className="setup-section">
        <div className="section-title"><span>03</span><div><p>CHỌN NHỊP CHƠI</p><h2>Thật, thách hay cả hai?</h2></div></div>
        <div className="mode-grid">
          {modeOptions.map((item) => (
            <button className={mode === item.id ? "selected" : ""} onClick={() => setMode(item.id)} key={item.id}>
              <i>{item.icon}</i><strong>{item.label}</strong><small>{item.note}</small>
            </button>
          ))}
        </div>
        <div className="option-row">
          <label><span>ĐỘ SÂU TỐI ĐA</span><select value={maxDepth} onChange={(event) => setMaxDepth(Number(event.target.value) as Depth)}>{depthOptions.map((depth) => <option value={depth.id} key={depth.id}>Mức {depth.id} · {depth.name}</option>)}</select></label>
          <label><span>SỐ THẺ TRONG VÁN</span><select value={roundCount} onChange={(event) => setRoundCount(Number(event.target.value))}><option value={10}>10 thẻ · ngắn</option><option value={20}>20 thẻ · vừa</option><option value={30}>30 thẻ · sâu</option></select></label>
        </div>
      </section>

      <section className="setup-section topics-section">
        <div className="section-title with-action"><span>04</span><div><p>MUỐN CHẠM TỚI ĐIỀU GÌ?</p><h2>Chọn vùng trò chuyện</h2></div><button onClick={() => setSelectedTopics(selectedTopics.length === topics.length ? [] : topics.map((topic) => topic.id))}>{selectedTopics.length === topics.length ? "Bỏ hết" : "Chọn hết"}</button></div>
        <div className="topic-grid">
          {topics.map((topic) => (
            <button className={selectedTopics.includes(topic.id) ? "selected" : ""} onClick={() => toggleTopic(topic.id)} key={topic.id} style={{ "--accent": topic.color } as React.CSSProperties}>
              <i>{topic.icon}</i><span><strong>{topic.name}</strong><small>{topic.description}</small></span><b>{selectedTopics.includes(topic.id) ? "✓" : ""}</b>
            </button>
          ))}
        </div>
      </section>

      <section className="setup-section safety-section">
        <div className="section-title"><span>05</span><div><p>AN TOÀN TRƯỚC, ĐÀO SÂU SAU</p><h2>Nội dung riêng tư</h2></div></div>
        <label className="check-row"><input type="checkbox" checked={adultConfirmed} onChange={(event) => { setAdultConfirmed(event.target.checked); if (!event.target.checked) setAllowSensitive(false); }} /><span><strong>Cả hai đều từ 18 tuổi</strong><small>Bắt buộc nếu muốn mở chủ đề chuyện ấy.</small></span></label>
        <label className={`check-row ${!adultConfirmed ? "disabled" : ""}`}><input type="checkbox" disabled={!adultConfirmed} checked={allowSensitive} onChange={(event) => setAllowSensitive(event.target.checked)} /><span><strong>Cho phép câu hỏi nhạy cảm</strong><small>Có thể bỏ qua mà không bị trừ điểm hoặc tính phạt.</small></span></label>
      </section>

      <div className="start-panel">
        <div><span>{availableCount} thẻ phù hợp</span><small>{selectedTopics.length} chủ đề · sâu đến mức {maxDepth}</small></div>
        <button className="start-button" disabled={!selectedTopics.length || availableCount === 0} onClick={startGame}><span>Bắt đầu mở lòng</span><i>→</i></button>
        <p>Bằng việc bắt đầu, cả hai đồng ý không ép trả lời và có thể dừng trò chơi bất cứ lúc nào.</p>
      </div>

      {rulesOpen && <RulesModal onClose={() => setRulesOpen(false)} />}
      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}

function RulesModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Luật chơi">
      <section className="rules-modal">
        <button className="modal-close" onClick={onClose} aria-label="Đóng">×</button>
        <p>TRƯỚC KHI BẮT ĐẦU</p>
        <h2>Luật để gần nhau,<br/>không làm đau nhau</h2>
        <ol>
          <li><b>01</b><span><strong>Không ngắt lời.</strong> Người nghe chỉ hỏi để hiểu, không hỏi để bắt lỗi.</span></li>
          <li><b>02</b><span><strong>Không dùng câu trả lời để công kích về sau.</strong> Điều được chia sẻ phải được giữ bằng sự tôn trọng.</span></li>
          <li><b>03</b><span><strong>Luôn có quyền bỏ qua.</strong> Câu nhạy cảm và thách cần đồng thuận không tạo hình phạt.</span></li>
          <li><b>04</b><span><strong>Dừng khi không còn an toàn.</strong> Đây là trò chuyện kết nối, không phải ép cung hay trị liệu.</span></li>
        </ol>
        <div className="score-rules"><span>Thật +2</span><span>Đào sâu +3</span><span>Thách +2 đến +5</span><span>3 lượt phạt → 1 hình phạt</span></div>
        <button className="primary-action" onClick={onClose}>Mình đã hiểu</button>
      </section>
    </div>
  );
}

type QuestionDraft = {
  id?: string;
  topic: TopicId;
  depth: Depth;
  stages: StageId[];
  prompt: string;
  goal: string;
  followUpOne: string;
  followUpTwo: string;
  sensitive: boolean;
  custom?: boolean;
};

const defaultQuestionIds = new Set(defaultQuestions.map((question) => question.id));

function blankDraft(): QuestionDraft {
  return {
    topic: "cam-xuc-ban-than",
    depth: 2,
    stages: [...stages.map((stage) => stage.id)],
    prompt: "",
    goal: "",
    followUpOne: "",
    followUpTwo: "",
    sensitive: false,
    custom: true,
  };
}

function questionToDraft(question: Question): QuestionDraft {
  return {
    id: question.id,
    topic: question.topic,
    depth: question.depth,
    stages: [...question.stages],
    prompt: question.prompt,
    goal: question.goal,
    followUpOne: question.followUps[0],
    followUpTwo: question.followUps[1],
    sensitive: question.sensitive,
    custom: question.custom,
  };
}

function validateDraft(draft: QuestionDraft): string[] {
  const errors: string[] = [];
  const prompt = draft.prompt.trim();
  const first = draft.followUpOne.trim();
  const second = draft.followUpTwo.trim();
  if (prompt.length < 12 || prompt.length > 180) errors.push("Câu chính cần dài từ 12 đến 180 ký tự.");
  if ((prompt.match(/\?/g) ?? []).length !== 1 || !prompt.endsWith("?")) errors.push("Câu chính phải có đúng một dấu hỏi và kết thúc bằng dấu hỏi.");
  if (!draft.goal.trim()) errors.push("Hãy ghi mục tiêu cảm xúc của câu hỏi.");
  if (!draft.stages.length) errors.push("Hãy chọn ít nhất một giai đoạn quan hệ.");
  if ((first.match(/\?/g) ?? []).length !== 1 || !first.endsWith("?")) errors.push("Câu đào sâu thứ nhất phải có đúng một dấu hỏi.");
  if ((second.match(/\?/g) ?? []).length !== 1 || !second.endsWith("?")) errors.push("Câu đào sâu thứ hai phải có đúng một dấu hỏi.");
  if (draft.topic === "than-mat-chuyen-ay" && !draft.sensitive) errors.push("Câu thuộc chủ đề chuyện ấy phải được đánh dấu nhạy cảm.");
  return errors;
}

const EXCEL_HEADERS = [
  "id",
  "chu_de",
  "do_sau",
  "giai_doan",
  "cau_hoi",
  "muc_tieu",
  "dao_sau_1",
  "dao_sau_2",
  "nhay_cam",
  "hanh_dong",
] as const;

function cellText(value: unknown): string {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

function normalizeKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLocaleLowerCase("vi")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function parseTopic(value: string): TopicId | null {
  const normalized = normalizeKey(value);
  return topics.find((topic) => topic.id === value || normalizeKey(topic.name) === normalized || normalizeKey(topic.short) === normalized)?.id ?? null;
}

function parseStages(value: string): StageId[] | null {
  const normalized = normalizeKey(value);
  if (["all", "tat_ca", "tatca"].includes(normalized)) return stages.map((stage) => stage.id);
  const parts = value.split(/[,;|\n]+/).map((part) => part.trim()).filter(Boolean);
  const resolved = parts.map((part) => {
    const key = normalizeKey(part);
    return stages.find((stage) => stage.id === part || normalizeKey(stage.name) === key)?.id;
  });
  return resolved.length && resolved.every(Boolean) ? [...new Set(resolved as StageId[])] : null;
}

function parseSensitive(value: unknown): boolean | null {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value === 1 ? true : value === 0 ? false : null;
  const normalized = normalizeKey(cellText(value));
  if (["true", "yes", "co", "1", "x"].includes(normalized)) return true;
  if (["false", "no", "khong", "0", ""].includes(normalized)) return false;
  return null;
}

type ExcelAction = "them_sua" | "an" | "khoi_phuc";

function parseAction(value: unknown): ExcelAction | null {
  const normalized = normalizeKey(cellText(value));
  if (!normalized || ["them_sua", "themsua", "upsert", "update"].includes(normalized)) return "them_sua";
  if (["an", "hide"].includes(normalized)) return "an";
  if (["khoi_phuc", "khoiphuc", "restore"].includes(normalized)) return "khoi_phuc";
  return null;
}

function QuestionManager({
  activeQuestions,
  patch,
  onPatchChange,
  onBack,
}: {
  activeQuestions: Question[];
  patch: LibraryPatch;
  onPatchChange: (next: LibraryPatch) => void;
  onBack: () => void;
}) {
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState<"all" | TopicId>("all");
  const [showHidden, setShowHidden] = useState(false);
  const [editor, setEditor] = useState<QuestionDraft | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const [importReport, setImportReport] = useState<string[]>([]);
  const [resetArmed, setResetArmed] = useState(false);
  const jsonInput = useRef<HTMLInputElement>(null);
  const excelInput = useRef<HTMLInputElement>(null);

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("vi");
    return activeQuestions.filter((question) => {
      const topicMatches = topicFilter === "all" || question.topic === topicFilter;
      const queryMatches = !query || `${question.prompt} ${question.goal}`.toLocaleLowerCase("vi").includes(query);
      return topicMatches && queryMatches;
    });
  }, [activeQuestions, search, topicFilter]);

  const hiddenQuestions = useMemo(
    () => defaultQuestions.filter((question) => patch.deletedQuestionIds.includes(question.id)),
    [patch.deletedQuestionIds],
  );
  const customCount = patch.questionUpserts.filter((question) => !defaultQuestionIds.has(question.id)).length;
  const editedCount = patch.questionUpserts.filter((question) => defaultQuestionIds.has(question.id)).length;

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2100);
  }

  function saveEditor() {
    if (!editor) return;
    const validationErrors = validateDraft(editor);
    setErrors(validationErrors);
    if (validationErrors.length) return;

    const id = editor.id ?? `custom-${Date.now()}`;
    const question: Question = {
      id,
      kind: "truth",
      topic: editor.topic,
      depth: editor.depth,
      stages: editor.stages,
      prompt: editor.prompt.trim(),
      goal: editor.goal.trim(),
      followUps: [editor.followUpOne.trim(), editor.followUpTwo.trim()],
      sensitive: editor.sensitive,
      custom: editor.custom || !defaultQuestionIds.has(id) ? true : undefined,
    };
    onPatchChange({
      ...patch,
      questionUpserts: [...patch.questionUpserts.filter((item) => item.id !== id), question],
      deletedQuestionIds: patch.deletedQuestionIds.filter((hiddenId) => hiddenId !== id),
    });
    setEditor(null);
    setErrors([]);
    notify(editor.id ? "Đã lưu thay đổi câu hỏi." : "Đã thêm câu hỏi mới.");
  }

  function hideQuestion(id: string) {
    onPatchChange({ ...patch, deletedQuestionIds: [...new Set([...patch.deletedQuestionIds, id])] });
    notify("Đã ẩn câu hỏi khỏi bộ thẻ.");
  }

  function restoreQuestion(id: string) {
    onPatchChange({ ...patch, deletedQuestionIds: patch.deletedQuestionIds.filter((hiddenId) => hiddenId !== id) });
    notify("Đã khôi phục câu hỏi.");
  }

  function undoQuestion(id: string) {
    onPatchChange({
      ...patch,
      questionUpserts: patch.questionUpserts.filter((question) => question.id !== id),
      deletedQuestionIds: patch.deletedQuestionIds.filter((hiddenId) => hiddenId !== id),
    });
    notify("Câu hỏi đã trở về bản mặc định.");
  }

  function deleteCustomQuestion(id: string) {
    onPatchChange({
      ...patch,
      questionUpserts: patch.questionUpserts.filter((question) => question.id !== id),
      deletedQuestionIds: patch.deletedQuestionIds.filter((hiddenId) => hiddenId !== id),
    });
    notify("Đã xóa câu hỏi tự thêm.");
  }

  function exportJson() {
    const payload = {
      app: "trong-long-co-gi",
      exportedAt: new Date().toISOString(),
      patch,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "trong-long-co-gi-cau-hoi-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    notify("Đã xuất bản sao JSON.");
  }

  async function importJson(file: File | undefined) {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const imported: unknown = parsed && typeof parsed === "object" && "patch" in parsed
        ? (parsed as { patch?: unknown }).patch
        : parsed;
      if (!isLibraryPatch(imported)) {
        throw new Error("Sai cấu trúc");
      }
      for (const question of imported.questionUpserts) {
        const draft = questionToDraft(question);
        if (question.kind !== "truth" || !topics.some((topic) => topic.id === question.topic) || validateDraft(draft).length) {
          throw new Error("Có câu hỏi không hợp lệ");
        }
      }
      onPatchChange(imported);
      notify("Đã nhập dữ liệu câu hỏi thành công.");
    } catch {
      notify("Không thể nhập: tệp JSON không đúng định dạng.");
    } finally {
      if (jsonInput.current) jsonInput.current.value = "";
    }
  }

  async function importExcel(file: File | undefined) {
    if (!file) return;
    setImportReport([]);
    try {
      const rows = await readXlsxFile(file, { sheet: "Cap nhat cau hoi" });
      if (!rows.length) throw new Error("Trang 'Cap nhat cau hoi' đang trống.");

      const headers = rows[0].map((value) => normalizeKey(cellText(value)));
      const missingHeaders = EXCEL_HEADERS.filter((header) => !headers.includes(header));
      if (missingHeaders.length) {
        throw new Error(`Thiếu cột: ${missingHeaders.join(", ")}.`);
      }

      const column = Object.fromEntries(EXCEL_HEADERS.map((header) => [header, headers.indexOf(header)])) as Record<(typeof EXCEL_HEADERS)[number], number>;
      const upserts = new Map(patch.questionUpserts.map((question) => [question.id, question]));
      const deleted = new Set(patch.deletedQuestionIds);
      const rowErrors: string[] = [];
      let added = 0;
      let updated = 0;
      let hidden = 0;
      let restored = 0;

      rows.slice(1).forEach((row, rowIndex) => {
        const excelRow = rowIndex + 2;
        const idFromFile = cellText(row[column.id]);
        const action = parseAction(row[column.hanh_dong]);
        const hasAnyValue = row.some((value) => cellText(value) !== "");
        if (!hasAnyValue) return;
        if (!action) {
          rowErrors.push(`Dòng ${excelRow}: hành động không hợp lệ.`);
          return;
        }

        if (action === "an" || action === "khoi_phuc") {
          if (!idFromFile || !defaultQuestions.some((question) => question.id === idFromFile) && !upserts.has(idFromFile)) {
            rowErrors.push(`Dòng ${excelRow}: cần ID câu hỏi đang tồn tại để ${action === "an" ? "ẩn" : "khôi phục"}.`);
            return;
          }
          if (action === "an") {
            deleted.add(idFromFile);
            hidden += 1;
          } else {
            deleted.delete(idFromFile);
            restored += 1;
          }
          return;
        }

        const topic = parseTopic(cellText(row[column.chu_de]));
        const depth = Number(row[column.do_sau]);
        const availableStages = parseStages(cellText(row[column.giai_doan]));
        const sensitive = parseSensitive(row[column.nhay_cam]);
        const id = idFromFile || `custom-excel-${Date.now()}-${excelRow}`;
        const draft: QuestionDraft = {
          id,
          topic: topic ?? "cam-xuc-ban-than",
          depth: ([1, 2, 3, 4].includes(depth) ? depth : 2) as Depth,
          stages: availableStages ?? [],
          prompt: cellText(row[column.cau_hoi]),
          goal: cellText(row[column.muc_tieu]),
          followUpOne: cellText(row[column.dao_sau_1]),
          followUpTwo: cellText(row[column.dao_sau_2]),
          sensitive: sensitive ?? false,
          custom: !defaultQuestionIds.has(id),
        };
        const validationErrors = validateDraft(draft);
        if (!topic) validationErrors.unshift("chủ đề không hợp lệ");
        if (![1, 2, 3, 4].includes(depth)) validationErrors.unshift("độ sâu phải từ 1 đến 4");
        if (!availableStages) validationErrors.unshift("giai đoạn không hợp lệ");
        if (sensitive === null) validationErrors.unshift("nhạy cảm phải là TRUE hoặc FALSE");
        if (validationErrors.length) {
          rowErrors.push(`Dòng ${excelRow}: ${validationErrors.join(" ")}`);
          return;
        }

        const question: Question = {
          id,
          kind: "truth",
          topic: draft.topic,
          depth: draft.depth,
          stages: draft.stages,
          prompt: draft.prompt,
          goal: draft.goal,
          followUps: [draft.followUpOne, draft.followUpTwo],
          sensitive: draft.sensitive,
          custom: draft.custom ? true : undefined,
        };
        const alreadyExists = defaultQuestionIds.has(id) || upserts.has(id);
        upserts.set(id, question);
        deleted.delete(id);
        if (alreadyExists) updated += 1;
        else added += 1;
      });

      if (rowErrors.length) {
        setImportReport([`Chưa nhập vì có ${rowErrors.length} dòng lỗi:`, ...rowErrors.slice(0, 8), rowErrors.length > 8 ? `… và ${rowErrors.length - 8} lỗi khác.` : ""].filter(Boolean));
        return;
      }

      onPatchChange({ version: 1, questionUpserts: [...upserts.values()], deletedQuestionIds: [...deleted] });
      setImportReport([`Đã xử lý ${added + updated + hidden + restored} dòng: thêm ${added}, sửa ${updated}, ẩn ${hidden}, khôi phục ${restored}.`]);
      notify("Đã cập nhật câu hỏi từ Excel.");
    } catch (error) {
      setImportReport([error instanceof Error ? error.message : "Không thể đọc tệp Excel."]);
    } finally {
      if (excelInput.current) excelInput.current.value = "";
    }
  }

  function resetLibrary() {
    if (!resetArmed) {
      setResetArmed(true);
      window.setTimeout(() => setResetArmed(false), 3500);
      return;
    }
    onPatchChange(EMPTY_PATCH);
    setResetArmed(false);
    notify("Đã khôi phục toàn bộ câu hỏi mặc định.");
  }

  return (
    <main className="app-shell manager-view">
      <header className="manager-header">
        <button className="icon-button" onClick={onBack} aria-label="Quay lại">←</button>
        <div><p>THƯ VIỆN CÂU HỎI</p><h1>Quản lý & biên tập</h1></div>
        <button className="add-question-button" onClick={() => { setEditor(blankDraft()); setErrors([]); }}>+ Thêm câu</button>
      </header>

      <section className="manager-summary">
        <article><b>{activeQuestions.length}</b><span>đang dùng</span></article>
        <article><b>{customCount}</b><span>tự thêm</span></article>
        <article><b>{editedCount}</b><span>đã sửa</span></article>
        <article><b>{hiddenQuestions.length}</b><span>đã ẩn</span></article>
      </section>

      <section className="manager-tools">
        <label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tìm theo câu hỏi hoặc mục tiêu..." /></label>
        <select aria-label="Lọc theo chủ đề" value={topicFilter} onChange={(event) => setTopicFilter(event.target.value as "all" | TopicId)}>
          <option value="all">Tất cả chủ đề</option>
          {topics.map((topic) => <option value={topic.id} key={topic.id}>{topic.name}</option>)}
        </select>
        <div className="manager-tool-buttons">
          <button onClick={exportJson}>↓ Xuất JSON</button>
          <button onClick={() => jsonInput.current?.click()}>↑ Nhập JSON</button>
          <input ref={jsonInput} type="file" accept="application/json,.json" onChange={(event) => importJson(event.target.files?.[0])} hidden />
          <a href="./mau-cap-nhat-270-cau-hoi.xlsx" download>↓ Tải mẫu Excel</a>
          <button onClick={() => excelInput.current?.click()}>↑ Nhập Excel</button>
          <input ref={excelInput} type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={(event) => importExcel(event.target.files?.[0])} hidden />
          <button className={resetArmed ? "danger armed" : "danger"} onClick={resetLibrary}>{resetArmed ? "Bấm lại để xác nhận" : "Khôi phục mặc định"}</button>
        </div>
        {!!importReport.length && <div className={`import-report ${importReport[0]?.startsWith("Đã xử lý") ? "success" : "error"}`}>{importReport.map((line) => <p key={line}>{line}</p>)}</div>}
      </section>

      <section className="manager-list-section">
        <div className="manager-list-title"><div><p>DANH SÁCH ĐANG HOẠT ĐỘNG</p><h2>{filteredQuestions.length} câu phù hợp bộ lọc</h2></div><button onClick={() => setShowHidden(!showHidden)}>Câu đã ẩn ({hiddenQuestions.length}) {showHidden ? "▴" : "▾"}</button></div>

        {showHidden && (
          <div className="hidden-question-list">
            {hiddenQuestions.length ? hiddenQuestions.map((question) => (
              <article key={question.id}><span>{topicFor(question.topic).icon}</span><p>{question.prompt}</p><button onClick={() => restoreQuestion(question.id)}>Khôi phục</button></article>
            )) : <p className="empty-list">Chưa có câu hỏi nào bị ẩn.</p>}
          </div>
        )}

        <div className="question-list">
          {filteredQuestions.map((question) => {
            const topic = topicFor(question.topic);
            const isDefault = defaultQuestionIds.has(question.id);
            const isEdited = patch.questionUpserts.some((item) => item.id === question.id) && isDefault;
            return (
              <article className="question-row" key={question.id} style={{ "--accent": topic.color } as React.CSSProperties}>
                <div className="question-row-top"><span>{topic.icon} {topic.short}</span><div><b>Mức {question.depth}</b>{question.sensitive && <b>Nhạy cảm</b>}{question.custom && <b>Tự thêm</b>}{isEdited && <b>Đã sửa</b>}</div></div>
                <h3>{question.prompt}</h3>
                <p><strong>Mục tiêu:</strong> {question.goal}</p>
                <div className="question-row-actions">
                  <button onClick={() => { setEditor(questionToDraft(question)); setErrors([]); }}>Sửa</button>
                  {isEdited && <button onClick={() => undoQuestion(question.id)}>Hoàn tác</button>}
                  {isDefault ? <button onClick={() => hideQuestion(question.id)}>Ẩn</button> : <button className="danger-text" onClick={() => deleteCustomQuestion(question.id)}>Xóa</button>}
                </div>
              </article>
            );
          })}
          {!filteredQuestions.length && <p className="empty-list">Không có câu hỏi phù hợp bộ lọc hiện tại.</p>}
        </div>
      </section>

      <footer className="manager-note"><strong>Dữ liệu được lưu trên thiết bị này.</strong><span>Thêm hoặc sửa từng câu ngay trong ứng dụng; dùng Excel để cập nhật hàng loạt; xuất JSON để sao lưu toàn bộ tùy chỉnh.</span></footer>

      {editor && (
        <div className="modal-layer editor-layer" role="dialog" aria-modal="true" aria-label="Biên tập câu hỏi">
          <section className="question-editor">
            <header><div><p>{editor.id ? "CHỈNH SỬA CÂU HỎI" : "THÊM CÂU HỎI MỚI"}</p><h2>Một câu, một điều cần hiểu</h2></div><button className="modal-close" onClick={() => setEditor(null)} aria-label="Đóng">×</button></header>
            <div className="editor-grid">
              <label><span>CHỦ ĐỀ</span><select value={editor.topic} onChange={(event) => { const nextTopic = event.target.value as TopicId; setEditor({ ...editor, topic: nextTopic, sensitive: nextTopic === "than-mat-chuyen-ay" ? true : editor.sensitive }); }}>{topics.map((topic) => <option value={topic.id} key={topic.id}>{topic.name}</option>)}</select></label>
              <label><span>ĐỘ SÂU</span><select value={editor.depth} onChange={(event) => setEditor({ ...editor, depth: Number(event.target.value) as Depth })}>{depthOptions.map((depth) => <option value={depth.id} key={depth.id}>Mức {depth.id} · {depth.name}</option>)}</select></label>
            </div>
            <label className="editor-field"><span>CÂU HỎI CHÍNH</span><textarea value={editor.prompt} maxLength={180} onChange={(event) => setEditor({ ...editor, prompt: event.target.value })} placeholder="Chỉ hỏi một vấn đề và kết thúc bằng dấu hỏi?" /><small>{editor.prompt.length}/180</small></label>
            <label className="editor-field"><span>MỤC TIÊU CẢM XÚC</span><input value={editor.goal} onChange={(event) => setEditor({ ...editor, goal: event.target.value })} placeholder="Ví dụ: Nói nhu cầu thay vì trách móc" /></label>
            <label className="editor-field"><span>CÂU ĐÀO SÂU 1 · HIỂU NGUYÊN NHÂN</span><input value={editor.followUpOne} onChange={(event) => setEditor({ ...editor, followUpOne: event.target.value })} placeholder="Điều gì khiến bạn cảm thấy như vậy?" /></label>
            <label className="editor-field"><span>CÂU ĐÀO SÂU 2 · CHUYỂN THÀNH HÀNH ĐỘNG</span><input value={editor.followUpTwo} onChange={(event) => setEditor({ ...editor, followUpTwo: event.target.value })} placeholder="Hai người có thể thay đổi điều gì cụ thể?" /></label>
            <fieldset className="stage-picker"><legend>GIAI ĐOẠN PHÙ HỢP</legend>{stages.map((stage) => <label key={stage.id}><input type="checkbox" checked={editor.stages.includes(stage.id)} onChange={() => setEditor({ ...editor, stages: editor.stages.includes(stage.id) ? editor.stages.filter((id) => id !== stage.id) : [...editor.stages, stage.id] })} /><span>{stage.icon} {stage.name}</span></label>)}</fieldset>
            <label className="editor-sensitive"><input type="checkbox" checked={editor.sensitive} onChange={(event) => setEditor({ ...editor, sensitive: event.target.checked })} /><span><strong>Đây là câu hỏi nhạy cảm</strong><small>Người chơi có thể bỏ qua mà không bị phạt.</small></span></label>
            {!!errors.length && <div className="editor-errors"><strong>Chưa thể lưu:</strong><ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul></div>}
            <div className="editor-actions"><button className="secondary-action" onClick={() => setEditor(null)}>Hủy</button><button className="primary-action" onClick={saveEditor}>Lưu câu hỏi</button></div>
          </section>
        </div>
      )}
      {notice && <div className="toast">{notice}</div>}
    </main>
  );
}
