import type { DefaultTheme } from 'vitepress'
import { devDependencies } from '../../../package.json'

export const nav: DefaultTheme.Config['nav'] = [
  { text: '首页', link: '/' },
  {
    text: 'AI自媒体',
    items: [
      {
        text: '我的常用提示词',
        items: [
          { text: 'MyTips', link: '/aimeta/tips' },
        ],
      }
    ],
  },
  {
    text: '🍉指南',
    items: [
      {
          //分组标题1
          text: '介绍',
          items: [
              { text: '前言', link: '/guide/preface' },
          ],
      },
      {
          //分组标题2
          text: '基础配置',
          items: [
              { text: '快速上手', link: '/guide/getting-started' },
              { text: '配置', link: '/guide/configuration' },
              { text: '页面', link: '/guide/page' },
              { text: 'Frontmatter', link: '/guide/frontmatter' },
          ],
      },
      {
          //分组标题3
          text: '进阶玩法',
          items: [
              { text: 'Markdown', link: '/guide/markdown' },
              { text: '团队', link: '/guide/team' },
              { text: '多语言', link: '/guide/multi-language' },
              { text: 'DocSearch', link: '/guide/docsearch' },
              { text: '静态部署', link: '/guide/assets' },
              { text: '样式美化', link: '/guide/style' },
              { text: '组件', link: '/guide/components' },
              { text: '布局插槽', link: '/guide/layout' },
              { text: '插件', link: '/guide/plugin' },
              { text: '更新及卸载', link: '/guide/update' },
              { text: '搭建导航', link: '/nav/' },
              { text: '永久链接', link: '/guide/permalink/' },
          ],
      }
    ],
  },
  {
    text: '🍉ComfyUI',
    items: [
      {
        // 分组标题1
        text: '介绍',
        items: [
          { text: 'ComfyUI', link: '/comfyui/study1' },
          { text: 'ComfyUI', link: '/comfyui/study2' },
        ],
      }
    ],
  },
  { text: `VitePress ${devDependencies.vitepress.replace('^', '')}`, link: 'https://vitepress.dev/zh/', noIcon: true },
  { text: '更新日志', link: '/' },
]