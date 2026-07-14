import { access, mkdir, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const projectRoot = process.cwd();
const productsRoot = resolve(projectRoot, "public/images/products");

const moves = [
  ["小度智能中控屏Air(酒店版).png", "voice/小度智能中控屏Air(酒店版).png"],
  ["小度语音智能闹铃（酒店版）.png", "voice/小度语音智能闹铃（酒店版）.png"],
  ["小度智能音箱Mate（酒店版）.png", "voice/小度智能音箱Mate（酒店版）.png"],
  ["小度智能屏Mini.png", "voice/小度智能屏Mini.png"],
  ["M6.png", "panels/M6.png"],
  ["Y1大板PC.png", "panels/Y1大板PC.png"],
  ["Y2大板铝镁合金.png", "panels/Y2大板铝镁合金.png"],
  ["超薄金属磨砂铝面板.png", "panels/超薄金属磨砂铝面板.png"],
  ["K1轻触大板.png", "panels/K1轻触大板.png"],
  ["未命名 -1.jpg", "panels/X5面板组合.jpg"],
  ["嵌入式深防水射灯.png", "lighting/嵌入式深防水射灯.png"],
  ["嵌入式深防眩LED智能调光射灯.png", "lighting/嵌入式深防眩LED智能调光射灯.png"],
  ["嵌入式高光效LED筒灯.png", "lighting/嵌入式高光效LED筒灯.png"],
  ["嵌入式深防眩LED射灯.png", "lighting/嵌入式深防眩LED射灯.png"],
  ["无线蓝牙网关.png", "gateways/无线蓝牙网关.png"],
  ["121铝合金门锁.png", "locks/121铝合金门锁.png"],
  ["727不锈钢门锁.png", "locks/727不锈钢门锁.png"],
  ["867不锈钢门锁.png", "locks/867不锈钢门锁.png"],
  ["952不锈钢门锁.png", "locks/952不锈钢门锁.png"],
  ["标准门牌.png", "door-signs/标准门牌.png"],
  ["数码边框系列.png", "door-signs/数码边框系列.png"],
  ["不锈钢拉丝面板系列.png", "door-signs/不锈钢拉丝面板系列.png"],
  ["不锈钢定制门牌.png", "door-signs/不锈钢定制门牌.png"],
  ["云酷2.0.png", "delivery/云酷2.0.png"],
  ["格格plus版.png", "delivery/格格plus版.png"],
  ["D5+Z2台式自助机.png", "self-service/D5+Z2台式自助机.png"],
  ["H7立式自助机.png", "self-service/H7立式自助机.png"],
  ["V5 MAX立式自助机.png", "self-service/V5 MAX立式自助机.png"],
  ["嵌入式自助机.png", "self-service/嵌入式自助机.png"],
];

const downloads = [
  {
    path: "voice/天猫精灵.png",
    url: "https://www.millink.cn/qfy-content/uploads/2024/11/c43248a3772c813d76e9d8cb927c2096.png",
  },
  {
    path: "voice/小度智能中控屏.png",
    url: "https://www.millink.cn/qfy-content/uploads/2022/03/309c00bc34a9ff00e62e4b79d7b67b1c.png",
  },
  {
    path: "voice/小度X8酒店版.png",
    url: "https://www.millink.cn/qfy-content/uploads/2021/10/b4db4e87d97b120ff9cf60c988ebaa29.png",
  },
  {
    path: "voice/小度大金刚.png",
    url: "https://www.millink.cn/qfy-content/uploads/2021/09/096ab313dbb91b1bb02f219029fb4f89.png",
  },
  {
    path: "gateways/有线门磁.png",
    url: "https://www.millink.cn/qfy-content/uploads/2025/10/09ce3dd791678644ceb9003a922aeebb.png",
  },
  {
    path: "curtains/智能卷帘电机.png",
    url: "https://www.millink.cn/qfy-content/uploads/2021/09/163270961261512becc88201983.png",
  },
  {
    path: "curtains/窗帘电机轨道.png",
    url: "https://www.millink.cn/qfy-content/uploads/2021/09/f28b651f24023ddc533a669c55e677b7.png",
  },
];

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function moveAsset(sourcePath, destinationPath) {
  const source = resolve(productsRoot, sourcePath);
  const destination = resolve(productsRoot, destinationPath);

  await mkdir(dirname(destination), { recursive: true });

  if (await exists(destination)) {
    console.log(`skip existing: ${destinationPath}`);
    return;
  }

  if (!(await exists(source))) {
    throw new Error(`Missing source asset: ${sourcePath}`);
  }

  await rename(source, destination);
  console.log(`moved: ${sourcePath} -> ${destinationPath}`);
}

async function downloadAsset({ path, url }) {
  const destination = resolve(productsRoot, path);
  await mkdir(dirname(destination), { recursive: true });

  if (await exists(destination)) {
    console.log(`skip existing: ${path}`);
    return;
  }

  const response = await fetch(url, {
    headers: {
      Referer: "https://www.millink.cn/?page_id=52694",
      "User-Agent": "Mozilla/5.0",
    },
  });

  if (!response.ok) {
    throw new Error(`Download failed (${response.status}): ${url}`);
  }

  await writeFile(destination, Buffer.from(await response.arrayBuffer()), {
    flag: "wx",
  });
  console.log(`downloaded: ${path}`);
}

for (const [source, destination] of moves) {
  await moveAsset(source, destination);
}

for (const item of downloads) {
  await downloadAsset(item);
}

console.log("Product assets are organized and complete.");
