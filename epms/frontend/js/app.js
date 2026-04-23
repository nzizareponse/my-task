// SmartPark Payroll System - Core App Functions
const APP = {
    currentPage: 'dashboard',
    init() {
        this.bindEvents();
        this.loadData();
    },

    bindEvents() {
        // Navigation highlighting
        document.querySelectorAll('.navbar a').forEach(link => {
            link.addEventListener('click', (e) => {
                document.querySelectorAll('.navbar a').forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        // Modal handlers
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal();
            }
            if (e.target.classList.contains('close-modal')) {
                this.closeModal();
            }
        });
    },

    // Modal Management
    openModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
        document.body.style.overflow = 'hidden';
    },

    closeModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = 'auto';
    },

    // Form Validation
    validateForm(formData, rules) {
        for (let field in rules) {
            const value = formData[field];
            const rule = rules[field];

            if (rule.required && (!value || value.toString().trim() === '')) {
                this.showError(field, `${field} is required`);
                return false;
            }

            if (rule.pattern && !rule.pattern.test(value)) {
                this.showError(field, rule.message || 'Invalid format');
                return false;
            }

            if (rule.minLength && value.length < rule.minLength) {
                this.showError(field, `${field} must be at least ${rule.minLength} characters`);
                return false;
            }
        }
        return true;
    },

    showError(field, message) {
        const fieldEl = document.querySelector(`[name="${field}"]`);
        if (fieldEl) {
            fieldEl.style.borderColor = '#e74c3c';
            // Add error message display logic here
        }
    },

    clearErrors() {
        document.querySelectorAll('input, select, textarea').forEach(el => {
            el.style.borderColor = '#e1e8ed';
        });
    },

    // LocalStorage Utils
    saveData(key, data) {
        localStorage.setItem(`smartpark_${key}`, JSON.stringify(data));
    },

    loadData(key) {
        const data = localStorage.getItem(`smartpark_${key}`);
        return data ? JSON.parse(data) : [];
    },

    // UI Helpers
    showLoading(btn) {
        btn.innerHTML = '<span class="loading"></span> Saving...';
        btn.disabled = true;
    },

    hideLoading(btn, originalText) {
        btn.innerHTML = originalText;
        btn.disabled = false;
    },

    showNotification(message, type = 'success') {
        // Simple notification - can be enhanced with toast
        const notif = document.createElement('div');
        notif.className = `notification ${type}`;
        notif.textContent = message;
        document.body.appendChild(notif);
        
        setTimeout(() => {
            notif.remove();
        }, 3000);
    },

    // Table Search & Filter
    setupSearch(tableId, searchInputId) {
        const searchInput = document.getElementById(searchInputId);
        const table = document.getElementById(tableId);
        
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(term) ? '' : 'none';
            });
        });
    }
};

// Initialize app when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    APP.init();
});

// Dashboard Stats Loader
function loadDashboardStats() {
    const depts = DATA.departments.length;
    const emps = DATA.employees.length;
    const payrolls = DATA.payrolls.length;
    
    document.getElementById('deptCount').textContent = depts;
    document.getElementById('empCount').textContent = emps;
    document.getElementById('payrollCount').textContent = payrolls;
    
    // Total payroll calculation
    const totalPayroll = DATA.payrolls.reduce((sum, p) => sum + p.netSalary, 0);
    document.querySelector('.stat-card:last-child h3').textContent = `$${totalPayroll.toLocaleString()}`;
}

// Export to CSV
function exportToCSV(data, filename, columns) {
    const csv = [
        columns.join(','),
        ...data.map(row => columns.map(col => JSON.stringify(row[col] || '')).join(','))
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
}
