import type { Block, Shot as ShotType } from "@/content/projects";
import { tr } from "@/content/sq";
import { Compare } from "./Compare";
import { L } from "./L";
import { Shot } from "./Shot";
import { TurnShot } from "./TurnShot";

function S({ shot, sizes, className }: { shot: ShotType; sizes: string; className?: string }) {
  const el = <Shot shot={shot} sizes={sizes} />;
  return <div className={className}>{"pair" in shot ? <TurnShot label={shot.alt} labelSq={tr(shot.alt)}>{el}</TurnShot> : el}</div>;
}
const width = (s: ShotType) => ("pair" in s ? s.pair.day.width : s.image.width);

export function Blocks({ blocks, small }: { blocks: Block[]; small?: boolean }) {
  return (
    <div className="flex flex-col gap-[clamp(40px,6vw,104px)]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "full":
            return <S key={i} shot={b.shot} sizes="100vw" className={width(b.shot) >= 2000 ? "[&_button]:ml-[var(--gut)]" : "wrap"} />;
          case "duo": {
            const [big, sm] = b.flip ? [b.shots[1], b.shots[0]] : b.shots;
            return (
              <div key={i} className="wrap grid12 items-start gap-y-[var(--gap)]">
                {b.flip ? (
                  <>
                    <S shot={big} sizes="(min-width:768px) 40vw, 70vw" className="col-span-8 max-md:order-2 md:col-span-4 md:mt-[6vw]" />
                    <S shot={sm} sizes="(min-width:768px) 58vw, 100vw" className="col-span-12 md:col-span-7 md:col-start-6" />
                  </>
                ) : (
                  <>
                    <S shot={big} sizes="(min-width:768px) 58vw, 100vw" className="col-span-12 md:col-span-7" />
                    <S shot={sm} sizes="(min-width:768px) 40vw, 70vw" className="col-span-8 col-start-5 md:col-span-4 md:col-start-9 md:mt-[6vw]" />
                  </>
                )}
              </div>
            );
          }
          case "trio":
            return (
              <div key={i} className="wrap grid grid-cols-2 items-start gap-[var(--gap)] md:grid-cols-3">
                {b.shots.map((s, k) => (
                  <S key={k} shot={s} sizes="(min-width:768px) 32vw, 48vw" className={small ? "max-md:first:col-span-2" : k === 1 ? "mt-[10vw] md:mt-[4vw]" : k === 2 ? "max-md:col-span-2 md:mt-[8vw]" : ""} />
                ))}
              </div>
            );
          case "single":
            return (
              <div key={i} className="wrap grid12">
                <S shot={b.shot} sizes="(min-width:768px) 66vw, 100vw" className={`col-span-12 ${small ? "md:col-span-7" : "md:col-span-8"} ${b.side === "right" ? (small ? "md:col-start-6" : "md:col-start-5") : ""}`} />
              </div>
            );
          case "note":
            return (
              <div key={i} className="wrap grid12 gap-y-4" data-rise>
                <h2 className="t2 col-span-12 md:col-span-6 md:col-start-2"><L>{b.title}</L></h2>
                <p className="t3 col-span-12 md:col-span-4 md:col-start-8"><L>{b.body}</L></p>
              </div>
            );
          case "compare":
            return (
              <div key={i} className="wrap">
                <div className="grid12 mb-[clamp(24px,2.6vw,40px)] items-end gap-y-4">
                  <h2 className="t1 col-span-12 md:col-span-7"><L>{b.title}</L></h2>
                  <p className="col-span-12 md:col-span-4 md:col-start-9"><L>{b.body}</L></p>
                </div>
                <Compare before={b.before} after={b.after} beforeLabel={b.beforeLabel} afterLabel={b.afterLabel} labelsSq={[tr(b.beforeLabel), tr(b.afterLabel)]} alt="House 06" altSq={tr("House 06")} sizes="96vw" />
              </div>
            );
        }
      })}
    </div>
  );
}
