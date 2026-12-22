"use client";

import { ArrowRight, RotateCcw } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Fragment, useState } from "react";
import { record } from "@/content/about";

const groups = [...new Set(record.map((r) => r.group))];
const settle = { type: "spring", stiffness: 260, damping: 30 } as const;

function Tag({ children }: { children: string }) {
  return (
    <motion.div layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} className="text-raw">
      {children}
    </motion.div>
  );
}

/** Flattens a nested XML record into a table: the hero's idea, by hand. */
export function RecordTransform() {
  const [flat, setFlat] = useState(false);

  return (
    <MotionConfig reducedMotion="user" transition={settle}>
      <div className="panel overflow-hidden shadow-panel">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
          <p className="font-semibold">{flat ? "brajesh.parquet" : "brajesh.xml"}</p>
          <button type="button" onClick={() => setFlat(!flat)} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ready px-4 font-medium text-on-accent transition hover:brightness-110">
            {flat ? <>Back to XML <RotateCcw aria-hidden="true" className="size-4" /></> : <>Flatten it <ArrowRight aria-hidden="true" className="size-4" /></>}
          </button>
        </div>
        <div className="min-h-[27.5rem] overflow-x-auto p-5 font-mono text-[0.8125rem] leading-7">
          <AnimatePresence mode="popLayout" initial={false}>
            {flat ? (
              <motion.div key="columns" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-1 grid grid-cols-[10.5rem_1fr] border-b border-line pb-1 font-semibold">
                <span>column</span><span>value</span>
              </motion.div>
            ) : (
              <Tag key="open">{"<engineer>"}</Tag>
            )}
            {groups.map((group) => (
              <Fragment key={group}>
                {!flat && <Tag key={`${group}-open`}>{`\u00a0\u00a0<${group}>`}</Tag>}
                {record.filter((r) => r.group === group).map((r) => (
                  <motion.div layout="position" key={r.field} className={flat ? "grid grid-cols-[10.5rem_1fr] border-b border-line/60 py-1" : "pl-[4ch] whitespace-nowrap"}>
                    <span className={flat ? "text-ready" : "text-raw"}>{flat ? `${group}_${r.field}` : `<${r.field}>`}</span>
                    <span>{r.value}</span>
                    {!flat && <span className="text-raw">{`</${r.field}>`}</span>}
                  </motion.div>
                ))}
                {!flat && <Tag key={`${group}-close`}>{`\u00a0\u00a0</${group}>`}</Tag>}
              </Fragment>
            ))}
            {!flat && <Tag key="close">{"</engineer>"}</Tag>}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
