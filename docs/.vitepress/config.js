import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'DevOps 在路上',
  description: '探索 DevOps 实践之路，分享最佳实践和经验总结',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: 'DevOps 工具', link: '/tools/index.md' },
      { text: '实践案例', link: '/cases/index.md' },
      { text: '关于我们', link: '/about/index.md' }
    ],
    sidebar: {
      '/tools/': [
        {
          text: 'DevOps 工具',
          items: [
            { text: '工具概览', link: '/tools/index.md' },
            { text: 'CI/CD 工具', link: '/tools/cicd.md' },
            { text: '监控告警', link: '/tools/monitoring.md' },
            { text: '容器编排', link: '/tools/containers.md' }
          ]
        }
      ],
      '/cases/': [
        {
          text: '实践案例',
          items: [
            { text: '案例概览', link: '/cases/index.md' },
            { text: '微服务架构', link: '/cases/microservices.md' },
            { text: '云原生转型', link: '/cases/cloud-native.md' },
            { text: '自动化运维', link: '/cases/automation.md' }
          ]
        }
      ],
      '/about/': [
        {
          text: '关于我们',
          items: [
            { text: '团队介绍', link: '/about/index.md' },
            { text: '联系方式', link: '/about/contact.md' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/devops-on-the-way' }
    ],
    footer: {
      message: '基于 VitePress 构建',
      copyright: 'Copyright © 2026 DevOps Team'
    }
  }
})
