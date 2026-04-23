// SmartPark Payroll System - Data Management & Mock Data
const DATA = {
    departments: [
        { id: 1, code: 'HR', name: 'Human Resources' },
        { id: 2, code: 'IT', name: 'Information Technology' },
        { id: 3, code: 'OPS', name: 'Operations' },
        { id: 4, code: 'SEC', name: 'Security' }
    ],
    
    employees: [
        { 
            id: 1, 
            empNumber: 'EMP001', 
            firstName: 'John', 
            lastName: 'Doe', 
            address: 'Kigali Road, Rubavu', 
            position: 'HR Manager', 
            telephone: '+250 788 123 456', 
            gender: 'Male', 
            hireDate: '2023-01-15',
            departmentId: 1 
        },
        { 
            id: 2, 
            empNumber: 'EMP002', 
            firstName: 'Jane', 
            lastName: 'Smith', 
            address: 'Nyabihu Street', 
            position: 'Security Guard', 
            telephone: '+250 788 234 567', 
            gender: 'Female', 
            hireDate: '2023-03-10',
            departmentId: 4 
        },
        { 
            id: 3, 
            empNumber: 'EMP003', 
            firstName: 'Michael', 
            lastName: 'Johnson', 
            address: 'Rubavu Center', 
            position: 'IT Support', 
            telephone: '+250 788 345 678', 
            gender: 'Male', 
            hireDate: '2023-06-01',
            departmentId: 2 
        }
    ],
    
    payrolls: [
        { 
            id: 1, 
            employeeId: 1, 
            month: '2024-01', 
            grossSalary: 1500000, 
            totalDeduction: 150000, 
            netSalary: 1350000 
        },
        { 
            id: 2, 
            employeeId: 2, 
            month: '2024-01', 
            grossSalary: 800000, 
            totalDeduction: 80000, 
            netSalary: 720000 
        }
    ]
};

// Data Operations
const DataOps = {
    // Departments
    getDepartmentById(id) {
        return DATA.departments.find(d => d.id === parseInt(id));
    },
    
    getDepartmentName(id) {
        const dept = this.getDepartmentById(id);
        return dept ? dept.name : 'Unknown';
    },
    
    addDepartment(dept) {
        dept.id = Date.now();
        DATA.departments.unshift(dept);
        this.saveAll();
        return dept;
    },
    
    updateDepartment(updatedDept) {
        const index = DATA.departments.findIndex(d => d.id === updatedDept.id);
        if (index !== -1) {
            DATA.departments[index] = updatedDept;
            this.saveAll();
            return true;
        }
        return false;
    },
    
    deleteDepartment(id) {
        const index = DATA.departments.findIndex(d => d.id === parseInt(id));
        if (index !== -1) {
            DATA.departments.splice(index, 1);
            this.saveAll();
            return true;
        }
        return false;
    },

    // Employees
    getEmployeeById(id) {
        return DATA.employees.find(e => e.id === parseInt(id));
    },
    
    addEmployee(emp) {
        emp.id = Date.now();
        DATA.employees.unshift(emp);
        this.saveAll();
        return emp;
    },
    
    updateEmployee(updatedEmp) {
        const index = DATA.employees.findIndex(e => e.id === updatedEmp.id);
        if (index !== -1) {
            DATA.employees[index] = updatedEmp;
            this.saveAll();
            return true;
        }
        return false;
    },
    
    deleteEmployee(id) {
        const index = DATA.employees.findIndex(e => e.id === parseInt(id));
        if (index !== -1) {
            DATA.employees.splice(index, 1);
            this.saveAll();
            return true;
        }
        return false;
    },

    // Payroll
    getPayrollByEmployeeAndMonth(empId, month) {
        return DATA.payrolls.find(p => 
            p.employeeId === parseInt(empId) && p.month === month
        );
    },
    
    addPayroll(payroll) {
        payroll.id = Date.now();
        payroll.netSalary = payroll.grossSalary - payroll.totalDeduction;
        DATA.payrolls.unshift(payroll);
        this.saveAll();
        return payroll;
    },
    
    updatePayroll(updatedPayroll) {
        updatedPayroll.netSalary = updatedPayroll.grossSalary - updatedPayroll.totalDeduction;
        const index = DATA.payrolls.findIndex(p => p.id === updatedPayroll.id);
        if (index !== -1) {
            DATA.payrolls[index] = updatedPayroll;
            this.saveAll();
            return true;
        }
        return false;
    },

    // Persistence
    saveAll() {
        localStorage.setItem('smartpark_departments', JSON.stringify(DATA.departments));
        localStorage.setItem('smartpark_employees', JSON.stringify(DATA.employees));
        localStorage.setItem('smartpark_payrolls', JSON.stringify(DATA.payrolls));
    },

    loadAll() {
        const savedDepts = localStorage.getItem('smartpark_departments');
        const savedEmps = localStorage.getItem('smartpark_employees');
        const savedPayrolls = localStorage.getItem('smartpark_payrolls');
        
        if (savedDepts) DATA.departments = JSON.parse(savedDepts);
        if (savedEmps) DATA.employees = JSON.parse(savedEmps);
        if (savedPayrolls) DATA.payrolls = JSON.parse(savedPayrolls);
    }
};

// Initialize data on load
document.addEventListener('DOMContentLoaded', () => {
    DataOps.loadAll();
});

// Expose to global scope
window.DATA = DATA;
window.DataOps = DataOps;
