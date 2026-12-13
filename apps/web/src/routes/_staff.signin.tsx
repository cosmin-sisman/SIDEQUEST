import { createFileRoute } from '@tanstack/react-router'
import { SignIn } from '@/console/Account'
import '@/console/console.css'

/** The way into every staff screen: who you are decides what opens. */
export const Route = createFileRoute('/_staff/signin')({ component: SignIn })
