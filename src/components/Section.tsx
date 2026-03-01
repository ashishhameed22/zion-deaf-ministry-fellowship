type Props = {
    title: string;
    description?: string;
    children?: React.ReactNode;
};

export default function Section({ title, description, children }: Props) {
    return (
        <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
                {description && (
                    <p className="mt-3 text-muted-foreground">{description}</p>
                )}
            </div>
            <div className="mt-5">{children}</div>
        </div>
    );
}
