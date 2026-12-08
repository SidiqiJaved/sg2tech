import primaryDark from '@/assets/sg2-primary-dark.svg'
import primaryLight from '@/assets/sg2-primary-light.svg'
import simplifiedDark from '@/assets/sg2-simplified-dark.svg'
import simplifiedLight from '@/assets/sg2-simplified-light.svg'
import symbolDark from '@/assets/sg2-symbol-dark.svg'
import symbolLight from '@/assets/sg2-symbol-light.svg'

const art = {
  primary: { dark: primaryDark, light: primaryLight },
  simplified: { dark: simplifiedDark, light: simplifiedLight },
  symbol: { dark: symbolDark, light: symbolLight },
}

/**
 * The SG2 logo. Both versions are in the page and CSS shows the one that matches the background
 * (see "Logo" in index.css), so the right variant appears without JavaScript. The clear space of
 * one quarter symbol height is part of each file: do not crop it.
 */
export function Logo({
  kind,
  alt = '',
  width,
  height,
  loading,
  className = '',
}: {
  kind: keyof typeof art
  alt?: string
  width: number
  height: number
  loading?: 'lazy'
  className?: string
}) {
  const shared = { alt, width, height, loading }
  return (
    <>
      <img {...shared} src={art[kind].dark} className={`logo-for-dark ${className}`} />
      <img {...shared} src={art[kind].light} className={`logo-for-light ${className}`} />
    </>
  )
}
