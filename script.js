// Personal Excellence AI Assistant - Main JavaScript

class PersonalAssistant {
    constructor() {
        this.dailyScore = 0;
        this.incomeStreams = [];
        this.init();
    }

    init() {
        this.updateTime();
        this.loadData();
        this.setupEventListeners();
        this.checkRoutineTime();
        this.requestNotificationPermission();
        
        // Update time every second
        setInterval(() => this.updateTime(), 1000);
        
        // Check routine every minute
        setInterval(() => this.checkRoutineTime(), 60000);
    }

    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        document.getElementById('currentTime').textContent = timeString;
    }

    async requestNotificationPermission() {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                this.showNotification('🌟 Personal Excellence Assistant Ready!', 'Your AI assistant is now active and will help you achieve greatness!');
            }
        }
    }

    showNotification(title, body) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, {
                body: body,
                icon: '🌟'
            });
        }
        
        // Also show in-app notification
        this.showInAppNotification(title + ': ' + body);
    }

    showInAppNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }    c
heckRoutineTime() {
        const now = new Date();
        const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
        
        const routines = {
            '06:00': {
                title: '⏰ Good Morning, Champion!',
                message: 'Time to wake up! Today is going to be AMAZING! You are destined for greatness!',
                sound: true
            },
            '06:15': {
                title: '🙏 Prayer & Bible Time',
                message: 'Take 30 minutes to pray and read your Bible. Connect with God and set your spiritual foundation for the day.',
                sound: false
            },
            '06:45': {
                title: '🚿 Fresh Start Time',
                message: 'Time to shower and get ready! Prepare your body and mind for excellence.',
                sound: false
            },
            '07:00': {
                title: '💪 Exercise Time',
                message: 'Your body is your temple! 30 minutes of exercise will energize you for success.',
                sound: false
            },
            '07:30': {
                title: '🥗 Fuel Your Success',
                message: 'Healthy breakfast time! Nourish your body with the fuel it needs for peak performance.',
                sound: false
            }
        };

        if (routines[currentTime]) {
            const routine = routines[currentTime];
            this.showNotification(routine.title, routine.message);
            
            if (routine.sound) {
                this.playAlarmSound();
            }
        }
    }

    playAlarmSound() {
        // Create a simple beep sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    }

    setupEventListeners() {
        // Routine checkboxes
        const checkboxes = document.querySelectorAll('.routine-item input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const item = e.target.closest('.routine-item');
                if (e.target.checked) {
                    item.classList.add('completed');
                    this.showInAppNotification('✅ Great job! Keep up the excellent work!');
                } else {
                    item.classList.remove('completed');
                }
                this.calculateDailyScore();
                this.saveData();
            });
        });

        // Auto-save text areas
        const textareas = document.querySelectorAll('textarea');
        textareas.forEach(textarea => {
            textarea.addEventListener('input', () => {
                this.saveData();
            });
        });
    }

    calculateDailyScore() {
        const checkboxes = document.querySelectorAll('.routine-item input[type="checkbox"]');
        const completed = document.querySelectorAll('.routine-item input[type="checkbox"]:checked').length;
        const total = checkboxes.length;
        
        this.dailyScore = Math.round((completed / total) * 100);
        
        document.getElementById('dailyScore').textContent = this.dailyScore + '%';
        document.getElementById('scoreFill').style.width = this.dailyScore + '%';
        
        // Motivational messages based on score
        if (this.dailyScore === 100) {
            this.showInAppNotification('🏆 PERFECT DAY! You are absolutely crushing it!');
        } else if (this.dailyScore >= 80) {
            this.showInAppNotification('🌟 Excellent progress! You\'re on fire today!');
        }
    }

    saveData() {
        const data = {
            userName: document.getElementById('userName').value,
            profileImage: document.getElementById('profileImage').style.backgroundImage,
            longTermGoals: document.getElementById('longTermGoals').value,
            weeklyGoals: document.getElementById('weeklyGoals').value,
            dailyGoals: document.getElementById('dailyGoals').value,
            dailyReflection: document.getElementById('dailyReflection').value,
            incomeGoal: document.getElementById('incomeGoal').value,
            incomeStreams: this.incomeStreams,
            dailyScore: this.dailyScore,
            visionImages: this.getVisionImages(),
            lastSaved: new Date().toISOString()
        };
        
        localStorage.setItem('personalExcellenceData', JSON.stringify(data));
    }

    loadData() {
        const saved = localStorage.getItem('personalExcellenceData');
        if (saved) {
            const data = JSON.parse(saved);
            
            document.getElementById('userName').value = data.userName || '';
            if (data.profileImage) {
                document.getElementById('profileImage').style.backgroundImage = data.profileImage;
                document.getElementById('profileImage').innerHTML = '';
            }
            
            document.getElementById('longTermGoals').value = data.longTermGoals || '';
            document.getElementById('weeklyGoals').value = data.weeklyGoals || '';
            document.getElementById('dailyGoals').value = data.dailyGoals || '';
            document.getElementById('dailyReflection').value = data.dailyReflection || '';
            document.getElementById('incomeGoal').value = data.incomeGoal || '';
            
            this.incomeStreams = data.incomeStreams || [];
            this.dailyScore = data.dailyScore || 0;
            
            if (data.visionImages) {
                this.loadVisionImages(data.visionImages);
            }
            
            this.calculateDailyScore();
        }
    }

    getVisionImages() {
        const images = [];
        const gallery = document.getElementById('visionGallery');
        const imageElements = gallery.querySelectorAll('.vision-image img');
        imageElements.forEach(img => {
            images.push(img.src);
        });
        return images;
    }

    loadVisionImages(images) {
        const gallery = document.getElementById('visionGallery');
        gallery.innerHTML = '';
        
        if (images.length === 0) {
            gallery.innerHTML = '<div class="vision-placeholder"><p>Upload images of your dreams, goals, and aspirations!</p></div>';
            return;
        }
        
        images.forEach((src, index) => {
            const imageDiv = document.createElement('div');
            imageDiv.className = 'vision-image';
            imageDiv.innerHTML = `
                <img src="${src}" alt="Vision ${index + 1}">
                <button class="remove-btn" onclick="removeVisionImage(${index})">×</button>
            `;
            gallery.appendChild(imageDiv);
        });
    }

    getMotivationalMessage() {
        const messages = [
            "🌟 You are destined for greatness! Today is your day to shine!",
            "💪 Every small step you take is building your empire of success!",
            "🚀 Your potential is unlimited! Keep pushing forward!",
            "⭐ You have everything it takes to achieve your dreams!",
            "🏆 Champions are made in moments like this - keep going!",
            "🌅 Each new day is a fresh opportunity to level up your life!",
            "💎 You are a diamond in the rough, and today you polish yourself!",
            "🔥 Your dedication today creates your success tomorrow!"
        ];
        
        return messages[Math.floor(Math.random() * messages.length)];
    }
}

// Global functions
function uploadProfileImage() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const profileImage = document.getElementById('profileImage');
                profileImage.style.backgroundImage = `url(${e.target.result})`;
                profileImage.innerHTML = '';
                assistant.saveData();
            };
            reader.readAsDataURL(file);
        }
    };
    input.click();
}

function addVisionImages() {
    const files = document.getElementById('visionUpload').files;
    const gallery = document.getElementById('visionGallery');
    
    // Remove placeholder if it exists
    const placeholder = gallery.querySelector('.vision-placeholder');
    if (placeholder) {
        placeholder.remove();
    }
    
    Array.from(files).forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const imageDiv = document.createElement('div');
            imageDiv.className = 'vision-image';
            imageDiv.innerHTML = `
                <img src="${e.target.result}" alt="Vision Image">
                <button class="remove-btn" onclick="removeVisionImage(this)">×</button>
            `;
            gallery.appendChild(imageDiv);
            assistant.saveData();
        };
        reader.readAsDataURL(file);
    });
}

function removeVisionImage(button) {
    button.closest('.vision-image').remove();
    
    // Add placeholder back if no images
    const gallery = document.getElementById('visionGallery');
    if (gallery.children.length === 0) {
        gallery.innerHTML = '<div class="vision-placeholder"><p>Upload images of your dreams, goals, and aspirations!</p></div>';
    }
    
    assistant.saveData();
}

function addIncomeStream() {
    const container = document.getElementById('incomeStreams');
    const newStream = document.createElement('div');
    newStream.className = 'income-stream';
    newStream.innerHTML = `
        <input type="text" placeholder="Income source name">
        <input type="number" placeholder="Monthly amount">
        <button onclick="removeIncomeStream(this)">Remove</button>
    `;
    container.appendChild(newStream);
}

function removeIncomeStream(button) {
    button.parentElement.remove();
}

function saveProgress() {
    assistant.saveData();
    assistant.showInAppNotification('✅ Progress saved! ' + assistant.getMotivationalMessage());
}

// Initialize the app
let assistant;
document.addEventListener('DOMContentLoaded', () => {
    assistant = new PersonalAssistant();
    
    // Show welcome message
    setTimeout(() => {
        assistant.showInAppNotification('🌟 Welcome to your Personal Excellence Journey! You are in for GREAT WORKS!');
    }, 2000);
});