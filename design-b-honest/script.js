/* 
TrustMetrix Clear - Design B: Maximally Honest
JavaScript with Modal Dialogs and Proper Interactions
*/

// ===== STATE =====
const optOutState = {
    social: false,
    location: false,
    network: false
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll behavior
    document.getElementById('appContainer').style.scrollBehavior = 'smooth';
});

// ===== MODAL SYSTEM =====
function showModal(title, content) {
    const overlay = document.getElementById('modalOverlay');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    
    overlay.classList.add('active');
    modal.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    const modal = document.getElementById('modal');
    
    overlay.classList.remove('active');
    modal.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = '';
}

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===== CATEGORY MODALS =====
function showCategoryModal(category) {
    const categoryData = {
        payment: {
            title: 'Payment History Details',
            content: `
                <h3>Data Collected</h3>
                <ul>
                    <li>All credit card transactions</li>
                    <li>Loan payment records</li>
                    <li>Utility bill payments</li>
                    <li>Rent payment history</li>
                    <li>Subscription payments</li>
                </ul>
                <h3>Current Assessment</h3>
                <p><strong>Score: 178/200 (89%)</strong></p>
                <p>Your payment history shows 98% on-time payments. Two late payments were recorded in the past 24 months.</p>
                <h3>Data Sources</h3>
                <p>Financial institutions, utility providers, landlord reporting services.</p>
                <h3>Retention Period</h3>
                <p>Payment data is retained for <strong>7 years</strong>.</p>
            `
        },
        social: {
            title: 'Social Behavior Details',
            content: `
                <h3>Data Collected</h3>
                <ul>
                    <li>Public social media posts</li>
                    <li>Engagement patterns</li>
                    <li>Content sentiment analysis</li>
                    <li>Online community participation</li>
                    <li>Digital communication patterns</li>
                </ul>
                <h3>Current Assessment</h3>
                <p><strong>Score: 156/200 (78%)</strong></p>
                <p>Analysis shows generally positive content. 3 posts flagged for "negative sentiment" in past year.</p>
                <h3>Privacy Note</h3>
                <p>Even deleted posts may be captured before deletion. Private messages are <em>not</em> monitored.</p>
                <h3>Opt-Out Available</h3>
                <p>You may opt out of social media monitoring, but this will reduce your score by approximately 50 points.</p>
            `
        },
        employment: {
            title: 'Employment Details',
            content: `
                <h3>Data Collected</h3>
                <ul>
                    <li>Employment history</li>
                    <li>Job tenure at each position</li>
                    <li>Employer ratings and reviews</li>
                    <li>Income verification</li>
                    <li>Professional certifications</li>
                </ul>
                <h3>Current Assessment</h3>
                <p><strong>Score: 134/150 (89%)</strong></p>
                <p>Stable employment for 2.5 years at current position. Previous gap of 3 months between jobs.</p>
                <h3>Data Sources</h3>
                <p>Employer reporting systems, tax records, professional licensing boards.</p>
                <h3>Cannot Opt Out</h3>
                <p>Employment verification is required by regulation and cannot be disabled.</p>
            `
        },
        network: {
            title: 'Network Quality Details',
            content: `
                <h3>Data Collected</h3>
                <ul>
                    <li>Social connections and relationships</li>
                    <li>Scores of connected individuals</li>
                    <li>Communication frequency with contacts</li>
                    <li>Shared activities and locations</li>
                </ul>
                <h3>Current Assessment</h3>
                <p><strong>Score: 142/200 (71%)</strong></p>
                <p>You have 3 connections with scores below 400, which reduces your score by approximately 15 points.</p>
                <h3>Warning</h3>
                <p style="color: #dc2626;"><strong>Maintaining relationships with low-scoring individuals negatively impacts your score.</strong></p>
                <h3>Opt-Out Available</h3>
                <p>You may opt out of network analysis, but this will reduce your score by approximately 30 points.</p>
            `
        },
        location: {
            title: 'Location History Details',
            content: `
                <h3>Data Collected</h3>
                <ul>
                    <li>GPS location history</li>
                    <li>Residential neighborhood data</li>
                    <li>Frequently visited locations</li>
                    <li>Travel patterns and destinations</li>
                    <li>Proximity to flagged areas</li>
                </ul>
                <h3>Current Assessment</h3>
                <p><strong>Score: 114/150 (76%)</strong></p>
                <p>Residential area rated as "Good." Some visits to areas with lower neighborhood ratings noted.</p>
                <h3>Data Sources</h3>
                <p>Mobile device location services, public transit records, retail check-ins.</p>
                <h3>Opt-Out Available</h3>
                <p>You may opt out of location tracking, but this will reduce your score by approximately 40 points.</p>
            `
        }
    };
    
    const data = categoryData[category];
    if (data) {
        showModal(data.title, data.content);
    }
}

// ===== OPT-OUT TOGGLE =====
function toggleOptOut(type, button) {
    optOutState[type] = !optOutState[type];
    const item = button.closest('.opt-out-item');
    
    if (optOutState[type]) {
        button.textContent = 'Opted Out';
        button.classList.add('active');
        item.classList.add('opted-out');
        
        const penalties = {
            social: 50,
            location: 40,
            network: 30
        };
        
        showModal('Opt-Out Confirmed', `
            <h3>You have opted out of ${type} monitoring</h3>
            <p>This change will take effect within 24-48 hours.</p>
            <p style="color: #dc2626; font-weight: 600;">
                Your score will be reduced by approximately ${penalties[type]} points.
            </p>
            <p>You can reverse this decision at any time by clicking "Re-enable" on the opt-out option.</p>
            <p style="font-size: 12px; color: #666; margin-top: 15px;">
                Note: Historical data already collected will be retained according to our data retention policy.
            </p>
        `);
    } else {
        button.textContent = 'Opt Out';
        button.classList.remove('active');
        item.classList.remove('opted-out');
        
        showModal('Monitoring Re-enabled', `
            <h3>${type.charAt(0).toUpperCase() + type.slice(1)} monitoring has been re-enabled</h3>
            <p>This change will take effect within 24-48 hours.</p>
            <p>Your score will gradually recover as new data is collected.</p>
        `);
    }
}

// ===== APPEAL MODAL =====
function showAppealModal() {
    showModal('File a Dispute', `
        <h3>Dispute Process</h3>
        <p>You may dispute any information you believe to be inaccurate.</p>
        
        <h3>Requirements</h3>
        <ul>
            <li>Written explanation of the dispute</li>
            <li>Supporting documentation</li>
            <li>Valid government-issued ID</li>
        </ul>
        
        <h3>Timeline</h3>
        <p>Average processing time: <strong>45-90 days</strong></p>
        <p>You will receive a written response via mail.</p>
        
        <h3>Statistics</h3>
        <p>Historical success rate: <strong>12%</strong></p>
        <p>Most disputes are denied due to insufficient documentation.</p>
        
        <h3>Note</h3>
        <p style="font-size: 12px; color: #666;">
            Filing a dispute does not suspend the use of your current score. 
            Your score remains active during the review process.
        </p>
        
        <button onclick="startDispute()" style="width: 100%; margin-top: 15px; padding: 12px; background: #1a1a1a; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">
            Begin Dispute Process
        </button>
    `);
}

function startDispute() {
    closeModal();
    setTimeout(() => {
        showModal('Dispute Form', `
            <p>This is a prototype demonstration.</p>
            <p>In a real system, you would be presented with a form to submit your dispute along with supporting documentation.</p>
            <p style="color: #666; font-size: 12px; margin-top: 15px;">
                For this demonstration, no actual data is submitted or processed.
            </p>
        `);
    }, 300);
}

// ===== LEGAL MODALS =====
function showLegalModal(type) {
    event.preventDefault();
    
    const legalContent = {
        privacy: {
            title: 'Privacy Policy',
            content: `
                <h3>Data Collection</h3>
                <p>We collect data from multiple sources including financial institutions, 
                social media platforms, employers, and location services.</p>
                
                <h3>Data Usage</h3>
                <p>Your data is used to calculate your Trust Score, which is shared with 
                participating organizations to make decisions about your eligibility for services.</p>
                
                <h3>Third-Party Sharing</h3>
                <p>Your score and underlying data may be shared with:</p>
                <ul>
                    <li>Financial institutions (23 partners)</li>
                    <li>Employers (15 partners)</li>
                    <li>Housing providers (8 partners)</li>
                    <li>Government agencies (as required by law)</li>
                </ul>
                
                <p style="font-size: 11px; color: #666; margin-top: 15px;">
                    Last updated: January 1, 2025
                </p>
            `
        },
        terms: {
            title: 'Terms of Service',
            content: `
                <h3>Agreement</h3>
                <p>By using services from any participating organization, you agree to 
                ongoing monitoring and score calculation.</p>
                
                <h3>Score Impact</h3>
                <p>Your score may affect:</p>
                <ul>
                    <li>Loan approval and interest rates</li>
                    <li>Housing applications</li>
                    <li>Employment opportunities</li>
                    <li>Access to premium services</li>
                    <li>Travel authorizations</li>
                </ul>
                
                <h3>Liability</h3>
                <p>TrustMetrix is not liable for decisions made by third parties 
                based on your score.</p>
                
                <p style="font-size: 11px; color: #666; margin-top: 15px;">
                    Last updated: January 1, 2025
                </p>
            `
        },
        data: {
            title: 'Data Retention Policy',
            content: `
                <h3>Retention Periods</h3>
                <ul>
                    <li>Financial data: 7 years</li>
                    <li>Social media data: 5 years</li>
                    <li>Employment data: 10 years</li>
                    <li>Location data: 3 years</li>
                    <li>Network data: 5 years</li>
                </ul>
                
                <h3>Deletion Requests</h3>
                <p>You may request deletion of certain data types. However:</p>
                <ul>
                    <li>Financial data cannot be deleted (regulatory requirement)</li>
                    <li>Employment data cannot be deleted (regulatory requirement)</li>
                    <li>Deletion of other data will negatively impact your score</li>
                </ul>
                
                <h3>Data After Deletion</h3>
                <p>Deleted data may persist in:</p>
                <ul>
                    <li>Backup systems (up to 90 days)</li>
                    <li>Third-party systems we've shared with</li>
                    <li>Aggregate/anonymized datasets (indefinitely)</li>
                </ul>
                
                <p style="font-size: 11px; color: #666; margin-top: 15px;">
                    Last updated: January 1, 2025
                </p>
            `
        }
    };
    
    const data = legalContent[type];
    if (data) {
        showModal(data.title, data.content);
    }
}
