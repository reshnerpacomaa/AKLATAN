const API = "/api";
const state = { token: localStorage.getItem("aklatan_token"), user: null, members: [], books: [], transactions: [], authMode: "login" };
const $ = id => document.getElementById(id);
const headers = () => ({ "Content-Type": "application/json", ...(state.token ? { Authorization: `Bearer ${state.token}` } : {}) });

async function api(path, options = {}) {
  const response = await fetch(API + path, { ...options, headers: { ...headers(), ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) { logout(false); throw new Error(data.message || "Please sign in again."); }
  if (!response.ok) throw new Error(data.message || "Request failed.");
  return data;
}
function message(id, text, error = false) { const node = $(id); node.textContent = text; node.classList.toggle("error", error); }
function toast(text) { const node = $("toast"); node.textContent = text; node.style.display = "block"; clearTimeout(toast.timer); toast.timer = setTimeout(() => node.style.display = "none", 2300); }
function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
function date(value) { return value ? new Date(value).toLocaleDateString() : "—"; }

function setAuthMode(mode) {
  state.authMode = mode;
  $("loginTab").classList.toggle("selected", mode === "login");
  $("registerTab").classList.toggle("selected", mode === "register");
  $("nameLabel").hidden = mode !== "register";
  $("authName").required = mode === "register";
  $("authSubmit").textContent = mode === "login" ? "Sign in" : "Create librarian account";
  $("authPassword").autocomplete = mode === "login" ? "current-password" : "new-password";
  message("authMessage", "");
}
$("loginTab").onclick = () => setAuthMode("login");
$("registerTab").onclick = () => setAuthMode("register");
$("authForm").onsubmit = async event => {
  event.preventDefault();
  const body = { email: $("authEmail").value, password: $("authPassword").value };
  if (state.authMode === "register") body.name = $("authName").value;
  try {
    const result = await api("/auth/" + state.authMode, { method: "POST", body: JSON.stringify(body) });
    state.token = result.token; state.user = result.user;
    localStorage.setItem("aklatan_token", state.token);
    await enterApp();
  } catch (error) { message("authMessage", error.message, true); }
};

async function enterApp() {
  $("authView").hidden = true; $("appView").hidden = false;
  $("userChip").textContent = state.user?.name || "Librarian";
  await refreshData();
}
function logout(show = true) {
  state.token = null; state.user = null;
  localStorage.removeItem("aklatan_token");
  $("appView").hidden = true; $("authView").hidden = false;
  if (show) message("authMessage", "You have signed out.");
}
$("logoutBtn").onclick = () => logout(true);
async function boot() {
  const savedTheme = localStorage.getItem("aklatan_theme") || "dark";
  document.body.classList.toggle("light", savedTheme === "light");
  $("themeBtn").textContent = savedTheme === "light" ? "☾" : "☀";
  if (!state.token) return;
  try {
    const result = await api("/auth/me");
    state.user = result.user;
    await enterApp();
  } catch { /* auth view remains visible */ }
}
$("themeBtn").onclick = () => {
  const light = !document.body.classList.contains("light");
  document.body.classList.toggle("light", light);
  localStorage.setItem("aklatan_theme", light ? "light" : "dark");
  $("themeBtn").textContent = light ? "☾" : "☀";
};

const pageTitles = {
  dashboard:["Good day, Librarian","Here's what's happening in your library."],
  members:["Member Management","Manage your registered library members."],
  books:["Book Catalog","Manage your library's book collection."],
  verify:["Identification Verification","Validate an ID and check the member registry."],
  cipher:["Encryption Workspace","Affine cipher demonstration for modular arithmetic."],
  circulation:["Book Circulation","Manage borrowing and returning transactions."]
};
function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === name));
  document.querySelectorAll(".nav [data-page]").forEach(b => b.classList.toggle("active", b.dataset.page === name));
  $("pageTitle").textContent = pageTitles[name][0]; $("pageSub").textContent = pageTitles[name][1];
  if (name === "circulation") fillBookSelect();
}
document.querySelectorAll(".nav [data-page]").forEach(b => b.onclick = () => showPage(b.dataset.page));
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => showPage(b.dataset.go));

async function refreshData() {
  try {
    const [m, b, t] = await Promise.all([
      api("/members"), api("/books"), api("/transactions")
    ]);
    state.members = m.members; state.books = b.books; state.transactions = t.transactions;
    renderAll();
  } catch (error) { toast(error.message); }
}
function renderAll() {
  $("sMembers").textContent = state.members.length;
  $("sBooks").textContent = state.books.length;
  const borrowed = state.transactions.filter(t => t.status === "borrowed").length;
  const returned = state.transactions.filter(t => t.status === "returned").length;
  $("sBorrowed").textContent = borrowed; $("sReturned").textContent = returned;
  $("overviewTotal").innerHTML = `${state.transactions.length} <small>transactions</small>`;
  $("barBorrowed").textContent = borrowed; $("barReturned").textContent = returned;
  const total = Math.max(1, state.transactions.length);
  $("barBorrowedFill").style.width = `${borrowed / total * 100}%`;
  $("barReturnedFill").style.width = `${returned / total * 100}%`;
  renderMembers(); renderBooks(); renderTransactions(); renderRecent(); fillBookSelect();
}
function renderMembers() {
  const query = ($("memberSearch")?.value || "").toLowerCase();
  const rows = state.members.filter(m => `${m.name} ${m.libraryId}`.toLowerCase().includes(query));
  $("memberRows").innerHTML = rows.map(m => `<tr><td>${escapeHTML(m.name)}</td><td>${escapeHTML(m.libraryId)}</td><td>${date(m.createdAt)}</td></tr>`).join("") || `<tr><td colspan="3">No members found.</td></tr>`;
}
function renderBooks() {
  const query = ($("bookSearch")?.value || "").toLowerCase();
  const rows = state.books.filter(b => `${b.title} ${b.author} ${b.isbn}`.toLowerCase().includes(query));
  $("bookRows").innerHTML = rows.map(b => `<tr><td>${escapeHTML(b.title)}</td><td>${escapeHTML(b.author)}</td><td>${b.availableCopies}</td><td>${b.totalCopies}</td></tr>`).join("") || `<tr><td colspan="4">No books found.</td></tr>`;
}
function renderTransactions() {
  const query = ($("transactionSearch")?.value || "").toLowerCase();
  const rows = state.transactions.filter(t => `${t.member?.name || ""} ${t.member?.libraryId || ""} ${t.book?.title || ""}`.toLowerCase().includes(query));
  $("transactionRows").innerHTML = rows.map(t => `<tr><td>${escapeHTML(t.member?.name || "Member")}</td><td>${escapeHTML(t.book?.title || "Book")}</td><td>${date(t.borrowedAt)}</td><td>${date(t.dueDate)}</td><td><span class="status ${t.status}">${t.status.toUpperCase()}</span></td><td>${t.status === "borrowed" ? `<button class="text-button" data-return="${t._id}">Return</button>` : "Completed"}</td></tr>`).join("") || `<tr><td colspan="6">No transactions found.</td></tr>`;
  document.querySelectorAll("[data-return]").forEach(b => b.onclick = () => returnTransaction(b.dataset.return));
}
function renderRecent() {
  $("recentRows").innerHTML = state.transactions.slice(0, 5).map(t => `<tr><td>${escapeHTML(t.member?.name || "Member")}</td><td>${escapeHTML(t.book?.title || "Book")}</td><td>${date(t.dueDate)}</td><td><span class="status ${t.status}">${t.status.toUpperCase()}</span></td></tr>`).join("") || `<tr><td colspan="4">No transactions recorded yet.</td></tr>`;
}
function fillBookSelect() {
  if (!$("borrowBook")) return;
  const current = $("borrowBook").value;
  $("borrowBook").innerHTML = `<option value="">Choose an available book</option>` + state.books.filter(b => b.availableCopies > 0).map(b => `<option value="${b._id}">${escapeHTML(b.title)} — ${b.availableCopies} available</option>`).join("");
  if (state.books.some(b => b._id === current && b.availableCopies > 0)) $("borrowBook").value = current;
}

$("addMemberBtn").onclick = async () => {
  try {
    const result = await api("/members", { method: "POST", body: JSON.stringify({ name: $("memberName").value }) });
    message("memberMessage", `Member registered: ${result.member.name}\nIssued ID: ${result.member.libraryId}`);
    $("memberName").value = ""; await refreshData(); toast("Member added");
  } catch (error) { message("memberMessage", error.message, true); }
};
$("addBookBtn").onclick = async () => {
  try {
    const body = { title: $("bookTitle").value, author: $("bookAuthor").value, isbn: $("bookIsbn").value, totalCopies: Number($("bookCopies").value) };
    await api("/books", { method: "POST", body: JSON.stringify(body) });
    message("bookMessage", "Book added to the shared catalog.");
    ["bookTitle","bookAuthor","bookIsbn"].forEach(id => $(id).value = "");
    $("bookCopies").value = 1; await refreshData(); toast("Book added");
  } catch (error) { message("bookMessage", error.message, true); }
};
$("verifyBtn").onclick = async () => {
  try {
    const result = await api("/members/verify/" + encodeURIComponent($("verifyId").value));
    let text = `Check digit: ${result.checkDigitValid ? "VALID" : "INVALID"}\nWeighted sum: ${result.sum}\nRemainder: ${result.remainder}\nRegistry: ${result.registered ? "REGISTERED" : "NOT REGISTERED"}`;
    if (result.member) text += `\nMember: ${result.member.name}\nID: ${result.member.libraryId}`;
    message("verifyMessage", text, !result.checkDigitValid || !result.registered);
  } catch (error) { message("verifyMessage", error.message, true); }
};
$("borrowBtn").onclick = async () => {
  try {
    const body = { libraryId: $("borrowMember").value, bookId: $("borrowBook").value, dueDate: $("borrowDue").value };
    await api("/transactions/borrow", { method: "POST", body: JSON.stringify(body) });
    message("borrowMessage", "Borrowing transaction saved to the shared database.");
    $("borrowMember").value = ""; $("borrowBook").value = ""; $("borrowDue").value = "";
    await refreshData(); toast("Book borrowed");
  } catch (error) { message("borrowMessage", error.message, true); }
};
async function returnTransaction(id) {
  try {
    await api(`/transactions/${id}/return`, { method: "PATCH" });
    await refreshData(); toast("Book return recorded");
  } catch (error) { toast(error.message); }
}

function mod(n,m) { return ((n % m) + m) % m; }
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function cipherChar(ch, encrypt) {
  if (/[A-Z]/.test(ch)) {
    const n = alphabet.indexOf(ch);
    return alphabet[encrypt ? mod(5*n+8,26) : mod(21*mod(n-8,26),26)];
  }
  if (/[0-9]/.test(ch)) {
    const n = Number(ch);
    return String(encrypt ? mod(7*n+3,10) : mod(3*mod(n-3,10),10));
  }
  return ch;
}
$("cipherBtn").onclick = () => {
  const text = $("cipherInput").value;
  if (!text) return message("cipherMessage", "Enter text to transform.", true);
  const encrypt = $("cipherMode").value === "enc";
  $("cipherOutput").textContent = [...text.toUpperCase()].map(ch => cipherChar(ch, encrypt)).join("");
  message("cipherMessage", encrypt ? "Encryption complete." : "Decryption complete.");
};
["memberSearch","bookSearch","transactionSearch"].forEach(id => $(id).addEventListener("input", () => {
  if (id === "memberSearch") renderMembers();
  if (id === "bookSearch") renderBooks();
  if (id === "transactionSearch") renderTransactions();
}));

boot();
