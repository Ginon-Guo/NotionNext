import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { Feed } from 'feed'

/**
 * 订阅源格式映射
 * 旧实现是在 getStaticProps 里向 public/rss 写文件，Vercel 上写盘时机不可靠，
 * 导致 /rss/feed.xml 一直是 404；改为按请求生成 + CDN 缓存。
 */
export const FEED_FORMATS = {
  'feed.xml': { type: 'rss2', contentType: 'application/rss+xml; charset=utf-8' },
  'atom.xml': { type: 'atom1', contentType: 'application/atom+xml; charset=utf-8' },
  'feed.json': { type: 'json1', contentType: 'application/feed+json; charset=utf-8' }
}

const FEED_ITEM_LIMIT = 20

/**
 * 取订阅源格式配置
 * @param {string} name 路由参数，如 feed.xml / atom.xml / feed.json
 * @returns {{ type: string, contentType: string } | null}
 */
export function getFeedFormat(name) {
  return FEED_FORMATS[String(name || '').toLowerCase()] || null
}

/**
 * 把 Notion 的日期（可能是 2025-4-16 这种非 ISO 写法）转成合法 Date
 * @param {string} value
 * @returns {Date | undefined}
 */
function toDate(value) {
  if (!value) {
    return undefined
  }
  const matched = String(value).match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (matched) {
    const [, year, month, day] = matched
    return new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T00:00:00Z`)
  }
  const parsed = new Date(value)
  return isNaN(parsed.getTime()) ? undefined : parsed
}

/**
 * 摘要用于订阅源时去掉 HTML 标签，避免内容里混入未转义的标记
 * @param {string} summary
 * @returns {string}
 */
function plainText(summary) {
  if (!summary) {
    return ''
  }
  return String(summary).replace(/<[^>]*>/g, '').trim()
}

/**
 * 生成订阅源内容
 * @param {object} siteData fetchGlobalAllData 的返回值
 * @param {{ type: string }} format 目标格式
 * @returns {string} 订阅源文本
 */
export function buildFeed(siteData = {}, format) {
  const { allPages = [], siteInfo, NOTION_CONFIG } = siteData
  const LINK = siteConfig('LINK', siteInfo?.link, NOTION_CONFIG)
  const TITLE = siteConfig('TITLE', siteInfo?.title, NOTION_CONFIG)
  const DESCRIPTION = siteConfig('DESCRIPTION', siteInfo?.description, NOTION_CONFIG)
  const AUTHOR = siteConfig('AUTHOR', BLOG.AUTHOR, NOTION_CONFIG)
  const LANG = siteConfig('LANG', BLOG.LANG, NOTION_CONFIG)

  const posts = (allPages || [])
    .filter(page => page.type === 'Post' && page.status === 'Published')
    .filter(page => toDate(page.publishDay || page.date))
    .sort(
      (a, b) =>
        toDate(b.publishDay || b.date).getTime() -
        toDate(a.publishDay || a.date).getTime()
    )
    .slice(0, FEED_ITEM_LIMIT)

  const feed = new Feed({
    id: `${LINK}/`,
    title: TITLE,
    link: LINK,
    description: DESCRIPTION,
    language: LANG,
    image: `${LINK}/favicon.png`,
    favicon: `${LINK}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, ${AUTHOR}`,
    updated: posts.length
      ? toDate(posts[0].publishDay || posts[0].date)
      : new Date(),
    generator: 'NotionNext',
    feedLinks: {
      rss2: `${LINK}/rss/feed.xml`,
      atom: `${LINK}/rss/atom.xml`,
      json: `${LINK}/rss/feed.json`
    },
    author: {
      name: AUTHOR,
      link: LINK
    }
  })

  posts.forEach(post => {
    const url = `${LINK}/${String(post.slug || '').replace(/^\//, '')}`
    const summary = plainText(post.summary)
    feed.addItem({
      id: url,
      title: post.title || '',
      link: url,
      description: summary,
      content: summary,
      date: toDate(post.publishDay || post.date),
      author: [{ name: AUTHOR, link: LINK }],
      category: (post.category ? [].concat(post.category) : []).map(name => ({
        name
      }))
    })
  })

  switch (format?.type) {
    case 'atom1':
      return feed.atom1()
    case 'json1':
      return feed.json1()
    default:
      return feed.rss2()
  }
}
