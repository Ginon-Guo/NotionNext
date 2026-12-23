/* eslint-disable react/no-unknown-property */
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  return (
    <style jsx global>{`
      /* Heo 主题的品牌色与表面样式 */
      #theme-heo {
        --blog-bg: #eef0fb;
        --blog-bg-end: #f5f7fd;
        --blog-surface: rgba(255, 255, 255, 0.88);
        --blog-surface-solid: #ffffff;
        --blog-line: rgba(112, 123, 181, 0.2);
        --blog-line-strong: rgba(99, 102, 241, 0.52);
        --blog-accent: #5058c8;
        --blog-soft: rgba(99, 102, 241, 0.1);
        --blog-shadow: 0 4px 16px rgba(73, 83, 142, 0.08);
        --blog-shadow-hover: 0 9px 24px rgba(73, 83, 142, 0.16);
        background: radial-gradient(ellipse at 8% 0%, rgba(189, 184, 244, 0.28), transparent 36rem),
          radial-gradient(ellipse at 95% 12%, rgba(156, 218, 234, 0.22), transparent 38rem),
          linear-gradient(180deg, var(--blog-bg), var(--blog-bg-end));
      }

      .dark #theme-heo {
        --blog-bg: #181b2a;
        --blog-bg-end: #141722;
        --blog-surface: rgba(36, 40, 57, 0.94);
        --blog-surface-solid: #242839;
        --blog-line: rgba(165, 177, 224, 0.2);
        --blog-line-strong: rgba(165, 180, 252, 0.55);
        --blog-accent: #b5b9ff;
        --blog-soft: rgba(165, 180, 252, 0.14);
        --blog-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
        --blog-shadow-hover: 0 9px 24px rgba(0, 0, 0, 0.28);
      }

      #theme-heo .blog-post-card,
      #theme-heo .blog-notice,
      #theme-heo .blog-search-card,
      #theme-heo .blog-archive-panel,
      #theme-heo #category-bar,
      #theme-heo #sideRight .card:not(.blog-profile-card),
      #theme-heo #sideRight > .sticky > div.border,
      #theme-heo .article {
        background-color: var(--blog-surface);
        border-color: var(--blog-line);
        border-radius: 18px;
        box-shadow: var(--blog-shadow);
      }

      #theme-heo .blog-post-card:hover,
      #theme-heo .blog-notice:hover,
      #theme-heo #category-bar:hover,
      #theme-heo #sideRight .card:not(.blog-profile-card):hover {
        border-color: var(--blog-line-strong);
        box-shadow: var(--blog-shadow-hover);
      }

      #theme-heo .blog-post-card a:hover,
      #theme-heo .blog-post-card:hover .menu-link,
      #theme-heo .blog-notice:hover {
        color: var(--blog-accent);
      }

      #theme-heo .blog-tag {
        background: var(--blog-soft);
        color: var(--blog-accent);
        border: 1px solid var(--blog-line);
        margin: 2px;
      }

      #theme-heo .blog-search-input {
        background: var(--blog-surface-solid);
        border: 1px solid var(--blog-line);
        border-radius: 999px;
      }

      #theme-heo .blog-search-input:focus {
        border-color: var(--blog-line-strong);
        box-shadow: var(--blog-shadow);
      }

      #theme-heo .blog-tag:hover,
      #theme-heo #category-bar-items > div:hover,
      #theme-heo #category-bar-items > div.bg-indigo-600 {
        background: #555ed2;
        color: #fff;
      }

      #theme-heo .blog-profile-card {
        background: linear-gradient(145deg, #555ed2, #6976df 58%, #458bbd);
        border-color: rgba(255, 255, 255, 0.28);
        border-radius: 20px;
        box-shadow: var(--blog-shadow);
      }

      .dark #theme-heo .blog-profile-card {
        background: linear-gradient(145deg, #3d438f, #4c559f 58%, #306586);
      }

      #theme-heo #banners {
        background-color: var(--blog-surface);
        border-color: var(--blog-line);
        border-radius: 18px;
        box-shadow: var(--blog-shadow);
      }

      #theme-heo #banner-title {
        color: var(--blog-accent);
      }

      #theme-heo #bannerGroup > div:nth-child(2) > a:nth-child(1) {
        background: linear-gradient(120deg, #505dcc, #7784e7);
      }

      #theme-heo #bannerGroup > div:nth-child(2) > a:nth-child(2) {
        background: linear-gradient(120deg, #7354c8, #a267ce);
      }

      #theme-heo #bannerGroup > div:nth-child(2) > a:nth-child(3) {
        background: linear-gradient(120deg, #247da0, #3aa69e);
      }

      #theme-heo #bannerGroup > div:nth-child(2) > a {
        border: 1px solid var(--blog-line);
        box-shadow: var(--blog-shadow);
      }

      #theme-heo #today-card #card-body {
        border-radius: 18px;
        box-shadow: var(--blog-shadow);
      }

      #theme-heo #post-bg > div {
        background-color: #5059bc;
      }

      #theme-heo #post-bg .coverdiv::after {
        box-shadow: 110px -130px 500px 100px rgba(80, 89, 188, 0.8) inset !important;
      }

      .dark #theme-heo #post-bg > div {
        background-color: #353b83;
      }

      .dark #theme-heo #post-bg .coverdiv::after {
        box-shadow: 110px -130px 500px 100px rgba(53, 59, 131, 0.8) inset !important;
      }

      #theme-heo #footer-bottom {
        background: var(--blog-surface-solid);
        border-color: var(--blog-line);
      }

      #theme-heo > footer,
      #theme-heo #color-transition {
        background: var(--blog-bg-end);
      }

      #theme-heo :where(button, a, input, textarea, select):focus-visible {
        outline: 2px solid var(--blog-accent);
        outline-offset: 2px;
      }

      @media (prefers-reduced-motion: reduce) {
        #theme-heo .blog-post-card,
        #theme-heo .blog-notice,
        #theme-heo .blog-tag {
          transition-duration: 0.01ms;
        }
      }

      body {
        background-color: #f7f9fe;
      }

      // 公告栏中的字体固定白色
      #theme-heo #announcement-content .notion {
        color: white;
      }

      ::-webkit-scrollbar-thumb {
        background: rgba(60, 60, 67, 0.4);
        border-radius: 8px;
        cursor: pointer;
      }

      ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }

      #more {
        white-space: nowrap;
      }

      .today-card-cover {
        -webkit-mask-image: linear-gradient(to top, transparent 5%, black 70%);
        mask-image: linear-gradient(to top, transparent 5%, black 70%);
      }

      .recent-top-post-group::-webkit-scrollbar {
        display: none;
      }

      .scroll-hidden::-webkit-scrollbar {
        display: none;
      }

      * {
        box-sizing: border-box;
      }

      // 标签滚动动画
      .tags-group-wrapper {
        animation: rowup 60s linear infinite;
      }

      @keyframes rowup {
        0% {
          transform: translateX(0%);
        }
        100% {
          transform: translateX(-50%);
        }
      }
    `}</style>
  )
}

export { Style }

