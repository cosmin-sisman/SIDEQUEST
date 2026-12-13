import { AnswerIdeaRequest, BlindRequest, ChapterRequest, CreateCrewRequest, JoinCrewRequest, MeetMateRequest, MomentRequest, MoodRequest } from '@sidequest/contracts';
import { get, post } from './route';

const ORGANIZER = ['organizer'] as const;

/** The fan's road (before, live, after) and the organizer's view of it. */
export const journeyRoutes = [
  get('/api/me/journey', 'fan', 'journey', 'mine'),
  post('/api/me/blind', 'fan', 'journey', 'rateBlind', { body: BlindRequest }),
  post('/api/me/crew', 'fan', 'journey', 'createCrew', { body: CreateCrewRequest }),
  post('/api/me/crew/join', 'fan', 'journey', 'joinCrew', { body: JoinCrewRequest }),
  post('/api/me/mate', 'fan', 'journey', 'wantMate'),
  post('/api/me/mate/meet', 'fan', 'journey', 'meetMate', { body: MeetMateRequest }),
  post('/api/me/mate/keep', 'fan', 'journey', 'keepMate'),
  post('/api/me/moment', 'fan', 'journey', 'joinMoment'),
  post('/api/me/mood', 'fan', 'journey', 'shareMood', { body: MoodRequest }),
  post('/api/me/chapter', 'fan', 'journey', 'pickChapter', { body: ChapterRequest }),
  get('/api/me/ideas', 'fan', 'ideas', 'mine'),
  post('/api/me/ideas/:ideaId', 'fan', 'ideas', 'answer', { body: AnswerIdeaRequest }),
  get('/api/moment', 'public', 'journey', 'big'),
  get('/api/org/journey', ORGANIZER, 'journey', 'overview'),
  post('/api/org/moment', ORGANIZER, 'journey', 'launchMoment', { body: MomentRequest }),
  post('/api/org/crowd', ORGANIZER, 'journey', 'simulateCrowd'),
];
