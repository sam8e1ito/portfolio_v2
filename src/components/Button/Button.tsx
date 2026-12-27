import { cn } from "../../lib/utils";

type ButtonProps = {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
};

export function Button({ children, className = "", onClick }: ButtonProps) {
    return (
        <button
            className={cn(
                "inline-flex w-max shrink-0 flex-nowrap items-center justify-center gap-3 whitespace-nowrap bg-text text-light-bg uppercase font-bold text-[36px] px-20 py-2.5 shadow-[8px_8px_0px_0px_#000] cursor-pointer active:bg-dark-text active:text-white active:translate-y-2 active:translate-x-2 active:shadow-none",
                className,
            )}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
