
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');

/* ==============================
   CSS VARIABLES
============================== */
:root {
    --bg: #090914;
    --panel: #131321;
    --panel2: #19182a;
    --line: #2a283e;
    --text: #f4f2ff;
    --muted: #9692ab;
    --accent: #8b5cf6;
    --accent2: #aa8aff;
    --green: #45d6a0;
    --orange: #f5a34b;
    --red: #fb7185;
}

/* ==============================
   GLOBAL STYLES
============================== */
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background: radial-gradient(ellipse at 80% 0%, #21163e 0, transparent 38%), var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
}

button,
input,
select {
    font: inherit;
}

button {
    cursor: pointer;
}

[hidden] {
    display: none !important;
}

/* ==============================
   APPLICATION LAYOUT
============================== */
.app {
    display: flex;
    min-height: 100vh;
    max-width: 1600px;
    margin: auto;
}

.sidebar {
    width: 238px;
    flex-shrink: 0;
    background: #0d0c18;
    border-right: 1px solid var(--line);
    padding: 24px 15px;
    display: flex;
    flex-direction: column;
}

.main {
    flex: 1;
    min-width: 0;
    padding: 26px 30px 35px;
}

/* ==============================
   BRAND
============================== */
.brand {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 9px 31px;
    font: 800 20px Manrope;
    letter-spacing: -.5px;
}

.brand > span:last-child {
    color: var(--accent2);
}

.brand-mark {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: linear-gradient(145deg, #b48aff, #7040df);
    display: grid;
    place-items: center;
    color: #fff;
    box-shadow: 0 7px 24px #8b5cf655;
}

/* ==============================
   SIDEBAR NAVIGATION
============================== */
.nav-label {
    font-size: 10px;
    letter-spacing: 1.5px;
    color: #706d85;
    font-weight: 700;
    padding: 7px 12px 10px;
}

.nav {
    display: grid;
    gap: 5px;
}

.nav button,
.nav-button {
    border: 0;
    background: transparent;
    color: #aaa7bd;
    text-align: left;
    padding: 12px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
}

.nav button:hover,
.nav-button:hover {
    background: #1b1930;
    color: #fff;
}

.nav button.active {
    background: linear-gradient(100deg, #8b5cf6, #7046d3);
    color: white;
    box-shadow: 0 7px 20px #7c3aed35;
}

.nav i {
    font-style: normal;
    width: 18px;
    text-align: center;
    font-size: 16px;
}

.sidebar-bottom {
    margin-top: auto;
}

.side-note {
    background: #211839;
    border: 1px solid #302747;
    border-radius: 12px;
    padding: 14px;
    margin: 15px 2px;
}

.side-note b {
    font-size: 12px;
}

.side-note p {
    font-size: 10px;
    color: var(--muted);
    line-height: 1.6;
    margin-bottom: 0;
}

/* ==============================
   TOPBAR
============================== */
.topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 27px;
}

.topbar h1 {
    font: 800 25px Manrope;
    margin: 4px 0;
}

.topbar p {
    margin: 0;
    font-size: 11px;
}

.top-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.icon-btn {
    width: 38px;
    height: 38px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--panel);
    color: var(--text);
}

.user-chip {
    border: 1px solid var(--line);
    background: var(--panel);
    border-radius: 20px;
    padding: 9px 13px;
    font-size: 11px;
}

.muted {
    color: var(--muted);
}

.tiny {
    font-size: 10px;
}

/* ==============================
   PAGE TRANSITIONS
============================== */
.page {
    display: none;
    animation: fade .2s;
}

.page.active {
    display: block;
}

@keyframes fade {
    from {
        opacity: 0;
        transform: translateY(4px);
    }

    to {
        opacity: 1;
        transform: none;
    }
}

/* ==============================
   DASHBOARD STATISTICS
============================== */
.stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 13px;
    margin-bottom: 15px;
}

.stat-label {
    display: flex;
    justify-content: space-between;
    color: #bcb8ce;
    font-size: 11px;
}

.stat-label span {
    color: var(--accent2);
    font-size: 17px;
}

.stat strong {
    display: block;
    font: 800 26px Manrope;
    margin: 13px 0 3px;
}

.stat small {
    font-size: 10px;
    color: var(--muted);
}

/* ==============================
   CARDS AND GRIDS
============================== */
.card {
    background: linear-gradient(145deg, #161526, #11111e);
    border: 1px solid #29273d;
    border-radius: 14px;
    padding: 17px;
    min-width: 0;
}

.grid-two {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    gap: 14px;
    margin-bottom: 15px;
}

.card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 15px;
}

.card h3 {
    font: 700 13px Manrope;
    margin: 0 0 13px;
}

.card-head h3 {
    margin: 0;
}

.overview-number {
    font: 800 25px Manrope;
}

.overview-number small {
    font: 500 10px 'DM Sans';
    color: var(--muted);
}

/* ==============================
   OVERVIEW BARS
============================== */
.overview-bars {
    display: grid;
    gap: 13px;
    margin-top: 20px;
}

.overview-bars div {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 6px;
    font-size: 10px;
    color: var(--muted);
}

.overview-bars b {
    color: var(--text);
}

.overview-bars i {
    grid-column: 1 / -1;
    height: 7px;
    border-radius: 10px;
    background: #29273d;
    overflow: hidden;
}

.overview-bars em {
    display: block;
    height: 100%;
    width: 0;
    background: linear-gradient(90deg, #7146d3, #b18cff);
    border-radius: 10px;
}

/* ==============================
   QUICK ACTIONS
============================== */
.quick-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
}

.quick-actions button,
.text-button {
    border: 1px solid var(--line);
    background: var(--panel2);
    color: #d9d5e8;
    border-radius: 9px;
    padding: 12px;
    text-align: left;
    font-size: 10px;
}

.quick-actions button:hover,
.text-button:hover {
    border-color: var(--accent);
}

.text-button {
    padding: 7px 10px;
}

/* ==============================
   TABLES
============================== */
.table-card {
    margin-top: 15px;
}

.table-wrap {
    overflow: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
    min-width: 590px;
    font-size: 11px;
}

th {
    text-align: left;
    color: #8f8ba6;
    font-size: 9px;
    letter-spacing: .5px;
    padding: 12px;
    border-bottom: 1px solid var(--line);
}

td {
    padding: 12px;
    border-bottom: 1px solid #252439;
    color: #d5d1e2;
}

tbody tr:hover {
    background: #19182a;
}

/* ==============================
   SECTION HEADINGS
============================== */
.section-head {
    margin: 5px 0 18px;
}

.section-head h2 {
    font: 800 21px Manrope;
    margin: 0 0 5px;
}

.section-head p {
    font-size: 11px;
    margin: 0;
}

/* ==============================
   FORMS
============================== */
.form-card {
    max-width: 780px;
}

.form-card h3 {
    margin-bottom: 17px;
}

.form-card label,
.auth-card label {
    display: grid;
    gap: 7px;
    font-size: 10px;
    letter-spacing: .5px;
    color: #c6c1d5;
    font-weight: 700;
    margin-bottom: 13px;
}

.form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 13px;
}

input,
select {
    width: 100%;
    background: #0c0c18;
    border: 1px solid #302e45;
    color: var(--text);
    border-radius: 9px;
    padding: 12px;
    outline: none;
    font-size: 12px;
}

input:focus,
select:focus {
    border-color: var(--accent2);
    box-shadow: 0 0 0 3px #8b5cf622;
}

input::placeholder {
    color: #6f6b83;
}

/* ==============================
   BUTTONS
============================== */
.primary {
    border: 0;
    border-radius: 9px;
    background: linear-gradient(100deg, #9668fa, #7144d3);
    color: #fff;
    padding: 11px 16px;
    font-size: 11px;
    font-weight: 700;
}

.primary:hover {
    filter: brightness(1.1);
}

/* ==============================
   MESSAGES AND STATUS
============================== */
.message {
    font-size: 11px;
    line-height: 1.7;
    white-space: pre-wrap;
    margin-top: 12px;
    color: var(--green);
}

.message.error {
    color: var(--red);
}

.status {
    display: inline-block;
    border-radius: 20px;
    padding: 5px 8px;
    font-size: 9px;
    font-weight: 700;
}

.status.borrowed {
    background: #42301e;
    color: #ffbd70;
}

.status.returned {
    background: #17382f;
    color: #59d9a7;
}

.table-search {
    max-width: 190px;
    padding: 9px;
}

.cipher-output {
    font: 800 25px Manrope;
    color: var(--accent2);
    overflow-wrap: anywhere;
    margin-top: 14px;
}

/* ==============================
   AUTHENTICATION
============================== */
.auth-shell {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 20px;
}

.auth-card {
    width: min(420px, 100%);
    padding: 27px;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 17px;
    box-shadow: 0 20px 70px #0005;
}

.auth-card .brand {
    padding: 0;
}

.auth-card > p {
    font-size: 11px;
}

.auth-tabs {
    display: flex;
    gap: 8px;
    margin: 22px 0;
}

.auth-tabs button {
    flex: 1;
    padding: 10px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: transparent;
    color: var(--muted);
    font-size: 11px;
}

.auth-tabs button.selected {
    background: #2b2047;
    color: #fff;
    border-color: #6041a0;
}

.wide {
    width: 100%;
}

.auth-card .tiny {
    line-height: 1.6;
    margin-top: 17px;
}

/* ==============================
   TOAST AND FOOTER
============================== */
.toast {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 12px 16px;
    border-radius: 10px;
    background: #27213b;
    border: 1px solid #554477;
    color: white;
    font-size: 11px;
    display: none;
}

footer {
    text-align: center;
    color: #77738b;
    font-size: 10px;
    margin-top: 25px;
}

/* ==============================
   LIGHT MODE
============================== */
body.light {
    --bg: #f3f4fa;
    --panel: #fff;
    --panel2: #f7f6fc;
    --line: #e4e1ed;
    --text: #28243d;
    --muted: #77748d;

    background: radial-gradient(ellipse at 80% 0%, #e9ddff 0, transparent 38%), var(--bg);
    color: var(--text);
}

body.light .sidebar {
    background: #fff;
    border-color: var(--line);
}

body.light .brand {
    color: #28243d;
}

body.light .nav button {
    color: #68647c;
}

body.light .nav button:hover {
    background: #f0edfa;
    color: #34265b;
}

body.light .nav button.active {
    color: #fff;
}

body.light .side-note {
    background: #f4efff;
    border-color: #e4dafb;
}

body.light .card {
    background: linear-gradient(145deg, #fff, #faf9ff);
    border-color: #e8e5f1;
    box-shadow: 0 5px 18px #28204408;
}

body.light .stat-label {
    color: #625e75;
}

body.light .icon-btn,
body.light .user-chip {
    background: #fff;
    border-color: var(--line);
    color: var(--text);
}

body.light input,
body.light select {
    background: #fff;
    border-color: #dedbea;
    color: #28243d;
}

body.light td {
    color: #403c53;
    border-color: #eeebf3;
}

body.light th {
    background: #f5f3fa;
    border-color: #e8e5ef;
}

body.light tbody tr:hover {
    background: #f8f6fd;
}

body.light .quick-actions button,
body.light .text-button {
    background: #f5f2fc;
    color: #51466d;
    border-color: #e3ddef;
}

body.light .auth-card {
    background: #fff;
}

body.light .auth-card label {
    color: #514d63;
}

body.light .auth-tabs button.selected {
    background: #eee8fc;
    color: #553b91;
}

body.light .overview-bars i {
    background: #e9e5f1;
}

body.light .overview-bars b {
    color: #28243d;
}

body.light .form-card label {
    color: #514d63;
}

/* ==============================
   RESPONSIVE DESIGN
============================== */

/* Tablet */
@media (max-width: 950px) {
    .sidebar {
        width: 205px;
    }

    .main {
        padding: 22px 18px;
    }

    .stats {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Mobile */
@media (max-width: 680px) {
    .app {
        display: block;
    }

    .sidebar {
        width: auto;
        padding: 12px;
        border-right: 0;
        border-bottom: 1px solid var(--line);
    }

    .brand {
        padding: 0 5px 12px;
    }

    .nav-label,
    .sidebar-bottom {
        display: none;
    }

    .nav {
        display: flex;
        overflow-x: auto;
        gap: 4px;
    }

    .nav button {
        white-space: nowrap;
        padding: 9px;
        font-size: 10px;
    }

    .nav i {
        font-size: 13px;
    }

    .main {
        padding: 18px 12px;
    }

    .topbar h1 {
        font-size: 20px;
    }

    .stats {
        gap: 8px;
    }

    .card {
        padding: 13px;
    }

    .stat strong {
        font-size: 22px;
    }

    .grid-two {
        grid-template-columns: 1fr;
    }

    .form-grid {
        grid-template-columns: 1fr;
    }

    .quick-actions {
        grid-template-columns: 1fr 1fr;
    }

    .topbar {
        align-items: flex-start;
    }

    .user-chip {
        max-width: 115px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}
