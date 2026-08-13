import { cn } from "@/lib/cn";

type AnimatedGradientTextProps = React.HTMLAttributes<HTMLDivElement> & {
  /**
   * Custom gradient stops (Animata “Custom children & colors”).
   * When set, replaces the default yellow → pink palette.
   */
  colors?: string[];
};

/**
 * Animata Animated Gradient Text — bg-position scrub on clipped gradient.
 * @see https://animata.design/docs/text/animated-gradient-text
 */
export default function AnimatedGradientText({
  className,
  children,
  colors,
  style,
  ...props
}: AnimatedGradientTextProps) {
  const customGradient =
    colors && colors.length >= 2
      ? {
          backgroundImage: `linear-gradient(to right, ${colors.join(", ")})`,
          backgroundSize: "200% auto",
        }
      : null;

  return (
    <div
      className={cn(
        "animate-bg-position bg-clip-text text-transparent",
        !customGradient &&
          "bg-linear-to-r from-yellow-500 from-30% via-yellow-700 via-50% to-pink-500 to-80% bg-size-[200%_auto]",
        className,
      )}
      style={{ ...customGradient, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
