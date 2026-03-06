# 容器编排

容器化技术彻底改变了应用程序的部署方式。

## Docker 基础

### 核心概念

- **镜像 (Image)**: 只读的运行模板
- **容器 (Container)**: 镜像的运行实例
- **仓库 (Registry)**: 镜像存储服务

### 常用命令

```bash
# 构建镜像
docker build -t myapp:1.0 .

# 运行容器
docker run -d -p 80:80 myapp:1.0

# 查看容器
docker ps

# 进入容器
docker exec -it <container-id> bash
```

## Kubernetes 入门

### 核心组件

| 组件 | 功能 |
|------|------|
| Pod | 最小部署单元 |
| Service | 服务发现与负载均衡 |
| Deployment | 声明式部署管理 |
| ConfigMap | 配置管理 |
| Secret | 敏感信息管理 |

### 基础资源示例

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web-app
  template:
    metadata:
      labels:
        app: web-app
    spec:
      containers:
      - name: web-app
        image: myapp:1.0
        ports:
        - containerPort: 80
```

## Helm 包管理

Helm 是 Kubernetes 的包管理器，简化应用的部署和管理。

### 常用命令

```bash
# 添加仓库
helm repo add stable https://charts.helm.sh/stable

# 安装应用
helm install myapp stable/nginx

# 升级应用
helm upgrade myapp ./myapp-chart

# 回滚
helm rollback myapp
```

掌握容器编排技术，实现应用程序的高效部署和管理。
