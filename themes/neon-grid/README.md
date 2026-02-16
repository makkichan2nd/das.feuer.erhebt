# Neon Grid Theme

一个暗色风格的Hugo主题，带有浮动的网格地球背景、霓虹效果和CRT老式显示器效果。

## 特性

- 🌍 **浮动网格地球背景** - 使用Canvas绘制的3D旋转网格地球
- 📺 **CRT老式显示器效果** - 扫描线、屏幕闪烁、色差分离等复古效果
- 🎨 **霓虹配色方案** - 黑色 + 深紫色 + 霓虹红 + 霓虹蓝
- ✨ **霓虹文字效果** - 红色和蓝色文字带有发光效果
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🎭 **卡片悬停效果** - 3D透视卡片动画
- 🌙 **暗色主题** - 以黑色为主的暗色设计

## 配色方案

| 颜色 | 用途 | 十六进制值 |
|------|------|-----------|
| 黑色 | 背景色 | `#000000` |
| 深紫色 | 网格后发光 | `#2d1b4e` |
| 霓虹红 | 强调文字 | `#ff0040` |
| 霓虹蓝 | 强调文字、网格 | `#00d4ff` |

## 安装

1. 将主题文件夹复制到Hugo项目的 `themes/` 目录：
```bash
cp -r neon-grid /path/to/your/hugo/site/themes/
```

2. 在项目的 `hugo.toml` 中设置主题：
```toml
theme = "neon-grid"
```

## 配置

在 `hugo.toml` 中添加以下配置：

```toml
[params]
  # 主题颜色
  [params.colors]
    background = "#000000"
    deepPurple = "#2d1b4e"
    neonRed = "#ff0040"
    neonBlue = "#00d4ff"
    text = "#e0e0e0"
    textMuted = "#888888"
    cardBackground = "rgba(20, 10, 30, 0.85)"
    border = "rgba(0, 212, 255, 0.3)"

  # 网格地球设置
  [params.gridEarth]
    enabled = true
    rotationSpeed = 0.5
    gridColor = "rgba(0, 212, 255, 0.4)"
    glowColor = "rgba(45, 27, 78, 0.8)"
    particleCount = 100

  # CRT效果设置
  [params.crt]
    enabled = true
    scanlineColor = "rgba(0, 0, 0, 0.5)"
    scanlineSize = "2px"
    flickerOpacity = 0.03
    vignetteColor = "rgba(0, 0, 0, 0.4)"
    syncBarEnabled = true
    chromaticAberration = true
```

### CRT效果说明

主题包含以下CRT老式显示器效果：

- **扫描线** - 水平扫描线动画，模拟老式CRT显示器
- **屏幕闪烁** - 模拟CRT显示器的轻微闪烁效果
- **暗角效果** - 屏幕边缘的暗色渐变
- **同步条** - 模拟CRT显示器的水平同步条
- **色差分离** - RGB色差效果，模拟CRT显示器的色彩分离
- **屏幕发光** - 背景的轻微发光和模糊效果

## 布局文件

主题包含以下布局文件：

- `baseof.html` - 基础模板
- `home.html` - 首页
- `page.html` - 单页
- `section.html` - 分类页
- `taxonomy.html` - 分类列表
- `term.html` - 标签页

## 部分模板

- `head.html` - HTML头部
- `header.html` - 网站头部
- `footer.html` - 网站底部
- `scripts.html` - JavaScript配置

## 自定义

### 修改网格地球

编辑 `assets/js/main.js` 中的 `GridEarth` 类来调整网格地球的行为。

### 修改样式

编辑 `assets/css/main.css` 来自定义主题样式。

### 修改布局

编辑 `layouts/` 目录中的HTML模板文件。

## 许可证

MIT License
