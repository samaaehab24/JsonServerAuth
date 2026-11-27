import { cn } from "@/lib/cn";
interface IconProps{
    children?:React.ReactNode;
    size?:"sm" | "md" | "lg" | "xl";
    variant?:"primary" | "main" | "white" | "default" | "secondary" | "danger" | "blue";
    className?:string;
    isRounded?:boolean;
}
export default function Icon({
    children,
    size="lg",
    variant="primary",
    className="font-medium",
    isRounded=false,
}: IconProps) {
    const sizes = {
        sm: "text-sm md:text-base lg:text-lg w-6 h-6 flex items-center justify-center",
        md: "text-base md:text-xl lg:text-2xl w-8 h-8 flex items-center justify-center",
        lg: "text-lg md:text-2xl lg:text-3xl w-10 h-10 flex items-center justify-center",
        xl: "text-lg md:text-3xl lg:text-5xl w-12 h-12 flex items-center justify-center",
    };
    const variants = {
        primary: "ds-bg-primary-400 ds-text-white",
        main: "ds-text-main",
        default: "ds-text-alt",
        white:"ds-text-white",
        secondary:"ds-bg-secondary-200 ds-text-secondary",
        danger:"ds-bg-danger-200 ds-text-danger",
        blue:"ds-bg-primary-alts-200 ds-text-blue ",
        purple:"ds-bg-purple-200 ds-text-purple"
    }
  return (
    <div
    className={cn(
        sizes[size],
        variants[variant],
        isRounded ? "rounded-full" : "rounded-md",
        className,
    )}
    >
        {children}
    </div>
  )
}
