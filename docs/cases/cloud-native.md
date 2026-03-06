# 云原生实践

云原生技术帮助企业在云环境中构建和运行可弹性扩展的应用。

## 云原生核心

### CNCF 定义

云原生技术有利于各组织在公有云、私有云和混合云等新型动态环境中，构建和运行可弹性扩展的应用。

### 核心技术栈

- **容器化**: Docker, containerd
- **编排**: Kubernetes
- **服务网格**: Istio, Linkerd
- **不可变基础设施**: Terraform, Pulumi
- **声明式 API**: Kubernetes 风格

## 迁移路径

### 传统应用改造

```
传统应用 → 容器化 → 微服务化 → 云原生
```

### 实施步骤

1. **评估规划**: 评估应用现状，制定迁移计划
2. **容器化**: 将应用打包为容器镜像
3. **编排部署**: 使用 Kubernetes 进行部署
4. **服务网格**: 引入服务治理能力
5. **持续优化**: 监控、调优、迭代

## 最佳实践

### 镜像管理

```dockerfile
# 多阶段构建减小镜像体积
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/server.js"]
```

### 资源限制

```yaml
resources:
  requests:
    memory: "256Mi"
    cpu: "250m"
  limits:
    memory: "512Mi"
    cpu: "500m"
```

### 健康检查

```yaml
livenessProbe:
  httpGet:
    path: /health
    port: 8080
  initialDelaySeconds: 30
  periodSeconds: 10
readinessProbe:
  httpGet:
    path: /ready
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 5
```

拥抱云原生，释放云计算的全部潜力。
