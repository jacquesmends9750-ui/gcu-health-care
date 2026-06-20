// Patient Forms Management System - JavaScript

// Data storage object
const patientData = {
    registration: {},
    medical: {},
    insurance: {},
    emergency: {}
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadDataFromLocalStorage();
});

// Initialize all event listeners
function initializeEventListeners() {
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            navigateToSection(section);
        });
    });

    // Tab buttons
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            openTab(tabName);
        });
    });

    // Form submissions
    document.getElementById('registrationForm').addEventListener('submit', handleRegistrationSubmit);
    document.getElementById('medicalForm').addEventListener('submit', handleMedicalSubmit);
    document.getElementById('insuranceForm').addEventListener('submit', handleInsuranceSubmit);
    document.getElementById('emergencyForm').addEventListener('submit', handleEmergencySubmit);

    // Real-time validation
    setupRealTimeValidation();
}

// Navigation Functions
function navigateToSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

    // Scroll to top
    window.scrollTo(0, 0);
}

function navigateToTab(tabName) {
    navigateToSection('forms');
    openTab(tabName);
}

// Tab Functions
function openTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Mark button as active
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
}

// Real-time Validation
function setupRealTimeValidation() {
    // First name validation
    document.getElementById('firstName').addEventListener('blur', function() {
        validateField(this, 'firstNameError', (value) => {
            if (value.trim().length < 2) return 'First name must be at least 2 characters';
            if (!/^[a-zA-Z\s'-]+$/.test(value)) return 'First name can only contain letters, spaces, hyphens, and apostrophes';
            return '';
        });
    });

    // Last name validation
    document.getElementById('lastName').addEventListener('blur', function() {
        validateField(this, 'lastNameError', (value) => {
            if (value.trim().length < 2) return 'Last name must be at least 2 characters';
            if (!/^[a-zA-Z\s'-]+$/.test(value)) return 'Last name can only contain letters, spaces, hyphens, and apostrophes';
            return '';
        });
    });

    // Email validation
    document.getElementById('email').addEventListener('blur', function() {
        validateField(this, 'emailError', (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) return 'Please enter a valid email address';
            return '';
        });
    });

    // Phone validation
    document.getElementById('phone').addEventListener('blur', function() {
        validateField(this, 'phoneError', (value) => {
            const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) return 'Please enter a valid phone number';
            return '';
        });
    });

    // Date of Birth validation
    document.getElementById('dob').addEventListener('blur', function() {
        validateField(this, 'dobError', (value) => {
            if (!value) return 'Date of birth is required';
            const birthDate = new Date(value);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            if (age < 0 || age > 150) return 'Please enter a valid date of birth';
            if (age < 0) return 'Birth date cannot be in the future';
            return '';
        });
    });
}

// Generic validation function
function validateField(inputElement, errorElementId, validationFunction) {
    const errorElement = document.getElementById(errorElementId);
    const error = validationFunction(inputElement.value);

    if (error) {
        errorElement.textContent = error;
        errorElement.classList.add('show');
        inputElement.style.borderColor = '#cc0000';
        return false;
    } else {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
        inputElement.style.borderColor = '';
        return true;
    }
}

// Validate entire form
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            showError(input, `${input.labels[0]?.textContent || 'This field'} is required`);
        } else if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                showError(input, 'Please enter a valid email');
            }
        }
    });

    return isValid;
}

function showError(element, message) {
    const errorElement = element.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    element.style.borderColor = '#cc0000';
}

function clearError(element) {
    const errorElement = element.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.classList.remove('show');
    }
    element.style.borderColor = '';
}

// Form Submission Handlers
function handleRegistrationSubmit(e) {
    e.preventDefault();

    if (!validateForm('registrationForm')) {
        showAlert('Please fill all required fields correctly', 'error');
        return;
    }

    // Collect form data
    patientData.registration = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        dob: document.getElementById('dob').value,
        gender: document.getElementById('gender').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipcode: document.getElementById('zipcode').value,
        nationality: document.getElementById('nationality').value,
        idNumber: document.getElementById('idNumber').value,
        submittedAt: new Date().toLocaleString()
    };

    saveDataToLocalStorage();
    updateFormStatus();
    showAlert('Registration form submitted successfully! ✓', 'success');

    // Auto-navigate to medical history
    setTimeout(() => {
        navigateToTab('medical');
    }, 1500);
}

function handleMedicalSubmit(e) {
    e.preventDefault();

    if (!validateForm('medicalForm')) {
        showAlert('Please fill all required fields', 'error');
        return;
    }

    patientData.medical = {
        bloodType: document.getElementById('bloodType').value,
        allergies: document.getElementById('allergies').value,
        medications: document.getElementById('medications').value,
        conditions: document.getElementById('conditions').value,
        surgeries: document.getElementById('surgeries').value,
        familyHistory: document.getElementById('familyHistory').value,
        habits: Array.from(document.querySelectorAll('input[name="habits"]:checked')).map(cb => cb.value),
        submittedAt: new Date().toLocaleString()
    };

    saveDataToLocalStorage();
    updateFormStatus();
    showAlert('Medical history submitted successfully! ✓', 'success');

    setTimeout(() => {
        navigateToTab('insurance');
    }, 1500);
}

function handleInsuranceSubmit(e) {
    e.preventDefault();

    if (!validateForm('insuranceForm')) {
        showAlert('Please fill all required fields', 'error');
        return;
    }

    patientData.insurance = {
        insuranceCompany: document.getElementById('insuranceCompany').value,
        policyNumber: document.getElementById('policyNumber').value,
        groupNumber: document.getElementById('groupNumber').value,
        memberID: document.getElementById('memberID').value,
        policyStart: document.getElementById('policyStart').value,
        policyEnd: document.getElementById('policyEnd').value,
        coverageType: document.getElementById('coverageType').value,
        deductible: document.getElementById('deductible').value,
        coinsurance: document.getElementById('coinsurance').value,
        submittedAt: new Date().toLocaleString()
    };

    saveDataToLocalStorage();
    updateFormStatus();
    showAlert('Insurance information submitted successfully! ✓', 'success');

    setTimeout(() => {
        navigateToTab('emergency');
    }, 1500);
}

function handleEmergencySubmit(e) {
    e.preventDefault();

    if (!validateForm('emergencyForm')) {
        showAlert('Please fill all required fields', 'error');
        return;
    }

    patientData.emergency = {
        primaryContact: {
            name: document.getElementById('emergencyName1').value,
            relationship: document.getElementById('emergencyRelation1').value,
            phone: document.getElementById('emergencyPhone1').value,
            email: document.getElementById('emergencyEmail1').value
        },
        secondaryContact: {
            name: document.getElementById('emergencyName2').value,
            relationship: document.getElementById('emergencyRelation2').value,
            phone: document.getElementById('emergencyPhone2').value,
            email: document.getElementById('emergencyEmail2').value
        },
        submittedAt: new Date().toLocaleString()
    };

    saveDataToLocalStorage();
    updateFormStatus();
    showAlert('Emergency contacts submitted successfully! ✓', 'success');

    setTimeout(() => {
        navigateToSection('status');
    }, 1500);
}

// Display Alert Messages
function showAlert(message, type) {
    const section = document.querySelector('.section.active');
    const existingAlert = section.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    section.insertBefore(alert, section.firstChild);

    setTimeout(() => {
        alert.remove();
    }, 4000);
}

// Local Storage Functions
function saveDataToLocalStorage() {
    localStorage.setItem('patientData', JSON.stringify(patientData));
}

function loadDataFromLocalStorage() {
    const saved = localStorage.getItem('patientData');
    if (saved) {
        try {
            Object.assign(patientData, JSON.parse(saved));
            repopulateFormsFromData();
            updateFormStatus();
        } catch (e) {
            console.log('Could not load saved data');
        }
    }
}

function repopulateFormsFromData() {
    // Repopulate Registration
    if (patientData.registration.firstName) {
        document.getElementById('firstName').value = patientData.registration.firstName;
        document.getElementById('lastName').value = patientData.registration.lastName;
        document.getElementById('dob').value = patientData.registration.dob;
        document.getElementById('gender').value = patientData.registration.gender;
        document.getElementById('email').value = patientData.registration.email;
        document.getElementById('phone').value = patientData.registration.phone;
        document.getElementById('address').value = patientData.registration.address;
        document.getElementById('city').value = patientData.registration.city;
        document.getElementById('state').value = patientData.registration.state;
        document.getElementById('zipcode').value = patientData.registration.zipcode;
        document.getElementById('nationality').value = patientData.registration.nationality;
        document.getElementById('idNumber').value = patientData.registration.idNumber;
    }

    // Repopulate Medical
    if (patientData.medical.bloodType) {
        document.getElementById('bloodType').value = patientData.medical.bloodType;
        document.getElementById('allergies').value = patientData.medical.allergies;
        document.getElementById('medications').value = patientData.medical.medications;
        document.getElementById('conditions').value = patientData.medical.conditions;
        document.getElementById('surgeries').value = patientData.medical.surgeries;
        document.getElementById('familyHistory').value = patientData.medical.familyHistory;
    }

    // Repopulate Insurance
    if (patientData.insurance.insuranceCompany) {
        document.getElementById('insuranceCompany').value = patientData.insurance.insuranceCompany;
        document.getElementById('policyNumber').value = patientData.insurance.policyNumber;
        document.getElementById('groupNumber').value = patientData.insurance.groupNumber;
        document.getElementById('memberID').value = patientData.insurance.memberID;
        document.getElementById('policyStart').value = patientData.insurance.policyStart;
        document.getElementById('policyEnd').value = patientData.insurance.policyEnd;
        document.getElementById('coverageType').value = patientData.insurance.coverageType;
        document.getElementById('deductible').value = patientData.insurance.deductible;
        document.getElementById('coinsurance').value = patientData.insurance.coinsurance;
    }

    // Repopulate Emergency
    if (patientData.emergency.primaryContact) {
        document.getElementById('emergencyName1').value = patientData.emergency.primaryContact.name;
        document.getElementById('emergencyRelation1').value = patientData.emergency.primaryContact.relationship;
        document.getElementById('emergencyPhone1').value = patientData.emergency.primaryContact.phone;
        document.getElementById('emergencyEmail1').value = patientData.emergency.primaryContact.email;
        document.getElementById('emergencyName2').value = patientData.emergency.secondaryContact.name;
        document.getElementById('emergencyRelation2').value = patientData.emergency.secondaryContact.relationship;
        document.getElementById('emergencyPhone2').value = patientData.emergency.secondaryContact.phone;
        document.getElementById('emergencyEmail2').value = patientData.emergency.secondaryContact.email;
    }
}

// Update Form Status Display
function updateFormStatus() {
    const regStatus = document.getElementById('regStatus');
    const medStatus = document.getElementById('medStatus');
    const insStatus = document.getElementById('insStatus');
    const emergStatus = document.getElementById('emergStatus');

    // Update registration status
    if (patientData.registration.firstName) {
        regStatus.textContent = `✓ Submitted - ${patientData.registration.submittedAt}`;
        regStatus.className = 'status-text submitted';
    }

    // Update medical status
    if (patientData.medical.bloodType) {
        medStatus.textContent = `✓ Submitted - ${patientData.medical.submittedAt}`;
        medStatus.className = 'status-text submitted';
    }

    // Update insurance status
    if (patientData.insurance.insuranceCompany) {
        insStatus.textContent = `✓ Submitted - ${patientData.insurance.submittedAt}`;
        insStatus.className = 'status-text submitted';
    }

    // Update emergency status
    if (patientData.emergency.primaryContact) {
        emergStatus.textContent = `✓ Submitted - ${patientData.emergency.submittedAt}`;
        emergStatus.className = 'status-text submitted';
    }

    updateDataSummary();
}

// Update Data Summary
function updateDataSummary() {
    const summary = document.getElementById('dataSummary');
    let html = '';

    if (patientData.registration.firstName) {
        html += `
            <div class="data-section">
                <h4>📝 Patient Registration</h4>
                <div class="data-item"><span class="data-key">Name:</span><span class="data-value">${patientData.registration.firstName} ${patientData.registration.lastName}</span></div>
                <div class="data-item"><span class="data-key">Date of Birth:</span><span class="data-value">${patientData.registration.dob}</span></div>
                <div class="data-item"><span class="data-key">Email:</span><span class="data-value">${patientData.registration.email}</span></div>
                <div class="data-item"><span class="data-key">Phone:</span><span class="data-value">${patientData.registration.phone}</span></div>
                <div class="data-item"><span class="data-key">Address:</span><span class="data-value">${patientData.registration.address}, ${patientData.registration.city}, ${patientData.registration.state} ${patientData.registration.zipcode}</span></div>
                <div class="data-item"><span class="data-key">ID Number:</span><span class="data-value">${patientData.registration.idNumber}</span></div>
            </div>
        `;
    }

    if (patientData.medical.bloodType) {
        html += `
            <div class="data-section">
                <h4>🏥 Medical History</h4>
                <div class="data-item"><span class="data-key">Blood Type:</span><span class="data-value">${patientData.medical.bloodType}</span></div>
                <div class="data-item"><span class="data-key">Allergies:</span><span class="data-value">${patientData.medical.allergies}</span></div>
                <div class="data-item"><span class="data-key">Current Medications:</span><span class="data-value">${patientData.medical.medications}</span></div>
                <div class="data-item"><span class="data-key">Previous Conditions:</span><span class="data-value">${patientData.medical.conditions}</span></div>
            </div>
        `;
    }

    if (patientData.insurance.insuranceCompany) {
        html += `
            <div class="data-section">
                <h4>💳 Insurance Information</h4>
                <div class="data-item"><span class="data-key">Company:</span><span class="data-value">${patientData.insurance.insuranceCompany}</span></div>
                <div class="data-item"><span class="data-key">Policy Number:</span><span class="data-value">${patientData.insurance.policyNumber}</span></div>
                <div class="data-item"><span class="data-key">Coverage Type:</span><span class="data-value">${patientData.insurance.coverageType}</span></div>
            </div>
        `;
    }

    if (patientData.emergency.primaryContact) {
        html += `
            <div class="data-section">
                <h4>🚨 Emergency Contacts</h4>
                <div class="data-item"><span class="data-key">Primary Contact:</span><span class="data-value">${patientData.emergency.primaryContact.name} (${patientData.emergency.primaryContact.relationship})</span></div>
                <div class="data-item"><span class="data-key">Primary Phone:</span><span class="data-value">${patientData.emergency.primaryContact.phone}</span></div>
                <div class="data-item"><span class="data-key">Secondary Contact:</span><span class="data-value">${patientData.emergency.secondaryContact.name} (${patientData.emergency.secondaryContact.relationship})</span></div>
            </div>
        `;
    }

    if (html) {
        summary.innerHTML = html;
    } else {
        summary.innerHTML = '<p>No data submitted yet. Fill out the forms to see your summary here.</p>';
    }
}

// Download data as text file
function downloadData() {
    if (!Object.keys(patientData.registration).length) {
        alert('No data to download. Please submit at least one form.');
        return;
    }

    let content = 'GCU HEALTH CARE - PATIENT FORMS SUMMARY\n';
    content += '='.repeat(50) + '\n\n';

    if (patientData.registration.firstName) {
        content += 'PATIENT REGISTRATION\n';
        content += '-'.repeat(50) + '\n';
        content += `Name: ${patientData.registration.firstName} ${patientData.registration.lastName}\n`;
        content += `Date of Birth: ${patientData.registration.dob}\n`;
        content += `Email: ${patientData.registration.email}\n`;
        content += `Phone: ${patientData.registration.phone}\n`;
        content += `Address: ${patientData.registration.address}\n`;
        content += `${patientData.registration.city}, ${patientData.registration.state} ${patientData.registration.zipcode}\n\n`;
    }

    if (patientData.medical.bloodType) {
        content += 'MEDICAL HISTORY\n';
        content += '-'.repeat(50) + '\n';
        content += `Blood Type: ${patientData.medical.bloodType}\n`;
        content += `Allergies: ${patientData.medical.allergies}\n`;
        content += `Medications: ${patientData.medical.medications}\n\n`;
    }

    if (patientData.insurance.insuranceCompany) {
        content += 'INSURANCE INFORMATION\n';
        content += '-'.repeat(50) + '\n';
        content += `Company: ${patientData.insurance.insuranceCompany}\n`;
        content += `Policy Number: ${patientData.insurance.policyNumber}\n`;
        content += `Coverage Type: ${patientData.insurance.coverageType}\n\n`;
    }

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', 'GCU_HEALTH_CARE_Patient_Forms_Summary.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    showAlert('Summary downloaded successfully! ✓', 'success');
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
        localStorage.removeItem('patientData');
        Object.keys(patientData).forEach(key => {
            patientData[key] = {};
        });
        // Reset forms
        document.getElementById('registrationForm').reset();
        document.getElementById('medicalForm').reset();
        document.getElementById('insuranceForm').reset();
        document.getElementById('emergencyForm').reset();
        updateFormStatus();
        showAlert('All data has been cleared.', 'success');
    }
}

// Add click handlers to clear form data
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('input', function() {
            const clearBtn = form.querySelector('[onclick="clearAllData()"]');
            if (clearBtn) {
                clearBtn.style.display = 'inline-block';
            }
        });
    });
});
