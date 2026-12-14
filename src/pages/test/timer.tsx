import { Timer } from '@spark/timer/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const minute = 60 * 1000
const day = 24 * 60 * minute

export default function TimerTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="countdown-idle">
              <Timer
                label="Break timer"
                parts={{ root: { countdown: true, startMs: 5 * minute } }}
              />
            </Case>
            <Case name="countdown-running">
              <Timer
                label="Break timer"
                parts={{ root: { countdown: true, startMs: 5 * minute, autoStart: true } }}
              />
            </Case>
            <Case name="stopwatch">
              <Timer
                label="Elapsed time"
                units={['minutes', 'seconds']}
                parts={{ root: { countdown: false, startMs: 0, autoStart: true } }}
              />
            </Case>
            <Case name="milliseconds">
              <Timer
                label="Lap"
                units={['seconds', 'milliseconds']}
                parts={{ root: { countdown: false, startMs: 0 } }}
              />
            </Case>
            <Case name="days-no-actions">
              <Timer
                label="Time until launch"
                units={['days', 'hours', 'minutes', 'seconds']}
                actions={[]}
                parts={{ root: { countdown: true, startMs: 3 * day } }}
              />
            </Case>
            <Case name="custom-actions">
              <Timer
                label="Break timer"
                actions={[
                  { action: 'start', label: 'Go' },
                  { action: 'restart', label: 'Again' },
                ]}
                parts={{ root: { countdown: true, startMs: 5 * minute } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
