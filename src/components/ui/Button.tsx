import type { AnchorHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

type Variant = 'solid' | 'ghost' | 'outline';

const variants: Record<Variant, string> = {
  /** cream fill on the dark sky */
  solid: 'bg-on text-navy hover:bg-white',
  /** hairline on the dark sky */
  ghost: 'border border-[rgba(247,245,239,.45)] text-on',
  /** hairline on paper ("All 63 repositories on GitHub") */
  outline: 'border border-line text-ink',
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant };

/** The reference's .btn: a 48px rounded link that lifts 2px on hover. */
export function Button({ variant = 'ghost', className, children, ...rest }: Props) {
  return (
    <a
      className={cx(
        'inline-flex min-h-12 items-center gap-[10px] rounded-full px-[18px] text-[16px] font-medium no-underline md:px-[22px]',
        'transition-[translate,background-color] duration-250 ease-spring hover:-translate-y-0.5 [&_svg]:size-4',
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}
