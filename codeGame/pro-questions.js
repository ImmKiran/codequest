/* =========================================================
   CODEQUEST PRO — PLACEMENT PACK QUESTIONS (20 Questions)
   ========================================================= */
const PRO_QUESTIONS = {
    c: [
        {
            q: "What is the output of: int a = 5; printf(\"%d %d\", a++, ++a);",
            options: ["5 7", "6 7", "5 6", "Undefined behavior"],
            answer: 3,
            explanation: "Modifying a variable multiple times without a sequence point in C causes undefined behavior—different compilers can produce different outputs."
        },
        {
            q: "Which operator cannot be applied to void pointers in standard C?",
            options: ["Assignment (=)", "Equality (==)", "Pointer arithmetic (ptr + 1)", "Type casting"],
            answer: 2,
            explanation: "Standard C does not allow arithmetic on void pointers because the compiler does not know the size of the pointed-to data type."
        },
        {
            q: "What is the size of a union containing an int (4 bytes), a char (1 byte), and a double (8 bytes) on a 64-bit system?",
            options: ["13 bytes", "8 bytes", "4 bytes", "16 bytes"],
            answer: 1,
            explanation: "All members of a union share the same memory location, so its size equals the size of its largest member (double = 8 bytes)."
        },
        {
            q: "What happens if you free() a pointer twice in C (double free)?",
            options: ["Compiler error", "Nothing happens", "Undefined behavior / heap corruption", "It frees the next block"],
            answer: 2,
            explanation: "Calling free() twice on the same dynamically allocated memory corrupts the heap metadata and leads to undefined behavior or a program crash."
        },
        {
            q: "Which storage class preserves a local variable's value between function calls?",
            options: ["auto", "register", "static", "extern"],
            answer: 2,
            explanation: "A static local variable is initialized only once and retains its value across multiple calls to the same function."
        }
    ],
    python: [
        {
            q: "What is the output of: a = [1, 2]; b = a; b.append(3); print(a)",
            options: ["[1, 2]", "[1, 2, 3]", "Error", "None"],
            answer: 1,
            explanation: "Assigning b = a copies the reference, not the list. Both variables point to the same mutable list in memory."
        },
        {
            q: "What does a mutable default argument like def f(x=[]): x.append(1); return x do when called twice?",
            options: ["Returns [1] then [1]", "Returns [1] then [1, 1]", "Raises TypeError", "Returns None"],
            answer: 1,
            explanation: "Default arguments are evaluated only once when the function is defined, not each time it is called. The same list is reused across calls."
        },
        {
            q: "What is the difference between '==' and 'is' in Python?",
            options: ["Both check memory address", "'==' checks value equality; 'is' checks object identity", "'is' checks value equality; '==' checks type", "No difference"],
            answer: 1,
            explanation: "'==' compares the values of two objects, while 'is' checks whether both references point to the exact same object in memory."
        },
        {
            q: "What is the output of: print(bool([]), bool([0]))",
            options: ["False False", "True True", "False True", "True False"],
            answer: 2,
            explanation: "An empty list [] is falsy, whereas a non-empty list [0] is truthy regardless of the values inside it."
        },
        {
            q: "Which data structure in Python uses hashing for average O(1) lookup time?",
            options: ["list", "tuple", "dict / set", "str"],
            answer: 2,
            explanation: "Both dictionaries (dict) and sets (set) are implemented using hash tables, giving average O(1) lookup, insertion, and deletion."
        }
    ],
    dsa: [
        {
            q: "What is the worst-case time complexity of searching an element in a balanced Binary Search Tree (AVL Tree)?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 1,
            explanation: "An AVL tree keeps its height balanced at O(log n), guaranteeing O(log n) search time even in the worst case."
        },
        {
            q: "Which sorting algorithm has O(n log n) worst-case time complexity and is stable?",
            options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"],
            answer: 2,
            explanation: "Merge Sort guarantees O(n log n) in best, average, and worst cases and preserves the relative order of equal elements."
        },
        {
            q: "Which data structure is primarily used to implement Breadth-First Search (BFS) on a graph?",
            options: ["Stack", "Queue", "Priority Queue", "Hash Table"],
            answer: 1,
            explanation: "BFS explores a graph level by level using a FIFO Queue."
        },
        {
            q: "What is the time complexity of finding the middle element of a singly linked list using slow and fast pointers?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
            answer: 2,
            explanation: "The fast pointer moves two steps for every one step of the slow pointer, reaching the end in a single O(n) pass."
        },
        {
            q: "In a min-heap with n elements, what is the time complexity to find the minimum element?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 0,
            explanation: "In a min-heap, the smallest element is always stored at the root, so reading it takes constant O(1) time."
        }
    ],
    cn: [
        {
            q: "Which layer of the OSI model handles logical addressing (IP addresses) and routing?",
            options: ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"],
            answer: 1,
            explanation: "The Network Layer (Layer 3) uses IP addresses to route packets across different networks."
        },
        {
            q: "Which protocol operates at the Transport Layer and guarantees reliable, ordered delivery?",
            options: ["UDP", "IP", "TCP", "ICMP"],
            answer: 2,
            explanation: "TCP uses a three-way handshake, sequence numbers, acknowledgments, and retransmissions to ensure reliable, ordered delivery."
        },
        {
            q: "How many host addresses are usable in a /24 IPv4 subnet (subnet mask 255.255.255.0)?",
            options: ["256", "254", "255", "252"],
            answer: 1,
            explanation: "A /24 subnet has 2^8 = 256 total addresses. Subtracting the network address and broadcast address leaves 254 usable host IPs."
        },
        {
            q: "What is the default port number for HTTPS?",
            options: ["80", "22", "443", "8080"],
            answer: 2,
            explanation: "HTTPS uses port 443 by default (HTTP uses 80, SSH uses 22)."
        },
        {
            q: "Which protocol is used to map a known IP address to its corresponding MAC address on a local network?",
            options: ["DNS", "DHCP", "ARP", "NAT"],
            answer: 2,
            explanation: "ARP (Address Resolution Protocol) broadcasts a request on the LAN to discover the physical MAC address associated with an IPv4 address."
        }
    ],
    os: [
        {
            q: "Which of the following is NOT one of the four necessary conditions for a deadlock to occur?",
            options: ["Mutual Exclusion", "Hold and Wait", "Preemption", "Circular Wait"],
            answer: 2,
            explanation: "The four Coffman conditions for deadlock are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait."
        },
        {
            q: "Which CPU scheduling algorithm can lead to starvation of long processes?",
            options: ["Round Robin", "First-Come, First-Served (FCFS)", "Shortest Job First (SJF)", "FIFO"],
            answer: 2,
            explanation: "In SJF, if short processes keep arriving continuously, longer processes may wait indefinitely (starvation)."
        },
        {
            q: "What is 'thrashing' in an operating system?",
            options: ["CPU running at 100% due to infinite loops", "Excessive paging where the OS spends more time swapping than executing", "Hard disk sector corruption", "Two processes writing to the same file"],
            answer: 1,
            explanation: "Thrashing occurs when there is insufficient physical memory, causing constant page faults and swapping between RAM and disk."
        },
        {
            q: "Which data structure is used by the OS to store information about a specific process (registers, state, program counter)?",
            options: ["Page Table", "Process Control Block (PCB)", "Translation Lookaside Buffer (TLB)", "Inode"],
            answer: 1,
            explanation: "Every process has a PCB containing its PID, state, CPU registers, program counter, and memory management info."
        },
        {
            q: "What is the main advantage of a Translation Lookaside Buffer (TLB)?",
            options: ["Increases hard disk speed", "Caches recent virtual-to-physical address translations to speed up memory access", "Prevents deadlocks", "Replaces RAM completely"],
            answer: 1,
            explanation: "The TLB is a fast associative hardware cache that reduces the overhead of consulting the page table in main memory on every access."
        }
    ],
    dbms: [
        {
            q: "Which normal form removes transitive functional dependencies?",
            options: ["1NF", "2NF", "3NF", "BCNF"],
            answer: 2,
            explanation: "A table is in 3NF if it is in 2NF and no non-prime attribute is transitively dependent on the primary key."
        },
        {
            q: "In ACID properties, what does 'Isolation' guarantee?",
            options: ["All changes are permanent after commit", "Transactions execute as if they are running sequentially without interfering with each other", "A transaction is all-or-nothing", "Database constraints are never violated"],
            answer: 1,
            explanation: "Isolation ensures that concurrent execution of transactions leaves the database in the same state as serial execution."
        },
        {
            q: "What is the main difference between DELETE and TRUNCATE in SQL?",
            options: ["DELETE removes the table structure", "TRUNCATE can use a WHERE clause", "DELETE is DML and logs row deletions; TRUNCATE is DDL and removes all rows quickly", "No difference"],
            answer: 2,
            explanation: "DELETE supports a WHERE clause and logs each row removal (DML). TRUNCATE resets the table pages directly (DDL) and is much faster."
        },
        {
            q: "Which SQL join returns all rows from the left table and the matched rows from the right table (NULL if no match)?",
            options: ["INNER JOIN", "LEFT OUTER JOIN", "RIGHT OUTER JOIN", "CROSS JOIN"],
            answer: 1,
            explanation: "A LEFT JOIN keeps every row from the left table and fills unmatched columns from the right table with NULL."
        },
        {
            q: "Which indexing structure is most commonly used by relational databases (like MySQL/PostgreSQL) for range queries?",
            options: ["Hash Index", "B+ Tree", "Linked List", "Stack"],
            answer: 1,
            explanation: "B+ Trees keep all keys sorted in leaf nodes linked sequentially, making both exact lookups and range queries efficient."
        }
    ],
    web: [
        {
            q: "Which HTTP status code indicates that a requested resource was permanently moved to a new URL?",
            options: ["200 OK", "301 Moved Permanently", "401 Unauthorized", "404 Not Found"],
            answer: 1,
            explanation: "301 signals a permanent redirect so browsers and search engines update their links to the new URL."
        },
        {
            q: "What is the difference between localStorage and sessionStorage in the browser?",
            options: ["sessionStorage is larger", "localStorage persists even after the browser is closed; sessionStorage clears when the tab closes", "localStorage only stores numbers", "No difference"],
            answer: 1,
            explanation: "Data in localStorage has no expiration date, whereas sessionStorage is scoped strictly to the lifetime of the current browser tab."
        },
        {
            q: "In JavaScript, what does 'event delegation' rely on?",
            options: ["Event capturing", "Event bubbling", "Async/Await", "Promises"],
            answer: 1,
            explanation: "Event delegation attaches a single listener to a parent element and relies on event bubbling to catch events triggered by child elements."
        },
        {
            q: "Which CSS property controls the stacking order of overlapping positioned elements?",
            options: ["display", "position", "z-index", "float"],
            answer: 2,
            explanation: "z-index specifies the stack order along the z-axis; elements with a higher z-index appear in front of lower ones."
        },
        {
            q: "What does CORS stand for in web security?",
            options: ["Cross-Origin Resource Sharing", "Client-Origin Request System", "Centralized Object Routing Service", "Cross-Origin Rendering Script"],
            answer: 0,
            explanation: "CORS is a browser security mechanism that uses HTTP headers to tell browsers whether a web app at one origin can access resources from another origin."
        }
    ],
    oop: [
        {
            q: "Which OOP concept allows a subclass to provide a specific implementation of a method already defined in its superclass?",
            options: ["Method Overloading", "Method Overriding", "Encapsulation", "Abstraction"],
            answer: 1,
            explanation: "Method overriding (runtime polymorphism) lets a child class redefine a method inherited from its parent class with the same signature."
        },
        {
            q: "What is the key difference between an abstract class and an interface?",
            options: ["Interfaces can have constructors", "A class can implement multiple interfaces but usually extends only one abstract class", "Abstract classes cannot have concrete methods", "No difference"],
            answer: 1,
            explanation: "In languages like Java, a class supports single inheritance for classes (abstract or concrete) but can implement multiple interfaces."
        },
        {
            q: "Which principle states that software entities should be open for extension, but closed for modification?",
            options: ["Single Responsibility Principle", "Open/Closed Principle", "Liskov Substitution Principle", "Dependency Inversion Principle"],
            answer: 1,
            explanation: "The 'O' in SOLID (Open/Closed Principle) encourages adding new functionality via new code rather than altering existing tested code."
        },
        {
            q: "What is the difference between deep copy and shallow copy of an object?",
            options: ["Shallow copy copies nested objects recursively", "Deep copy duplicates the object and all nested objects; shallow copy only copies top-level references", "Deep copy is faster and uses less memory", "No difference"],
            answer: 1,
            explanation: "A shallow copy shares references to nested mutable objects, whereas a deep copy creates independent duplicates of everything inside."
        },
        {
            q: "In Java/C++, what is compile-time polymorphism also known as?",
            options: ["Dynamic binding", "Method Overloading", "Method Overriding", "Garbage collection"],
            answer: 1,
            explanation: "Method overloading (same method name with different parameters) is resolved by the compiler at compile time."
        }
    ]
};