// 推箱子游戏核心逻辑
class SokobanGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.levelElement = document.getElementById('level-number');
        this.messageElement = document.createElement('div'); // 创建消息元素
        
        // 游戏配置
        this.tileSize = 40;
        this.cols = 10;
        this.rows = 10;
        
        // 游戏状态
        this.currentLevel = 0;
        this.player = {x: 0, y: 0, scaleX: 1, scaleY: 1};
        this.boxes = [];
        this.goals = [];
        this.map = [];
        
        // 键盘状态
        this.keys = {};
        
        // 动画属性
        this.isMoving = false;
        this.moveProgress = 0;
        this.moveSpeed = 0.15; // 减慢移动速度，让动画更明显
        this.lastPosition = {x: 0, y: 0};
        
        // 关卡数据
        this.levels = [
            // 关卡 1
            {
                map: [
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 2, 3, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
                ],
                player: {x: 3, y: 4},
                boxes: [{x: 4, y: 4}],
                goals: [{x: 4, y: 2}]
            },
            // 关卡 2
            {
                map: [
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 2, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 3, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 3, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
                ],
                player: {x: 3, y: 4},
                boxes: [{x: 3, y: 5}, {x: 3, y: 6}],
                goals: [{x: 4, y: 2}, {x: 5, y: 2}]
            },
            // 关卡 3
            {
                map: [
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
                    [1, 0, 0, 2, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 3, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 3, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 3, 0, 0, 0, 0, 0, 1],
                    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
                ],
                player: {x: 3, y: 4},
                boxes: [{x: 3, y: 5}, {x: 3, y: 6}, {x: 3, y: 7}],
                goals: [{x: 4, y: 2}, {x: 5, y: 2}, {x: 6, y: 2}]
            }
        ];
        
        this.init();
    }
    
    // 初始化游戏
    init() {
        this.loadLevel(this.currentLevel);
        this.setupEventListeners();
        this.gameLoop();
    }
    
    // 加载关卡
    loadLevel(levelIndex) {
        if (levelIndex < 0 || levelIndex >= this.levels.length) {
            return;
        }
        
        const level = this.levels[levelIndex];
        this.map = level.map.map(row => [...row]);
        this.player = { ...level.player };
        this.boxes = level.boxes.map(box => ({ ...box }));
        this.goals = level.goals.map(goal => ({ ...goal }));
        
        this.currentLevel = levelIndex;
        this.levelElement.textContent = levelIndex + 1;
        // 清除消息
    }
    
    // 设置事件监听
    setupEventListeners() {
        // 键盘按下事件
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            
            // 处理特殊按键
            switch(e.key) {
                case 'r':
                case 'R':
                    this.loadLevel(this.currentLevel);
                    break;
                case 'n':
                case 'N':
                    this.loadLevel(this.currentLevel + 1);
                    break;
                case 'p':
                case 'P':
                    this.loadLevel(this.currentLevel - 1);
                    break;
            }
        });
        
        // 键盘释放事件
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
        
        // 初始化手机控制
        this.setupMobileControls();
    }
    
    // 游戏主循环
    gameLoop() {
        this.handleInput();
        
        // 更新动画
        if (this.isMoving) {
            this.moveProgress += this.moveSpeed;
            if (this.moveProgress >= 1) {
                this.isMoving = false;
                this.moveProgress = 0;
            }
        }
        
        this.draw();
        this.checkWin();
        requestAnimationFrame(() => this.gameLoop());
    }
    
    // 处理用户输入
    handleInput() {
        let dx = 0, dy = 0;
        let keyPressed = false;
        
        if (this.keys['ArrowUp'] || this.keys['w'] || this.keys['W']) {
            dy = -1;
            keyPressed = true;
            // 立即重置按键状态，防止连续移动
            this.keys['ArrowUp'] = false;
            this.keys['w'] = false;
            this.keys['W'] = false;
        } else if (this.keys['ArrowDown'] || this.keys['s'] || this.keys['S']) {
            dy = 1;
            keyPressed = true;
            // 立即重置按键状态，防止连续移动
            this.keys['ArrowDown'] = false;
            this.keys['s'] = false;
            this.keys['S'] = false;
        } else if (this.keys['ArrowLeft'] || this.keys['a'] || this.keys['A']) {
            dx = -1;
            keyPressed = true;
            // 立即重置按键状态，防止连续移动
            this.keys['ArrowLeft'] = false;
            this.keys['a'] = false;
            this.keys['A'] = false;
        } else if (this.keys['ArrowRight'] || this.keys['d'] || this.keys['D']) {
            dx = 1;
            keyPressed = true;
            // 立即重置按键状态，防止连续移动
            this.keys['ArrowRight'] = false;
            this.keys['d'] = false;
            this.keys['D'] = false;
        } else {
            return; // 没有按键按下
        }
        
        if (keyPressed) {
            this.movePlayer(dx, dy);
        }
    }
    
    // 移动玩家
    movePlayer(dx, dy) {
        if (this.isMoving) return;
        
        const newX = this.player.x + dx;
        const newY = this.player.y + dy;
        
        // 检查墙壁碰撞
        if (this.map[newY][newX] === 1) {
            return;
        }
        
        // 检查是否推箱子
        const boxIndex = this.boxes.findIndex(box => box.x === newX && box.y === newY);
        if (boxIndex !== -1) {
            const newBoxX = newX + dx;
            const newBoxY = newY + dy;
            
            // 检查箱子是否可以移动
            if (this.map[newBoxY][newBoxX] !== 1 && 
                !this.boxes.some(box => box.x === newBoxX && box.y === newBoxY)) {
                // 开始移动动画
                this.isMoving = true;
                this.moveProgress = 0;
                this.lastPosition = {x: this.player.x, y: this.player.y};
                
                // 移动箱子
                this.boxes[boxIndex].x = newBoxX;
                this.boxes[boxIndex].y = newBoxY;
                // 移动玩家
                this.player.x = newX;
                this.player.y = newY;
            }
        } else {
            // 开始移动动画
            this.isMoving = true;
            this.moveProgress = 0;
            this.lastPosition = {x: this.player.x, y: this.player.y};
            
            // 直接移动玩家
            this.player.x = newX;
            this.player.y = newY;
        }
    }
    
    // 绘制游戏
    draw() {
        // 清空画布
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制地图背景
        this.ctx.fillStyle = '#1a252f';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制地图
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                const tile = this.map[y][x];
                
                // 绘制墙壁
                if (tile === 1) {
                    this.drawWall(x, y);
                }
            }
        }
        
        // 绘制目标点
        this.goals.forEach(goal => {
            this.drawGoal(goal.x, goal.y);
        });
        
        // 绘制箱子
        this.boxes.forEach(box => {
            this.drawBox(box.x, box.y);
        });
        
        // 绘制玩家
        this.drawPlayer();
    }
    
    // 绘制墙壁
    drawWall(x, y) {
        // 主墙壁颜色
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);
        
        // 添加立体感
        // 左上角亮色
        this.ctx.fillStyle = '#34495e';
        this.ctx.fillRect(x * this.tileSize, y * this.tileSize, this.tileSize, 4);
        this.ctx.fillRect(x * this.tileSize, y * this.tileSize, 4, this.tileSize);
        
        // 右下角暗色
        this.ctx.fillStyle = '#1a252f';
        this.ctx.fillRect(x * this.tileSize + this.tileSize - 4, y * this.tileSize, 4, this.tileSize);
        this.ctx.fillRect(x * this.tileSize, y * this.tileSize + this.tileSize - 4, this.tileSize, 4);
    }
    
    // 绘制目标点
    drawGoal(x, y) {
        this.ctx.fillStyle = '#3498db';
        this.ctx.beginPath();
        this.ctx.arc(x * this.tileSize + this.tileSize/2, y * this.tileSize + this.tileSize/2, this.tileSize/4, 0, Math.PI * 2);
        this.ctx.fill();
        
        // 目标点边框
        this.ctx.strokeStyle = '#2980b9';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x * this.tileSize + this.tileSize/2, y * this.tileSize + this.tileSize/2, this.tileSize/4, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    // 绘制箱子
    drawBox(x, y) {
        // 检查箱子是否在目标点上
        const isOnGoal = this.goals.some(goal => goal.x === x && goal.y === y);
        this.ctx.fillStyle = isOnGoal ? '#f39c12' : '#e67e22';
        
        // 绘制箱子主体
        const padding = 4;
        this.ctx.fillRect(
            x * this.tileSize + padding,
            y * this.tileSize + padding,
            this.tileSize - padding * 2,
            this.tileSize - padding * 2
        );
        
        // 箱子顶部高亮
        this.ctx.fillStyle = isOnGoal ? '#f1c40f' : '#f39c12';
        this.ctx.fillRect(
            x * this.tileSize + padding,
            y * this.tileSize + padding,
            this.tileSize - padding * 2,
            (this.tileSize - padding * 2) / 2
        );
        
        // 箱子边框
        this.ctx.strokeStyle = isOnGoal ? '#d35400' : '#d35400';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(
            x * this.tileSize + padding,
            y * this.tileSize + padding,
            this.tileSize - padding * 2,
            this.tileSize - padding * 2
        );
    }
    
    // 绘制玩家
    drawPlayer() {
        // 计算移动插值
        let drawX = this.player.x;
        let drawY = this.player.y;
        
        if (this.isMoving) {
            // 使用更平滑的缓动函数
            const easeProgress = this.moveProgress < 0.5 ? 4 * this.moveProgress * this.moveProgress * this.moveProgress : 1 - Math.pow(-2 * this.moveProgress + 2, 3) / 2;
            drawX = this.lastPosition.x + (this.player.x - this.lastPosition.x) * easeProgress;
            drawY = this.lastPosition.y + (this.player.y - this.lastPosition.y) * easeProgress;
        }
        
        // 计算弹性缩放（增强布丁效果）
        let scaleX = 1;
        let scaleY = 1;
        
        if (this.isMoving) {
            // 更强的弹性效果，模拟布丁弹跳
            const bounce = Math.sin(this.moveProgress * Math.PI * 2) * 0.3;
            // 移动方向上的拉伸
            const directionScale = Math.abs(this.player.x - this.lastPosition.x) > 0 ? Math.abs(this.player.x - this.lastPosition.x) : Math.abs(this.player.y - this.lastPosition.y);
            scaleX = 1 + Math.abs(bounce) * 0.5 * (directionScale > 0 ? 1.5 : 0.8);
            scaleY = 1 - Math.abs(bounce) * 0.4;
        }
        
        // 保存当前上下文状态
        this.ctx.save();
        
        // 应用缩放变换
        const centerX = drawX * this.tileSize + this.tileSize / 2;
        const centerY = drawY * this.tileSize + this.tileSize / 2;
        
        this.ctx.translate(centerX, centerY);
        this.ctx.scale(scaleX, scaleY);
        this.ctx.translate(-centerX, -centerY);
        
        // 玩家身体 - 更圆润的形状
        this.ctx.fillStyle = '#e74c3c';
        const bodyPadding = 6;
        const bodyRadius = (this.tileSize - bodyPadding * 2) / 2;
        this.ctx.beginPath();
        this.ctx.roundRect(
            drawX * this.tileSize + bodyPadding,
            drawY * this.tileSize + bodyPadding,
            this.tileSize - bodyPadding * 2,
            this.tileSize - bodyPadding * 2,
            8
        );
        this.ctx.fill();
        
        // 玩家头部
        this.ctx.fillStyle = '#c0392b';
        this.ctx.beginPath();
        this.ctx.roundRect(
            drawX * this.tileSize + bodyPadding,
            drawY * this.tileSize + bodyPadding,
            this.tileSize - bodyPadding * 2,
            (this.tileSize - bodyPadding * 2) / 2,
            8
        );
        this.ctx.fill();
        
        // 眼睛
        this.ctx.fillStyle = '#000';
        const eyeSize = 5;
        // 左眼
        this.ctx.beginPath();
        this.ctx.arc(
            drawX * this.tileSize + bodyPadding + 9,
            drawY * this.tileSize + bodyPadding + 10,
            eyeSize,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
        // 右眼
        this.ctx.beginPath();
        this.ctx.arc(
            drawX * this.tileSize + bodyPadding + 21,
            drawY * this.tileSize + bodyPadding + 10,
            eyeSize,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
        
        // 恢复上下文状态
        this.ctx.restore();
    }
    
    // 检查游戏是否完成
    checkWin() {
        // 检查所有箱子是否都在目标点上
        const allBoxesOnGoals = this.boxes.every(box => {
            return this.goals.some(goal => box.x === goal.x && box.y === goal.y);
        });
        
        if (allBoxesOnGoals) {
            // 显示完成消息
        }
    }
    

}

// 手机触摸控制设置
SokobanGame.prototype.setupMobileControls = function() {
    // 方向按钮事件监听
    const btnUp = document.getElementById('btn-up');
    const btnDown = document.getElementById('btn-down');
    const btnLeft = document.getElementById('btn-left');
    const btnRight = document.getElementById('btn-right');
    
    // 处理按钮按下事件
    const handleButtonDown = (direction) => {
        // 设置按键状态
        this.keys[direction] = true;
        
        // 模拟按键按下
        const event = new KeyboardEvent('keydown', { key: direction.toLowerCase() });
        document.dispatchEvent(event);
        
        // 立即重置按键状态
        setTimeout(() => {
            this.keys[direction] = false;
        }, 100);
    };
    
    // 为每个按钮添加事件监听器
    if (btnUp) btnUp.addEventListener('click', () => handleButtonDown('ArrowUp'));
    if (btnDown) btnDown.addEventListener('click', () => handleButtonDown('ArrowDown'));
    if (btnLeft) btnLeft.addEventListener('click', () => handleButtonDown('ArrowLeft'));
    if (btnRight) btnRight.addEventListener('click', () => handleButtonDown('ArrowRight'));
    
    // 重置和下一关按钮
    const resetBtns = ['reset-btn', 'web-reset-btn'];
    resetBtns.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => {
                this.loadLevel(this.currentLevel);
            });
        }
    });
    
    const nextBtns = ['next-level-btn', 'web-next-level-btn'];
    nextBtns.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => {
                this.loadLevel(this.currentLevel + 1);
            });
        }
    });
}

// 游戏初始化
window.addEventListener('load', () => {
    new SokobanGame();
});