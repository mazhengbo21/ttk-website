# TTK 飞牛 NAS Docker 部署

## 服务端口

- 官网 Astro：`4321`
- Strapi CMS：`1337`

## 常用命令

```bash
cd ~/ttk-deploy
docker compose up -d --build
docker compose logs -f ttk-website
docker compose logs -f ttk-cms
docker compose ps
```

## 持久化数据

- Strapi SQLite：`~/ttk-deploy/data/cms/tmp/data.db`
- Strapi 上传文件：`~/ttk-deploy/data/cms/uploads`
