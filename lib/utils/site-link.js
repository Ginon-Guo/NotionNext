/**
 * 站点地址规范化
 *
 * 背景：NotionNext 的 LINK 有三个来源（Notion 配置表 → 环境变量 → blog.config.js），
 * 任意一层填入占位域名，都会让 og:url / canonical / sitemap.xml / robots.txt
 * 指向别人的域名，导致搜索引擎无法把内容归属到本站。
 *
 * 这里统一守住出口，把已知的外部占位域名替换回本站正式域名。
 * 注意：blog.config.js 中也有一份同样的占位域名清单（该文件为 CommonJS，
 * 无法引用此模块），两处需保持一致。
 */

// 占位域名：NotionNext 官方预览域名、已废弃的 vercel 域名
export const PLACEHOLDER_SITE_HOSTS = [
  'preview.tangly1024.com',
  'ginon.vercel.app'
]

/**
 * 判断一个地址是否指向占位域名
 * @param {string} link 待检查的地址
 * @returns {boolean}
 */
export const isPlaceholderSiteLink = link => {
  if (typeof link !== 'string' || !link) {
    return false
  }
  try {
    const { hostname } = new URL(link)
    return PLACEHOLDER_SITE_HOSTS.includes(hostname)
  } catch (error) {
    return false
  }
}

/**
 * 站点地址兜底：占位域名或非法地址一律回退到 fallback
 * @param {string} link 解析得到的站点地址
 * @param {string} fallback 本站正式域名，通常是 BLOG.LINK
 * @returns {string} 可安全对外输出的站点地址
 */
export const sanitizeSiteLink = (link, fallback) => {
  if (typeof link !== 'string' || !link) {
    return fallback || link
  }
  return isPlaceholderSiteLink(link) ? fallback : link
}
