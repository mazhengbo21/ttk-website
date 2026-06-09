import https from "https";
import http from "http";

const options = {
  hostname: "www.ttkmed.com",
  port: 443,
  path: "/",
  method: "GET",
  headers: { "User-Agent": "Mozilla/5.0" }
};

const req = https.request(options, (res) => {
  let d = "";
  res.on("data", (c) => { d += c; });
  res.on("end", () => {
    console.log("STATUS:", res.statusCode);
    console.log("LENGTH:", d.length);
    // Extract CSS styles
    const styleMatches = d.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
    if (styleMatches) {
      console.log("\n=== INLINE STYLES ===");
      styleMatches.forEach((s, i) => {
        if (s.length > 50 && s.length < 5000) {
          console.log("Style block", i, ":", s.substring(0, 2000));
        }
      });
    }
    // Extract linked CSS
    const cssLinks = d.match(/href="([^"]*\.css[^"]*)"/g);
    if (cssLinks) {
      console.log("\n=== CSS LINKS ===");
      cssLinks.forEach(l => console.log(l));
    }
    // Extract key HTML structure
    console.log("\n=== HTML STRUCTURE (first 6000 chars) ===");
    console.log(d.substring(0, 6000));
  });
});
req.on("error", (e) => console.log("ERROR:", e.message));
req.end();
