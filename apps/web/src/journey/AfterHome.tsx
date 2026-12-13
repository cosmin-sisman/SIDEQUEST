import { MOOD_WORDS, type JourneyView, type MoodWord, type WordCount } from '@sidequest/contracts'
import { Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { fan as fanCopy } from '@/copy/fan'
import { genreName, journey, sentence } from '@/copy/journey'
import { Button, ChainProgress, Chip, Icon, Points } from '@/ds'
import { useChains, useCompleteQuest, useQuests } from '@/fan/data'
import { playArtist, type Loop } from './sound'
import { usePickChapter, useShareMood } from './data'
import { FanHeader } from './FanHeader'
import { Ideas } from './AfterIdeas'
import './journey.css'

const copy = journey.after

/** Home after the last concert: what changed, who stayed, and where the road goes next. */
export function AfterHome({ road }: { road: JourneyView }) {
  const navigate = useNavigate()
  const chain = useChains().data?.find((c) => c.phase === 'after')
  const found = road.taste.foundArtists[0]

  return (
    <div className="fan-stack road">
      <FanHeader />
      <section className="road__hero road__hero--after">
        <h2 className="Display-L">{copy.title}</h2>
        <Button kind="secondary" icon="sparkle" onClick={() => void navigate({ to: '/recap' })}>
          {copy.recap}
        </Button>
      </section>

      <TasteMoved road={road} />
      <PeopleStayed road={road} />
      <Mood road={road} />
      <Ideas />
      {found && <ListenAgain artistId={found.artistId} name={found.name} genres={found.genres} />}
      <Chapters road={road} />

      {chain && (
        <ChainProgress
          title={chain.name}
          done={chain.done}
          total={chain.total}
          reward={chain.rewardName ? fanCopy.quests.chainReward(chain.rewardName) : undefined}
        />
      )}
      <Passport road={road} />
    </div>
  )
}

function TasteMoved({ road }: { road: JourneyView }) {
  const { cameFor, foundGenres, foundArtists } = road.taste
  return (
    <section className="fan-card road__taste">
      <p className="Label fan-eyebrow">{copy.tasteLabel}</p>
      {cameFor.length > 0 && (
        <div>
          <p className="Body-M fan-muted">{copy.cameFor}</p>
          <p className="Title-M">{sentence(cameFor.map(genreName))}</p>
        </div>
      )}
      {foundGenres.length > 0 ? (
        <div>
          <p className="Body-M fan-muted">{copy.leaveWith}</p>
          <p className="road__name road__name--lime">{sentence(foundGenres.map(genreName))}</p>
        </div>
      ) : (
        <p className="Body-M">{copy.nothingNew}</p>
      )}
      <ul className="road__why">
        {foundArtists.slice(0, 3).map((a) => (
          <li key={a.artistId} className="Body-M">
            <Icon name={a.how === 'seen' ? 'check' : 'music'} size={18} /> {a.how === 'seen' ? copy.becauseSeen(a.name) : copy.becauseHeard(a.name)}
          </li>
        ))}
      </ul>
    </section>
  )
}

function PeopleStayed({ road }: { road: JourneyView }) {
  const { crew, mate } = road
  const met = mate.status === 'met'
  return (
    <section className="fan-card">
      <p className="Label fan-eyebrow">{copy.peopleLabel}</p>
      {crew && <p className="Title-S">{copy.crew(crew.name, crew.members.length)}</p>}
      {met && <p className="Title-S">{copy.met(mate.nickname ?? '')}</p>}
      {met && mate.bothKeep && <p className="Body-M fan-muted">{journey.people.kept(mate.nickname ?? '')}</p>}
      {!crew && !met && <p className="Body-M fan-muted">{copy.noPeople}</p>}
    </section>
  )
}

function Mood({ road }: { road: JourneyView }) {
  const share = useShareMood()
  const [words, setWords] = useState<MoodWord[]>([])
  if (road.mood.mine.length > 0) {
    return (
      <section className="fan-card">
        <p className="Label fan-eyebrow">{copy.everyone}</p>
        <WordCloud words={road.mood.everyone} mine={road.mood.mine} />
      </section>
    )
  }
  const toggle = (w: MoodWord) => setWords((list) => (list.includes(w) ? list.filter((x) => x !== w) : list.length < 3 ? [...list, w] : list))
  return (
    <section className="fan-card">
      <div className="fan-between">
        <h2 className="Title-M">{copy.moodLabel}</h2>
        <Points value={20} />
      </div>
      <p className="Body-M fan-muted">{copy.moodLead}</p>
      <div className="fan-row">
        {MOOD_WORDS.map((w) => (
          <Chip key={w} kind={words.includes(w) ? 'selected' : 'default'} onClick={() => toggle(w)}>
            {w}
          </Chip>
        ))}
      </div>
      <Button block icon="send" disabled={words.length === 0 || share.isPending} onClick={() => share.mutate({ words })}>
        {copy.moodSend}
      </Button>
    </section>
  )
}

/** The festival in its own words: the more fans picked a word, the bigger it is. */
export function WordCloud({ words, mine = [] }: { words: WordCount[]; mine?: MoodWord[] }) {
  const top = Math.max(1, ...words.map((w) => w.fans))
  return (
    <p className="road__cloud">
      {words.map((w) => (
        <span key={w.word} className={mine.includes(w.word) ? 'road__word road__word--mine' : 'road__word'} style={{ '--weight': w.fans / top } as React.CSSProperties} title={String(w.fans)}>
          {w.word}
        </span>
      ))}
    </p>
  )
}

function ListenAgain({ artistId, name, genres }: { artistId: string; name: string; genres: string[] }) {
  const quest = useQuests().data?.find((q) => q.id === 'q-after-listen')
  const complete = useCompleteQuest()
  const [loop, setLoop] = useState<Loop | null>(null)
  const toggle = () => {
    if (loop) {
      loop.stop()
      setLoop(null)
      if (quest?.status !== 'completed') complete.mutate('q-after-listen')
    } else setLoop(playArtist(artistId, genres))
  }
  return (
    <section className="fan-card">
      <div className="fan-between">
        <h2 className="Title-S">{copy.listen}</h2>
        {quest?.status === 'completed' ? <Chip kind="selected">{fanCopy.quests.done}</Chip> : <Points value={20} />}
      </div>
      <p className="Body-M fan-muted">{copy.listenLead(name)}</p>
      <Button kind="secondary" icon={loop ? 'check' : 'music'} onClick={toggle}>
        {loop ? copy.listenDone : journey.blind.play}
      </Button>
      <p className="Caption fan-muted">{journey.blind.sound}</p>
    </section>
  )
}

function Chapters({ road }: { road: JourneyView }) {
  const pick = usePickChapter()
  const picked = road.chapters.find((c) => c.picked)
  if (picked) {
    return (
      <section className="fan-card fan-card--accent">
        <p className="Label fan-eyebrow">{copy.firstQuest}</p>
        <h2 className="Title-M">{copy.pickedTitle(picked.name)}</h2>
        <p className="Body-M">{copy.firstQuestText(picked.name)}</p>
        {road.crew ? (
          <div className="road__code">
            <span className="Body-S fan-muted">{journey.people.share}</span>
            <span className="Mono-XL">{road.crew.code}</span>
          </div>
        ) : (
          <Link to="/people" className="fan-link">
            {copy.firstQuestNoCrew}
          </Link>
        )}
      </section>
    )
  }
  return (
    <section className="fan-section">
      <div>
        <h2 className="Title-M">{copy.chapters}</h2>
        <p className="Body-M fan-muted">{copy.chaptersLead}</p>
      </div>
      {road.chapters.map((c) => (
        <article key={c.id} className={`fan-card road__chapter road__chapter--${c.id}`}>
          <p className="Label">
            {c.when} · {c.where}
          </p>
          <h3 className="Display-L">{c.name}</h3>
          <p className="Body-M">{c.tagline}</p>
          <div className="fan-row">
            {c.foundHere.length > 0 && <Chip kind="reason">{copy.whyFound(sentence(c.foundHere.map(genreName)))}</Chip>}
            {c.cameFor.length > 0 && <Chip kind="reason">{copy.whyCame(sentence(c.cameFor.map(genreName)))}</Chip>}
            {c.foundHere.length + c.cameFor.length === 0 && <Chip kind="reason">{copy.whyNew}</Chip>}
          </div>
          <Button disabled={pick.isPending} onClick={() => pick.mutate({ chapterId: c.id })}>
            {copy.pick}
          </Button>
        </article>
      ))}
    </section>
  )
}

function Passport({ road }: { road: JourneyView }) {
  const picked = road.chapters.find((c) => c.picked)
  return (
    <section className="fan-section">
      <p className="Label fan-eyebrow">{copy.passport}</p>
      <div className="road__passport">
        <div className="road__stamp road__stamp--done">
          <span className="Title-S">Aurora</span>
          <span className="Caption">{copy.stampNow}</span>
        </div>
        <span className="road__dash" aria-hidden="true" />
        <div className={picked ? 'road__stamp road__stamp--next' : 'road__stamp'}>
          <span className="Title-S">{picked?.name ?? '?'}</span>
          <span className="Caption">{picked?.when ?? copy.stampNext}</span>
        </div>
      </div>
      <p className="Body-M fan-muted road__center">{copy.closing}</p>
    </section>
  )
}
