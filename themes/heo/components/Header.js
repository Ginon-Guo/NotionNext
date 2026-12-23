import { siteConfig } from '@/lib/config'
import { isBrowser } from '@/lib/utils'
import throttle from 'lodash.throttle'
import { useRouter } from 'next/router'
import { useCallback, useEffect, useRef, useState } from 'react'
import DarkModeButton from './DarkModeButton'
import Logo from './Logo'
import { MenuListTop } from './MenuListTop'
import RandomPostButton from './RandomPostButton'
import ReadingProgress from './ReadingProgress'
import SearchButton from './SearchButton'
import SlideOver from './SlideOver'

/**
 * 页头：顶部导航
 * @param {*} param0
 * @returns
 */
const Header = props => {
  const [fixedNav, setFixedNav] = useState(false)
  const [textWhite, setTextWhite] = useState(false)
  const [navBgWhite, setBgWhite] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const router = useRouter()
  const slideOverRef = useRef()

  const toggleMenuOpen = () => {
    slideOverRef?.current?.toggleSlideOvers()
  }

  /**
   * 根据滚动条，切换导航栏样式
   */
  const scrollTrigger = useCallback(
    throttle(() => {
      const scrollS = window.scrollY
      // 导航栏设置 白色背景
      if (scrollS <= 1) {
        setFixedNav(false)
        setBgWhite(false)
        setTextWhite(false)

        // 文章详情页特殊处理
        if (document?.querySelector('#post-bg')) {
          setFixedNav(true)
          setTextWhite(true)
        }
      } else {
        // 向下滚动后的导航样式
        setFixedNav(true)
        setTextWhite(false)
        setBgWhite(true)
      }
    }, 100)
  )
  useEffect(() => {
    scrollTrigger()
  }, [router])

  // 监听滚动
  useEffect(() => {
    window.addEventListener('scroll', scrollTrigger)
    return () => {
      window.removeEventListener('scroll', scrollTrigger)
    }
  }, [])

  // 导航栏根据滚动轮播菜单内容
  useEffect(() => {
    let prevScrollY = 0
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY
          if (currentScrollY > prevScrollY) {
            setActiveIndex(1) // 向下滚动时设置activeIndex为1
          } else {
            setActiveIndex(0) // 向上滚动时设置activeIndex为0
          }
          prevScrollY = currentScrollY
          ticking = false
        })
        ticking = true
      }
    }

    if (isBrowser) {
      window.addEventListener('scroll', handleScroll)
    }

    return () => {
      if (isBrowser) {
        window.removeEventListener('scroll', handleScroll)
      }
    }
  }, [])

  return (
    <>
      <style jsx>{`
        @keyframes fade-in-down {
          0% {
            opacity: 0.5;
            transform: translateY(-30%);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          0% {
            opacity: 0.5;
            transform: translateY(30%);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-down {
          animation: fade-in-down 0.3s ease-in-out;
        }

        .fade-in-up {
          animation: fade-in-up 0.3s ease-in-out;
        }
      `}</style>

      <style jsx global>{`
        #nav {
          --nav-glass: rgba(245, 247, 255, 0.76);
          --nav-pill: rgba(233, 237, 255, 0.68);
          --nav-edge: rgba(255, 255, 255, 0.88);
          --nav-line: rgba(105, 119, 181, 0.18);
          --nav-hover: rgba(99, 102, 241, 0.13);
          --nav-shadow: rgba(65, 76, 132, 0.12);
          --nav-menu-bg: #f7f8ff;
          --nav-menu-text: #28324c;
          --nav-menu-hover: #e2e6ff;
          --nav-menu-hover-text: #353ea8;
        }

        .dark #nav,
        #nav[data-cover='true'] {
          --nav-glass: rgba(27, 31, 45, 0.78);
          --nav-pill: rgba(48, 54, 78, 0.7);
          --nav-edge: rgba(195, 204, 255, 0.2);
          --nav-line: rgba(170, 183, 235, 0.18);
          --nav-hover: rgba(165, 180, 252, 0.18);
          --nav-shadow: rgba(0, 0, 0, 0.24);
          --nav-menu-bg: #242a42;
          --nav-menu-text: #f1f3ff;
          --nav-menu-hover: #39447a;
          --nav-menu-hover-text: #ffffff;
        }

        #nav::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background: var(--nav-glass);
          border-bottom: 1px solid var(--nav-line);
          box-shadow: inset 0 1px 0 var(--nav-edge);
          backdrop-filter: blur(18px) saturate(145%);
          -webkit-backdrop-filter: blur(18px) saturate(145%);
        }

        #nav.is-scrolled::before {
          box-shadow: inset 0 1px 0 var(--nav-edge), 0 4px 18px var(--nav-shadow);
        }

        #nav #nav-mobile,
        #nav .blog-nav-actions {
          background: var(--nav-pill);
          border: 1px solid var(--nav-edge);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 var(--nav-edge), 0 2px 9px var(--nav-shadow);
        }

        #nav #nav-mobile {
          width: auto;
          padding: 3px 6px;
          gap: 2px;
        }

        #nav #nav-mobile > div > a,
        #nav #nav-mobile > div > div {
          border-radius: 999px;
        }

        #nav #nav-mobile > div > a:hover,
        #nav #nav-mobile > div > div:hover {
          background: var(--nav-hover);
        }

        #nav #nav-mobile > div > ul {
          background: var(--nav-menu-bg);
          border: 1px solid var(--nav-line);
          box-shadow: 0 8px 24px var(--nav-shadow);
          backdrop-filter: blur(18px) saturate(145%) !important;
          -webkit-backdrop-filter: blur(18px) saturate(145%);
        }

        #nav #nav-mobile > div > ul > li,
        #nav #nav-mobile > div > ul > li a {
          color: var(--nav-menu-text);
        }

        #nav #nav-mobile > div > ul > li:hover,
        #nav #nav-mobile > div > ul > li:focus-within {
          background: var(--nav-menu-hover);
        }

        #nav #nav-mobile > div > ul > li:hover,
        #nav #nav-mobile > div > ul > li:hover a,
        #nav #nav-mobile > div > ul > li:focus-within,
        #nav #nav-mobile > div > ul > li:focus-within a {
          color: var(--nav-menu-hover-text);
        }

        #nav .blog-nav-actions {
          width: auto;
          padding: 2px 5px;
        }

        @supports not (backdrop-filter: blur(1px)) {
          #nav::before {
            background: rgb(245, 247, 255);
          }
          .dark #nav::before,
          #nav[data-cover='true']::before {
            background: rgb(27, 31, 45);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #nav,
          #nav #nav-mobile,
          #nav #nav-mobile > div > ul {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* fixed时留白高度 */}
      {fixedNav && !document?.querySelector('#post-bg') && (
        <div className='h-16'></div>
      )}

      {/* 顶部导航菜单栏 */}
      <nav
        id='nav'
        data-cover={textWhite ? 'true' : 'false'}
        className={`z-20 h-16 top-0 w-full duration-300 transition-all
            ${fixedNav ? 'fixed' : 'relative'}
            ${textWhite ? 'text-white ' : 'text-black dark:text-white'}  
            ${navBgWhite ? 'is-scrolled' : ''}`}>
        <div className='flex h-full mx-auto justify-between items-center max-w-[86rem] px-6'>
          {/* 左侧logo */}
          <Logo {...props} />

          {/* 中间菜单 */}
          <div
            id='nav-bar-swipe'
            className={`hidden lg:flex flex-grow flex-col items-center justify-center h-full relative w-full`}>
            <div
              className={`absolute transition-all duration-700 ${activeIndex === 0 ? 'opacity-100 mt-0' : '-mt-20 opacity-0 invisible'}`}>
              <MenuListTop {...props} />
            </div>
            <div
              className={`absolute transition-all duration-700 ${activeIndex === 1 ? 'opacity-100 mb-0' : '-mb-20 opacity-0 invisible'}`}>
              <div className='font-bold text-center text-light-400 dark:text-gray-400'>
                {siteConfig('AUTHOR') || siteConfig('TITLE')}{' '}
                {siteConfig('BIO') && <>|</>} {siteConfig('BIO')}
              </div>
            </div>
          </div>

          {/* 右侧固定 */}
          <div className='blog-nav-actions flex flex-shrink-0 justify-end items-center'>
            <RandomPostButton {...props} />
            <SearchButton {...props} />
            {!JSON.parse(siteConfig('THEME_SWITCH')) && (
              <div className='hidden md:block'>
                <DarkModeButton {...props} />
              </div>
            )}
            <ReadingProgress />

            {/* 移动端菜单按钮 */}
            <div
              onClick={toggleMenuOpen}
              className='flex lg:hidden w-8 justify-center items-center h-8 cursor-pointer'>
              <i className='fas fa-bars' />
            </div>
          </div>

          {/* 右边侧拉抽屉 */}
          <SlideOver cRef={slideOverRef} {...props} />
        </div>
      </nav>
    </>
  )
}

export default Header
