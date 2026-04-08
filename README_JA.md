# AstroTUI 🌌

**[English](README.md)** | **[中文](README_ZH.md)** | **[日本語](README_JA.md)**

> 宇宙をインタラクティブに探索 — 美しいTUIで天文データベースをクエリ

[![License](https://img.shields.io/badge/License-BSD%203Clause-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-18%2B-green.svg)](https://nodejs.org/)
[![Ink](https://img.shields.io/badge/ink-6.8-ff69b4.svg)](https://github.com/vadimdemedes/ink)
[![GitHub](https://img.shields.io/badge/GitHub-inoribea%2Fastrotui-blue?logo=github)](https://github.com/inoribea/astrotui)

---

## ✨ AstroTUIとは？

**AstroTUI** は [Astro CLI](https://github.com/inoribea/astrocli) のインタラクティブターミナルインターフェースです。[Ink](https://github.com/vadimdemedes/ink)（React for CLI）で構築され、17以上の天文データベースをキーボード操作でクエリできる豊かな体験を提供します。コマンドフラグや構文を覚える必要はありません。

*サービスを選択。ターゲットを入力。結果を取得。すべて一つのインタラクティブ画面で。*

---

## 🧩 対応データソース

17の天文データベースとサービスに統一インターフェースでアクセス：

| サービス | 説明 | キー |
|---------|------|------|
| [SIMBAD](https://simbad.cds.unistra.fr/) | 天文データ＆天体同定 | `simbad` |
| [VizieR](https://vizier.cds.unistra.fr/) | カタログデータベース検索 | `vizier` |
| [ALMA](https://almascience.org/) | ALMA電波望遠鏡観測 | `alma` |
| [Gaia](https://www.cosmos.esa.int/gaia/) | ESA Gaiaミッションデータ | `gaia` |
| [IRSA](https://irsa.ipac.caltech.edu/) | 赤外線科学アーカイブ | `irsa` |
| [HEASARC](https://heasarc.gsfc.nasa.gov/) | X線・ガンマ線データ | `heasarc` |
| [JPL Horizons](https://ssd.jpl.nasa.gov/) | 太陽系暦 | `jpl` |
| [MAST](https://mast.stsci.edu/) | 宇宙望遠鏡アーカイブ (HST, JWST) | `mast` |
| [ADS](https://ui.adsabs.harvard.edu/) | 天体物理学文献検索 | `ads` |
| [NED](https://ned.ipac.caltech.edu/) | 銀河外データベース | `ned` |
| [NIST](https://physics.nist.gov/ASD/) | 原子スペクトルデータベース | `nist` |
| [NASA Exoplanet](https://exoplanetarchive.ipac.caltech.edu/) | 系外惑星カタログ | `exoplanet` |
| [SDSS](https://www.sdss.org/) | スローン・デジタル・スカイサーベイ | `sdss` |
| [ESO](https://www.eso.org/) | 欧州南方天文台 | `eso` |
| [Splatalogue](https://www.splatalogue.org/) | 分子線データベース | `splatalogue` |
| [AAVSO VSX](https://www.aavso.org/vsx/) | 変光星インデックス | `aavso` |
| [Fermi-LAT](https://fermi.gsfc.nasa.gov/) | フェルミガンマ線データ | `fermi` |

---

## 🌟 主な特徴

- **🎮 インタラクティブTUI**：キーボード操作で↑↓ナビゲーション、Tab切替、スクロール可能な結果
- **📦 17データソース**：SIMBAD、VizieR、Gaia、ALMA、ADSなどを一画面でクエリ
- **🔄 共有環境**：Astro CLIと `~/.aqc/config.ini` とPython仮想環境を共用
- **⚡ ゼロ設定**：Python自動検出、仮想環境管理、依存関係インストール
- **📊 スクロール結果**：↑↓キーで大量のクエリ結果を閲覧
- **🚀 npx対応**：`npx astrotui` ですぐ実行、グローバルインストール不要
- **🎨 美しいUI**：Ink (React for CLI) で構築

---

## 📦 インストール

### 方法1：npx（インストール不要）

```bash
npx astrotui
```

### 方法2：npmグローバルインストール

```bash
npm install -g astrotui
astrotui
```

### 方法3：ソースからインストール

```bash
git clone https://github.com/inoribea/astrotui.git
cd astrotui
npm install
npm run build
npm start
```

### 前提条件

- **Node.js** ≥ 18
- **Python** ≥ 3.11（自動検出、隔離された仮想環境で管理）

---

## 📚 使い方

```bash
astrotui
```

### キーボード操作

| 画面 | キー | 操作 |
|------|-----|------|
| **メニュー** | `↑` `↓` | サービスを選択 |
| **メニュー** | `Enter` | 決定 |
| **メニュー** | `q` | 終了 |
| **クエリ** | `Tab` | サブコマンド/クエリフィールド切替 |
| **クエリ** | `Enter` | クエリ送信 |
| **クエリ** | `Esc` | メニューに戻る |
| **結果** | `↑` `↓` | 結果をスクロール |
| **結果** | `n` | 同じサービスで新規クエリ |
| **結果** | `Esc` | メニューに戻る |
| **結果** | `q` | 終了 |
| **どこでも** | `Ctrl+C` | 強制終了 |

---

## 🔧 共有設定

AstroTUI は [Astro CLI](https://github.com/inoribea/astrocli) と同じ設定を共有します：

### 設定ファイル

`~/.aqc/config.ini` — `astrocli` と `astrotui` で共用：

```ini
[Environment]
ADS_DEV_KEY = your_key_here
# AQC_LANG = ja
# AQC_DEBUG = true
```

### 環境変数

| 変数 | 説明 | デフォルト |
|------|------|-----------|
| `AQC_PYTHON` | Pythonインタプリタパス | 自動検出 |
| `AQC_VENV_DIR` | 仮想環境ディレクトリ | `~/.cache/astroquery-cli` |
| `AQC_LANG` | 出力言語 (en/zh/ja) | `en` |
| `AQC_DEBUG` | デバッグモード有効化 | `false` |
| `ADS_DEV_KEY` | ADS APIキー | - |

---

## 🛠️ 開発

### プロジェクト構造

```
astrotui/
├── src/
│   ├── index.tsx                # エントリーポイント
│   ├── components/
│   │   ├── App.tsx              # メインコントローラ
│   │   ├── Header.tsx           # タイトルバー
│   │   ├── LoadingScreen.tsx    # 起動スピナー
│   │   ├── MainMenu.tsx         # サービス選択リスト
│   │   ├── QueryForm.tsx        # クエリ入力フォーム
│   │   └── ResultView.tsx       # スクロール可能な結果表示
│   └── utils/
│       ├── config.ts            # ~/.aqc/config.ini パーサー
│       ├── python-bridge.ts     # Python仮想環境管理
│       └── services.ts          # 17データソース定義
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

### 技術スタック

| レイヤー | 技術 |
|---------|------|
| **UIフレームワーク** | [Ink 6](https://github.com/vadimdemedes/ink) (React for CLI) |
| **ランタイム** | Node.js ≥ 18 |
| **言語** | TypeScript + TSX |
| **バンドラー** | [tsup](https://github.com/egoist/tsup) |
| **バックエンド** | [astroquery-cli](https://github.com/inoribea/astrocli) |

---

## 🤝 関連プロジェクト

- **[astrocli](https://github.com/inoribea/astrocli)** — このTUIのCLIバックエンド
- **[aqc-mcp](https://github.com/inoribea/aqc-mcp)** — AIアシスタント用MCPサーバー
- **[astroquery](https://astroquery.readthedocs.io/)** — Python天文データアクセスライブラリ
- **[Ink](https://github.com/vadimdemedes/ink)** — React CLIフレームワーク

---

## 📄 ライセンス

BSD 3-Clause ライセンス

---

## 🙏 謝辞

- [astrocli](https://github.com/inoribea/astrocli) — TUIの背後にあるCLIエンジン
- [Ink](https://github.com/vadimdemedes/ink) — Reactをターミナルで動かす
- [astroquery](https://astroquery.readthedocs.io/) — 天文データアクセスライブラリ
- [astropy](https://www.astropy.org/) — Python天文学コアライブラリ
