const CODE_KEYWORDS = ['const', 'let', 'await', 'null', 'return', 'function'];
const KEYWORD_PATTERN = new RegExp(`\\b(${CODE_KEYWORDS.join('|')})\\b`);

type CodeToken = {
    type: 'keyword' | 'comment' | 'plain';
    text: string;
};

export function tokenizeCode(source: string) {
    return source
        .trimEnd()
        .split('\n')
        .map((line): CodeToken[] => {
            if (line.trimStart().startsWith('//')) return [{ type: 'comment', text: line }];

            return line
                .split(KEYWORD_PATTERN)
                .map((text, index): CodeToken => ({ type: index % 2 ? 'keyword' : 'plain', text }))
                .filter((token) => token.text !== '');
        });
}
