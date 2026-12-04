import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css              */import{o as v,a as w,q as I,c as y,b as h,e as k,f as E,h as B,s as P}from"./firebaseConfig-DiRCDASu.js";import"./navbar-D8UALOq3.js";const u=document.getElementById("tm-booking-form"),l=document.getElementById("booking-message"),g=document.getElementById("past-requests"),S=document.getElementById("tm-student-info"),R=document.getElementById("tm-education"),N=document.getElementById("tm-student-name"),c=document.getElementById("tm-student-email"),p=document.getElementById("booking-date"),b=document.getElementById("booking-time");let n=null;const T=new URLSearchParams(window.location.search),f=T.get("tutor");function o(e,s="info"){l.textContent=e,l.className=`alert alert-${s}`}async function q(e){try{const s=I(y(h,"bookingRequests"),k("uid","==",e.uid)),a=(await E(s)).docs.map(t=>({id:t.id,...t.data()}));a.sort((t,i)=>{const m=t.createdAt?.toMillis?.()||0;return(i.createdAt?.toMillis?.()||0)-m}),g.innerHTML=a.length?a.map(t=>{const i=t.status||"Pending",m=t.paymentStatus||"Unpaid";let r="";return i.toLowerCase()==="accepted"&&(m==="Paid"?r=`
                            <p class="text-success fw-bold mt-2">
                                Payment: Paid
                            </p>
                        `:r=`
                            <a
                                class="btn btn-primary rounded-pill mt-2"
                                href="payment.html?bookingId=${encodeURIComponent(t.id)}">
                                Pay now
                            </a>
                        `),`
                    <div class="border rounded-4 p-3 mb-3">

                        <h3 class="h6 fw-bold">
                            ${t.studentName||"Booking request"}
                        </h3>

                        <p class="mb-1">
                            Date: ${t.date||"Not available"}
                        </p>

                        <p class="mb-1">
                            Time: ${t.time||"Not available"}
                        </p>

                        <p class="mb-1">
                            Status: ${i}
                        </p>

                        ${r}

                    </div>
                `}).join(""):'<p class="text-secondary">No past requests.</p>'}catch(s){console.error("Error loading past requests:",s),g.textContent="Unable to load past booking requests."}}u&&u.addEventListener("submit",async e=>{if(e.preventDefault(),!n){o("Please log in first.","danger");return}if(!p.value||!b.value){o("Please select a booking date and time.","warning");return}if(!f){o("Selected tutor information is missing.","danger");return}const s={studentInfo:S.value.trim(),education:R.value,studentName:N.value.trim(),date:p.value,time:b.value,tutorId:f,uid:n.uid,email:n.email,status:"Pending",paymentStatus:"Unpaid",createdAt:P()};try{const a=(await B(y(h,"bookingRequests"),s)).id;console.log("Booking created:",a),o("Booking request submitted successfully!","success"),u.reset(),c.value=n.email||"",await q(n)}catch(d){console.error("Error submitting booking:",d),o("Unable to submit booking request.","danger")}});v(w,async e=>{if(!e){window.location.href="login.html";return}n=e,c&&(c.value=e.email||""),await q(e)});
