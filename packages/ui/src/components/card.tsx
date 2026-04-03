import type { ParentProps } from 'solid-js'

type CardProps = ParentProps<{ class?: string }>

export function Card(props: CardProps) {
  const className = [
    'rounded-xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur',
    props.class,
  ]
    .filter(Boolean)
    .join(' ')

  return <section class={className}>{props.children}</section>
}
