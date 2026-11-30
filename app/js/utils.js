export function getTodayString() {
    const date = new Date();
    const y = date.getFullYear();
    const m = String(date.getMonth()+1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

export function extractYouTubeId (url) {
    const regex = [
        /youtu\.be\/([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
    ]

    if (url === null || url === undefined) {
        return null;
    }

    for (const pattern of regex) {
        const match = url.match(pattern);
        if (match) return match[1];
    }

    return null;
}

export function isValidYouTubeId(value) {
    return /^[a-zA-Z0-9_-]{11}$/.test(value);
}

export function getSafeHttpUrl(value) {
    try {
        const url = new URL(value);
        if (url.protocol !== "http:" && url.protocol !== "https:") {
            return null;
        }
        return url;
    } catch {
        return null;
    }
}