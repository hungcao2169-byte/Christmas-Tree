// ===== Kich thuoc luoi =====
const W = 41;
const H = 58;
const cx = 20;               // cot giua

// ===== Bang mau =====
const C = {
    outline: "#05361a",
    dark: "#0b5d1e",
    mid: "#138a36",
    light: "#2fbf4a",
    shine: "#7be07b",
    snow: "#f2f8ff",
    snowShadow: "#b9d4f0",
    trunkDark: "#3f2410",
    trunk: "#6b3e1f",
    trunkLight: "#8f5a30",
    gold: "#ffcc33",
    starCore: "#fff6b0",
    red: "#e53935",
    darkRed: "#a31515",
    blue: "#1e5bd8",
    darkBlue: "#123a8f",
    purple: "#8e44ad",
    white: "#ffffff"
};

const ornColors = ["#e53935", "#ffcc33", "#3d8bff", "#c04dff", "#ff7f2a", "#ff4fa3"];
const lightColors = ["#ffe066", "#ff5c5c", "#66d9ff", "#a6ff4d", "#ff9de2"];

// grid[y][x] = { c: mau, cls: lop CSS }
const grid = [];
for (let y = 0; y < H; y++)
{
    grid.push(new Array(W).fill(null));
}

function set(x, y, c, cls)
{
    if (x >= 0 && x < W && y >= 0 && y < H)
    {
        grid[y][x] = { c: c, cls: cls || "" };
    }
}

function rnd(n)
{
    return Math.floor(Math.random() * n);
}

function pick(arr)
{
    return arr[rnd(arr.length)];
}

// ===== Mat dat tuyet =====
function drawGround()
{
    const rows = [[52, 4, 36], [53, 1, 39], [54, 0, 40], [55, 0, 40], [56, 0, 40], [57, 0, 40]];
    for (const [y, x0, x1] of rows)
    {
        for (let x = x0; x <= x1; x++)
        {
            const c = Math.random() < 0.25 ? C.snowShadow : C.snow;
            set(x, y, c);
        }
    }
}

// ===== Than cay =====
function drawTrunk()
{
    for (let y = 45; y <= 51; y++)
    {
        for (let x = cx - 3; x <= cx + 3; x++)
        {
            let c = C.trunk;
            if (x === cx - 3) c = C.trunkLight;
            if (x >= cx + 2) c = C.trunkDark;
            if (Math.random() < 0.15) c = C.trunkDark;     // van go
            set(x, y, c);
        }
    }
    // re cay loe ra o goc
    set(cx - 4, 51, C.trunk);
    set(cx + 4, 51, C.trunkDark);
}

// ===== 1 tang la =====
function drawTier(y0, y1, h0, h1)
{
    for (let y = y0; y <= y1; y++)
    {
        const t = (y - y0) / (y1 - y0);
        let half = Math.round(h0 + (h1 - h0) * t);
        if ((y - y0) % 3 === 2 && y !== y1) half -= 1;     // mep rang cua

        for (let x = cx - half; x <= cx + half; x++)
        {
            const rel = (x - cx) / Math.max(half, 1);
            let c = C.mid;
            if (rel > 0.4) c = C.dark;
            else if (rel < -0.5) c = C.light;
            if (Math.random() < 0.1) c = pick([C.dark, C.mid, C.light]);   // nhieu cho tu nhien
            if (rel < -0.3 && Math.random() < 0.06) c = C.shine;
            if (Math.abs(x - cx) === half) c = C.outline;   // vien ngoai
            set(x, y, c);
        }

        // tuyet dong o mep duoi tang
        if (y === y1)
        {
            for (let x = cx - half; x <= cx + half; x++)
            {
                if (Math.random() < 0.7) set(x, y, Math.random() < 0.3 ? C.snowShadow : C.snow);
            }
        }
        if (y === y1 - 1)
        {
            for (let x = cx - half + 1; x < cx + half; x++)
            {
                if (Math.random() < 0.2) set(x, y, C.snow);
            }
        }
    }

    // qua chau
    const count = Math.round((y1 - y0) * 1.2);
    for (let i = 0; i < count; i++)
    {
        const y = y0 + 2 + rnd(y1 - y0 - 3);
        const half = Math.round(h0 + (h1 - h0) * ((y - y0) / (y1 - y0))) - 2;
        if (half < 1) continue;
        const x = cx - half + rnd(2 * half + 1);
        set(x, y, pick(ornColors), "orn");
    }

    // day den cheo
    const offset = rnd(9);
    for (let y = y0 + 1; y < y1 - 1; y++)
    {
        const half = Math.round(h0 + (h1 - h0) * ((y - y0) / (y1 - y0))) - 1;
        for (let x = cx - half; x <= cx + half; x++)
        {
            if (((x - cx) + 2 * (y - y0) + offset) % 10 === 0 && (x + y) % 2 === 0)
            {
                set(x, y, pick(lightColors), "light");
            }
        }
    }
}

// ===== Qua tang =====
function drawGift(x0, y0, w, h, body, shade, ribbon)
{
    const rx = x0 + Math.floor(w / 2) - 1;
    const ry = y0 + Math.floor(h / 2);
    for (let y = y0; y < y0 + h; y++)
    {
        for (let x = x0; x < x0 + w; x++)
        {
            let c = (x >= x0 + w - 2) ? shade : body;
            if (x === rx || x === rx + 1 || y === ry) c = ribbon;
            set(x, y, c);
        }
    }
    // no
    set(rx - 1, y0 - 1, ribbon);
    set(rx, y0 - 1, ribbon);
    set(rx + 1, y0 - 1, ribbon);
    set(rx + 2, y0 - 1, ribbon);
    set(rx - 1, y0 - 2, ribbon);
    set(rx + 2, y0 - 2, ribbon);
}

// ===== Ngoi sao =====
function drawStar()
{
    const pattern = [
        "....Y....",
        "....Y....",
        "...YYY...",
        "YYYYWYYYY",
        ".YYWWWYY.",
        "..YYWYY..",
        "..YY.YY..",
        ".YY...YY.",
        ".Y.....Y."
    ];
    for (let r = 0; r < pattern.length; r++)
    {
        for (let k = 0; k < pattern[r].length; k++)
        {
            const ch = pattern[r][k];
            if (ch === "Y") set(cx - 4 + k, r, C.gold, "star");
            if (ch === "W") set(cx - 4 + k, r, C.starCore, "star");
        }
    }
}

// ===== Dung cay (ve tu duoi, tang tren de len tang duoi) =====
drawGround();
drawTrunk();
drawTier(28, 44, 7, 19);
drawTier(17, 31, 4, 14);
drawTier(8, 20, 1, 9);
drawGift(3, 47, 8, 5, C.red, C.darkRed, C.gold);
drawGift(30, 48, 7, 4, C.blue, C.darkBlue, C.white);
drawGift(11, 49, 4, 3, C.purple, "#5e2a78", C.gold);
drawStar();

// ===== Ve ra HTML, do tre: dong duoi xuat hien truoc =====
const rowDelay = 75;     // ms moi dong
const colDelay = 12;     // ms tu giua ra 2 ben
const tree = document.getElementById("tree");
const total = H * rowDelay + 20 * colDelay;

for (let y = 0; y < H; y++)
{
    for (let x = 0; x < W; x++)
    {
        const cell = document.createElement("div");
        const p = grid[y][x];
        if (p)
        {
            const d = (H - 1 - y) * rowDelay + Math.abs(x - cx) * colDelay;
            cell.className = "px " + p.cls;
            cell.style.setProperty("--c", p.c);
            cell.style.setProperty("--d", d + "ms");
            cell.style.setProperty("--t", (total + rnd(1500)) + "ms");
        }
        tree.appendChild(cell);
    }
}

// ===== Dong chu, hien sau khi cay ve xong =====
const msg = document.getElementById("msg");
for (const ch of "MERRY CHRISTMAS")
{
    const s = document.createElement("span");
    s.textContent = ch;
    msg.appendChild(s);
}
msg.style.setProperty("--d", (total + 400) + "ms");

// ===== Link GitHub, hien sau dong chu =====
document.getElementById("github").style.setProperty("--d", (total + 900) + "ms");

// ===== Tuyet roi =====
for (let i = 0; i < 70; i++)
{
    const f = document.createElement("div");
    const size = 2 + Math.random() * 4;
    f.className = "snow";
    f.style.left = Math.random() * 100 + "vw";
    f.style.width = size + "px";
    f.style.height = size + "px";
    f.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    f.style.animationDuration = (6 + Math.random() * 8) + "s";
    f.style.animationDelay = (-Math.random() * 14) + "s";
    document.body.appendChild(f);
}
