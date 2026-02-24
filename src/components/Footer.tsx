export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="py-10 border-t border-border bg-background">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-foreground/40 font-medium text-sm">
                    &copy; {year} All Rights Reserved. Muhammad Haider&apos;s Portfolio
                </p>
            </div>
        </footer>
    );
}
