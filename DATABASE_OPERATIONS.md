# Firestore CRUD Operations, Queries, and Authentication

## 1. Create Operations
- **File:** `js/booking.js`
- **Function:** `addDoc()`
- **Collection:** `bookingRequests`
- **Purpose:** Creates a new booking request when a student submits the booking form.

## 2. Read Operations
- **File:** `js/booking.js`
- **Function:** `getDocs()`
- **Collection:** `bookingRequests`
- **Purpose:** Retrieves the booking history belonging to the logged-in student.

- **File:** `js/inbox.js`
- **Function:** `getDocs()`
- **Collection:** `bookingRequests`
- **Purpose:** Retrieves booking requests displayed in the tutor's inbox.

- **File:** `js/connection.js`
- **Function:** `getDoc()`
- **Collection:** `bookingRequests`
- **Purpose:** Retrieves an individual booking document using its booking ID to display the connection details.

## 3. Update Operations
- **File:** `js/inbox.js`
- **Function:** `updateDoc()`
- **Collection:** `bookingRequests`
- **Purpose:** Updates the booking status when a tutor accepts or declines a booking request. When accepted, it also saves a meeting link.

## 4. Delete Operations
- **File:** `js/booking.js`
- **Function:** `deleteDoc()`
- **Collection:** `bookingRequests`
- **Purpose:** Allows students to cancel their pending booking requests using the Cancel Booking button.

## 5. Firestore Queries
- **File:** `js/booking.js`
- **Functions:** `query()` and `where()`
- **Purpose:** Filters booking requests using the logged-in student's UID so that students can retrieve their own booking history.

## 6. Firebase Authentication
- **File:** `js/booking.js`
- **Function:** `onAuthStateChanged()`
- **Purpose:** Checks whether a student is logged in. If no authenticated user is found, the application redirects them to the login page.

- **File:** `js/inbox.js`
- **Function:** `onAuthStateChanged()`
- **Purpose:** Checks tutor authentication before loading booking requests in the inbox.

## 7. Firestore Single Document Retrieval
- **File:** `js/connection.js`
- **Functions:** `doc()` and `getDoc()`
- **Purpose:** Uses the booking ID from the URL to retrieve the corresponding booking document from Firestore.