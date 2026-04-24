import { useMemo, useState } from 'react';

const NOTION_RETURN_URL = import.meta.env.VITE_NOTION_RETURN_URL || 'https://www.notion.so/9-000-13-3-349689adcb4780639d76fefc749a2f8a?source=copy_link';

const questions = [
  {
    id: 1,
    text: '連絡が来ないと、不安や焦りで頭がいっぱいになる',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. ほとんどない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
  {
    id: 2,
    text: '相手の機嫌や態度で、自分の気分が大きく左右される',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. あまりない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
  {
    id: 3,
    text: 'ダメだと分かっている相手でも、関係を終わらせるのが怖い',
    answers: [
      { label: 'A. とても感じる', score: 3 },
      { label: 'B. 少し感じる', score: 2 },
      { label: 'C. あまり感じない', score: 1 },
      { label: 'D. 全く感じない', score: 0 },
    ],
  },
  {
    id: 4,
    text: '「私は選ばれにくい」とどこかで感じてしまう',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. あまりない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
  {
    id: 5,
    text: '本当は嫌なことでも、相手に合わせてしまう',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. あまりない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
  {
    id: 6,
    text: '相手に好かれるために、自分を変えてしまうことがある',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. あまりない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
  {
    id: 7,
    text: '過去の恋愛や相手を、何度も思い出してしまう',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. あまりない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
  {
    id: 8,
    text: 'たまに優しくされると、それだけで期待してしまう',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. あまりない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
  {
    id: 9,
    text: '恋愛だけでなく、人間関係やお金でも同じ悩みを繰り返している気がする',
    answers: [
      { label: 'A. 強く感じる', score: 3 },
      { label: 'B. なんとなく感じる', score: 2 },
      { label: 'C. あまり感じない', score: 1 },
      { label: 'D. 全く感じない', score: 0 },
    ],
  },
  {
    id: 10,
    text: '「このままじゃダメ」と感じているのに、なかなか行動に移せない',
    answers: [
      { label: 'A. よくある', score: 3 },
      { label: 'B. たまにある', score: 2 },
      { label: 'C. あまりない', score: 1 },
      { label: 'D. 全くない', score: 0 },
    ],
  },
];

const typeMap = [
  { key: 'heart', questionIds: [1, 2, 4, 8] },
  { key: 'loop', questionIds: [3, 7, 8, 9] },
  { key: 'selfdeny', questionIds: [4, 5, 6, 10] },
  { key: 'awakening', questionIds: [9, 10] },
];

const results = {
  heart: {
    title: '愛の欠乏タイプ',
    subtitle: 'ハートチャクラの滞り',
    lead: '「愛されていない」のではなく、“愛を受け取れない状態”にいる可能性があります。',
    message:
      'あなたは「愛されたい」という想いがとても強い分、その裏側で“失うことへの不安”を強く抱えやすいタイプです。\n\n愛されるほど安心するのではなく、愛されるほど失う怖さが強くなる。この構造に気づけた時、あなたは“求める愛”から“受け取る愛”へ変わる準備が整います。',
  },
  loop: {
    title: '執着ループタイプ',
    subtitle: '第2・第7チャクラの歪み',
    lead: '「人に執着している」のではなく、“終わらなかった感情”に縛られている状態です。',
    message:
      '「もうやめた方がいい」と分かっているのに離れられないとき、原因は相手そのものではなく、心の中で未完了の感情が残っている可能性があります。\n\n同じような相手や苦しさを繰り返すのは、あなたが弱いからではなく、完了できていない感情パターンがあるからかもしれません。',
  },
  selfdeny: {
    title: '自己否定タイプ',
    subtitle: '第3チャクラの低下',
    lead: '「愛されるために頑張っている」のではなく、“頑張らないと愛されない”と思い込んでいる状態です。',
    message:
      '本当は違うと思っても言えない、嫌われたくなくて本音を飲み込む。そんな状態が続くと、愛されるためというより“嫌われないための防衛”が強くなります。\n\nあなたに価値がないのではなく、そのままの自分で愛される感覚が弱っているだけです。',
  },
  awakening: {
    title: '魂覚醒前タイプ',
    subtitle: '第8〜第13チャクラの開きかけ',
    lead: 'もう変わる準備はできています。でも“やり方”が変わらない限り、現実は変わりにくい状態です。',
    message:
      '同じ恋を繰り返したくないと気づいているのに、どう変わればいいか分からない。これは壊れているのではなく、切り替わり直前のサインです。\n\n今の段階で必要なのは気づきだけでなく、行動と構造を変えること。次のステップへ進む準備はすでに整っています。',
  },
};

function getResult(answers) {
  const scores = {
    heart: 0,
    loop: 0,
    selfdeny: 0,
    awakening: 0,
  };

  answers.forEach((answer, index) => {
    const questionId = index + 1;
    typeMap.forEach((type) => {
      if (type.questionIds.includes(questionId)) {
        scores[type.key] += answer;
      }
    });
  });

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const selectedResult = useMemo(() => {
    if (answers.length === 0) {
      return null;
    }

    const key = getResult(answers);
    return results[key];
  }, [answers]);

  const progress = showResult ? 100 : Math.round((current / questions.length) * 100);

  const handleAnswer = (score) => {
    const nextAnswers = [...answers, score];
    setAnswers(nextAnswers);
    if (current + 1 >= questions.length) {
      setShowResult(true);
    } else {
      setCurrent(current + 1);
    }
  };

  const reset = () => {
    setStarted(false);
    setCurrent(0);
    setAnswers([]);
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">13 CHAKRA LOVE DIAGNOSIS</p>
        <h1>
          9,000件が証明
          <br />
          繰り返す恋を終わらせる
          <br />
          13チャクラ診断と3ステップ
        </h1>
        <p className="lead">
          分かっているのに変われない恋には、意志の弱さではなく理由があります。
          あなたの中で止まっているエネルギーと、繰り返しを生む原因を見つけましょう。
        </p>
      </section>

      <section className="card" aria-live="polite">
        {!started ? (
          <div className="center-stack">
            <div className="intro-box">
              <h2>あなたの恋愛パターンを診断します</h2>
              <p>10問の質問に直感で答えるだけで、今のあなたに近いタイプが分かります。</p>
              <p>診断後はNotion本文に戻って、タイプ別の詳しい解説と3ステップを確認してください。</p>
            </div>

            <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
              診断をスタートする
            </button>
          </div>
        ) : (
          <>
            <div className="progress-wrap" aria-label="進捗">
              <div className="progress" style={{ width: `${progress}%` }} />
            </div>

            {!showResult ? (
              <div>
                <p className="question-no">
                  Question {current + 1} / {questions.length}
                </p>
                <h2 className="question-title">{questions[current].text}</h2>
                <div className="answer-list">
                  {questions[current].answers.map((answer) => (
                    <button
                      type="button"
                      key={answer.label}
                      onClick={() => handleAnswer(answer.score)}
                      className="answer-btn"
                    >
                      {answer.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              selectedResult && (
                <div className="result">
                  <p className="result-label">YOUR RESULT</p>
                  <h2>{selectedResult.title}</h2>
                  <p className="result-subtitle">{selectedResult.subtitle}</p>
                  <p className="result-lead">{selectedResult.lead}</p>
                  <p className="result-message">{selectedResult.message}</p>

                  <div className="notice-box">
                    <h3>このタイプの詳しい解説へ</h3>
                    <p>
                      診断結果を確認したら、Notion本文へ戻ってください。タイプ別の詳しい原因と、繰り返す恋を終わらせる3ステップを続けて読めます。
                    </p>
                  </div>

                  <div className="actions">
                    <a href={NOTION_RETURN_URL} className="btn btn-accent">
                      Notion本文に戻って3ステップを読む
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={reset}>
                      もう一度診断する
                    </button>
                  </div>
                </div>
              )
            )}
          </>
        )}
      </section>

      <p className="disclaimer">※この診断は自己理解のための簡易チェックです。医療的な診断ではありません。</p>
    </main>
  );
}
