# Solana Journal CRUD App

> 🎓 Solana Bootcamp 学习项目 - 基于 Anchor 框架的链上日记本 CRUD 应用

## 项目简介

这是一个全栈 Solana dApp，实现了链上日记的创建、读取、更新和删除功能。

**功能特性：**
- ✅ 创建日记条目（Create）
- ✅ 查看所有日记（Read）
- ✅ 更新日记内容（Update）
- ✅ 删除日记条目（Delete）

## 技术栈

| 层级       | 技术                     |
| ---------- | ------------------------ |
| 智能合约   | Rust + Anchor            |
| 前端框架   | Next.js 15 + React 19    |
| UI 组件    | Tailwind CSS + shadcn/ui |
| 状态管理   | TanStack Query           |
| Solana SDK | Gill + Wallet UI         |
| SDK 生成   | Codama                   |

## 项目结构

```
crud-app/
├── anchor/                 # Anchor 合约
│   ├── programs/crudapp/   # 合约源码
│   │   └── src/lib.rs      # 主合约文件
│   ├── tests/              # 合约测试
│   └── target/idl/         # IDL 文件
│
├── src/                    # 前端代码
│   ├── app/                # Next.js 页面
│   ├── components/         # 通用组件
│   └── features/crudapp/   # CRUD 功能模块
│       ├── data-access/    # 链交互逻辑
│       └── ui/             # UI 组件
│
└── package.json
```

## 快速开始

### 环境要求

- Node.js >= 18
- Rust & Cargo
- Solana CLI
- Anchor CLI

### 安装依赖

```bash
npm install
```

### 本地开发

**1. 构建合约并生成 SDK：**

```bash
npm run setup
```

**2. 启动本地验证器（终端 1）：**

```bash
npm run anchor-localnet
```

**3. 启动前端开发服务器（终端 2）：**

```bash
npm run dev
```

访问 http://localhost:3000

### 部署到 Devnet

```bash
npm run anchor deploy --provider.cluster devnet
```

## 合约说明

合约地址：`78TLUkd8DL87ha4JB7DVG2G8dLXKpfaRfdnHJTgUsWct`

### 指令

| 指令                   | 说明                      |
| ---------------------- | ------------------------- |
| `create_journal_entry` | 创建新日记，使用 PDA 存储 |
| `update_journal_entry` | 更新日记内容              |
| `delete_journal_entry` | 删除日记并回收租金        |

### 账户结构

```rust
pub struct JournalEntryState {
    pub owner: Pubkey,      // 所有者
    pub title: String,      // 标题 (max 50)
    pub body: String,       // 内容 (max 1000)
}
```

### PDA 推导

```rust
seeds = [title.as_bytes(), owner.key().as_ref()]
```

## 常用命令

| 命令                      | 说明               |
| ------------------------- | ------------------ |
| `npm run dev`             | 启动前端开发服务器 |
| `npm run build`           | 构建生产版本       |
| `npm run anchor-build`    | 构建 Anchor 合约   |
| `npm run anchor-test`     | 运行合约测试       |
| `npm run anchor-localnet` | 启动本地验证器     |
| `npm run codama:js`       | 重新生成 JS SDK    |

## 学习资源

- [Solana 官方文档](https://solana.com/docs)
- [Anchor 框架文档](https://www.anchor-lang.com/)
- [Gill SDK](https://gill.site/)

## License

MIT
