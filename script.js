const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const btn = document.getElementById('magic-btn');
const title = document.querySelector('.site-title');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

let particles = [];
let isWhiteout = false; 

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 6 + 2;
        this.speedX = Math.random() * 8 - 4;
        this.speedY = Math.random() * 8 - 4;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.size > 0.1) this.size -= 0.12;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawLightning() {
    const x = Math.random() * canvas.width;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.shadowBlur = 30;
    ctx.shadowColor = '#00f2ff';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    let currX = x;
    for (let i = 0; i < 12; i++) {
        let nextX = currX + (Math.random() * 200 - 100);
        let nextY = (canvas.height / 12) * i;
        ctx.lineTo(nextX, nextY);
        currX = nextX;
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
}

function animate() {
    if (isWhiteout) {
        ctx.fillStyle = 'white'; 
    } else {
        ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; 
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.size <= 0.2) particles.splice(i, 1);
    });

    requestAnimationFrame(animate);
}

// --- レア演出発動 ---
function triggerRareEffect() {
    isWhiteout = true;
    
    // 1. タイトルを消す
    title.style.display = "none";
    document.title = "ﾊｯﾋﾟｰﾗｯｷｰﾗﾌﾞｽﾏｲﾙﾋﾟｰｽﾄﾞﾘｰﾑ";

    // 2. ボタンを巨大化させて呪文を表示
    btn.innerText = "ﾊｯﾋﾟｰﾗｯｷｰﾗﾌﾞｽﾏｲﾙﾋﾟｰｽﾄﾞﾘｰﾑ";
    btn.style.width = "90vw"; // 画面の幅いっぱいに近く
    btn.style.height = "auto";
    btn.style.padding = "50px 20px";
    btn.style.borderRadius = "20px";
    btn.style.color = "#ff00ff";
    btn.style.borderColor = "#ff00ff";
    btn.style.background = "white";
    btn.style.fontSize = "4rem"; // 文字サイズを大幅アップ
    btn.style.boxShadow = "0 0 100px #ff00ff";
    btn.style.zIndex = "100";

    // 3. 雷乱舞
    let count = 0;
    const interval = setInterval(() => {
        if (!isWhiteout) { clearInterval(interval); return; }
        drawLightning();
        count++;
        if (count > 30) clearInterval(interval);
    }, 40);
}

// --- 通常モードへ復帰 ---
function resetToNormal() {
    isWhiteout = false;
    
    // 1. タイトルを戻す
    title.style.display = "block";
    document.title = "1/1024の魔法";

    // 2. ボタンを魔法陣に戻す
    btn.innerText = "魔法発動";
    btn.style.width = "170px";
    btn.style.height = "170px";
    btn.style.padding = "0";
    btn.style.borderRadius = "50%";
    btn.style.color = "#fff";
    btn.style.borderColor = "#00f2ff";
    btn.style.background = "rgba(0, 242, 255, 0.05)";
    btn.style.fontSize = "1.1rem";
    btn.style.boxShadow = "0 0 10px #00f2ff";
    
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

btn.addEventListener('click', (e) => {
    if (isWhiteout) {
        resetToNormal();
    } else {
        const isRare = Math.floor(Math.random() * 1024) === 0;
        if (isRare) {
            triggerRareEffect();
        } else {
            for (let i = 0; i < 40; i++) {
                particles.push(new Particle(e.clientX, e.clientY));
            }
        }
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'g') {
        triggerRareEffect();
    }
});

animate();