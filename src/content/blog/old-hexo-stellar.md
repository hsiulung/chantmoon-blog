---
title: "\"[Hexo] Themes Stellar\""
description: "執行  hexo s / 預覽 \t http://localhost:4000/ \t http://localhost:4000/admin/  hexo g"
pubDate: 2022-03-25
tags:
- 技術/工具
category: 技術/工具
---

### 執行
* hexo s / 預覽
	* http://localhost:4000/
	* http://localhost:4000/admin/
* hexo g / 重新產生
* hexo d / 發行


hexo clean && hexo g && hexo s
hexo clean && hexo g && hexo d

### Stellar
* https://xaoxuu.com/wiki/stellar/wiki-settings/#%E9%A1%B9%E7%9B%AE%E7%9A%84-GitHub-%E4%BB%93%E5%BA%93%E4%BF%A1%E6%81%AF


### 安裝
1. Hexo
install
https://nodejs.org/en/

2. init
npm install -g hexo-cli
npm install //安裝 Hexo
npm install hexo-deployer-git –save //安裝 git 部署套件

3. setting
git config –global user.email “hsiulung417@hotmail.com“
git config –global user.name “hsiulung”

---

## Quick Start

### Create a new post

``` bash
$ hexo new "My New Post"
```

More info: [Writing](https://hexo.io/docs/writing.html)

### Run server

``` bash
$ hexo server
```

More info: [Server](https://hexo.io/docs/server.html)

### Generate static files

``` bash
$ hexo generate
```

More info: [Generating](https://hexo.io/docs/generating.html)

### Deploy to remote sites

``` bash
$ hexo deploy
```

More info: [Deployment](https://hexo.io/docs/one-command-deployment.html)
