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

const Footer = props => {
  const BEI_AN = siteConfig('BEI_AN')
  const BEI_AN_LINK = siteConfig('BEI_AN_LINK')
  const BIO = siteConfig('BIO')

  // 导航菜单里的「友链」项：有子菜单时一起摊到页脚，无子菜单时回退为友链入口
  const friendMenu = (props.customMenu || []).find(
    menu =>
      menu?.slug === 'links' || menu?.title === '友链' || menu?.name === '友链'
  )
  const friendLinks = friendMenu?.subMenus?.length
    ? friendMenu.subMenus
    : friendMenu
      ? [friendMenu]
      : []

  return (
    <footer className='relative flex-shrink-0 bg-white dark:bg-[#1a191d] justify-center text-center m-auto w-full leading-6  text-gray-600 dark:text-gray-100 text-sm'>
      {/* 颜色过度区 */}
      <div
        id='color-transition'
        className='h-32 bg-gradient-to-b from-[#f7f9fe] to-white  dark:bg-[#1a191d] dark:from-inherit dark:to-inherit'
      />

      {/* 社交按钮 */}
      <div className='w-full h-24'>
        <SocialButton />
      </div>

      <br />

      {/* 底部页脚：站点矩阵与版权信息合并 */}
      <div
        id='footer-bottom'
        className='w-full flex flex-col bg-[#f1f3f7] dark:bg-[#21232A] border-t dark:border-t-[#3D3D3F]'>
        {/* 站点矩阵 / 友链：左右布局 */}
        <div className='w-full max-w-[86rem] mx-auto px-6 pt-5 pb-4 flex flex-col md:flex-row text-center'>
          {/* 左：个人站点入口 */}
          <div id='footer-sites' className='flex-1 flex flex-col md:pr-8'>
            <div className='font-semibold text-xs tracking-wider text-gray-600 dark:text-gray-300'>
              Ginon 站点
            </div>
            <div className='mt-2 flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400'>
              {GINON_SITES.map(site =>
                site.href ? (
                  <a
                    key={site.name}
                    href={site.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    title={site.desc}
                    className='hover:text-gray-800 dark:hover:text-gray-200 hover:underline underline-offset-2'>
                    {site.name}
                  </a>
                ) : (
                  <span
                    key={site.name}
                    title={site.desc}
                    className='opacity-60 cursor-default'>
                    {site.name}
                    <span className='ml-0.5 text-[10px]'>（筹备中）</span>
                  </span>
                )
              )}
            </div>
          </div>

          {/* 右：友链（取自导航菜单「友链」及其子菜单） */}
          <div className='flex-1 flex flex-col border-t md:border-t-0 md:border-l border-gray-200/70 dark:border-[#3D3D3F] mt-4 pt-4 md:mt-0 md:pt-0 md:pl-8'>
            <div className='font-semibold text-xs tracking-wider text-gray-600 dark:text-gray-300'>
              友链
            </div>
            <div className='mt-2 flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400'>
              {friendLinks.length > 0 ? (
                friendLinks.map((item, index) => {
                  const href = item.href || item.slug || '#'
                  const isExternal = /^https?:\/\//.test(href)
                  return (
                    <a
                      key={item.id || index}
                      href={href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      title={item.title || item.name}
                      className='hover:text-gray-800 dark:hover:text-gray-200 hover:underline underline-offset-2'>
                      {item.title || item.name || '友链'}
                    </a>
                  )
                })
              ) : (
                <span className='opacity-60'>暂无</span>
              )}
            </div>
          </div>
        </div>

        {/* 版权与备案信息 */}
        <div className='w-full max-w-[86rem] mx-auto flex flex-col p-3 lg:flex-row justify-between px-6 items-center border-t border-gray-200/70 dark:border-[#3D3D3F]'>
          <div id='footer-bottom-left' className='text-center lg:text-start'>
            <PoweredBy />
            <div className='flex gap-x-1'>
              <CopyRightDate />
              <a
                href={'/about'}
                className='underline font-semibold dark:text-gray-300 '>
                {siteConfig('AUTHOR')}
              </a>
              {BIO && <span className='mx-1'> | {BIO}</span>}
            </div>
          </div>

          <div id='footer-bottom-right'>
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

            {/* <h1 className='text-xs pt-4 text-light-400 dark:text-gray-400'>{title} {siteConfig('BIO') && <>|</>} {siteConfig('BIO')}</h1> */}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
