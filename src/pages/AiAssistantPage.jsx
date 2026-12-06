import { useEffect, useState } from 'react'
import { BookOpen, CheckCircle2, Cpu, Lightbulb, Sparkles, WandSparkles, XCircle } from 'lucide-react'
import AiAssistant from '../components/AiAssistant'
import { aiApi, courseApi } from '../services/api'
import { getApiError } from '../hooks/useToast'

export default function AiAssistantPage() {
  const [courses, setCourses] = useState([])
  const [courseId, setCourseId] = useState('')
  const [notes, setNotes] = useState('')
  const [selectedModel, setSelectedModel] = useState('')
  const [aiStatus, setAiStatus] = useState(null)

  const [topic, setTopic] = useState('')
  const [difficulty, setDifficulty] = useState('medium')
  const [practice, setPractice] = useState(null)
  const [answers, setAnswers] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    courseApi
      .list()
      .then(({ data }) => setCourses(data.courses || []))
      .catch(() => {})
    aiApi
      .status()
      .then(({ data }) => {
        setAiStatus(data)
        if (data?.default_model) setSelectedModel(data.default_model)
      })
      .catch(() => {})
  }, [])

  const generate = async (event) => {
    event.preventDefault()
    if (!topic.trim()) return
    setLoading(true)
    setError('')
    setAnswers({})
    try {
      const { data } = await aiApi.practice({
        topic,
        difficulty,
        count: 3,
        course_id: courseId || undefined,
        context: notes || undefined,
        model: selectedModel || undefined,
      })
      setPractice(data)
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setLoading(false)
    }
  }

  const pickOption = (qIndex, option) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: option }))
  }

  const answeredCount = practice ? Object.keys(answers).length : 0
  const correctCount = practice
    ? practice.questions.filter((q, idx) => answers[idx] === q.answer).length
    : 0

  return (
    <div className="page-stack assistant-page">
      <section className="page-heading-row">
        <div>
          <span className="eyebrow eyebrow-accent">
            <Sparkles size={15} /> Gemini AI Learning Copilot
          </span>
          <h2>AI study assistant</h2>
          <p>
            Attach a course for grounded explanations, chat across follow-ups, and test yourself with interactive
            practice questions.
          </p>
        </div>
        <div className="catalog-stat">
          <span>
            <Cpu size={18} />
          </span>
          <div>
            <strong>{aiStatus?.provider === 'gemini' ? 'Gemini Live' : 'Mock Mode'}</strong>
            <small>{selectedModel || aiStatus?.model || 'Connecting…'}</small>
          </div>
        </div>
      </section>

      <section className="panel assistant-context-bar">
        <label className="field">
          <span>Course context (optional)</span>
          <select value={courseId} onChange={(event) => setCourseId(event.target.value)}>
            <option value="">General study (no course attached)</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title} · {course.level}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Extra study notes / focus</span>
          <input
            className="plain-input"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="e.g. Preparing for React hooks quiz or SQLAlchemy joins"
          />
        </label>
      </section>

      <section className="assistant-layout">
        <div className="panel embedded-ai-panel">
          <AiAssistant
            embedded
            courseId={courseId || null}
            contextText={notes}
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
          />
        </div>

        <aside className="panel practice-panel">
          <div className="assistant-side-icon">
            <WandSparkles size={19} />
          </div>
          <span className="eyebrow">Interactive practice generator</span>
          <h3>Turn a topic into a quick check-in</h3>
          <p>Generate multiple-choice prompts with instant feedback and explanations.</p>

          <form onSubmit={generate} className="form-stack">
            <label className="field">
              <span>What are you studying?</span>
              <input
                className="plain-input"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="e.g. Python list comprehensions"
              />
            </label>

            <label className="field">
              <span>Difficulty</span>
              <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                <option value="easy">Easy — Foundations</option>
                <option value="medium">Medium — Applied</option>
                <option value="hard">Hard — Deep check</option>
              </select>
            </label>

            <button className="button button-primary button-full" disabled={loading}>
              {loading ? (
                'Generating with Gemini…'
              ) : (
                <>
                  Generate practice <Lightbulb size={16} />
                </>
              )}
            </button>
          </form>

          {error && <div className="form-error">{error}</div>}

          {practice && (
            <div className="practice-result">
              <div className="practice-result-head">
                <strong>{practice.topic}</strong>
                <span className="tag tag-violet">
                  {answeredCount}/{practice.questions.length} answered · {correctCount} correct
                </span>
              </div>

              {practice.questions.map((question, index) => {
                const picked = answers[index]
                const isCorrect = picked === question.answer
                return (
                  <div className="practice-question" key={index}>
                    <strong>
                      {index + 1}. {question.question}
                    </strong>
                    <div className="practice-options">
                      {(question.options || []).map((option) => {
                        const selected = picked === option
                        const rightOption = picked && option === question.answer
                        const wrongPicked = selected && !isCorrect
                        return (
                          <button
                            key={option}
                            type="button"
                            className={`practice-option ${selected ? 'selected' : ''} ${
                              rightOption ? 'is-correct' : ''
                            } ${wrongPicked ? 'is-wrong' : ''}`}
                            onClick={() => pickOption(index, option)}
                          >
                            <span>{option}</span>
                            {rightOption && <CheckCircle2 size={14} />}
                            {wrongPicked && <XCircle size={14} />}
                          </button>
                        )
                      })}
                    </div>
                    {picked && (
                      <div className={`practice-feedback ${isCorrect ? 'good' : 'bad'}`}>
                        <strong>{isCorrect ? 'Correct!' : `Answer: ${question.answer}`}</strong>
                        {question.explanation && <small>{question.explanation}</small>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          <div className="assistant-note">
            <BookOpen size={15} />
            <span>
              {aiStatus?.provider === 'gemini'
                ? `Connected to Google Gemini (${selectedModel || aiStatus.model}) via Flask API.`
                : 'Running in local mock mode. Set AI_PROVIDER=gemini and AI_API_KEY in .env to enable Gemini.'}
            </span>
          </div>
        </aside>
      </section>
    </div>
  )
}
