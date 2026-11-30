import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css              */import{o as q,b as k,q as v,c as f,d as y,w,g as I,a as B,s as E}from"./firebaseConfig-BqrOISJu.js";import"./navbar-Db7NRrT7.js";const u=document.getElementById("tm-booking-form"),m=document.getElementById("booking-message"),l=document.getElementById("past-requests"),R=document.getElementById("tm-student-info"),N=document.getElementById("tm-education"),P=document.getElementById("tm-student-name"),c=document.getElementById("tm-student-email"),g=document.getElementById("booking-date"),b=document.getElementById("booking-time");let o=null;const T=new URLSearchParams(window.location.search),p=T.get("tutor");function a(t,n="info"){m.textContent=t,m.className=`alert alert-${n}`}async function h(t){try{const n=v(f(y,"bookingRequests"),w("uid","==",t.uid)),s=(await I(n)).docs.map(e=>({id:e.id,...e.data()}));s.sort((e,i)=>{const r=e.createdAt?.toMillis?.()||0;return(i.createdAt?.toMillis?.()||0)-r}),l.innerHTML=s.length?s.map(e=>{const i=e.status||"Pending";let r="";return i.toLowerCase()==="accepted"&&(r=`
                        <a
                            class="btn btn-primary rounded-pill mt-2"
                            href="payment.html?bookingId=${encodeURIComponent(e.id)}">
                            Pay now
                        </a>
                    `),`
                    <div class="border rounded-4 p-3 mb-3">
                        <h3 class="h6 fw-bold">
                            ${e.studentName||"Booking request"}
                        </h3>

                        <p class="mb-1">
                            Date: ${e.date||"Not available"}
                        </p>

                        <p class="mb-1">
                            Time: ${e.time||"Not available"}
                        </p>

                        <p class="mb-1">
                            Status: ${i}
                        </p>

                        ${r}
                    </div>
                `}).join(""):'<p class="text-secondary">No past requests.</p>'}catch(n){console.error("Error loading past requests:",n),l.textContent="Unable to load past booking requests."}}u&&u.addEventListener("submit",async t=>{if(t.preventDefault(),!o){a("Please log in first.","danger");return}if(!g.value||!b.value){a("Please select a booking date and time.","warning");return}if(!p){a("Selected tutor information is missing.","danger");return}const n={studentInfo:R.value.trim(),education:N.value,studentName:P.value.trim(),date:g.value,time:b.value,tutorId:p,uid:o.uid,email:o.email,status:"Pending",createdAt:E()};try{const s=(await B(f(y,"bookingRequests"),n)).id;console.log("Booking created:",s),a("Booking request submitted successfully!","success"),u.reset(),c.value=o.email||"",await h(o)}catch(d){console.error("Error submitting booking:",d),a("Unable to submit booking request.","danger")}});q(k,async t=>{if(!t){window.location.href="login.html";return}o=t,c&&(c.value=t.email||""),await h(t)});
