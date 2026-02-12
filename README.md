# remotion_videos

基于 [Remotion](https://www.remotion.dev/) 的视频工程，用于生成春节/数学动画等 1080p 视频内容。

## 环境要求

- Node.js 18+
- npm 9+

## 安装依赖

```bash
npm install
```

## 本地预览

```bash
npm run dev
```

启动后会打开 Remotion Studio，可在界面中选择不同 Composition 预览。


## 目录结构

```text
.
├─ public/
├─ scripts/
├─ src/
│  ├─ components/
│  ├─ ConicalPendulum.tsx
│  ├─ TrigonometricAnimation.tsx
│  ├─ YearOfHorse.tsx
│  ├─ Root.tsx
│  └─ index.tsx
├─ remotion.config.ts
├─ package.json
└─ tsconfig.json
```
