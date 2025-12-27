// Fintech Dashboard - JavaScript Functionality

// Initialize dashboard data
const dashboardData = {
    totalBalance: 45287.50,
    monthlySpending: 3240.00,
    trialStarted: false,
    demoWatched: false,
    transactions: [
        { id: 1, description: 'Amazon Purchase', amount: -89.99, type: 'debit', category: 'shopping', date: '2024-12-26' },
        { id: 2, description: 'Salary Deposit', amount: 4500.00, type: 'credit', category: 'income', date: '2024-12-25' },
        { id: 3, description: 'Netflix Subscription', amount: -15.99, type: 'debit', category: 'entertainment', date: '2024-12-24' },
        { id: 4, description: 'Grocery Store', amount: -120.50, type: 'debit', category: 'food', date: '2024-12-23' },
        { id: 5, description: 'Freelance Payment', amount: 1200.00, type: 'credit', category: 'income', date: '2024-12-22' },
        { id: 6, description: 'Uber Ride', amount: -25.75, type: 'debit', category: 'transport', date: '2024-12-21' }
    ],
    securityFeatures: {
        1: { enabled: true, name: 'Bank-Level Security' },
        2: { enabled: true, name: 'Instant Transfers' },
        3: { enabled: true, name: 'Global Coverage' }
    }
};

// DOM Elements
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const toastIcon = document.getElementById('toast-icon');
const demoModal = document.getElementById('demoModal');
const totalBalanceEl = document.getElementById('totalBalance');
const monthlySpendingEl = document.getElementById('monthlySpending');
const savingsRateEl = document.getElementById('savingsRate');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpensesEl = document.getElementById('totalExpenses');
const spendingProgress = document.getElementById('spendingProgress');
const transactionsList = document.getElementById('transactionsList');

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    loadTransactions();
    updateDashboardStats();
    createSpendingChart();
    createMonthlyChart();
});

// Initialize dashboard
function initializeDashboard() {
    // Set initial values
    updateBalanceDisplay();
    updateSecurityToggleUI();
}

// Setup all event listeners
function setupEventListeners() {
    // CTA Buttons
    document.getElementById('startTrialBtn').addEventListener('click', startFreeTrial);
    document.getElementById('watchDemoBtn').addEventListener('click', watchDemo);
    document.getElementById('contactBtn').addEventListener('click', contactSales);
    
    // Dashboard Actions
    document.getElementById('addMoneyBtn').addEventListener('click', addMoney);
    document.getElementById('sendMoneyBtn').addEventListener('click', sendMoney);
    document.getElementById('addTransactionBtn').addEventListener('click', addSampleTransaction);
    document.getElementById('exportBtn').addEventListener('click', exportStatement);
    document.getElementById('insightsBtn').addEventListener('click', showInsights);
    
    // Security Toggles
    document.querySelectorAll('.security-feature').forEach(feature => {
        feature.addEventListener('click', function() {
            const featureId = this.getAttribute('data-id');
            toggleSecurityFeature(featureId);
        });
    });
    
    // Dashboard Tabs
    document.querySelectorAll('.dashboard-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchDashboardTab(tabId);
        });
    });
    
    // Product Learn More Buttons
    document.querySelectorAll('.product-learn-more').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showProductDetails(this.closest('.product-card'));
        });
    });
}

// Toast notification system
function showToast(message, type = 'info') {
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    toastIcon.className = icons[type] || icons.info;
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('animate-slide-up');
    
    // Auto-hide after 5 seconds
    setTimeout(hideToast, 5000);
}

function hideToast() {
    toast.classList.add('hidden');
}

// Demo modal functions
function watchDemo() {
    demoModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Simulate video playback
    setTimeout(() => {
        if (!dashboardData.demoWatched) {
            dashboardData.demoWatched = true;
            showToast('✅ Demo completed! Check out the new features.', 'success');
        }
    }, 3000);
}

function closeDemoModal() {
    demoModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Start Free Trial
async function startFreeTrial() {
    const button = document.getElementById('startTrialBtn');
    const originalText = button.innerHTML;
    
    if (dashboardData.trialStarted) {
        showToast('🎉 Your trial is already active!', 'success');
        return;
    }
    
    // Show loading state
    button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Processing...';
    button.disabled = true;
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update data
    dashboardData.trialStarted = true;
    dashboardData.totalBalance += 1000;
    
    // Add bonus transaction
    dashboardData.transactions.unshift({
        id: Date.now(),
        description: 'Trial Bonus',
        amount: 1000.00,
        type: 'credit',
        category: 'bonus',
        date: new Date().toISOString().split('T')[0]
    });
    
    // Update UI
    updateBalanceDisplay();
    loadTransactions();
    updateDashboardStats();
    
    // Update button
    button.innerHTML = '<i class="fas fa-check mr-2"></i> Trial Active!';
    button.classList.add('bg-green-500');
    button.classList.remove('from-nexa-blue', 'to-nexa-purple');
    
    showToast('🎉 Trial started! $1,000 bonus added to your account.', 'success');
}

// Contact Sales
function contactSales() {
    showToast('📞 Our sales team will contact you shortly.', 'info');
    
    // Simulate opening contact form
    setTimeout(() => {
        const email = prompt('Enter your email for our sales team:');
        if (email) {
            showToast(`Thanks! We'll contact you at ${email}`, 'success');
        }
    }, 500);
}

// Add Money
function addMoney() {
    const amount = parseFloat(prompt('Enter amount to add:', '1000'));
    
    if (amount && amount > 0) {
        dashboardData.totalBalance += amount;
        
        // Add transaction
        dashboardData.transactions.unshift({
            id: Date.now(),
            description: 'Manual Deposit',
            amount: amount,
            type: 'credit',
            category: 'deposit',
            date: new Date().toISOString().split('T')[0]
        });
        
        updateBalanceDisplay();
        loadTransactions();
        updateDashboardStats();
        
        showToast(`$${amount.toFixed(2)} added to your balance`, 'success');
    }
}

// Send Money
function sendMoney() {
    const amount = parseFloat(prompt('Enter amount to send:', '500'));
    
    if (amount && amount > 0) {
        if (dashboardData.totalBalance >= amount) {
            dashboardData.totalBalance -= amount;
            dashboardData.monthlySpending += amount;
            
            // Add transaction
            dashboardData.transactions.unshift({
                id: Date.now(),
                description: 'Money Transfer',
                amount: -amount,
                type: 'debit',
                category: 'transfer',
                date: new Date().toISOString().split('T')[0]
            });
            
            updateBalanceDisplay();
            loadTransactions();
            updateDashboardStats();
            
            showToast(`$${amount.toFixed(2)} sent successfully`, 'success');
        } else {
            showToast('❌ Insufficient funds', 'error');
        }
    }
}

// Toggle Security Feature
function toggleSecurityFeature(featureId) {
    const feature = dashboardData.securityFeatures[featureId];
    feature.enabled = !feature.enabled;
    
    const featureElement = document.querySelector(`.security-feature[data-id="${featureId}"]`);
    const toggle = featureElement.querySelector('.security-toggle');}