import { Border } from '@/components/Border'
import { useI18n } from '@/i18n/context'

interface NotFoundProps {
  onGoHome: () => void
}

export function NotFound({ onGoHome }: NotFoundProps) {
  const { messages } = useI18n()

  return (
    <main className="not-found">
      <Border animated={false} />
      <div className="not-found-content">
        <h1>{messages.notFound.title}</h1>
        <p>{messages.notFound.description}</p>
        <a
          href="/"
          className="not-found-link"
          onClick={(event) => {
            event.preventDefault()
            onGoHome()
          }}
        >
          {messages.notFound.goHome}
        </a>
      </div>
    </main>
  )
}
