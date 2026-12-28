import { Fragment, type ReactNode } from 'react';

/**
 * A value with a place to break the line after each dot and nowhere else, so
 * an address or a binary mask wraps between its groups, never in the middle of
 * one. A run with a slash (image/png, /logo.png) is held whole: Firefox would
 * break it after the slash (F31). The text itself is unchanged.
 */
export function wrapAtDots(value: string): ReactNode {
  const groups = value.split('.');
  return groups.map((group, i) => (
    <Fragment key={i}>
      {group.split(/([^\s–-]*\/[^\s–-]*)/).map((part, j) =>
        j % 2 === 1 ? (
          <span key={j} style={{ whiteSpace: 'nowrap' }}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
      {i < groups.length - 1 ? (
        <>
          .<wbr />
        </>
      ) : null}
    </Fragment>
  ));
}

export default wrapAtDots;
