
import { auth, db } from "./firebaseConfig.js"; // Import Firebase Authentication and Firestore
import { onAuthStateChanged } from "firebase/auth"; // Check the logged-in user

import {
    collection,
    doc,
    getDoc,
    serverTimestamp,
    writeBatch
} from "firebase/firestore"; // Import Firestore functions


// Get the booking ID from the Cardpay URL
const params = new URLSearchParams(window.location.search);
const bookingId = params.get("bookingId"); // Extract bookingId from the URL

console.log("Booking ID on Cardpay:", bookingId);


// Get the card details form
const form = document.getElementById("cardDetailsForm");

let currentUser = null; // Store the currently logged-in user


// Check student authentication
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "login.html"; // Redirect if nobody is logged in
        return;
    }

    currentUser = user; // Store the authenticated user's information
});


// Check whether the form exists
if (!form) {
    console.error("Card details form not found.");
} else {

    // Listen for form submission
    form.addEventListener("submit", async function (event) {

        event.preventDefault(); // Prevent the page from refreshing

        if (!currentUser) {
            alert("Please log in first.");
            return; // Stop if the student is not logged in
        }

        // Check whether the booking ID exists
        if (!bookingId) {
            alert("Booking ID is missing. Please return to your booking.");
            return;
        }


        // Get cardholder information from the form
        const cardholderName = document
            .getElementById("cardholderName")
            .value.trim();

        const cardNumber = document
            .getElementById("cardNumber")
            .value.trim();


        // Validate the required information
        if (!cardholderName || !cardNumber) {
            alert("Please enter the required information.");
            return;
        }


        try {

            // Find the original booking document in Firestore
            const bookingRef = doc(
                db,
                "bookingRequests",
                bookingId
            );

            const bookingSnapshot = await getDoc(bookingRef); // Retrieve the booking document


            // Check whether the booking exists
            if (!bookingSnapshot.exists()) {
                alert("Booking request not found.");
                return;
            }

            const booking = bookingSnapshot.data(); // Get the booking's stored data


            // Check whether this booking belongs to the logged-in student
            if (booking.uid !== currentUser.uid) {
                alert("You are not authorized to pay for this booking.");
                return;
            }


            // Check whether the tutor accepted the booking
            if (booking.status !== "Accepted") {
                alert("This booking has not been accepted yet.");
                return;
            }


            // Prevent duplicate payments
            if (booking.paymentStatus === "Paid") {
                alert("This booking has already been paid.");
                return;
            }


            // Create a new document reference in the Payments collection
            const paymentRef = doc(collection(db, "Payments"));

            // Create a batch to group multiple Firestore operations
            const batch = writeBatch(db);


            // Operation 1: Create the payment document
            batch.set(paymentRef, {
                bookingId: bookingId, // Link payment to the booking
                uid: currentUser.uid, // Store the student's Firebase UID
                cardholderName: cardholderName, // Store the cardholder's name
                lastFourDigits: cardNumber.slice(-4), // Store only the last four digits
                paymentMethod: "card", // Record the payment method
                status: "paid", // Mark the mock payment as paid
                createdAt: serverTimestamp() // Record the server timestamp
            });


            // Operation 2: Update the existing booking document
            batch.update(bookingRef, {
                paymentStatus: "Paid" // Change the booking's payment status
            });


            // Execute both Firestore operations together
            await batch.commit();


            console.log("Payment saved:", paymentRef.id);
            console.log("Booking payment status updated.");

            alert("Mock payment successful!");


            // Redirect to the connection page and preserve booking ID
            window.location.href =
                `connection.html?bookingId=${encodeURIComponent(bookingId)}`;


        } catch (error) {

            // Display an error if either Firestore operation fails
            console.error("Error saving payment:", error);

            alert("Unable to save payment information.");

        }
    });
}
