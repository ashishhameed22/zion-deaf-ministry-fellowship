type CardProps = {
    title?: React.ReactNode;
    children?: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
};

export default function Card({ title, children, footer, className }: CardProps) {
    return (
        <div className={`flex h-full flex-col rounded-lg border bg-white p-5 shadow-sm dark:bg-zinc-900 ${className ?? ""}`.trim()}>
            {title && <h3 className="mb-2 text-lg font-semibold">{title}</h3>}
            <div className="grow">{children}</div>
            {footer && <div className="mt-4 border-t pt-3 text-sm text-muted-foreground">{footer}</div>}
        </div>
    );
}
