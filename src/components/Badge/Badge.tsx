type BadgeProps = {
    children: React.ReactNode;
    className?: string;
};

export function Badge({ children, className = "" }: BadgeProps) {
    return (
        <div
            className={`${className} bg-bg border-2 border-border w-fit py-2.5 px-5 text-[36px] font-extrabold uppercase`}
        >
            {children}
        </div>
    );
}
