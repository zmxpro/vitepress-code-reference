import type { DefaultTheme } from 'vitepress'

export const sidebar: DefaultTheme.Config['sidebar'] = {
    '/aimeta/': [
        {
          text: '我的常用提示词',
          items: [
            { text: 'MyTips', link: '/aimeta/tips' },
          ],
        }
    ],
    '/guide/': [
        {
            //分组标题1
            text: '介绍',
            collapsed: false,
            items: [
                { text: '前言', link: '/guide/preface' },
            ],
        },
        {
            //分组标题2
            text: '基础配置',
            collapsed: false,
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
            collapsed: false,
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
    '/comfyui/': [
        {
            // 分组标题1
            text: '介绍',
            items: [
                { text: 'ComfyUI', link: '/comfyui/study1' },
                { text: 'ComfyUI', link: '/comfyui/study2' },
            ],
        }
    ]
}
