class PomodoroTimer {
    constructor() {
        this.workTime = 25 * 60; // 默认工作时间25分钟
        this.breakTime = 5 * 60; // 默认休息时间5分钟
        this.currentTime = this.workTime;
        this.isRunning = false;
        this.isWorkTime = true;
        this.timerInterval = null;
        this.completedPomodoros = this.loadCompletedPomodoros();
        
        this.initElements();
        this.initEventListeners();
        this.updateDisplay();
        this.updateCompletedPomodorosDisplay();
    }
    
    initElements() {
        this.timerDisplay = document.getElementById('timerDisplay');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.workTimeInput = document.getElementById('workTime');
        this.breakTimeInput = document.getElementById('breakTime');
        this.completedPomodorosDisplay = document.getElementById('completedPomodoros');
    }
    
    initEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.workTimeInput.addEventListener('change', () => this.updateWorkTime());
        this.breakTimeInput.addEventListener('change', () => this.updateBreakTime());
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.timerInterval = setInterval(() => this.tick(), 1000);
        }
    }
    
    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            clearInterval(this.timerInterval);
        }
    }
    
    reset() {
        this.pause();
        this.currentTime = this.isWorkTime ? this.workTime : this.breakTime;
        this.updateDisplay();
    }
    
    updateWorkTime() {
        const value = parseInt(this.workTimeInput.value);
        if (!isNaN(value) && value > 0 && value <= 60) {
            this.workTime = value * 60;
            if (this.isWorkTime && !this.isRunning) {
                this.currentTime = this.workTime;
                this.updateDisplay();
            }
        }
    }
    
    updateBreakTime() {
        const value = parseInt(this.breakTimeInput.value);
        if (!isNaN(value) && value > 0 && value <= 30) {
            this.breakTime = value * 60;
            if (!this.isWorkTime && !this.isRunning) {
                this.currentTime = this.breakTime;
                this.updateDisplay();
            }
        }
    }
    
    tick() {
        if (this.currentTime > 0) {
            this.currentTime--;
            this.updateDisplay();
        } else {
            this.pause();
            this.switchMode();
        }
    }
    
    switchMode() {
        if (this.isWorkTime) {
            // 工作时间结束，切换到休息时间
            this.completedPomodoros++;
            this.saveCompletedPomodoros();
            this.updateCompletedPomodorosDisplay();
            this.isWorkTime = false;
            this.currentTime = this.breakTime;
            this.playNotification();
        } else {
            // 休息时间结束，切换到工作时间
            this.isWorkTime = true;
            this.currentTime = this.workTime;
            this.playNotification();
        }
        this.updateDisplay();
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.currentTime / 60);
        const seconds = this.currentTime % 60;
        this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // 根据当前模式改变显示颜色
        if (this.isWorkTime) {
            this.timerDisplay.style.color = '#2c3e50';
        } else {
            this.timerDisplay.style.color = '#27ae60';
        }
    }
    
    updateCompletedPomodorosDisplay() {
        this.completedPomodorosDisplay.textContent = this.completedPomodoros;
    }
    
    playNotification() {
        // 创建一个简单的通知声音
        const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAD/');
        audio.play().catch(e => console.log('无法播放通知声音:', e));
    }
    
    loadCompletedPomodoros() {
        const today = new Date().toDateString();
        const storedData = localStorage.getItem('pomodoroData');
        
        if (storedData) {
            const data = JSON.parse(storedData);
            if (data.date === today) {
                return data.completedPomodoros;
            }
        }
        
        return 0;
    }
    
    saveCompletedPomodoros() {
        const today = new Date().toDateString();
        const data = {
            date: today,
            completedPomodoros: this.completedPomodoros
        };
        localStorage.setItem('pomodoroData', JSON.stringify(data));
    }
}

// 初始化番茄钟
window.onload = function() {
    new PomodoroTimer();
};