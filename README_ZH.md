# AstroTUI 🌌

**[English](README.md)** | **[中文](README_ZH.md)** | **[日本語](README_JA.md)**

> 交互式探索宇宙 — 美观的 TUI 天文数据库查询工具

[![License](https://img.shields.io/badge/License-BSD%203Clause-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-18%2B-green.svg)](https://nodejs.org/)
[![Ink](https://img.shields.io/badge/ink-6.8-ff69b4.svg)](https://github.com/vadimdemedes/ink)
[![GitHub](https://img.shields.io/badge/GitHub-inoribea%2Fastrotui-blue?logo=github)](https://github.com/inoribea/astrotui)

---

## ✨ AstroTUI 是什么？

**AstroTUI** 是 [Astro CLI](https://github.com/inoribea/astrocli) 的交互式终端界面。基于 [Ink](https://github.com/vadimdemedes/ink)（React for CLI）构建，提供丰富的键盘驱动体验，可查询 17+ 个天文数据库——无需记忆命令行参数。

*选择数据源。输入目标。获取结果。一个交互式界面搞定一切。*

---

## 🧩 支持的数据源

通过统一的交互界面访问 17 个天文数据库：

| 服务 | 说明 | 键名 |
|------|------|------|
| [SIMBAD](https://simbad.cds.unistra.fr/) | 天文数据与天体证认 | `simbad` |
| [VizieR](https://vizier.cds.unistra.fr/) | 星表数据库搜索 | `vizier` |
| [ALMA](https://almascience.org/) | ALMA 射电望远镜观测 | `alma` |
| [Gaia](https://www.cosmos.esa.int/gaia/) | ESA 盖亚任务数据 | `gaia` |
| [IRSA](https://irsa.ipac.caltech.edu/) | 红外科学档案 | `irsa` |
| [HEASARC](https://heasarc.gsfc.nasa.gov/) | X 射线和伽马射线数据 | `heasarc` |
| [JPL Horizons](https://ssd.jpl.nasa.gov/) | 太阳系历表 | `jpl` |
| [MAST](https://mast.stsci.edu/) | 空间望远镜档案 (HST, JWST) | `mast` |
| [ADS](https://ui.adsabs.harvard.edu/) | 天体物理文献搜索 | `ads` |
| [NED](https://ned.ipac.caltech.edu/) | 河外星系数据库 | `ned` |
| [NIST](https://physics.nist.gov/ASD/) | 原子光谱数据库 | `nist` |
| [NASA 系外行星](https://exoplanetarchive.ipac.caltech.edu/) | 系外行星目录 | `exoplanet` |
| [SDSS](https://www.sdss.org/) | 斯隆数字巡天 | `sdss` |
| [ESO](https://www.eso.org/) | 欧洲南方天文台 | `eso` |
| [Splatalogue](https://www.splatalogue.org/) | 分子谱线数据库 | `splatalogue` |
| [AAVSO VSX](https://www.aavso.org/vsx/) | 变星指数 | `aavso` |
| [Fermi-LAT](https://fermi.gsfc.nasa.gov/) | 费米伽马射线数据 | `fermi` |

---

## 🌟 主要特性

- **🎮 交互式 TUI**：键盘驱动界面，↑↓ 导航、Tab 切换、可滚动结果
- **📦 17 个数据源**：一个界面查询 SIMBAD、VizieR、Gaia、ALMA、ADS 等
- **🔄 共享环境**：与 Astro CLI 共用 `~/.aqc/config.ini` 和 Python 虚拟环境
- **⚡ 零配置**：自动检测 Python、管理虚拟环境、安装依赖
- **📊 可滚动结果**：↑↓ 键浏览大量查询结果
- **🚀 npx 即用**：`npx astrotui` 直接运行，无需全局安装
- **🎨 精美 UI**：基于 Ink (React for CLI) 构建

---

## 📦 安装

### 方式一：npx（无需安装）

```bash
npx astrotui
```

### 方式二：npm 全局安装

```bash
npm install -g astrotui
astrotui
```

### 方式三：从源码安装

```bash
git clone https://github.com/inoribea/astrotui.git
cd astrotui
npm install
npm run build
npm start
```

### 前置要求

- **Node.js** ≥ 18
- **Python** ≥ 3.11（自动检测，在隔离的虚拟环境中管理）

---

## 📚 使用方法

```bash
astrotui
```

### 键盘操作

| 界面 | 按键 | 操作 |
|------|------|------|
| **主菜单** | `↑` `↓` | 导航服务列表 |
| **主菜单** | `Enter` | 选择服务 |
| **主菜单** | `q` | 退出 |
| **查询** | `Tab` | 切换子命令/查询字段 |
| **查询** | `Enter` | 提交查询 |
| **查询** | `Esc` | 返回菜单 |
| **结果** | `↑` `↓` | 滚动结果 |
| **结果** | `n` | 同服务新查询 |
| **结果** | `Esc` | 返回菜单 |
| **结果** | `q` | 退出 |
| **任意** | `Ctrl+C` | 强制退出 |

---

## 🔧 共享配置

AstroTUI 与 [Astro CLI](https://github.com/inoribea/astrocli) 共享相同的配置：

### 配置文件

`~/.aqc/config.ini` —— `astrocli` 和 `astrotui` 共用：

```ini
[Environment]
ADS_DEV_KEY = your_key_here
# AQC_LANG = zh
# AQC_DEBUG = true
```

### 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `AQC_PYTHON` | Python 解释器路径 | 自动检测 |
| `AQC_VENV_DIR` | 虚拟环境目录 | `~/.cache/astroquery-cli` |
| `AQC_LANG` | 输出语言 (en/zh/ja) | `en` |
| `AQC_DEBUG` | 启用调试模式 | `false` |
| `ADS_DEV_KEY` | ADS API 密钥 | - |

### 共享资源

| 资源 | 路径 | 共享项目 |
|------|------|----------|
| 配置 | `~/.aqc/config.ini` | `astrocli` |
| Python 虚拟环境 | `~/.cache/astroquery-cli/venv` | `astrocli` |
| Python 包 | `astroquery-cli` (PyPI) | `astrocli` |

---

## 🛠️ 开发

### 项目结构

```
astrotui/
├── src/
│   ├── index.tsx                # 入口
│   ├── components/
│   │   ├── App.tsx              # 主控制器
│   │   ├── Header.tsx           # 标题栏
│   │   ├── LoadingScreen.tsx    # 启动加载
│   │   ├── MainMenu.tsx         # 服务选择列表
│   │   ├── QueryForm.tsx        # 查询输入表单
│   │   └── ResultView.tsx       # 可滚动结果展示
│   └── utils/
│       ├── config.ts            # ~/.aqc/config.ini 解析
│       ├── python-bridge.ts     # Python 虚拟环境管理
│       └── services.ts          # 17 个数据源定义
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

### 技术栈

| 层级 | 技术 |
|------|------|
| **UI 框架** | [Ink 6](https://github.com/vadimdemedes/ink) (React for CLI) |
| **运行时** | Node.js ≥ 18 |
| **语言** | TypeScript + TSX |
| **打包** | [tsup](https://github.com/egoist/tsup) |
| **后端** | [astroquery-cli](https://github.com/inoribea/astrocli) |

---

## 🤝 相关项目

- **[astrocli](https://github.com/inoribea/astrocli)** — 本 TUI 的 CLI 后端
- **[aqc-mcp](https://github.com/inoribea/aqc-mcp)** — AI 助手 MCP 服务器
- **[astroquery](https://astroquery.readthedocs.io/)** — Python 天文数据访问库
- **[Ink](https://github.com/vadimdemedes/ink)** — React CLI 框架

---

## 📄 许可证

BSD 3-Clause 许可证

---

## 🙏 致谢

- [astrocli](https://github.com/inoribea/astrocli) — TUI 背后的 CLI 引擎
- [Ink](https://github.com/vadimdemedes/ink) — 让 React 在终端中运行
- [astroquery](https://astroquery.readthedocs.io/) — 天文数据访问库
- [astropy](https://www.astropy.org/) — Python 天文学核心库
