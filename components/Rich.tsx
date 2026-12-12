import { Fragment } from 'react';
/** Renders text where *segments* are italic white. */
export default function Rich({ text }: { text: string }) {
  return <>{text.split('*').map((p, i) => (i % 2 ? <em key={i}>{p}</em> : <Fragment key={i}>{p}</Fragment>))}</>;
}
