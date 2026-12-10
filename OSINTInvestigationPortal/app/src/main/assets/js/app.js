// OSINT Tools Data Definition
const osintTools = [
    {
        id: "spiderfoot",
        name: "SpiderFoot",
        category: "Reconnaissance",
        description: "Automated OSINT information gathering and reconnaissance platform.",
        url: "https://spiderfoot.tools/",
        icon: "fa-spider"
    },
    {
        id: "whatsmyname",
        name: "WhatsMyName",
        category: "Username Enumeration",
        description: "Search for usernames across hundreds of online platforms and social networks.",
        url: "https://whatsmyname.io/",
        icon: "fa-id-badge"
    },
    {
        id: "truecaller",
        name: "Truecaller",
        category: "Caller Identification",
        description: "Lookup publicly available phone-number information and caller identification.",
        url: "https://www.truecaller.com/",
        icon: "fa-phone-volume"
    },
    {
        id: "phonevalidator",
        name: "Phone Validator",
        category: "Phone Examination",
        description: "Phone-number validation and examination of numbering carrier data.",
        url: "https://www.phonevalidator.com/",
        icon: "fa-mobile-screen-button"
    },
    {
        id: "domaindossier",
        name: "Domain Dossier",
        category: "DNS & Domain Intel",
        description: "Comprehensive domain, IP address and DNS information gathering via Central Ops.",
        url: "https://centralops.net/co/DomainDossier.aspx",
        icon: "fa-globe"
    }
];

// Mock Data for Investigations, Findings & Reports
let investigationsData = [
    { id: 1, ref: "INV-2026-001", title: "Target Domain Recon - Alpha", category: "Domain Intel", status: "In Progress", date: "2026-11-10", desc: "Reconnaissance on target infrastructure and DNS records." },
    { id: 2, ref: "INV-2026-002", title: "Social Footprint Analysis - Beta", category: "Username Enum", status: "Completed", date: "2026-11-05", desc: "Username enumeration across online developer portals." },
    { id: 3, ref: "INV-2026-003", title: "Telephony OSINT Verification", category: "Phone Intelligence", status: "Pending", date: "2026-11-12", desc: "Examine number registration and carrier metadata." }
];

let findingsData = [
    { id: 1, ref: "FND-001", invRef: "INV-2026-001", tool: "Domain Dossier", desc: "Active nameserver pointing to Cloudflare infrastructure.", status: "Confirmed", date: "2026-11-10" },
    { id: 2, ref: "FND-002", invRef: "INV-2026-002", tool: "WhatsMyName", desc: "Matching profile found on GitHub and GitLab under target handle.", status: "Potential Match", date: "2026-11-06" }
];

// Initialize app on DOM load
document.addEventListener("DOMContentLoaded", () => {
    // Splash screen timer
    setTimeout(() => {
        const splash = document.getElementById("screen-splash");
        if (splash) {
            splash.style.opacity = "0";
            setTimeout(() => {
                splash.style.display = "none";
                document.getElementById("screen-login").classList.add("active");
            }, 500);
        }
    }, 2000);

    renderTools();
    renderInvestigations();
    renderFindings();
    renderReports();
});

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById("username").value;
    if (username) {
        if (window.AndroidApp && typeof window.AndroidApp.showToast === 'function') {
            window.AndroidApp.showToast("Authentication successful");
        }
        document.getElementById("screen-login").classList.remove("active");
        document.getElementById("app-container").style.display = "flex";
        switchScreen("dashboard");
    }
}

// Handle Logout
function handleLogout() {
    document.getElementById("app-container").style.display = "none";
    document.getElementById("screen-login").classList.add("active");
    if (window.AndroidApp && typeof window.AndroidApp.showToast === 'function') {
        window.AndroidApp.showToast("Session terminated");
    }
}

// Screen Navigation
function switchScreen(screenName) {
    const screens = ["dashboard", "tools", "investigations", "findings", "reports", "settings"];
    screens.forEach(s => {
        const el = document.getElementById(`screen-${s}`);
        if (el) {
            if (s === screenName) {
                el.classList.add("active");
            } else {
                el.classList.remove("active");
            }
        }
    });

    // Update bottom nav active state
    const navItems = document.querySelectorAll(".bottom-nav .nav-item");
    navItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("onclick") && item.getAttribute("onclick").includes(screenName)) {
            item.classList.add("active");
        }
    });
}

// Open OSINT Tool
function openTool(url, name) {
    if (window.AndroidApp && typeof window.AndroidApp.openExternalUrl === 'function') {
        window.AndroidApp.openExternalUrl(url);
    } else {
        window.open(url, '_blank');
    }
}

// Render Tools
function renderTools() {
    const previewContainer = document.getElementById("dashboard-tools-preview");
    const fullContainer = document.getElementById("tools-full-grid");

    let html = "";
    osintTools.forEach(tool => {
        html += `
            <div class="tool-card">
                <div>
                    <div class="tool-header">
                        <div class="tool-icon">
                            <i class="fa-solid ${tool.icon}"></i>
                        </div>
                        <div class="tool-info">
                            <h3>${tool.name}</h3>
                            <span class="tool-category">${tool.category}</span>
                        </div>
                    </div>
                    <p class="tool-desc">${tool.description}</p>
                </div>
                <button class="btn btn-sm" onclick="openTool('${tool.url}', '${tool.name}')">
                    <i class="fa-solid fa-external-link-alt"></i> Open Tool
                </button>
            </div>
        `;
    });

    if (fullContainer) fullContainer.innerHTML = html;
    if (previewContainer) previewContainer.innerHTML = html; // show all or subset
}

// Render Investigations
function renderInvestigations() {
    const container = document.getElementById("investigations-list");
    if (!container) return;

    let html = "";
    investigationsData.forEach(inv => {
        let badgeClass = "pending";
        if (inv.status === "In Progress") badgeClass = "in-progress";
        else if (inv.status === "Completed") badgeClass = "completed";

        html += `
            <div class="item-card">
                <div class="item-details">
                    <h4>[${inv.ref}] ${inv.title}</h4>
                    <p>${inv.desc}</p>
                    <p class="text-muted" style="margin-top: 4px;">Category: ${inv.category} | Started: ${inv.date}</p>
                </div>
                <div>
                    <span class="badge ${badgeClass}">${inv.status}</span>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// Render Findings
function renderFindings() {
    const container = document.getElementById("findings-list");
    if (!container) return;

    let html = "";
    findingsData.forEach(fnd => {
        html += `
            <div class="item-card">
                <div class="item-details">
                    <h4>[${fnd.ref}] Related to ${fnd.invRef} (${fnd.tool})</h4>
                    <p>${fnd.desc}</p>
                    <p class="text-muted" style="margin-top: 4px;">Status: ${fnd.status} | Discovered: ${fnd.date}</p>
                </div>
                <div>
                    <span class="badge completed">${fnd.status}</span>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// Render Reports
function renderReports() {
    const container = document.getElementById("reports-list");
    if (!container) return;

    let html = "";
    investigationsData.forEach(inv => {
        html += `
            <div class="item-card">
                <div class="item-details">
                    <h4>Executive Report: ${inv.title}</h4>
                    <p>Reference: ${inv.ref} | Status: ${inv.status}</p>
                </div>
                <div>
                    <button class="btn btn-sm" onclick="exportReport('${inv.ref}')">
                        <i class="fa-solid fa-file-pdf"></i> Export PDF
                    </button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function openNewInvestigationModal() {
    if (window.AndroidApp && typeof window.AndroidApp.showToast === 'function') {
        window.AndroidApp.showToast("New Investigation form opened");
    } else {
        alert("New Investigation form feature triggered.");
    }
}

function openNewFindingModal() {
    if (window.AndroidApp && typeof window.AndroidApp.showToast === 'function') {
        window.AndroidApp.showToast("Add Finding form opened");
    } else {
        alert("Add Finding form feature triggered.");
    }
}

function exportReport(ref) {
    if (window.AndroidApp && typeof window.AndroidApp.showToast === 'function') {
        window.AndroidApp.showToast("Exporting PDF Report for " + ref);
    } else {
        alert("Exporting PDF Report for " + ref);
    }
}
