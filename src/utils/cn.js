export function cn(...inputs) {
  return inputs
    .flatMap((input) =>
      typeof input === "string"
        ? input
        : typeof input === "object" && input !== null
        ? Object.entries(input)
            .filter(([, value]) => Boolean(value))
            .map(([key]) => key)
        : []
    )
    .filter(Boolean)
    .join(" ");
}

