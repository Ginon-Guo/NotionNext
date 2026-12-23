import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import CopyRightDate from '@/components/CopyRightDate'
import PoweredBy from '@/components/PoweredBy'
import { siteConfig } from '@/lib/config'
import SocialButton from './SocialButton'
/**
 * 页脚
 * @returns
 */
// 个人站点矩阵（与 ginonhub.com 门户保持一致；未上线站点不提供链接）
const GINON_SITES = [
  { name: 'Ginon', desc: '个人门户', href: 'https://www.ginonhub.com' },
  { name: '博客', desc: '文章与随笔', href: 'https://blog.ginonhub.com' },
  { name: '财经', desc: '财经工具', href: 'https://finance.ginonhub.com' },
  {
    name: '交易复盘',
    desc: 'A 股复盘归档',
    href: 'https://trading.ginonhub.com'
  },
  { name: '旅行', desc: '筹备中' },
  { name: '摄影', desc: '筹备中' }
]

const COLUMN_TITLE_CLASS =
  'text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3'
const COLUMN_LIST_CLASS =
  'flex flex-col items-start gap-y-2.5 text-sm text-gray-500 dark:text-gray-400'
const COLUMN_LINK_CLASS =
  'w-fit hover:text-gray-900 dark:hover:text-gray-100 hover:underline underline-offset-4'

// 每列最多展示的行数，超出后自动换到下一列并与其他列顶部对齐
const MAX_ROWS_PER_COLUMN = 4

const chunkItems = items => {
  const chunks = []
  for (let i = 0; i < items.length; i += MAX_ROWS_PER_COLUMN) {
    chunks.push(items.slice(i, i + MAX_ROWS_PER_COLUMN))
  }
  return chunks.length > 0 ? chunks : [[]]
}

/**
 * 单个链接列（标题 + 纵向链接）
 * showTitle=false 时标题仍占位但不可见，保证续列链接与首列顶部对齐
 */
const LinkColumn = ({ id, title, items, showTitle = true }) => (
  <div id={id} className='min-w-[7rem]'>
    <div
      className={`${COLUMN_TITLE_CLASS} ${showTitle ? '' : 'invisible select-none'}`}>
      {title}
    </div>
    <div className={COLUMN_LIST_CLASS}>
      {items.length > 0 ? (
        items.map((item, index) =>
          item.href ? (
            <a
              key={item.key || index}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              title={item.desc || item.title || item.name}
              className={COLUMN_LINK_CLASS}>
              {item.name || item.title}
            </a>
          ) : (
            <span
              key={item.key || index}
              title={item.desc}
              className='opacity-50 cursor-default'>
              {item.name || item.title}
              {item.pending && (
                <span className='ml-0.5 text-[11px]'>（筹备中）</span>
              )}
            </span>
          )
        )
      ) : (
        <span className='opacity-50'>暂无</span>
      )}
    </div>
  </div>
)

const Footer = props => {
  const BEI_AN = siteConfig('BEI_AN')
  const BEI_AN_LINK = siteConfig('BEI_AN_LINK')
  const BIO = siteConfig('BIO')
  const TITLE = siteConfig('TITLE') || 'Ginon 博客'

  const menus = props.customMenu || []
  // 导航菜单里的「友链」项：有子菜单时一起摊到页脚，无子菜单时回退为友链入口
  const friendMenu = menus.find(
    menu =>
      menu?.slug === 'links' || menu?.title === '友链' || menu?.name === '友链'
  )
  const friendLinks = friendMenu?.subMenus?.length
    ? friendMenu.subMenus
    : friendMenu
      ? [friendMenu]
      : []

  // 「往期」栏目：取导航菜单「往期」的子菜单，缺失时用默认站内入口
  const archiveMenu = menus.find(
    menu => menu?.title === '往期' || menu?.name === '往期'
  )
  const archiveLinks = archiveMenu?.subMenus?.length
    ? archiveMenu.subMenus
    : [
        { title: '历史归档', slug: '/archive' },
        { title: '文章分类', slug: '/category' },
        { title: '文章标签', slug: '/tag' }
      ]

  // 各链接组统一成 { title, desc, href, external, pending } 结构
  const toMenuItems = list =>
    list.map((item, index) => {
      const href = item.href || item.slug || '#'
      return {
        key: item.id || index,
        title: item.title || item.name,
        href,
        external: /^https?:\/\//.test(href)
      }
    })

  const groups = [
    {
      id: 'footer-sites',
      title: 'Ginon 站点',
      items: GINON_SITES.map(site => ({
        key: site.name,
        name: site.name,
        desc: site.desc,
        href: site.href,
        external: !!site.href,
        pending: !site.href
      }))
    },
    {
      id: 'footer-friends',
      title: '友链',
      items: toMenuItems(friendLinks)
    },
    {
      id: 'footer-archive',
      title: '往期',
      items: toMenuItems(archiveLinks)
    }
  ]

  // 每组按每列最多 4 项切片，超出部分另起一列
  const columns = []
  groups.forEach(group => {
    chunkItems(group.items).forEach((chunk, index) => {
      columns.push({
        ...group,
        key: `${group.id}-${index}`,
        id: index === 0 ? group.id : `${group.id}-${index}`,
        items: chunk,
        showTitle: index === 0
      })
    })
  })

  return (
    <footer className='relative flex-shrink-0 bg-white dark:bg-[#1a191d] justify-center text-center m-auto w-full leading-6  text-gray-600 dark:text-gray-100 text-sm'>
      {/* 颜色过度区 */}
      <div
        id='color-transition'
        className='h-16 bg-gradient-to-b from-[#f7f9fe] to-white  dark:bg-[#1a191d] dark:from-inherit dark:to-inherit'
      />

      {/* 底部页脚：品牌 + 分列链接 */}
      <div
        id='footer-bottom'
        className='w-full bg-[#f1f3f7] dark:bg-[#21232A] border-t dark:border-t-[#3D3D3F] text-left'>
        <div
          id='footer-main'
          className='w-full max-w-[86rem] mx-auto px-6 pt-12 pb-10 flex flex-col md:flex-row md:items-start gap-10 md:gap-16'>
          {/* 左：站点名称 + 社交图标 */}
          <div id='footer-brand' className='md:w-64 lg:w-80 shrink-0'>
            <a
              href='/'
              title={TITLE}
              className='inline-block text-lg font-semibold text-gray-900 dark:text-gray-100 no-underline hover:no-underline'>
              {TITLE}
            </a>
            {BIO && (
              <p className='mt-1.5 text-xs text-gray-500 dark:text-gray-400'>
                {BIO}
              </p>
            )}
            <div className='mt-5'>
              <SocialButton align='start' compact />
            </div>
          </div>

          {/* 右：分列链接（每列最多 4 项，超出自动换列） */}
          <div
            id='footer-columns'
            className='flex-1 flex flex-wrap gap-x-12 gap-y-8 content-start'>
            {columns.map(col => (
              <LinkColumn key={col.key} {...col} />
            ))}
          </div>
        </div>

        {/* 版权与备案信息 */}
        <div className='border-t border-gray-200/70 dark:border-[#3D3D3F]'>
          <div className='w-full max-w-[86rem] mx-auto flex flex-col lg:flex-row justify-between px-6 py-5 gap-y-2 items-center'>
            <div
              id='footer-bottom-left'
              className='text-center lg:text-start leading-5'>
              <PoweredBy />
              <div className='flex gap-x-1 justify-center lg:justify-start'>
                <CopyRightDate />
                <a
                  href={'/about'}
                  className='underline font-semibold dark:text-gray-300 '>
                  {siteConfig('AUTHOR')}
                </a>
                {BIO && <span className='mx-1'> | {BIO}</span>}
              </div>
            </div>

            <div id='footer-bottom-right' className='leading-5'>
              {BEI_AN && (
                <>
                  <i className='fas fa-shield-alt' />{' '}
                  <a href={BEI_AN_LINK} className='mr-2'>
                    {siteConfig('BEI_AN')}
                  </a>
                </>
              )}
              <BeiAnGongAn />

              <span className='hidden busuanzi_container_site_pv'>
                <i className='fas fa-eye' />
                <span className='px-1 busuanzi_value_site_pv'> </span>{' '}
              </span>
              <span className='pl-2 hidden busuanzi_container_site_uv'>
                <i className='fas fa-users' />{' '}
                <span className='px-1 busuanzi_value_site_uv'> </span>{' '}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
