# 自动化运维

自动化是 DevOps 的灵魂，将人力从重复劳动中解放出来。

## 基础设施即代码 (IaC)

### Terraform

**声明式配置**

```hcl
resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "WebServer"
    Environment = "Production"
  }
}

resource "aws_security_group" "web" {
  name        = "web-sg"
  description = "Allow web traffic"

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
```

### Ansible

**自动化配置管理**

```yaml
---
- name: Configure web server
  hosts: webservers
  become: yes

  tasks:
    - name: Install nginx
      apt:
        name: nginx
        state: present

    - name: Start nginx
      service:
        name: nginx
        state: started
        enabled: yes

    - name: Copy config file
      copy:
        src: nginx.conf
        dest: /etc/nginx/nginx.conf
      notify: restart nginx

  handlers:
    - name: restart nginx
      service:
        name: nginx
        state: restarted
```

## 自动化测试

### 单元测试
- Jest
- PyTest
- JUnit

### 集成测试
- Selenium
- Cypress
- Playwright

### 性能测试
- JMeter
- k6
- Gatling

## 自动化部署

### 滚动更新
```bash
kubectl rollout status deployment/myapp
kubectl rollout undo deployment/myapp
```

### 蓝绿部署
```yaml
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: myapp
spec:
  replicas: 4
  strategy:
    blueGreen:
      activeService: myapp-active
      previewService: myapp-preview
```

## 自动化运维成熟度模型

| 级别 | 特征 | 自动化率 |
|------|------|----------|
| L1 | 手工操作为主 | < 10% |
| L2 | 脚本辅助 | 10-30% |
| L3 | 工具化 | 30-60% |
| L4 | 平台化 | 60-90% |
| L5 | 智能化 | > 90% |

自动化运维是一个持续改进的过程，需要循序渐进。
