import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css              */import{o as u,b as l,u as p,e as m,d as c,g as b,c as g}from"./firebaseConfig-BqrOISJu.js";import"./navbar-Db7NRrT7.js";const d=document.getElementById("booking-requests"),o=document.getElementById("inbox-message");function a(e,t){o.textContent=e,o.className=`alert alert-${t}`}function s(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML.replace(/"/g,"&quot;")}function h(e,t){return`
        <div class="border rounded-4 p-3 mb-3">

            <h2 class="h6 fw-bold mb-2">
                ${s(t.studentName||"Student")}
            </h2>

            <p class="mb-1 small text-secondary">
                ${s(t.education||"")}
            </p>

            <p class="mb-1">
                ${s(t.studentInfo||"")}
            </p>

            <p class="mb-3 small text-secondary">
                ${s(t.date||"No date")}
                ${s(t.time||"")}
            </p>

            <button
                type="button"
                class="btn btn-success rounded-pill me-2"
                data-id="${s(e)}"
                data-action="Accepted">
                Accept
            </button>

            <button
                type="button"
                class="btn btn-outline-danger rounded-pill"
                data-id="${s(e)}"
                data-action="Declined">
                Decline
            </button>

        </div>
    `}async function i(){try{const t=(await b(g(c,"bookingRequests"))).docs.filter(n=>n.data().status?.toLowerCase()==="pending");d.innerHTML=t.length?t.map(n=>h(n.id,n.data())).join(""):'<p class="text-secondary">No new requests.</p>'}catch(e){console.error("Error loading booking requests:",e),a("Couldn't load requests. Please try again.","danger")}}async function f(e,t){const n={status:t};t==="Accepted"&&(n.meetingLink=`https://meet.example.com/session-${e.slice(0,6)}`);try{await p(m(c,"bookingRequests",e),n),a(`Request ${t.toLowerCase()}.`,"success"),await i()}catch(r){console.error("Error updating request:",r),a("Couldn't update the request. Please try again.","danger")}}d.addEventListener("click",e=>{const t=e.target.closest("button[data-id]");t&&f(t.dataset.id,t.dataset.action)});u(l,e=>{if(!e){window.location.href="login.html";return}e.uid,i()});
