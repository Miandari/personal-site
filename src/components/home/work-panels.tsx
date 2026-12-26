"use client";

import { Children, useEffect, useState } from "react";

// The sample studies of one research theme, one at a time. With a single study
// there is nothing to choose, so there are no buttons.
export function WorkPanels({
  works,
  children,
}: {
  works: { id: string; short: string }[];
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);

  // A link to a study that isn't showing opens it.
  useEffect(() => {
    function open() {
      const linked = works.findIndex(({ id }) => `#${id}` === location.hash);
      if (linked < 1) return;
      setIndex(linked);
      requestAnimationFrame(() => document.getElementById(works[linked].id)?.scrollIntoView());
    }
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, [works]);

  return (
    <div>
      {works.length > 1 && (
        <div className="pick" role="group" aria-label="Sample studies">
          {works.map(({ id, short }, i) => (
            <button key={id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
              {short}
            </button>
          ))}
        </div>
      )}
      {Children.map(children, (panel, i) => (
        <div hidden={i !== index}>{panel}</div>
      ))}
    </div>
  );
}
