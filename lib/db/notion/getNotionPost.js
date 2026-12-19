import BLOG from '@/blog.config'
import { idToUuid } from 'notion-utils'
import ReactNotionX from 'react-notion-x'
import formatDate from '../../utils/formatDate'
import { fetchNotionPageBlocks } from './getPostBlocks'
import { checkStrIsNotionId, checkStrIsUuid } from '@/lib/utils'
import getPageProperties, {
  adjustPageProperties
} from './getPageProperties'
import {
  normalizeCollection,
  normalizeSchema,
  normalizePageBlock
} from './normalizeUtil'

/**
 * 根据页面ID获取文章，同时打印获取耗时
 * @param {*} pageId
 * @returns
 */
export async function fetchPageFromNotion(pageId) {
  const start = Date.now() // 开始时间

  // 获取页面内容块
  const blockMap = await fetchNotionPageBlocks(pageId, 'slug')
  const fetchEnd = Date.now() // fetchNotionPageBlocks 耗时
  console.log(`⏱ [Notion] pageId: ${pageId} fetch blocks耗时: ${fetchEnd - start}ms`)

  if (!blockMap) {
    return null
  }

  if (checkStrIsNotionId(pageId)) {
    pageId = idToUuid(pageId)
  }
  if (!checkStrIsUuid(pageId)) {
    return null
  }

  // normalizePageBlock 兼容 Notion 新老结构（block.value.value 多层嵌套），
  // 最终返回带 { id, type, properties } 的标准 pageBlock。
  // 旧代码只取了一层 `.value`，导致 properties 为 undefined、title 为 null。
  const pageBlock = normalizePageBlock(blockMap?.block?.[pageId])
  if (!pageBlock) {
    return null
  }

  // 从 blockMap 自带的 collection 中还原 schema，把加密字段名（如 `gQ~）映射回
  // title / type / category / tags / slug / summary / status 等明文属性。
  // 这样兜底路径解析出的 post 与首页列表（走 getPageProperties）完全一致。
  let properties = {}
  const collectionRaw = Object.values(blockMap?.collection || {})[0]
  const collection = normalizeCollection(collectionRaw)
  const schema = normalizeSchema(collection?.schema || {})
  if (Object.keys(schema).length > 0) {
    const tagSchema = Object.values(schema).find(
      e => e.name === BLOG.NOTION_PROPERTY_NAME.tags
    )
    try {
      properties =
        (await getPageProperties(
          pageId,
          pageBlock,
          schema,
          null,
          tagSchema?.options || []
        )) || {}
      adjustPageProperties(properties, {})
    } catch (e) {
      console.warn(`[Notion] getPageProperties failed for ${pageId}:`, e)
      properties = {}
    }
  }

  // 兜底：若 schema 解析失败，至少保证 title 与 slug 正确，避免
  // <title>null</title> 与 canonical=/undefined。
  const rawTitle = pageBlock?.properties?.title
  const fallbackTitle = Array.isArray(rawTitle)
    ? rawTitle[0]?.[0] || rawTitle[0]
    : rawTitle || null

  const result = {
    id: pageId,
    type: properties.type || pageBlock.type || 'Post',
    category: properties.category || '',
    tags: properties.tags || [],
    title: properties.title || fallbackTitle,
    slug: properties.slug || pageId,
    summary: properties.summary || '',
    status: properties.status || 'Published',
    createdTime: formatDate(
      new Date(pageBlock.created_time).toString(),
      BLOG.LANG
    ),
    lastEditedDay:
      properties.lastEditedDay ||
      formatDate(new Date(pageBlock.last_edited_time).toString(), BLOG.LANG),
    publishDay: properties.publishDay,
    fullWidth: pageBlock?.format?.page_full_width || false,
    page_cover: getPageCover(pageBlock) || BLOG.HOME_BANNER_IMAGE || null,
    pageCoverThumbnail: properties.pageCoverThumbnail || '',
    date: properties.date || {
      start_date: formatDate(
        new Date(pageBlock.last_edited_time).toString(),
        BLOG.LANG
      )
    },
    blockMap
  }

  const end = Date.now() // 总耗时
  console.log(`✅ [Notion] pageId: ${pageId} total处理耗时: ${end - start}ms`)

  return result
}

/**
 * 获取页面封面，优先级：Notion页面封面 > 站点默认封面 > null
 */
function getPageCover(postInfo) {
  const pageCover = postInfo.format?.page_cover
  if (pageCover) {
    if (pageCover.startsWith('/')) return BLOG.NOTION_HOST + pageCover
    if (pageCover.startsWith('http')) {
      console.log('ReactNotionX', ReactNotionX)
      return pageCover
    }
    // return defaultMapImageUrl(pageCover, postInfo)
    return null
  }
}
