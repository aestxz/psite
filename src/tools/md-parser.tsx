export function parseMarkdownToJsx(source: string) {
    const parts = source.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, index) => {
        return index % 2 === 1 ? <strong key={index}>{part}</strong> : part;
    });
}