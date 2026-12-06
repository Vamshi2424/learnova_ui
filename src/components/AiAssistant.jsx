import { useEffect, useRef, useState } from 'react'
import { Bot, ChevronDown, MessageCircle, RotateCcw, Send, Sparkles, UserRound } from 'lucide-react'
import { aiApi } from '../services/api'
import { getApiError } from '../hooks/useToast'

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="ai-inline-code">
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
}

function FormattedAnswer({ text }) {
  const blocks = String(text || '').split(/(```[\s\S]*?```)/g)
  return (
    <div className="ai-rich-text">
      {blocks.map((block, index) => {
        if (block.startsWith('```') && block.endsWith('```')) {
          const lines = block.slice(3, -3).split('\n')
          const lang = lines[0]?.trim() && !lines[0].includes(' ') ? lines.shift() : ''
          const code = lines.join('\n').trim()
          return (
            <pre key={index} className="ai-code-block" data-lang={lang || undefined}>
              <code>{code}</code>
            </pre>
          )
        }
        const paragraphs = block.trim().split(/\n{2,}/)
        return paragraphs.map((paragraph, pIndex) => {
          const lines = paragraph.split('\n').filter((line) => line.trim() !== '')
          if (!lines.length) return null
          const isList = lines.every((line) => /^[-*•]\s+/.test(line.trim()))
          if (isList) {
            return (
              <ul key={`${index}-${pIndex}`} className="ai-list">
                {lines.map((line, lIndex) => (
                  <li key={lIndex}>{renderInline(line.trim().replace(/^[-*•]\s+/, ''))}</li>
                ))}
              </ul>
            )
          }
          return (
            <p key={`${index}-${pIndex}`}>
              {lines.map((line, lIndex) => (
                <span key={lIndex}>
                  {renderInline(line)}
                  {lIndex < lines.length - 1 && <br />}
                </span>
              ))}
            </p>
          )
        })
      })}
    </div>
  )
}

const STARTER_PROMPTS = [
  'Explain this topic in simple terms',
  'Give me a 25-minute study plan',
  'Show a small coding example',
]

export default function AiAssistant({
  embedded = false,
  courseId = null,
  contextText = '',
  selectedModel: controlledModel = '',
  onModelChange,
  title = 'Learnova AI',
  subtitle = 'Study assistant',
}) {
  const initialGreeting = {
    from: 'ai',
    text: 'Hi! I’m your Gemini-powered study copilot. Ask me to explain a concept, summarize a lesson, or map out your next study block.',
    suggestions: STARTER_PROMPTS,
  }

  const [messages, setMessages] = useState([initialGreeting])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [open, setOpen] = useState(embedded)
  const [status, setStatus] = useState(null)
  const [localModel, setLocalModel] = useState('')
  const endRef = useRef(null)

  const activeModel = controlledModel || localModel || status?.model || ''

  useEffect(() => {
    aiApi
      .status()
      .then(({ data }) => {
        setStatus(data)
        if (!controlledModel && !localModel && data?.default_model) {
          setLocalModel(data.default_model)
        }
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, sending])

  const sendQuestion = async (rawText) => {
    const text = (rawText ?? input).trim()
    if (!text || sending) return
    const nextHistory = [...messages, { from: 'user', text }]
    setMessages(nextHistory)
    if (rawText === undefined) setInput('')
    setSending(true)
    try {
      const { data } = await aiApi.ask({
        message: text,
        course_id: courseId || undefined,
        context: contextText || undefined,
        history: messages.slice(-8),
        model: activeModel || undefined,
      })
      setMessages((items) => [
        ...items,
        {
          from: 'ai',
          text: data.answer,
          suggestions: data.suggestions || [],
          provider: data.provider,
          model: data.model,
        },
      ])
    } catch (error) {
      setMessages((items) => [
        ...items,
        { from: 'ai', text: getApiError(error, 'I could not reach the study assistant right now.') },
      ])
    } finally {
      setSending(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendQuestion()
  }

  const handleModelSelect = (value) => {
    setLocalModel(value)
    if (onModelChange) onModelChange(value)
  }

  const lastAiSuggestions = [...messages].reverse().find((m) => m.from === 'ai' && m.suggestions?.length)?.suggestions || []
  const isGemini = status?.provider === 'gemini'

  return (
    <section className={`ai-assistant ${embedded ? 'ai-assistant-embedded' : ''} ${open ? 'is-open' : ''}`}>
      {!embedded && (
        <button type="button" className="ai-collapsed" onClick={() => setOpen(!open)}>
          <span className="ai-orb">
            <Sparkles size={18} />
          </span>
          <span>
            <strong>Ask {title}</strong>
            <small>{isGemini ? `Powered by ${status?.model || 'Gemini'}` : 'Need a quick explanation?'}</small>
          </span>
          {open ? <ChevronDown size={17} /> : <MessageCircle size={17} />}
        </button>
      )}

      {open && (
        <div className="ai-panel">
          <div className="ai-panel-head">
            <div>
              <span className="eyebrow">{subtitle}</span>
              <h3>
                <Bot size={18} /> {title}
              </h3>
            </div>
            <div className="ai-head-controls">
              {status?.available_models?.length && isGemini ? (
                <select
                  className="ai-model-select"
                  value={activeModel}
                  onChange={(event) => handleModelSelect(event.target.value)}
                  aria-label="Select LLM model"
                >
                  {status.available_models.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="online-dot">{isGemini ? 'Gemini Live' : 'Online'}</span>
              )}
              {messages.length > 1 && (
                <button
                  type="button"
                  className="icon-btn"
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  onClick={() => setMessages([initialGreeting])}
                >
                  <RotateCcw size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="ai-messages">
            {messages.map((message, index) => (
              <div key={index} className={`ai-message ${message.from}`}>
                {message.from === 'ai' ? (
                  <span className="message-avatar ai">
                    <Sparkles size={13} />
                  </span>
                ) : (
                  <span className="message-avatar user">
                    <UserRound size={13} />
                  </span>
                )}
                <div className="ai-bubble">
                  {message.from === 'ai' ? <FormattedAnswer text={message.text} /> : <p>{message.text}</p>}
                  {message.from === 'ai' && message.model && (
                    <span className="ai-meta-tag">
                      {message.provider === 'gemini' ? 'Gemini' : 'Mock'} · {message.model}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="ai-message ai">
                <span className="message-avatar ai">
                  <Sparkles size={13} />
                </span>
                <div className="ai-bubble">
                  <p className="typing-dots">
                    <i />
                    <i />
                    <i />
                  </p>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {lastAiSuggestions.length > 0 && !sending && (
            <div className="ai-suggestions">
              {lastAiSuggestions.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="ai-suggestion-chip"
                  onClick={() => sendQuestion(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form className="ai-input" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={courseId ? 'Ask about this course...' : 'Ask a learning question...'}
            />
            <button className="button button-primary button-icon" aria-label="Send question" disabled={sending}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </section>
  )
}
