#!/usr/bin/env node
/**
 * 16688 Open API 库存与商品状态同步示例脚本
 * 官方文档: https://www.16688.com.cn/api/purchase/docs/
 *
 * 使用方式:
 *   APP_ID="你的app_id" APP_SECRET="你的secret" pnpm run sync:16688
 *
 * 说明:
 * - 该脚本依据 16688 官方文档的 HMAC-SHA256 签名规则实现，调用 POST /openApi/goods/list
 * - 拉取你店铺当前商品的实时可用库存 (available_quantity) 与上下架状态
 * - 输出结果保存为 scripts/live-stock-snapshot.json，方便你后续接入自动化更新或 CI/CD 定时构建
 */

import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'

const GATEWAY = 'https://www.16688.com.cn/openApi'
const APP_ID = process.env.APP_ID
const APP_SECRET = process.env.APP_SECRET

if (!APP_ID || !APP_SECRET) {
  console.error('缺少环境变量：请先提供 APP_ID 和 APP_SECRET')
  console.error('示例：APP_ID="your_app_id" APP_SECRET="your_secret" pnpm run sync:16688')
  process.exit(1)
}

function normalizeSignValue(value) {
  if (Array.isArray(value)) {
    return value.map(normalizeSignValue)
  }
  if (value && typeof value === 'object') {
    const sorted = {}
    for (const key of Object.keys(value).sort()) {
      sorted[key] = normalizeSignValue(value[key])
    }
    return sorted
  }
  return value
}

function canonicalValue(value) {
  if (typeof value === 'boolean') return value ? 'true' : 'false'
  if (value === null || value === undefined) return ''
  if (typeof value === 'object') {
    return JSON.stringify(normalizeSignValue(value))
  }
  return String(value)
}

function buildSign(method, controller, action, params, secret) {
  const keys = Object.keys(params)
    .filter((k) => k !== 'sign')
    .sort()
  const paramStr = keys.map((k) => `${k}=${canonicalValue(params[k])}`).join('&')
  const plain = `${method.toUpperCase()}\n${controller.toLowerCase()}\n${action.toLowerCase()}\n${paramStr}`
  return crypto.createHmac('sha256', secret).update(plain, 'utf8').digest('hex')
}

async function callOpenApi(controller, action, payload = {}) {
  const params = {
    app_id: APP_ID,
    timestamp: Math.floor(Date.now() / 1000),
    nonce: crypto.randomBytes(12).toString('hex'),
    ...payload,
  }
  params.sign = buildSign('POST', controller, action, params, APP_SECRET)

  const res = await fetch(`${GATEWAY}/${controller}/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  })
  const json = await res.json()
  if (json.code !== 1) {
    throw new Error(`16688 Open API 调用失败 [${controller}/${action}]: ${json.msg || JSON.stringify(json)}`)
  }
  return json.data
}

async function main() {
  console.log('正在从 16688 Open API 同步商品库存...')
  const allGoods = []
  let pageNo = 1
  const pageSize = 50

  while (true) {
    const data = await callOpenApi('goods', 'list', {
      page_no: pageNo,
      page_size: pageSize,
      keywords: '',
      source: '',
    })
    const list = data?.list || []
    allGoods.push(...list)
    if (allGoods.length >= (data?.total || 0) || list.length < pageSize) break
    pageNo += 1
  }

  const outPath = path.resolve(process.cwd(), 'scripts/live-stock-snapshot.json')
  const snapshot = {
    syncedAt: new Date().toISOString(),
    total: allGoods.length,
    items: allGoods.map((item) => ({
      goods_no: item.goods_no,
      name: item.name,
      available_quantity: item.available_quantity,
      unit_price: item.unit_price,
      sales_count: item.sales_count,
      delivery_method: item.delivery_method,
    })),
  }

  await fs.writeFile(outPath, JSON.stringify(snapshot, null, 2), 'utf8')
  console.log(`同步完成，共获取 ${allGoods.length} 款商品，已写入: ${outPath}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
