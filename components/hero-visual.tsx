import { ScreenCrop } from '@/components/screen-crop';

// The one rich moment of the first screen: real work, not decoration.
// The energy-trading dashboard rises from the panel's bottom edge and the
// Creditas price card sits on top of it, like two prints on a desk.
export function HeroVisual() {
  return (
    <div className="relative">
      <div
        className="settle hero-panel relative overflow-hidden rounded-2xl h-[300px] sm:h-[380px] lg:h-[400px] pl-6 pt-8 sm:pl-10 sm:pt-10"
        style={{ '--d': '120ms' } as React.CSSProperties}
      >
        <ScreenCrop
          src="/selected-work/Elmeunebot.png"
          alt="Battery storage dashboard for elmeunebot, showing market energy bands and totals in MWh"
          className="w-[150%] sm:w-[130%] lg:w-[150%]"
          priority
        />
      </div>

      <div
        className="rise absolute -bottom-5 left-4 sm:left-6 lg:-left-6 w-[40%] max-w-[180px]"
        style={{ '--d': '420ms', '--rise': '16px' } as React.CSSProperties}
      >
        <ScreenCrop
          src="/selected-work/Creditas.png"
          alt="Creditas Auto price card with financing simulation"
          region={{ x: 497, y: 322, w: 174, h: 162 }}
          rounded="all"
          className="w-full !shadow-[0_1px_2px_rgb(0_0_0/0.06),0_16px_40px_rgb(31_27_22/0.18)]"
        />
      </div>
    </div>
  );
}
