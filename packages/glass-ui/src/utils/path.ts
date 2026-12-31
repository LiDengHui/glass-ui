function toSegments(path: string): string[] {
  return path.replace(/\[(\d+)\]/g, '.$1').split('.').filter(Boolean)
}

export function getPathValue(source: unknown, path: string): unknown {
  if (!path) return source
  return toSegments(path).reduce<unknown>(
    (acc, key) => (acc == null ? undefined : (acc as Record<string, unknown>)[key]),
    source,
  )
}

export function setPathValue(target: unknown, path: string, value: unknown): void {
  const segments = toSegments(path)
  if (segments.length === 0) return
  let node = target as Record<string, unknown>
  for (let i = 0; i < segments.length - 1; i++) {
    const key = segments[i]
    if (node[key] == null || typeof node[key] !== 'object') node[key] = {}
    node = node[key] as Record<string, unknown>
  }
  node[segments[segments.length - 1]] = value
}
