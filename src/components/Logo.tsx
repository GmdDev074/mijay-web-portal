import { Link } from 'react-router-dom'
import { useContentStore } from '@/store/contentStore'

type Variant = 'horizontal' | 'stacked' | 'icon'
type Tone = 'light' | 'dark'

interface Props {
  variant?: Variant
  tone?: Tone
  className?: string
  /** Set false to render without a link */
  to?: string | false
  height?: number
}

const paths: Record<Variant, Record<Tone, string>> = {
  horizontal: {
    light: '/images/logo/horizontal-light.svg',
    dark: '/images/logo/horizontal-dark.svg',
  },
  stacked: {
    light: '/images/logo/stacked-light.svg',
    dark: '/images/logo/stacked-dark.svg',
  },
  icon: {
    light: '/images/logo/icon-light.svg',
    dark: '/images/logo/icon-dark.svg',
  },
}

export function Logo({
  variant = 'horizontal',
  tone = 'light',
  className = '',
  to = '/' as string | false,
  height = 40,
}: Props) {
  const content = useContentStore((s) => s.content)
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const custom =
    tone === 'dark'
      ? content?.settings.logoDarkUrl || content?.settings.logoUrl
      : content?.settings.logoUrl
  const src = custom ? getImageSrc(custom) : paths[variant][tone]
  const widths: Record<Variant, number> = {
    horizontal: height * 4.4,
    stacked: height * 1.6,
    icon: height,
  }

  const img = (
    <img
      src={src}
      alt="OurFootwear"
      width={widths[variant]}
      height={height}
      className={`object-contain ${className}`}
      style={{ height, width: 'auto', maxWidth: widths[variant] }}
    />
  )

  if (to === false) return img
  return (
    <Link to={to} aria-label="OurFootwear home" className="inline-flex items-center">
      {img}
    </Link>
  )
}
