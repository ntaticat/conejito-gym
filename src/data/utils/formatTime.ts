export const formatTime = (sec: number) => {
    const isNegative = sec < 0;
    const absSec = Math.abs(sec);

    const m = String(Math.floor(absSec / 60)).padStart(2, "0");
    const s = String(absSec % 60).padStart(2, "0");

    return `${isNegative ? "-" : ""}${m}:${s}`;
};