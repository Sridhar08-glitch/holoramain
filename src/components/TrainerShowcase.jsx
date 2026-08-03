import { StaggerGrid, StaggerItem } from './motion/StaggerGrid.jsx'
import ImageReveal from './motion/ImageReveal.jsx'

export const trainers = [
  { image: '/assets/trainer-luciana.jpg', name: 'Luciana', specialty: 'Personal Training' },
  { image: '/assets/trainer-milena.jpg', name: 'Milena', specialty: 'Strength & Conditioning' },
  { image: '/assets/trainer-theresa.jpg', name: 'Theresa', specialty: 'Functional Fitness' },
  { image: '/assets/trainer-liam.jpg', name: 'Liam', specialty: 'Performance Coaching' },
  { image: '/assets/trainer-yulia-dance.jpg', name: 'Yulia', specialty: 'Dance & Movement' },
  { image: '/assets/trainer-mia-mma.jpg', name: 'Mia', specialty: 'MMA' },
]

// A drag/scroll horizontal gallery of real trainer photography, used on the
// Home page and the Trainers Hub. Cards are intentionally offset in height
// on alternating positions for an editorial, non-grid feel.
//
// Accepts an optional `trainers` list so pages like Trainers Hub can pass a
// live-filtered subset (see the search/filter UI in TrainersHub.jsx) instead
// of always rendering the full roster.
export default function TrainerShowcase({ dark = false, trainers: trainerList = trainers }) {
  if (trainerList.length === 0) {
    return (
      <div className={`rounded-2xl border border-dashed p-10 text-center ${dark ? 'border-white/20' : 'border-slate-300 dark:border-white/15'}`}>
        <p className={`font-display text-lg font-semibold ${dark ? 'text-white' : 'text-brand-purple dark:text-white'}`}>No trainers match yet</p>
        <p className={`mt-2 text-sm ${dark ? 'text-white/60' : 'text-slate-500 dark:text-white/60'}`}>Try a different specialty or clear the search.</p>
      </div>
    )
  }

  return (
    <StaggerGrid as="div" className="drag-row -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
      {trainerList.map((trainer, i) => (
        <StaggerItem
          as="figure"
          key={trainer.name}
          className={`group relative w-64 flex-shrink-0 snap-start overflow-hidden rounded-[1.75rem] shadow-lg sm:w-72 ${
            i % 2 === 1 ? 'sm:mt-8' : ''
          }`}
        >
          <div className="aspect-[3/4] overflow-hidden rounded-[1.75rem]">
            <ImageReveal
              src={trainer.image}
              alt={`${trainer.name}, Holora Performance trainer specializing in ${trainer.specialty}`}
              direction={i % 2 === 1 ? 'right' : 'left'}
              wrapperClassName="h-full"
              imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-purpledark/90 via-brand-purpledark/10 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-xl font-semibold text-white">{trainer.name}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              {trainer.specialty}
            </p>
          </figcaption>
          <span
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          >
            ↗
          </span>
        </StaggerItem>
      ))}
    </StaggerGrid>
  )
}
