
import { auth, db } from "./firebaseConfig.js"; // Import Firebase Authentication and Firestore
import { onAuthStateChanged } from "firebase/auth"; // Check the logged-in student

import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    serverTimestamp,
    deleteDoc,
    doc
} from "firebase/firestore"; // Import Firestore functions

// Get HTML elements
const form = document.getElementById("tm-booking-form");
const message = document.getElementById("booking-message");
const pastRequests = document.getElementById("past-requests");

const studentInfo = document.getElementById("tm-student-info");
const education = document.getElementById("tm-education");
const studentName = document.getElementById("tm-student-name");
const studentEmail = document.getElementById("tm-student-email");
const bookingDate = document.getElementById("booking-date");
const bookingTime = document.getElementById("booking-time");

let currentUser = null; // Store the logged-in student

// Read the selected tutor's ID from the URL
const params = new URLSearchParams(window.location.search);
const tutorId = params.get("tutor");

// Display messages to the student
function showMessage(text, type = "info") {
    message.textContent = text;
    message.className = `alert alert-${type}`;
}

// Load the student's past booking requests
async function loadPastRequests(user) {
    try {
        // Find bookings that belong to the logged-in student
        const requestsQuery = query(
            collection(db, "bookingRequests"),
            where("uid", "==", user.uid)
        );

        const querySnapshot = await getDocs(requestsQuery);

        // Convert Firestore documents into an array
        const requests = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
        }));

        // Sort bookings from newest to oldest
        requests.sort((a, b) => {
            const aTime = a.createdAt?.toMillis?.() || 0;
            const bTime = b.createdAt?.toMillis?.() || 0;
            return bTime - aTime;
        });

        // Display booking requests
        pastRequests.innerHTML = requests.length
            ? requests.map((booking) => {
                const status = booking.status || "Pending";
                const paymentStatus = booking.paymentStatus || "Unpaid";
                let paymentMessage = "";

                // Check whether the tutor accepted the booking
                if (status.toLowerCase() === "accepted") {
                    // Check whether payment has already been completed
                    if (paymentStatus === "Paid") {
                        paymentMessage = `
                            <p class="text-success fw-bold mt-2">
                                Payment: Paid
                            </p>
                        `;
                    } else {
                        // Show Pay now if payment is still unpaid
                        paymentMessage = `
                            <a
                                class="btn btn-primary rounded-pill mt-2"
                                href="payment.html?bookingId=${encodeURIComponent(booking.id)}">
                                Pay now
                            </a>
                        `;
                    }
                }

                // Show Cancel Booking only for pending requests
                const cancelButton =
                    status.toLowerCase() === "pending"
                        ? `
                            <button
                                type="button"
                                class="btn btn-outline-danger rounded-pill mt-2"
                                data-delete-id="${booking.id}">
                                Cancel Booking
                            </button>
                        `
                        : "";

                // Return the booking card
                return `
                    <div class="border rounded-4 p-3 mb-3">
                        <h3 class="h6 fw-bold">
                            ${booking.studentName || "Booking request"}
                        </h3>
                        <p class="mb-1">
                            Date: ${booking.date || "Not available"}
                        </p>
                        <p class="mb-1">
                            Time: ${booking.time || "Not available"}
                        </p>
                        <p class="mb-1">
                            Status: ${status}
                        </p>
                        ${paymentMessage}
                        ${cancelButton}
                    </div>
                `;
            }).join("")
            : `<p class="text-secondary">No past requests.</p>`;
    } catch (error) {
        console.error("Error loading past requests:", error);
        pastRequests.textContent = "Unable to load past booking requests.";
    }
}

// Delete a pending booking request
async function deleteBooking(bookingId) {
    const confirmed = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) {
        return;
    }

    try {
        await deleteDoc(
            doc(db, "bookingRequests", bookingId)
        );

        showMessage("Booking cancelled successfully.", "success");

        // Reload the booking history
        await loadPastRequests(currentUser);
    } catch (error) {
        console.error("Error cancelling booking:", error);
        showMessage(
            "Unable to cancel the booking. Please try again.",
            "danger"
        );
    }
}

// Handle Cancel Booking button clicks
pastRequests.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-delete-id]");

    if (button) {
        deleteBooking(button.dataset.deleteId);
    }
});

// Submit a booking request
if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault(); // Prevent page refresh

        // Check whether the student is logged in
        if (!currentUser) {
            showMessage("Please log in first.", "danger");
            return;
        }

        // Check whether date and time are selected
        if (!bookingDate.value || !bookingTime.value) {
            showMessage(
                "Please select a booking date and time.",
                "warning"
            );
            return;
        }

        // Check whether tutor information exists
        if (!tutorId) {
            showMessage(
                "Selected tutor information is missing.",
                "danger"
            );
            return;
        }

        // Prepare booking information
        const bookingData = {
            studentInfo: studentInfo.value.trim(),
            education: education.value,
            studentName: studentName.value.trim(),
            date: bookingDate.value,
            time: bookingTime.value,
            tutorId: tutorId,
            uid: currentUser.uid,
            email: currentUser.email,
            status: "Pending",
            paymentStatus: "Unpaid", // Set initial payment status
            createdAt: serverTimestamp()
        };

        try {
            // Create a new booking document in Firestore
            const bookingRef = await addDoc(
                collection(db, "bookingRequests"),
                bookingData
            );

            // Get the automatically generated booking ID
            const bookingId = bookingRef.id;
            console.log("Booking created:", bookingId);

            // Display success message
            showMessage(
                "Booking request submitted successfully!",
                "success"
            );

            // Clear the form
            form.reset();

            // Restore the student's email
            studentEmail.value = currentUser.email || "";

            // Reload the student's booking history
            await loadPastRequests(currentUser);
        } catch (error) {
            console.error("Error submitting booking:", error);
            showMessage(
                "Unable to submit booking request.",
                "danger"
            );
        }
    });
}

// Check student authentication
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    currentUser = user; // Store the authenticated student

    if (studentEmail) {
        studentEmail.value = user.email || "";
    }

    // Load this student's booking history
    await loadPastRequests(user);
});
