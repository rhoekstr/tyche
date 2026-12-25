import type { AnchorHTMLAttributes } from 'react'
import { navigate } from '@/utils/navigation'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

/** A link to another page of the app, without a reload. Clicks meant to open a
 *  new tab or window are left to the browser. */
export default function Link({ to, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      href={to}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
    />
  )
}
