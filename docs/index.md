---
layout: page
title: DevOps 在路上
---

<script setup>
import { ref } from 'vue'

const cards = [
  {
    title: 'CI/CD 流水线',
    description: '探索持续集成与持续部署的最佳实践，构建高效的自动化流水线，提升交付效率。',
    image: '/images/cicd.svg',
    link: '/tools/cicd.md'
  },
  {
    title: '容器化部署',
    description: '深入 Docker 和 Kubernetes 的使用技巧，实现应用程序的容器化编排与管理。',
    image: '/images/container.svg',
    link: '/tools/containers.md'
  },
  {
    title: '监控与告警',
    description: '构建全方位的监控体系，及时发现系统异常，快速定位和解决问题。',
    image: '/images/monitoring.svg',
    link: '/tools/monitoring.md'
  },
  {
    title: '微服务架构',
    description: '从单体应用到微服务的演进之路，学习服务拆分、API 网关等关键设计。',
    image: '/images/microservices.svg',
    link: '/cases/microservices.md'
  },
  {
    title: '云原生实践',
    description: '拥抱云原生技术栈，包括 Service Mesh、Serverless 等前沿技术实践。',
    image: '/images/cloud-native.svg',
    link: '/cases/cloud-native.md'
  },
  {
    title: '自动化运维',
    description: '利用 IaC、Ansible、Terraform 等工具实现基础设施的自动化管理。',
    image: '/images/automation.svg',
    link: '/cases/automation.md'
  }
]

const scrollImages = [
  '/images/scroll1.svg',
  '/images/scroll2.svg',
  '/images/scroll3.svg',
  '/images/scroll4.svg',
  '/images/scroll5.svg',
  '/images/scroll6.svg'
]
</script>

<div class="hero-section">
  <h1>DevOps 在路上</h1>
  <p>探索 DevOps 实践之旅，分享最佳经验与工具</p>
</div>

<div class="cards-grid">
  <div v-for="card in cards" :key="card.title" class="card">
    <div class="card-image-wrapper">
      <img :src="card.image" :alt="card.title" class="card-image">
    </div>
    <div class="card-content">
      <h3 class="card-title">{{ card.title }}</h3>
      <p class="card-description">{{ card.description }}</p>
      <a :href="card.link" class="card-button">了解更多 →</a>
    </div>
  </div>
</div>

<div class="image-scroll-section">
  <div class="scroll-wrapper">
    <div class="scroll-container">
      <img
        v-for="(img, index) in [...scrollImages, ...scrollImages]"
        :key="index"
        :src="img"
        :alt="'Scroll image ' + (index + 1)"
        class="scroll-image"
      >
    </div>
  </div>
</div>

<style>
/* 页面特定样式覆盖 */
.VPContent {
  padding-top: 0;
}

.hero-section {
  margin-top: 24px;
}
</style>
