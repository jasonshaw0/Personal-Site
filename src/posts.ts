import list from 'virtual:posts'

export type PostSummary = { title: string; description: string; date: Date; href: string }

export const posts: PostSummary[] = list.map(post => ({ ...post, date: new Date(post.date) }))

export const formatPostDate = (date: Date) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date)
