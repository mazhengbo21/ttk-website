import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

CHECKS = [
    ("前台产品页", "http://localhost:4321/zh/products/"),
    ("前台产品详情", "http://localhost:4321/zh/products/ultra-elastic-softshell/"),
    ("CMS 发布产品详情", "http://localhost:4321/zh/products/elastic-waterproof-softshell/"),
    ("CMS 产品接口", "http://127.0.0.1:1337/api/products?pagination[pageSize]=1"),
    ("CMS 快速产品接口", "http://127.0.0.1:1337/api/quick-products?pagination[pageSize]=1"),
]


def check_url(label: str, url: str) -> bool:
    start = time.time()
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "TTK-health-check"})
        with urllib.request.urlopen(request, timeout=12) as response:
            body = response.read(500).decode("utf-8", errors="replace")
            elapsed = int((time.time() - start) * 1000)
            print(f"✅ {label}: {response.status} {elapsed}ms {response.geturl()}")
            if response.status != 200:
                return False
            if label.startswith("前台") and "TTK" not in body and "涂泰克" not in body:
                print(f"   ⚠️ 页面内容未检测到 TTK/涂泰克关键词")
            return True
    except Exception as error:
        elapsed = int((time.time() - start) * 1000)
        print(f"❌ {label}: {elapsed}ms {error}")
        return False


if __name__ == "__main__":
    ok = all(check_url(label, url) for label, url in CHECKS)
    raise SystemExit(0 if ok else 1)
