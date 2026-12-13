# Second Chance Items – User Stories

## Project Overview

Second Chance Items is a web-based platform that allows users to give pre-owned items a second life by donating, sharing, discovering, and reusing items. The platform encourages sustainability by connecting people who have unwanted items with individuals who need them.

## User Story 1: User Registration

**As a** new visitor,

**I want** to create an account using my name, email address, and password,

**So that** I can access the platform and use its features.

### Acceptance Criteria
- Users can register with their name, email address, and password.
- All required fields must be provided.
- The system checks whether the email address is already registered.
- Passwords are securely hashed before being stored.
- A successful registration returns a confirmation message.

**Priority:** New  
**Status:** Open

---

## User Story 2: User Login

**As a** registered user,

**I want** to log in using my email address and password,

**So that** I can securely access my account.

### Acceptance Criteria
- Users can enter their registered email and password.
- The system validates the login credentials.
- Invalid credentials produce an appropriate error message.
- Successful login generates an authentication token.
- The authentication token allows the user to access protected features.

**Priority:** New  
**Status:** Open

---

## User Story 3: Browse Available Items

**As a** platform visitor,

**I want** to view all available second-hand items,

**So that** I can discover items that may be useful to me.

### Acceptance Criteria
- Users can access the items listing page.
- The system retrieves available items from MongoDB.
- Each item displays its name, category, description, and relevant information.
- The system displays an appropriate message when no items are available.
- The listing updates when new items are added.

**Priority:** Backlog  
**Status:** Open

---

## User Story 4: View Item Details

**As a** user,

**I want** to view the details of an individual item,

**So that** I can understand its condition and decide whether it meets my needs.

### Acceptance Criteria
- Users can select an item from the listing.
- The system retrieves the selected item using its unique ID.
- The item details include its name, category, description, and other available information.
- The system displays an error if the requested item does not exist.

**Priority:** Backlog  
**Status:** Open

---

## User Story 5: Upload an Item

**As a** registered user,

**I want** to upload an item with its details and an image,

**So that** other users can discover and reuse the item.

### Acceptance Criteria
- Users can submit an item name, category, and description.
- Users can upload an image using the file upload feature.
- The backend processes file uploads using Multer.
- Item information is saved in MongoDB.
- The system returns a confirmation after successful submission.
- Invalid submissions produce an appropriate error message.

**Priority:** Icebox  
**Status:** Open

---

## User Story 6: Delete an Item

**As a** user authorized to manage an item,

**I want** to remove an item from the platform,

**So that** outdated or unavailable items are no longer displayed.

### Acceptance Criteria
- The system identifies an item using its unique ID.
- Authorized users can request deletion.
- The backend removes the corresponding document from MongoDB.
- The system confirms successful deletion.
- The system returns an appropriate error if the item cannot be found.

**Priority:** Backlog  
**Status:** Open

---

## User Story 7: Search Items by Category

**As a** user,

**I want** to search for items using their category,

**So that** I can quickly find items that match my interests.

### Acceptance Criteria
- Users can submit a category as a search criterion.
- The backend filters items according to the requested category.
- Category matching is case-insensitive.
- Matching items are returned as a JSON response.
- The system returns an empty list when no matching items are found.

**Priority:** Technical Debt  
**Status:** Open

---

## User Story 8: Update User Information

**As a** registered user,

**I want** to update my personal account information,

**So that** my profile remains accurate and up to date.

### Acceptance Criteria
- Users can submit updated profile information.
- The backend identifies the account using its unique user ID.
- The system updates the user's information in MongoDB.
- The system confirms successful updates.
- Invalid user IDs and unsuccessful updates return appropriate error messages.

**Priority:** Icebox  
**Status:** Open

---

## Technical Requirements

The Second Chance Items platform uses the following technologies:

- **Backend:** Node.js and Express.js
- **Database:** MongoDB
- **Database Driver:** MongoDB Node.js Driver
- **File Upload:** Multer
- **Authentication:** JSON Web Tokens (JWT)
- **Password Security:** bcryptjs
- **Sentiment Analysis:** Natural npm package
- **Version Control:** Git and GitHub
- **CI/CD:** GitHub Actions

## Project Goal

The primary goal of Second Chance Items is to promote reuse, reduce unnecessary waste, and create a convenient platform where people can share and discover pre-owned items. The application provides item management, user authentication, file uploads, and category-based search functionality.
