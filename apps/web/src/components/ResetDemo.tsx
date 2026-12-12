import { useState } from 'react'
import { apiMode } from '@/api/client'
import { resetMock } from '@/api/mock/host'
import { demoCopy as copy } from '@/copy/demo'
import { Button } from '@/ds'

/** "Reset demo": a second tap confirms, so a stray tap during the demo resets nothing. */
export function ResetDemo() {
  const [armed, setArmed] = useState(false)

  return (
    <section className="placeholder" aria-labelledby="demo-controls-title">
      <h1 id="demo-controls-title" className="Title-M">
        {copy.title}
      </h1>
      {apiMode === 'mock' ? (
        <>
          <p className="Body-S placeholder__detail">{copy.detail}</p>
          <Button kind={armed ? 'primary' : 'secondary'} icon="x" onClick={() => (armed ? resetMock() : setArmed(true))}>
            {armed ? copy.confirm : copy.reset}
          </Button>
        </>
      ) : (
        <p className="Body-S placeholder__detail">{copy.httpMode}</p>
      )}
    </section>
  )
}
