// Tell Bing (IndexNow) about the URLs in the sitemap. Run after a deploy:  node scripts/indexnow.mjs [--all | url url ...]
// The key file is served at https://labelnest.in/6ca244b3cf723a4a6f362e14ccac0be6.txt. IndexNow is for Bing and others; Google does not use it, so keep sitemap lastmod dates accurate.
const HOST = "labelnest.in"
const KEY = "6ca244b3cf723a4a6f362e14ccac0be6"
const args = process.argv.slice(2)
let urls = args.filter(a => a.startsWith("http"))
if (!urls.length || args.includes("--all")) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
}
const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
})
console.log("IndexNow:", res.status, res.statusText, "urls", Math.min(urls.length, 10000))
