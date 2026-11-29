// pages/rss/[name].js
// /rss/feed.xml、/rss/atom.xml、/rss/feed.json
// 不再依赖构建期写 public/rss，改为按请求生成并让 CDN 缓存，边缘节点可长期命中
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import { buildFeed, getFeedFormat } from '@/lib/utils/rss'

export const getServerSideProps = async ctx => {
  const name = ctx.params?.name
  const format = getFeedFormat(name)

  if (!format) {
    return { notFound: true }
  }

  const siteData = await fetchGlobalAllData({ from: 'rss' })

  let body
  try {
    body = buildFeed(siteData, format)
  } catch (error) {
    console.error('[RSS] 生成订阅源失败', error)
    return { notFound: true }
  }

  ctx.res.setHeader('Content-Type', format.contentType)
  ctx.res.setHeader(
    'Cache-Control',
    'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400'
  )
  ctx.res.write(body)
  ctx.res.end()

  return { props: {} }
}

export default () => null
