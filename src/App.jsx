import React, { useEffect, useMemo, useState } from 'react';
import ProgressHeader from './components/ProgressHeader';
import { CTA_URL, FREE_COIN_AMOUNT, quizContent } from './data/quizContent';
import { track } from './utils/analytics';

const branchFromAge = (age) => {
  if (['18-24', '25-35'].includes(age)) return 'young';
  if (['36-55', '55+'].includes(age)) return 'mature';
  return null;
};

const isPositiveScale = (value) => ['strongly-agree', 'agree'].includes(value);

const buildSteps = (answers) => {
  const steps = [{ id: 'age', type: 'hero-question', question: quizContent.ageQuestion }];

  const branchKey = branchFromAge(answers.age);
  if (!branchKey) return steps;

  const branch = quizContent.branches[branchKey];
  steps.push({ id: `${branchKey}-looking`, type: 'question', question: branch.looking });
  steps.push({ id: `${branchKey}-scale`, type: 'scale', question: quizContent.scaleQuestion });

  if (isPositiveScale(answers[`${branchKey}-scale`])) {
    branch.extras.forEach((question, idx) => {
      steps.push({ id: `${branchKey}-extra-${idx + 1}`, type: 'question', question });
    });
  }

  branch.post.forEach((question, idx) => {
    steps.push({ id: `${branchKey}-post-${idx + 1}-${question.id}`, type: 'question', question });
  });

  steps.push({ id: 'final', type: 'final', branchKey });
  return steps;
};

export default function App() {
  const [answers, setAnswers] = useState({});
  const [currentId, setCurrentId] = useState('age');
  const [isAdvancing, setIsAdvancing] = useState(false);

  const steps = useMemo(() => buildSteps(answers), [answers]);
  const currentIndex = Math.max(0, steps.findIndex((step) => step.id === currentId));
  const currentStep = steps[currentIndex] || steps[0];

  useEffect(() => {
    if (!steps.find((step) => step.id === currentId)) {
      setCurrentId(steps[steps.length - 1].id);
    }
  }, [steps, currentId]);

  useEffect(() => {
    track('quiz_loaded');
  }, []);

  const goToIndex = (index) => {
    const clamped = Math.min(Math.max(index, 0), steps.length - 1);
    setCurrentId(steps[clamped].id);
  };

  const goBack = () => {
    if (isAdvancing) return;
    if (currentIndex === 0) return;
    goToIndex(currentIndex - 1);
  };

  const handleAnswer = (value) => {
    if (isAdvancing) return;
    const stepId = currentStep.id;
    const updatedAnswers = { ...answers, [stepId]: value };

    setIsAdvancing(true);
    setAnswers(updatedAnswers);
    track('answered', { stepId, value });

    setTimeout(() => {
      const nextSteps = buildSteps(updatedAnswers);
      const idx = nextSteps.findIndex((step) => step.id === stepId);
      const nextId = nextSteps[idx + 1]?.id || 'final';
      setCurrentId(nextId);
      setIsAdvancing(false);
    }, 220);
  };

  const progress = steps.length > 1 ? (currentIndex / (steps.length - 1)) * 100 : 0;
  const stepLabel = `${currentIndex + 1} / ${steps.length}`;

  const activeBranch = branchFromAge(answers.age);
  const feelKey = activeBranch ? `${activeBranch}-post-1-feel-right-today` : 'feel-right-today';
  const finalChoice = answers[feelKey];
  const finalContent = quizContent.finalScreens[finalChoice] || quizContent.finalScreens.default;

  const renderAnswerCards = (question, variant = 'default') => (
    <div className={`options-stack ${variant === 'scale' ? 'scale-stack' : ''}`} role="list">
      {question.options.map((option) => {
        const isSelected = answers[currentStep.id] === option.value;
        return (
          <button
            key={option.value}
            type="button"
            className={`answer-card ${isSelected ? 'selected' : ''}`}
            onClick={() => handleAnswer(option.value)}
            disabled={isAdvancing}
            aria-pressed={isSelected}
            role="listitem"
          >
            <div className="answer-main">
              <span className="answer-label">{option.label}</span>
              <span className="answer-marker" aria-hidden>✓</span>
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderHeroQuestion = (question) => (
    <section key={currentStep.id} className="screen-section hero-screen card-animate">
      <div className="hero-stack">
        <div className="hero-portrait" aria-hidden style={{ backgroundImage: `url(${quizContent.heroImage})` }}>
          <div className="portrait-glow" />
        </div>
        <div className="hero-copy">
          <h1 className="headline center-text">{question.headline}</h1>
          <p className="body-copy center-text hero-sub">
            {question.subheadline}
            {' '}
            <span role="img" aria-hidden>💬</span>
            {' '}
            <span role="img" aria-hidden>🙂</span>
          </p>
        </div>
      </div>
      <div className="question-block">
        <p className="eyebrow subtle age-label">Elige tu rango de edad</p>
        {renderAnswerCards(question)}
      </div>
    </section>
  );

  const renderQuestion = (question, variant = 'default') => (
    <section key={currentStep.id} className="screen-section card-animate">
      <h2 className="question-title">{question.prompt}</h2>
      {question.helper && <p className="body-copy subtle">{question.helper}</p>}
      {renderAnswerCards(question, variant)}
      {question.supporting && <p className="microcopy">{question.supporting}</p>}
    </section>
  );

  const renderFinal = () => {
    const reassurance = finalContent.reassurance || 'Empieza con tus monedas gratis. Sin presión.';
    const emphasizedBody = finalContent.sub.replace('40 monedas gratis', '<span class=\"highlight\">40 monedas gratis</span>');
    const proofLine = activeBranch === 'mature'
      ? '37 mujeres están en línea ahora para conversaciones privadas y personales.'
      : '37 mujeres que buscan el mismo tipo de chat están en línea ahora mismo.';
    const avatars = [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=240&h=240&crop=faces',
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&h=240&crop=faces',
      'https://images.pexels.com/photos/31566377/pexels-photo-31566377.jpeg?auto=compress&cs=tinysrgb&w=240&h=240&fit=crop'
    ];

    return (
      <section key="final" className="screen-section final-screen card-animate">
        <div className="coin-pill" aria-hidden>
          {FREE_COIN_AMOUNT} MONEDAS GRATIS LISTAS
        </div>
        <div className="avatar-row" aria-hidden>
          {avatars.map((src, idx) => (
            <span
              key={src}
              className="avatar-circle"
              style={{ backgroundImage: `url(${src})`, zIndex: 3 - idx }}
            />
          ))}
          <span className="live-dot">●</span>
        </div>
        <p className="proof-line">{proofLine}</p>
        <div className="final-visual" aria-hidden>
          <div className="final-glow" />
          <div
            className="final-image"
            style={{
              backgroundImage: `radial-gradient(circle at 60% 40%, rgba(244, 107, 138, 0.12), transparent 62%), url(${finalContent.image || quizContent.finalScreens.default.image})`
            }}
          />
        </div>
        <h2 className="final-headline">{finalContent.headline}</h2>
        <p
          className="body-copy final-body"
          dangerouslySetInnerHTML={{ __html: emphasizedBody }}
        />
        <a
          className="primary-btn cta-link"
          href={CTA_URL}
          target="_blank"
          rel="noreferrer"
          onClick={() => track('final_cta_clicked', { choice: finalChoice })}
        >
          {finalContent.cta}
        </a>
        <p className="reassure final-reassure">{reassurance}</p>
      </section>
    );
  };

  const renderStep = () => {
    if (currentStep.type === 'hero-question') return renderHeroQuestion(currentStep.question);
    if (currentStep.type === 'final') return renderFinal();
    if (currentStep.type === 'scale') return renderQuestion(currentStep.question, 'scale');
    return renderQuestion(currentStep.question);
  };

  return (
    <div className="mobile-shell">
      <div className="device-frame">
        <header className="topbar" aria-label="Navegación del quiz">
          <button
            type="button"
            className="icon-btn"
            onClick={goBack}
            disabled={currentIndex === 0}
            aria-label="Volver"
          >
            ‹
          </button>
          <div className="brand-lockup" aria-label="Aveola">
            <span className="brand-glyph" aria-hidden />
            <span className="brand-name">Aveola Live</span>
          </div>
          <div className="step-counter" aria-label={`Paso ${currentIndex + 1} de ${steps.length}`}>
            {stepLabel}
          </div>
        </header>

        <ProgressHeader progress={progress} />

        <main className="screen" aria-live="polite">
          {renderStep()}
        </main>

        <div className="footer-bar">
          <div className="footer-copy">
            <span className="footer-dot" aria-hidden />
            <span>Suave, premium y sin presión. Monedas gratis en el paso final.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
