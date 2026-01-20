export const lengthStr = (length: number): string => {
    const min = Math.floor(length / 60);
    const sec = Math.floor(length % 60);

    return `${min}:${sec.toString().padStart(2, "0")}`;
};

export const safeBind = <T>(
    value: T | any,
    transform: (v: T) => any,
    fallback: any
) => {
    return typeof value === "string" || typeof value === "number"
        ? fallback
        : value.as(transform);
};