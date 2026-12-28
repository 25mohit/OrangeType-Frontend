export async function loadUsersFeed<Result>(
  load: (signal: AbortSignal) => Promise<Result>,
  signal: AbortSignal,
  onSuccess: (result: Result) => void,
  onError: () => void,
) {
  let result: Result
  try {
    result = await load(signal)
  } catch {
    if (!signal.aborted) onError()
    return
  }

  if (!signal.aborted) onSuccess(result)
}
