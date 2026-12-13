// The fan's road (journey slice): before, live and after, and the organizer's view of it.
import { AnswerIdeaRequest, BlindRequest, ChapterRequest, CreateCrewRequest, JoinCrewRequest, MeetMateRequest, MomentRequest, MoodRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/me/journey': (c) => mockApp().journey.mine(actorOf(c), undefined),
  'POST /api/me/blind': (c) => mockApp().journey.rateBlind(actorOf(c), parseBody(BlindRequest, c.body)),
  'POST /api/me/crew': (c) => mockApp().journey.createCrew(actorOf(c), parseBody(CreateCrewRequest, c.body)),
  'POST /api/me/crew/join': (c) => mockApp().journey.joinCrew(actorOf(c), parseBody(JoinCrewRequest, c.body)),
  'POST /api/me/mate': (c) => mockApp().journey.wantMate(actorOf(c), undefined),
  'POST /api/me/mate/meet': (c) => mockApp().journey.meetMate(actorOf(c), parseBody(MeetMateRequest, c.body)),
  'POST /api/me/mate/keep': (c) => mockApp().journey.keepMate(actorOf(c), undefined),
  'POST /api/me/moment': (c) => mockApp().journey.joinMoment(actorOf(c), undefined),
  'POST /api/me/mood': (c) => mockApp().journey.shareMood(actorOf(c), parseBody(MoodRequest, c.body)),
  'POST /api/me/chapter': (c) => mockApp().journey.pickChapter(actorOf(c), parseBody(ChapterRequest, c.body)),
  'GET /api/me/ideas': (c) => mockApp().ideas.mine(actorOf(c), undefined),
  'POST /api/me/ideas/:ideaId': (c) => mockApp().ideas.answer(actorOf(c), { ...parseBody(AnswerIdeaRequest, c.body), ideaId: c.params.ideaId! }),
  'GET /api/moment': () => mockApp().journey.big({ kind: 'system' }, undefined),
  'GET /api/org/journey': (c) => mockApp().journey.overview(actorOf(c), undefined),
  'POST /api/org/moment': (c) => mockApp().journey.launchMoment(actorOf(c), parseBody(MomentRequest, c.body)),
  'POST /api/org/crowd': (c) => mockApp().journey.simulateCrowd(actorOf(c), undefined),
})
