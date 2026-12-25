import type { ListEntry } from '@/hooks/useLists'

/** The choices inside a list picker's <select>, with the user's own lists first. */
export default function ListOptions({ yours, builtIn }: { yours: ListEntry[]; builtIn: ListEntry[] }) {
  return (
    <>
      <Group label="Your Lists" lists={yours} />
      <Group label="Lists" lists={builtIn} />
    </>
  )
}

function Group({ label, lists }: { label: string; lists: ListEntry[] }) {
  if (lists.length === 0) return null
  return (
    <optgroup label={label}>
      {lists.map(({ id, meta }) => (
        <option key={id} value={id}>{meta.icon} {meta.title}</option>
      ))}
    </optgroup>
  )
}
