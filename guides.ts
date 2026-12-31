import { PRODUCTS, STORE_CONFIG, getCheckoutUrl } from './src/data/catalog'
import type { Plugin } from 'vite'

const base = 'https://aixingqiu.pages.dev/'
const guides = [
  ['openai','chatgpt','ChatGPT Plus 和 Pro 月卡怎么选','先看账号页面。这里的四款月卡都要求个人账号已恢复 Free。取消续订后如果仍显示 Plus，请等本期结束。再按需要对照 Plus、Pro 5X、200 和 500，确认订单上的档位。'],
  ['gemini','gemini','Gemini Pro 与 Ultra 月卡的账号要求','先区分“目前没有会员”和“从未订阅过”。Pro 要看当前会员状态，Ultra 5X 另有付款资料要求。用过试用的用户请先确认资格。涉及支付资料的变更，请先了解对其他服务的影响。'],
  ['grok','grok','Grok Plus 月卡与 Premium 兑换码怎么选','先核对付款地区。这里的 Plus 标注为墨西哥区，Premium 兑换码标注为美国区。若地区不匹配，请暂停购买。已有有效会员也要先确认能否叠加。'],
  ['claude','claude','Claude Pro 直充与 Max 兑换码的区别','Pro 有 iOS 直充和兑换码两种方式。Max 兑换码还分 5X 和 20X。美国区兑换码发出后无法更换地区或档位，请先核对付款地区，缺货时可回商城咨询补货。']
]
const escape = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function guidePages(): Plugin {
  return { name:'store-guides', generateBundle(){
    const emit = (fileName:string,source:string) => this.emitFile({type:'asset',fileName,source})
    const links = guides.map(([,slug,title])=>[title,base+slug+'/'])
    const nav = links.map(([title,url])=>`<a href="${url}">${title}</a>`).join(' · ')
    for(const [brand,slug,title,intro] of guides){
      const cards = PRODUCTS.filter(p=>p.brand===brand).map(p=>`<article>
<h2>${escape(p.name)}</h2><p>${escape(p.duration)} · ${escape(p.region)}</p>
<p>${escape(p.checkoutWarning)}</p>
${p.stockStatus==='out'?'快照显示缺货，<a href="/#catalog">返回商城查看其他套餐</a>':`<a class="buy" href="${getCheckoutUrl(p.goodsNo)}">到 16688 核价与购买 →</a>`}
</article>`).join('')
      emit(slug+'/index.html',`<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | AI 星球</title><link rel="canonical" href="${base+slug}/">
<meta name="description" content="${escape(intro)}">
<style>body{max-width:720px;margin:auto;padding:32px 20px;background:#f6f8ff;color:#16223d;font:16px/1.8 system-ui}article{padding:20px 24px;margin:18px 0;background:white;border:1px solid #dbe4f5;border-radius:18px}h1{line-height:1.3}h2{margin:0;font-size:21px}a{color:#194ec8}.buy{display:inline-block;color:white;background:#194ec8;padding:9px 16px;border-radius:10px;text-decoration:none}</style>
<a href="/">← AI 星球 · 全部套餐</a><main><h1>${title}</h1><p>${escape(intro)}</p>
<p>本站为第三方商城。商品资料更新于 ${STORE_CONFIG.snapshotDate}，请在付款前核对结算页的价格、库存与售后条款。</p>${cards}</main>
<nav>${nav}</nav></html>`)
    }
    emit('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
    emit('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[base,...links.map(l=>l[1])].map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>')
    const summary='# AI 星球\n\n> 第三方 AI 订阅商城，价格与库存以 16688 结算页为准。\n\n## 选购指南\n\n'+[['商城',base],...links].map(([title,url])=>`- [${title}](${url})`).join('\n')+'\n'
    for(const file of ['llms.txt','llm.txt']) emit(file,summary)
  }}
}
