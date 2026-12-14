/* ===========================
   PnP Crafting Geeklist Generator
   Application Logic
   =========================== */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Guest host roster is loaded from data/hosts.json (single source of truth).
let GUEST_HOSTS = [];

const BGG_COLOR_HEX = "#ffdd00";
const BGG_COLOR_HEX2 = "#e0b61f";

// ===========================
// Header Generator
// ===========================

function generateHeader(data) {
    const month = data.month || "xxxx";
    const year = data.year || new Date().getFullYear();
    const theme = data.theme || "(insert theme here)";
    const pnpGamesId = data.pnpGamesOnYourTableId || "xxxxxx";
    const lastMonth = data.lastMonth || "xxxx";
    const lastYear = data.lastYear || new Date().getFullYear();
    const entryCount = data.entryCount !== null && data.entryCount !== undefined ? data.entryCount : "xx";
    const lastCraftingId = data.lastCraftingGeeklistId ? `[geeklist=${data.lastCraftingGeeklistId}]Link to last month's PnP geeklist[/geeklist]` : "[geeklist=xxxx]Link to last month's PnP geeklist[/geeklist]";

    const lines = [
        `[b][size=18]Welcome to the print and play crafting geeklist for [color=${BGG_COLOR_HEX}][color=${BGG_COLOR_HEX2}][size=24]${month} ${year}[/size][/color][/color]![/size][/b].`,
        "",
    ];

    if (data.themeDescription) {
        lines.push(`[size=18]This month's theme: ${theme} — [i]${data.themeDescription}[/i] [/size]`);
    } else {
        lines.push(`[size=18]This month's theme: ${theme} [/size]`);
    }

    lines.push("");
    lines.push(`[size=18][b]Playing PnP games? Share your gameplays on [geeklist=${pnpGamesId}][/geeklist].[/b][/size]`);
    lines.push("========================================");
    lines.push(":chalice:[b]Print and play game design contests ongoing right now: [/b] [uforum=974620]Design contests[/uforum]");
    lines.push(":arrowE:Check out the contest [uforum=1530033]WIP threads[/uforum] to provide support, proofread rulebooks, and playtest the PnP game classics of the future.");
    lines.push("========================================");
    lines.push(`[b]Last month (${lastMonth} ${lastYear}), we contributed ${entryCount} entries to this crafting geeklist. How many PnP projects will you craft this month?[/b]`);
    lines.push(`:d6-1: ${lastCraftingId}`);
    lines.push(":d6-2: [thread=482943]Link to the subscription thread[/thread]");
    lines.push(":d6-3: [url=https://boardgamegeek.com/geeklists?domain=boardgame&userid=3545&page=1]Archive of PnP geeklists from June 2010 to October 2020[/url]");
    lines.push("========================================");
    lines.push("[b]Places to discover and get PnP games:[/b]");
    lines.push(":arrowE: [url=https://www.pnpfinder.com/]PnPFinder.com[/url]");
    lines.push(":arrowE: [url=https://launchpad.gonzhome.us/]PnP Launchpad[/url]");
    lines.push(":arrowE: [url=https://buttonshygames.itch.io/]Buttonshy Games on itch.io[/url]");
    lines.push(":arrowE: [url=https://www.thegamecrafter.com/designers/button-shy-games-s-games/]Buttonshy Games on The Gamecrafter[/url]");
    lines.push(":arrowE: [url=https://pnparcade.substack.com/]PnPArcade Substack[/url]");
    lines.push(":arrowE: [geeklist=149598]Kickstarters with PnP versions available (& other crowdfunding)[/geeklist]");
    lines.push(":arrowE: [geeklist=248640]Sites to Download Games (PnP)[/geeklist]");
    lines.push(":arrowE: [geeklist=256760]Project SHRINKO! Tiny versions of big BIG games[/geeklist]");
    lines.push(":arrowE: [geeklist=229881]PnP cousins of commercial games[/geeklist]");
    lines.push(":arrowE: [geeklist=1567]Games That Are Free To Print and Play[/geeklist]");
    lines.push(":arrowE: [geeklist=381202]PNP Retheme/Redraw Master List[/geeklist]");
    lines.push("========================================");
    lines.push("[b]PnP prototyping, file layout, and formatting tools:[/b]");
    lines.push(":arrowE: Free, high quality, easy to use web app to output properly formatted PnP files: [url=https://formatter.gonzhome.us/]Martin's Card Formatter[/url]");
    lines.push(":arrowE: Extract individual card images from existing PnP PDF files: [url=https://extractor.gonzhome.us/]Martin's Card Extractor[/url]");
    lines.push(":arrowE: Lay out PnP files and fix front-back alignment: [url=http://www.pnpbuddy.com]PnPBuddy.com[/url]");
    lines.push(":arrowE: Windows-based PnP formatting tool: [thread=2490834]PnP Tool[/thread]");
    lines.push(":arrowE: Convert PnP traditional grid format to gutterfold: [url=https://foosel.github.io/cardfoldr]CardFoldr[/url]");
    lines.push(":arrowE: Make quick and dirty prototypes of cards for your PnP game designs: [url=https://prototyper.gonzhome.us/]Martin's Card Prototyper[/url]");
    lines.push(":arrowE: Freemium web app to prototype PnP games using spreadsheets: [url=https://www.dextrous.com.au/]Dextrous[/url]");
    lines.push(":arrowE: Mac-based PnP prototyping tool: [url=https://www.semicolon.com/multideck/multideck.html]Multideck[/url]");
    lines.push(":arrowE: Powerful, flexible scripting tool for rapid card protopying: [url=https://nandeck.com/]Nandeck[/url]");
    lines.push("[b]:geek_star: Comprehensive directory of PnP tools and resources: [url=https://pnptools.gonzhome.us/]PnP Tools[/url][/b]");
    lines.push("========================================");
    lines.push("[b]PnP Methods and Costs[/b]");
    lines.push(":arrowE: [blogpost=133228][/blogpost]");
    lines.push(":arrowE: [thread=3155948][/thread]");
    lines.push(":arrowE: [geekurl=/wiki/page/Print_and_Play_Games][/geekurl]");
    lines.push("[b]:geek_star: The proverbial rabbit hole if you haven't found what you were looking for yet [thread=848512][/thread][/b]");
    lines.push("========================================");
    lines.push("[b]Engage with the PnP community online:[/b][b][b][/b][/b]");
    lines.push(":d10-1: Reddit:  [url=https://www.reddit.com/r/printandplay/]r/printandplay Subreddit[/url]");
    lines.push(":d10-2: Facebook: [url=http://www.facebook.com/groups/pnphideaway/]Print and Play Hideaway[/url]");

    return lines.join("\n");
}

function collectFormData() {
    const month = document.getElementById("month").value;
    const lastMonth = document.getElementById("lastMonth").value;
    const manualYear = parseInt(document.getElementById("year").value, 10);
    const year = Number.isFinite(manualYear) && manualYear > 0 ? manualYear : new Date().getFullYear();
    // When the recap crosses a year boundary (e.g. January's header recapping December),
    // last month's geeklist happened in the previous calendar year.
    const monthIndex = MONTHS.indexOf(month);
    const lastMonthIndex = MONTHS.indexOf(lastMonth);
    const lastYear = monthIndex >= 0 && lastMonthIndex > monthIndex ? year - 1 : year;

    return {
        month,
        year,
        theme: document.getElementById("theme").value,
        themeDescription: document.getElementById("themeDescription").value,
        pnpGamesOnYourTableId: document.getElementById("pnpGamesOnYourTableId").value,
        lastMonth,
        lastYear,
        entryCount: document.getElementById("entryCount").value,
        lastCraftingGeeklistId: document.getElementById("lastCraftingGeeklistId").value,
    };
}

function renderOutput(data) {
    const rawCode = generateHeader(data);
    const rawOutput = document.getElementById("rawOutput");
    const formattedOutput = document.getElementById("formattedOutput");
    const outputSection = document.getElementById("outputSection");

    rawOutput.textContent = rawCode;
    formattedOutput.innerHTML = formatForPreview(rawCode);

    outputSection.classList.remove("hidden");

    // Reset to raw tab
    switchTab("raw");
}

function formatForPreview(bggCode) {
    // Convert BGG tags to HTML for preview
    let html = bggCode
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Process [b]...[/b]
    html = html.replace(/\[b\]/g, "<strong>").replace(/\[\/b\]/g, "</strong>");

    // Process [i]...[/i]
    html = html.replace(/\[i\]/g, "<em>").replace(/\[\/i\]/g, "</em>");

    // Process [size=XX]...[/size]
    html = html.replace(/\[size=(\d+)\]/g, '<span style="font-size:$1px">').replace(/\[\/size\]/g, "</span>");

    // Process [color=...]...[/color]
    html = html.replace(/\[color=([^\]]+)\]/g, '<span style="color:$1">').replace(/\[\/color\]/g, "</span>");

    // Process [url=...]...[/url]
    html = html.replace(/\[url=([^\]]+)\]([^\[]+)\[\/url\]/g, '<a href="$1" target="_blank" class="preview-link">$2</a>');

    // Process [geeklist=...]...[/geeklist] — handle both numeric IDs and placeholder text like "xxxx"
    html = html.replace(/\[geeklist=([^\]]+)\]([^\[]*)\[\/geeklist\]/g, function(match, id, label) {
        const displayLabel = label || 'Geeklist ' + id;
        return '<a href="https://boardgamegeek.com/geeklist/' + id + '" target="_blank" class="preview-link">' + displayLabel + '</a>';
    });

    // Process [thread=...]...[/thread]
    html = html.replace(/\[thread=([^\]]+)\]([^\[]*)\[\/thread\]/g, function(match, id, label) {
        const displayLabel = label || 'Thread ' + id;
        return '<a href="https://boardgamegeek.com/thread/' + id + '" target="_blank" class="preview-link">' + displayLabel + '</a>';
    });

    // Process [blogpost=...]...[/blogpost]
    html = html.replace(/\[blogpost=([^\]]+)\]([^\[]*)\[\/blogpost\]/g, function(match, id, label) {
        const displayLabel = label || 'Blog post ' + id;
        return '<a href="https://boardgamegeek.com/blogpost/' + id + '" target="_blank" class="preview-link">' + displayLabel + '</a>';
    });

    // Process [geekurl=...]...[/geekurl]
    html = html.replace(/\[geekurl=([^\]]+)\]([^\[]*)\[\/geekurl\]/g, function(match, path, label) {
        const href = path.startsWith("http") ? path : "https://boardgamegeek.com" + (path.startsWith("/") ? path : "/" + path);
        const displayLabel = label || path.split("/").filter(Boolean).pop().replace(/_/g, " ");
        return '<a href="' + href + '" target="_blank" class="preview-link">' + displayLabel + '</a>';
    });

    // Process [uforum=...]...[/uforum]
    html = html.replace(/\[uforum=([^\]]+)\]([^\[]*)\[\/uforum\]/g, function(match, id, label) {
        const displayLabel = label || 'Forum ' + id;
        return '<a href="https://boardgamegeek.com/forum/' + id + '" target="_blank" class="preview-link">' + displayLabel + '</a>';
    });

    // Handle line breaks
    html = html.replace(/\n/g, "<br>");

    // Handle separators
    html = html.replace(/={4,}/g, "<hr style='border-color:#2a2a4a; margin: 1rem 0;'>");

    return html;
}

function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach(btn => {
        const isActive = btn.dataset.tab === tabName;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
    });
    document.getElementById("rawOutput").classList.toggle("hidden", tabName !== "raw");
    document.getElementById("formattedOutput").classList.toggle("hidden", tabName !== "formatted");
}

// ===========================
// Guest Hosts Roster
// ===========================

function renderGuestHosts() {
    const grid2027 = document.getElementById("hostGrid");
    const gridWrapup = document.getElementById("hostGridWrapup");
    const missingList = document.getElementById("missingHostList");
    grid2027.innerHTML = "";
    gridWrapup.innerHTML = "";
    missingList.innerHTML = "";

    const buildCard = (host) => {
        const card = document.createElement("div");
        card.className = "host-card";

        if (host.user && host.theme && host.theme !== "TBD") {
            card.classList.add("filled");
            card.innerHTML = `
                <span class="status-badge">✓ Filled</span>
                <div class="month-year">${host.month} ${host.year}</div>
                <div class="host-name">Hosted by <a href="https://boardgamegeek.com/user/${encodeURIComponent(host.user)}" target="_blank" rel="noopener noreferrer">@${host.user}</a></div>
                <div class="host-theme"><span>Theme</span>${host.theme}</div>
            `;
        } else if (host.user) {
            card.classList.add("pending");
            card.innerHTML = `
                <span class="status-badge">⏳ Pending</span>
                <div class="month-year">${host.month} ${host.year}</div>
                <div class="host-name">Hosted by <a href="https://boardgamegeek.com/user/${encodeURIComponent(host.user)}" target="_blank" rel="noopener noreferrer">@${host.user}</a></div>
                <div class="host-theme"><span>Theme</span>TBD</div>
            `;
        } else {
            card.classList.add("empty");
            card.innerHTML = `
                <span class="status-badge">Open</span>
                <div class="month-year">${host.month} ${host.year}</div>
                <div class="host-name">No host assigned</div>
                <div class="host-theme"><span>Theme</span>TBD</div>
            `;
        }
        return card;
    };

    GUEST_HOSTS.forEach((host) => {
        if (host.year >= 2027) {
            grid2027.appendChild(buildCard(host));
            if (!host.user) {
                const li = document.createElement("li");
                li.textContent = `${host.month} ${host.year}`;
                missingList.appendChild(li);
            }
        } else {
            gridWrapup.appendChild(buildCard(host));
        }
    });

    // Hide the "Still Looking For Hosts" section if no missing slots
    const missingHostsSection = document.querySelector(".missing-hosts");
    if (missingHostsSection) {
        missingHostsSection.classList.toggle("hidden", missingList.children.length === 0);
    }
}

// ===========================
// Event Listeners
// ===========================

document.addEventListener("DOMContentLoaded", () => {
    // Footer year
    const footerYear = document.getElementById("footerYear");
    if (footerYear) footerYear.textContent = new Date().getFullYear();

    // CSS ::after tooltips are invisible to screen readers; mirror them onto the icon.
    document.querySelectorAll(".help-icon").forEach((icon) => {
        icon.setAttribute("aria-label", icon.dataset.tooltip || "More information");
    });

    // Theme toggle
    const themeToggle = document.getElementById("themeToggle");
    const themeColorMeta = document.getElementById("themeColorMeta");

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;
        themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} appearance`);
        themeToggle.title = `Switch to ${theme === "dark" ? "light" : "dark"} appearance`;
        if (themeColorMeta) {
            themeColorMeta.content = theme === "dark" ? "#090b10" : "#f4f7fb";
        }
    }

    applyTheme(document.documentElement.dataset.theme || "light");

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        try {
            localStorage.setItem("pnpfinder-theme", nextTheme);
            localStorage.removeItem("theme");
        } catch (error) {
            // Theme switching still works when storage is unavailable.
        }
    });

    const relatedSitesMenu = document.querySelector(".related-sites-menu");
    document.addEventListener("click", (event) => {
        if (relatedSitesMenu?.open && !relatedSitesMenu.contains(event.target)) {
            relatedSitesMenu.removeAttribute("open");
        }
    });

    const sectionLinks = [...document.querySelectorAll('.page-nav a[href^="#"]')];
    const setActiveSection = (sectionId) => {
        sectionLinks.forEach(link => {
            const isActive = link.getAttribute("href") === `#${sectionId}`;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    sectionLinks.forEach(link => {
        link.addEventListener("click", () => setActiveSection(link.getAttribute("href").slice(1)));
    });

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            });
        }, { rootMargin: "-25% 0px -60% 0px" });

        sectionLinks.forEach(link => {
            const section = document.querySelector(link.getAttribute("href"));
            if (section) sectionObserver.observe(section);
        });
    }

    const form = document.getElementById("headerForm");
    const exportBtn = document.getElementById("exportBtn");
    const validationError = document.getElementById("validationError");
    const formProgressCount = document.getElementById("formProgressCount");
    const formProgressBar = document.getElementById("formProgressBar");
    const fields = [
        { id: "month", label: "Month" },
        { id: "theme", label: "Theme" },
        { id: "themeDescription", label: "Theme Description" },
        { id: "pnpGamesOnYourTableId", label: "PnP Games On Your Table Geeklist ID" },
        { id: "lastMonth", label: "Last Month" },
        { id: "entryCount", label: "Entry Count" },
        { id: "lastCraftingGeeklistId", label: "Last Month's Crafting Geeklist ID" },
    ];
    let validationAttempted = false;

    function validateForm(showErrors = validationAttempted) {
        const missing = [];
        let completed = 0;

        fields.forEach(f => {
            const el = document.getElementById(f.id);
            if (!el.value.trim()) {
                missing.push(f.label);
                el.classList.toggle("invalid", showErrors);
            } else {
                completed += 1;
                el.classList.remove("invalid");
            }
        });

        const badIds = ["pnpGamesOnYourTableId", "lastCraftingGeeklistId"].filter(id => {
            const value = document.getElementById(id).value.trim();
            return value && !/^\d+$/.test(value);
        });
        badIds.forEach(id => document.getElementById(id).classList.toggle("invalid", showErrors));

        const valid = missing.length === 0 && badIds.length === 0;
        formProgressCount.textContent = `${completed} of ${fields.length}`;
        formProgressBar.style.transform = `scaleX(${completed / fields.length})`;

        if (!valid && showErrors) {
            const messages = [];
            if (missing.length) messages.push("Please fill in all required fields: " + missing.join(", "));
            if (badIds.length) messages.push("Geeklist IDs must be numbers only — paste just the numeric ID, not the full URL.");
            validationError.textContent = messages.join(" ");
            validationError.classList.remove("hidden");
        } else {
            validationError.classList.add("hidden");
        }
        exportBtn.disabled = !valid;

        return valid;
    }

    // Attach validation to all inputs
    form.querySelectorAll("input, select, textarea").forEach(el => {
        el.addEventListener("input", validateForm);
        el.addEventListener("change", validateForm);
    });

    // Form submission
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        validationAttempted = true;
        if (!validateForm(true)) return;
        const data = collectFormData();
        renderOutput(data);
    });

    // Preview button
    document.getElementById("previewBtn").addEventListener("click", () => {
        validationAttempted = true;
        if (!validateForm(true)) return;
        const data = collectFormData();
        renderOutput(data);
        // Switch to formatted tab
        switchTab("formatted");
    });

    form.addEventListener("reset", () => {
        window.setTimeout(() => {
            validationAttempted = false;
            validateForm(false);
            document.getElementById("outputSection").classList.add("hidden");
        }, 0);
    });

    // Tab switching
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Pre-fill month fields and known roster details
    const now = new Date();
    document.getElementById("month").value = MONTHS[now.getMonth()];
    document.getElementById("lastMonth").value = MONTHS[(now.getMonth() + 11) % 12];

    const themeInput = document.getElementById("theme");
    themeInput.addEventListener("input", () => { themeInput.dataset.autoFilled = ""; });

    function applyRosterHints() {
        const month = document.getElementById("month").value;
        if (!month) return;
        document.getElementById("lastMonth").value = MONTHS[(MONTHS.indexOf(month) + 11) % 12];

        const manualYear = parseInt(document.getElementById("year").value, 10);
        const year = Number.isFinite(manualYear) && manualYear > 0 ? manualYear : new Date().getFullYear();
        const entry = GUEST_HOSTS.find(h => h.month === month && h.year === year);
        const knownTheme = entry && entry.theme && entry.theme !== "TBD" ? entry.theme : "";

        if (themeInput.dataset.autoFilled === "true" || !themeInput.value.trim()) {
            themeInput.value = knownTheme;
            themeInput.dataset.autoFilled = knownTheme ? "true" : "";
        }
        validateForm(false);
    }

    document.getElementById("month").addEventListener("change", applyRosterHints);
    document.getElementById("year").addEventListener("change", applyRosterHints);

    // Copy to clipboard (with fallback and screen-reader feedback)
    document.getElementById("copyBtn").addEventListener("click", () => {
        const rawOutput = document.getElementById("rawOutput").textContent;
        const label = document.getElementById("copyBtnLabel");
        const feedback = document.getElementById("copyFeedback");

        const announce = (message, isError = false) => {
            if (!feedback) return;
            feedback.textContent = message;
            feedback.classList.toggle("error", isError);
            setTimeout(() => { feedback.textContent = ""; }, 5000);
        };

        const succeed = () => {
            label.textContent = "Copied!";
            announce("Header code copied to clipboard.");
            setTimeout(() => { label.textContent = "Copy code"; }, 2000);
        };

        function fallbackCopy() {
            try {
                const textarea = document.createElement("textarea");
                textarea.value = rawOutput;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                const ok = document.execCommand("copy");
                document.body.removeChild(textarea);
                if (ok) {
                    succeed();
                } else {
                    throw new Error("execCommand copy failed");
                }
            } catch (error) {
                // Last resort: select the raw output so the user can copy manually.
                const rawBox = document.getElementById("rawOutput");
                const range = document.createRange();
                range.selectNode(rawBox);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                announce("Automatic copy failed — the header text is selected. Press Ctrl/Cmd+C to copy it.", true);
            }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rawOutput).then(succeed).catch(fallbackCopy);
        } else {
            fallbackCopy();
        }
    });

    // Download as .txt
    document.getElementById("downloadBtn").addEventListener("click", () => {
        const rawOutput = document.getElementById("rawOutput").textContent;
        const data = collectFormData();
        const filename = `PnP_Crafting_Header_${data.month}_${data.year}.txt`;
        const blob = new Blob([rawOutput], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // Render guest hosts (roster loaded from data/hosts.json)
    async function loadGuestHosts() {
        try {
            const response = await fetch("data/hosts.json");
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            GUEST_HOSTS = await response.json();
        } catch (error) {
            console.warn("Could not load guest host roster:", error);
            GUEST_HOSTS = [];
        }
        renderGuestHosts();
    }
    loadGuestHosts();
    validateForm(false);
});
