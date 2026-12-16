import { useRef } from 'react'
import { gsap, prefersReducedMotion, SplitText, useGSAP } from '../lib/gsap'

/*
  GSAP SplitText + ScrollTrigger: the text is split into words (or characters), each sitting in a mask,
  and they rise into place one after another when the heading scrolls into view, like a title card.
*/
export default function SplitReveal({ as: Tag = 'h2', by = 'words', className, children, delay = 0, ...rest }) {
  const ref = useRef()
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const split = SplitText.create(ref.current, {
      type: by === 'chars' ? 'words,chars' : 'words',
      mask: by === 'chars' ? 'chars' : 'words',
      autoSplit: true, // re-splits when fonts load or the line breaks change on resize
      onSplit(self) {
        const targets = by === 'chars' ? self.chars : self.words
        return gsap.from(targets, {
          yPercent: 115,
          rotate: by === 'chars' ? 0 : 6,
          duration: by === 'chars' ? 0.9 : 1.1,
          stagger: by === 'chars' ? 0.018 : 0.06,
          delay,
          scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        })
      },
    })
    return () => split.revert()
  }, { scope: ref })
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>
}
