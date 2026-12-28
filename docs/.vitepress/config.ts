import markdownTypstMath from '@lowmst/markdown-it-typst-math';
/// https://github.com/jooy2/vitepress-sidebar
/// VitePress auto sidebar generator plugin. Easy to use and supports advanced customization.
import { withSidebar } from 'vitepress-sidebar';

/// https://vp.yuy1n.io
/// Enhance code blocks features for VitePress.
import {
    groupIconMdPlugin,
    groupIconVitePlugin,
} from 'vitepress-plugin-group-icons';

import { checkCellPlugin } from './check-cell';
import { inlineHighlightPlugin } from './inline-highlight';

// https://vitepress.dev/reference/site-config
export default withSidebar({
  title: 'ノート of 我',
  titleTemplate: ':title - ノート of 我',
  description: '一个简单的笔记',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
  ],
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,
  rewrites: {
    'zh-CN/:rest*': ':rest*',
  },
  vite: {
    resolve: {
      preserveSymlinks: true,
    },
    plugins: [
      groupIconVitePlugin({
        customIcon: {
          '.ps1': 'vscode-icons:file-type-powershell',
        },
      }),
    ],
    optimizeDeps: {
      exclude: [
        '@nolebase/vitepress-plugin-enhanced-readabilities/client',
        'vitepress',
        '@nolebase/ui',
      ],
    },
    ssr: {
      noExternal: [
        '@nolebase/vitepress-plugin-enhanced-readabilities',
        '@nolebase/ui',
      ],
    },
  },
  markdown: {
    config: (md) => {
      md.use(markdownTypstMath)
        .use(groupIconMdPlugin, {
          titleBar: { includeSnippet: true },
        })
        .use(inlineHighlightPlugin)
        .use(checkCellPlugin);
    },
    codeCopyButton: {
      tooltipText: '复制',
      copiedText: '已复制',
    },
  },
  router: { prefetchLinks: true },
  locales: {
    root: {
      label: '简体中文 (zh-CN)',
      lang: 'zh-CN',
    },
    en: {
      label: 'English (en)',
      lang: 'en',
    },
    ja: {
      label: '日本語 (ja)',
      lang: 'ja',
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '文章', link: '/post/Tailscale-And-Self-Hosting' },
      { text: '规范', link: '/spec' },
      { text: '书籍', link: '/books' },
      { text: 'Minecraft', link: '/Minecraft' },
      { text: '应用', link: 'https://app.note-of-me.top' },
    ],

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索',
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除查询',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关结果',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
          ja: {
            translations: {
              button: { buttonText: '検索', buttonAriaLabel: '検索' },
              modal: {
                noResultsText: '結果が見つかりません',
                footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' },
              },
            },
          },
        },
      },
    },

    socialLinks: [
      {
        icon: 'github', /// https://simpleicons.org
        link: 'https://github.com/Cierra-Runis',
        ariaLabel: 'GitHub',
      },
    ],

    editLink: {
      pattern:
        'https://github.com/Cierra-Runis/note-of-me.top/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    outline: {
      label: '页面导航',
      level: 'deep',
    },
    lastUpdated: {
      text: '最后更新于',
    },
    notFound: {
      title: '页面未找到',
      quote: '切换到别的语言试试？',
      linkLabel: '前往首页',
      linkText: '前往首页',
    },
    langMenuLabel: '多语言',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳转到内容',
  },
}, [
  {
    basePath: '/post/', /// https://vitepress-sidebar.cdget.com/guide/options#basepath
    resolvePath: '/post', /// https://vitepress-sidebar.cdget.com/guide/options#resolvepath
    collapsed: true, /// https://vitepress-sidebar.cdget.com/zhHans/guide/options#collapsed
    useTitleFromFileHeading: true, /// https://vitepress-sidebar.cdget.com/guide/options#usetitlefromfileheading
    documentRootPath: '/docs/zh-CN', /// https://vitepress-sidebar.cdget.com/guide/options#documentrootpath
    scanStartPath: '/post', /// https://vitepress-sidebar.cdget.com/guide/options#scanstartpath
    sortMenusByFrontmatterDate: true, /// https://vitepress-sidebar.cdget.com/zhHans/guide/options#sortmenusbyfrontmatterdate
    sortMenusOrderByDescending: true, /// https://vitepress-sidebar.cdget.com/zhHans/guide/options#sortmenusorderbydescending
    followSymlinks: true, /// https://vitepress-sidebar.cdget.com/guide/options#followsymlinks
  },
  {
    basePath: '/spec/',
    resolvePath: '/spec',
    useTitleFromFileHeading: true,
    includeRootIndexFile: true,
    useFolderTitleFromIndexFile: true,
    documentRootPath: '/docs/zh-CN',
    sortMenusByFrontmatterOrder: true,
    scanStartPath: '/spec',
    followSymlinks: true,
  },
  {
    basePath: '/books/',
    resolvePath: '/books',
    useTitleFromFileHeading: true,
    includeRootIndexFile: true,
    useFolderTitleFromIndexFile: true,
    documentRootPath: '/docs/zh-CN',
    sortMenusByFrontmatterOrder: true,
    scanStartPath: '/books',
    followSymlinks: true,
  },
  {
    basePath: '/Minecraft/',
    resolvePath: '/Minecraft',
    useTitleFromFileHeading: true,
    includeRootIndexFile: true,
    useFolderLinkFromSameNameSubFile: true,
    useFolderTitleFromIndexFile: true,
    documentRootPath: '/docs/zh-CN',
    sortMenusByFrontmatterOrder: true,
    scanStartPath: '/Minecraft',
    followSymlinks: true,
    collapsed: true,
    collapseFromLevel: 2,
    manualSortFileNameByPriority: [
      "index.md",
    ]
  },
]);
