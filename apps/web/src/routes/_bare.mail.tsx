import { createFileRoute } from '@tanstack/react-router'
import { apiMode } from '@/api/client'
import { signin } from '@/copy/signin'
import '@/fan/fan.css'
import { useDemoMails } from '@/signin/data'
import { MailCard } from '@/signin/parts'

/** Every message the demo would have emailed: codes and invitations. */
export const Route = createFileRoute('/_bare/mail')({ component: MailScreen })

function MailScreen() {
  const mails = useDemoMails()
  return (
    <div className="signin">
      <h1 className="Display-L">{signin.demo.pageTitle}</h1>
      <p className="Body-M signin__quiet">{signin.demo.note}</p>
      {apiMode === 'mock' && mails.map((m) => <MailCard key={m.id} mail={m} />)}
      {mails.length === 0 && <p className="Body-M">{signin.demo.empty}</p>}
    </div>
  )
}
