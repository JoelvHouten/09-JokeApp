export interface JokeSingle {
  error: boolean
  category: string
  type: "single"
  joke: string
  id: number
  safe: boolean
  lang: string
  flags: {
    nsfw: boolean
    religious: boolean
    political: boolean
    racist: boolean
    sexist: boolean
    explicit: boolean
  }
}