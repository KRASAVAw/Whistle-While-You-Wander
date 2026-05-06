import { cn } from "../../lib/utils";
import { motion, useReducedMotion } from "motion/react";
import { Loader2 } from "lucide-react";
import React, { ReactNode, ButtonHTMLAttributes } from "react";

export interface NativeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  loading?: boolean;
  glow?: boolean;
  wrapperClassName?: string;
}

const NativeButton = React.forwardRef<HTMLButtonElement, NativeButtonProps>(({
  className,
  children,
  loading = false,
  glow = false,
  disabled,
  wrapperClassName,
  ...props
}, ref) => {
  const shouldReduceMotion = useReducedMotion();

  const buttonContent = (
    <>
      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      <motion.span
        className={cn("flex items-center justify-center gap-2")}
        animate={
          loading
            ? { opacity: shouldReduceMotion ? 1 : [1, 0.5, 1] }
            : { opacity: 1 }
        }
        transition={
          loading && !shouldReduceMotion
            ? { duration: 1, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.2 }
        }
      >
        {children}
      </motion.span>
    </>
  );

  const buttonClassName = cn(
    "cursor-pointer relative overflow-hidden flex items-center justify-center",
    !glow && "hover:shadow-lg transition-shadow",
    glow &&
      "shadow-lg shadow-[#1a5b6e]/20 hover:shadow-[#1a5b6e]/40 transition-[box-shadow,background-color,color,opacity] duration-200",
    (disabled || loading) && "opacity-50 cursor-not-allowed grayscale",
    className
  );

  return (
    <motion.div
      whileHover={
        !disabled && !loading && !shouldReduceMotion ? { scale: 1.02 } : {}
      }
      whileTap={
        !disabled && !loading && !shouldReduceMotion ? { scale: 0.98 } : {}
      }
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn("relative block w-fit", wrapperClassName)}
    >
      {glow && !disabled && !loading && (
        <div className="absolute inset-0 rounded-full bg-white/20 blur-xl opacity-0 hover:opacity-100 transition-opacity duration-500" />
      )}
      <button
        ref={ref}
        className={buttonClassName}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {buttonContent}
      </button>
    </motion.div>
  );
});

NativeButton.displayName = "NativeButton";

export { NativeButton };
