// State Management
const app = {
    username: null,
    financialData: {
        target: 0,
        date: '',
        income: 0,
        expense: 0
    },
    savingsData: [],

    // Auth & Navigation
    async init() {
        const userData = await window.api.getUserData();
        if (userData) {
            this.username = userData.username;
            this.financialData = userData.financial || this.financialData;
            this.savingsData = await window.api.getSavingsData();
            this.showDashboard();
            this.updateUI();
        } else {
            this.showLogin();
        }
    },

    showLogin() {
        document.getElementById('auth-section').style.display = 'flex';
        document.getElementById('dashboard-section').style.display = 'none';
        document.getElementById('login-form').style.display = 'block';
        document.getElementById('register-form').style.display = 'none';

        // Clear and enable inputs
        document.getElementById('login-username').value = '';
        document.getElementById('login-password').value = '';
        document.getElementById('login-username').disabled = false;
        document.getElementById('login-password').disabled = false;
    },

    showRegister() {
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'block';
    },

    showDashboard() {
        document.getElementById('auth-section').style.display = 'none';
        document.getElementById('dashboard-section').style.display = 'flex';
        document.getElementById('display-username').textContent = this.username;
        this.nav('home');
        this.initChart();
    },

    nav(pageId) {
        document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

        document.getElementById(`page-${pageId}`).style.display = 'block';
        // Simple active state toggle based on onclick is hard in vanilla without IDs on buttons, 
        // so we'll just query select by text content or index if needed, but for now simple page switch.

        const titles = {
            'home': 'Beranda',
            'input': 'Input Data Keuangan',
            'analysis': 'Analisis AI',
            'settings': 'Pengaturan'
        };
        document.getElementById('page-title').textContent = titles[pageId];

        if (pageId === 'home') this.updateChart();
    },

    // Auth Logic
    async login() {
        const user = document.getElementById('login-username').value;
        // Simulating auth for prototype
        if (user) {
            await window.api.saveUserData({ username: user, financial: this.financialData });
            this.username = user;
            this.showDashboard();
        }
    },

    async register() {
        const user = document.getElementById('reg-username').value;
        if (user) {
            await window.api.saveUserData({ username: user, financial: this.financialData });
            this.username = user;
            this.showDashboard();
        }
    },

    async logout() {
        await window.api.clearUserData();
        location.reload();
    },

    // Financial Logic
    async saveFinancialData() {
        const target = document.getElementById('input-target').value;
        const date = document.getElementById('input-date').value;
        const income = document.getElementById('input-income').value;
        const expense = document.getElementById('input-expense').value;

        this.financialData = { target, date, income, expense };
        await window.api.saveUserData({
            username: this.username,
            financial: this.financialData,
            apiKey: localStorage.getItem('apiKey') // Preserve API Key if any
        });
        alert('Data berhasil disimpan!');
        this.updateUI();
    },

    async addSaving() {
        const amount = Number(document.getElementById('input-saving-amount').value);
        if (amount > 0) {
            const date = new Date().toISOString().split('T')[0];
            const result = await window.api.addSaving({ amount, date });
            if (result.success) {
                this.savingsData = result.data;
                alert('Tabungan dicatat!');
                document.getElementById('input-saving-amount').value = '';
                this.updateUI();
            }
        }
    },

    updateUI() {
        // Update Stats
        const totalSaved = this.savingsData.reduce((acc, curr) => acc + curr.amount, 0);
        document.getElementById('stat-target').textContent = 'Rp ' + Number(this.financialData.target).toLocaleString('id-ID');
        document.getElementById('stat-collected').textContent = 'Rp ' + totalSaved.toLocaleString('id-ID');

        if (this.financialData.date) {
            const today = new Date();
            const targetDate = new Date(this.financialData.date);
            const diffTime = Math.abs(targetDate - today);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            document.getElementById('stat-days').textContent = diffDays + ' Hari';
        }

        // Fill inputs if empty
        document.getElementById('input-target').value = this.financialData.target || '';
        document.getElementById('input-date').value = this.financialData.date || '';
        document.getElementById('input-income').value = this.financialData.income || '';
        document.getElementById('input-expense').value = this.financialData.expense || '';
    },

    // Chart
    chart: null,
    initChart() {
        const ctx = document.getElementById('progressChart').getContext('2d');
        if (this.chart) this.chart.destroy();

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Total Tabungan (Rp)',
                    data: [],
                    borderColor: '#4e54c8',
                    backgroundColor: 'rgba(78, 84, 200, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
        this.updateChart();
    },

    updateChart() {
        if (!this.chart) return;

        // Accumulate savings
        let runningTotal = 0;
        const labels = this.savingsData.map((d, i) => `Tabungan ${i + 1} (${d.date})`);
        const data = this.savingsData.map(d => {
            runningTotal += d.amount;
            return runningTotal;
        });

        this.chart.data.labels = labels;
        this.chart.data.datasets[0].data = data;
        this.chart.update();
    },

    // AI Logic
    saveSettings() {
        const key = document.getElementById('input-apikey').value;
        if (key) {
            localStorage.setItem('apiKey', key);
            alert('API Key tersimpan!');
        }
    },

    async requestAI() {
        const apiKey = localStorage.getItem('apiKey');
        // We now allow empty apiKey here because backend might have it in .env

        const btn = document.querySelector('.ai-btn');
        btn.textContent = 'Sedang menganalisis...';
        btn.disabled = true;

        const result = await window.api.analyzeFinances({
            ...this.financialData,
            apiKey: apiKey
        });

        if (result.success) {
            const data = result.result;
            document.getElementById('ai-feasibility').textContent = data.feasibility;
            document.getElementById('ai-monthly').textContent = Number(data.monthly_recommendation).toLocaleString('id-ID');
            document.getElementById('ai-summary').textContent = data.analysis;

            const tipsList = document.getElementById('ai-tips');
            tipsList.innerHTML = '';
            data.tips.forEach(tip => {
                const li = document.createElement('li');
                li.textContent = tip;
                tipsList.appendChild(li);
            });

            document.getElementById('ai-result').style.display = 'block';
        } else {
            alert('Gagal menghubungi AI: ' + result.error);
        }

        btn.textContent = 'Minta Analisis AI';
        btn.disabled = false;
    }
};

// Initialize
app.init();
