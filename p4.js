 // 🔹 Global Scope
    var books = [
      { title: "Harry Potter", available: true, issued: false },
      { title: "The Hobbit", available: true, issued: false },
      { title: "1984", available: true, issued: false }
    ];

    // 🔹 Hoisting Example — calling before declaration
    listBooks();

    function listBooks() {
      document.getElementById("output").innerText =
        "📖 Current Books:\n" + books.map(b => b.title).join(", ");
    }

    // 🔹 Function to add new book (with default parameter)
    function addBook(title = "Untitled Book", available = true) {
      books.push({ title, available, issued: false });
      display(`✅ Book "${title}" added successfully!`);
      listBooks();
    }

    // 🔹 Issue a book
    function issueBook(title) {
      let found = books.find(b => b.title === title);
      if (found) {
        if (found.available) {
          let issuedBy = "User123"; // Local Scope variable
          found.available = false;
          found.issued = true;
          display(`📕 "${title}" issued to ${issuedBy}.`);
        } else {
          display(`⚠️ "${title}" is already issued.`);
        }
      } else {
        display(`❌ Book "${title}" not found.`);
      }
    }

    // 🔹 Return a book
    function returnBook(title) {
      let book = books.find(b => b.title === title);
      if (book) {
        {
          // Block scope
          let message = book.issued ? "returned successfully!" : "was not issued!";
          book.available = true;
          book.issued = false;
          display(`📗 "${title}" ${message}`);
        }
      }
    }

    // 🔹 Search for a book
    function searchBook(title) {
      if (books.map(b => b.title).includes(title)) {
        display(`🔍 Book "${title}" found in library.`);
      } else {
        display(`❌ Book "${title}" not found.`);
      }
    }

    // 🔹 Remove a damaged book
    function removeDamagedBook(title) {
      let index = books.findIndex(b => b.title === title);
      if (index !== -1) {
        books.splice(index, 1); // using splice()
        display(`🗑️ Damaged book "${title}" removed.`);
      } else {
        display(`⚠️ Book not found.`);
      }
    }

    // 🔹 Show available books (using filter)
    function showAvailableBooks() {
      let availableBooks = books.filter(b => b.available);
      display("📘 Available Books:\n" + availableBooks.map(b => b.title).join(", "));
    }

    // 🔹 Show statistics (using reduce & every)
    function showStats() {
      let totalIssued = books.reduce((count, b) => count + (b.issued ? 1 : 0), 0);
      let allReturned = books.every(b => b.available);
      display(`📊 Total Issued Books: ${totalIssued}\nAll Returned: ${allReturned}`);
    }

    // 🔹 Function to display results in the output box
    function display(message) {
      document.getElementById("output").innerText = message;
    }

    // 🔹 Hoisting Example - var vs let vs const
    function hoistingExample() {
      console.log(a); // undefined (var hoisted)
      // console.log(b); // ReferenceError
      // console.log(c); // ReferenceError
      var a = 10;
      let b = 20;
      const c = 30;
    }
  