   
     /* =========================================================
           1. TOPICS, MODES & QUESTION BANK (6 Topics x 8 Questions)
           ========================================================= */
   const TOPICS = [
            { id: 'c', name: 'C Programming', icon: '⚙️', desc: 'Pointers, loops, arrays, functions & memory', color: 'from-sky-500 to-blue-600' },
            { id: 'java', name: 'Java', icon: '☕', desc: 'OOP, strings, exceptions & collections', color: 'from-orange-500 to-rose-500' },
            { id: 'python', name: 'Python', icon: '🐍', desc: 'Lists, slicing, tuples, sets & operators', color: 'from-emerald-400 to-teal-600' },
            { id: 'dbms', name: 'Database / DBMS', icon: '🗄️', desc: 'SQL queries, keys, normalization & ACID', color: 'from-purple-500 to-indigo-600' },
            { id: 'os', name: 'Operating Systems', icon: '🖥️', desc: 'Scheduling, deadlocks, paging & processes', color: 'from-cyan-400 to-sky-600' },
            { id: 'se', name: 'Software Engineering', icon: '📐', desc: 'SDLC, Agile, testing, UML & metrics', color: 'from-pink-500 to-fuchsia-600' },
            { id: 'dsa', name: 'DSA', icon: '🧩', desc: 'Arrays, trees, graphs, sorting & Big-O complexity', color: 'from-amber-500 to-orange-600' },
    { id: 'cn', name: 'Computer Networks', icon: '🌐', desc: 'OSI model, TCP/IP, HTTP, DNS & subnetting', color: 'from-teal-400 to-cyan-600' }
        ];

        const MODES = [
            { id: 'quick', name: 'Output Predictor', icon: '🎯', desc: 'Relaxed quiz with instant explanations' },
            { id: 'time', name: 'Time Attack', icon: '⏱️', desc: '20s per question + speed bonus points' },
            { id: 'survival', name: 'Survival', icon: '❤️', desc: '3 lives — lose all 3 and it’s game over' }
        ];

        const QUESTION_BANK = {
            c: [
                {
                    type: 'Output Predictor',
                    lang: 'c',
                    prompt: 'What will be printed by this C snippet?',
                    code: `int a = 5;\nprintf("%d %d", a++, ++a);`,
                    options: ['5 7', '6 6', '5 6', 'Undefined behavior'],
                    answer: 3,
                    exp: 'Modifying a variable (a) twice between sequence points without an intervening sequence point causes undefined behavior in C.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'c',
                    prompt: 'What is the output of this pointer arithmetic?',
                    code: `int arr[] = {10, 20, 30, 40};\nint *p = arr;\nprintf("%d", *(p + 2));`,
                    options: ['10', '20', '30', 'Memory address'],
                    answer: 2,
                    exp: 'p points to arr[0]. Adding 2 moves the pointer by 2 * sizeof(int) to arr[2], whose value is 30.'
                },
                {
                    type: 'Core Concept',
                    lang: 'c',
                    prompt: 'Which operator is used to access a struct member through a pointer to that struct?',
                    code: `struct Point { int x, y; };\nstruct Point *ptr = &p;`,
                    options: ['.', '->', '*', '&'],
                    answer: 1,
                    exp: 'The arrow operator (->) dereferences the pointer and accesses the member (ptr->x is equivalent to (*ptr).x).'
                },
                {
                    type: 'Spot the Bug',
                    lang: 'c',
                    prompt: 'Why does this loop never end?',
                    code: `int i = 0;\nwhile (i < 5);\n{\n    i++;\n}`,
                    options: ['i is not initialized', 'Semicolon after while(i < 5)', 'Missing return 0', 'Condition should be i <= 5'],
                    answer: 1,
                    exp: 'The trailing semicolon creates an empty loop body, so i is never incremented and the condition stays true forever.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'c',
                    prompt: 'What does sizeof("Hi") evaluate to in C?',
                    code: `char s[] = "Hi";\nprintf("%zu", sizeof(s));`,
                    options: ['2', '3', '4', '8'],
                    answer: 1,
                    exp: 'A C string literal includes the null terminator \\0 at the end: \'H\', \'i\', \'\\0\' = 3 bytes.'
                },
                {
                    type: 'Core Concept',
                    lang: 'c',
                    prompt: 'Which standard library function allocates zero-initialized memory dynamically?',
                    code: '',
                    options: ['malloc()', 'calloc()', 'realloc()', 'free()'],
                    answer: 1,
                    exp: 'calloc(n, size) allocates memory for n elements and initializes all bytes to zero, unlike malloc().'
                },
                {
                    type: 'Output Predictor',
                    lang: 'c',
                    prompt: 'What is printed by this integer division?',
                    code: `int x = 7, y = 2;\nfloat res = x / y;\nprintf("%.1f", res);`,
                    options: ['3.5', '3.0', '3', '4.0'],
                    answer: 1,
                    exp: 'Both x and y are integers, so integer division happens first (7 / 2 = 3), then 3 is converted to float 3.0.'
                },
                {
                    type: 'Core Concept',
                    lang: 'c',
                    prompt: 'What is the scope of a local variable declared with the static keyword inside a function?',
                    code: '',
                    options: ['Global scope', 'Block/function scope, persists across calls', 'Destroyed after each call', 'Accessible only in other files'],
                    answer: 1,
                    exp: 'A static local variable keeps its value between function calls, though its visibility stays inside that function.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'c',
                    prompt: 'What does this character literal sizeof print on a typical 32/64-bit C compiler?',
                    code: `printf("%zu", sizeof('A'));`,
                    options: ['1', '2', '4', 'Compiler error'],
                    answer: 2,
                    exp: 'In C, a character literal like \'A\' has type int, which is typically 4 bytes on modern 32/64-bit systems.'
                },
                {
                    type: 'Core Concept',
                    lang: 'c',
                    prompt: 'Which of the following correctly passes an array arr to a function void sum(int a[], int n)?',
                    code: `int arr[5] = {1, 2, 3, 4, 5};`,
                    options: ['sum(arr[], 5);', 'sum(arr, 5);', 'sum(&arr, 5);', 'sum(*arr, 5);'],
                    answer: 1,
                    exp: 'An array name decays to a pointer to its first element, so you pass it simply as arr.'
                },
                {
                    type: 'Core Concept',
                    lang: 'c',
                    prompt: 'What happens if a function modifies a variable passed by value?',
                    code: '',
                    options: ['The original variable changes', 'Only the local copy inside the function changes', 'The program crashes', 'It returns a pointer'],
                    answer: 1,
                    exp: 'Call by value passes a copy of the argument, leaving the caller\'s original variable untouched.'
                },
                {
                    type: 'Core Concept',
                    lang: 'c',
                    prompt: 'What is the main difference between while and do-while loops in C?',
                    code: '',
                    options: ['do-while is faster', 'while executes at least once', 'do-while executes at least once even if condition is false', 'They behave identically'],
                    answer: 2,
                    exp: 'do-while checks the condition at the end of the loop body, ensuring at least one execution.'
                }
            ],
            java: [
                {
                    type: 'Output Predictor',
                    lang: 'java',
                    prompt: 'What is the output of comparing these two Strings?',
                    code: `String s1 = new String("Hi");\nString s2 = new String("Hi");\nSystem.out.println(s1 == s2);`,
                    options: ['true', 'false', 'Compile error', 'NullPointerException'],
                    answer: 1,
                    exp: 'The == operator compares object references (memory addresses). Since new creates two distinct objects, it prints false. Use .equals() for content.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'Which keyword prevents a Java class from being inherited?',
                    code: '',
                    options: ['static', 'private', 'final', 'abstract'],
                    answer: 2,
                    exp: 'Declaring a class as final prevents any subclass from extending it (e.g., java.lang.String is final).'
                },
                {
                    type: 'Output Predictor',
                    lang: 'java',
                    prompt: 'What gets printed by the finally block?',
                    code: `try {\n    int x = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.print("A");\n} finally {\n    System.out.print("B");\n}`,
                    options: ['A', 'B', 'AB', 'Runtime error'],
                    answer: 2,
                    exp: 'The catch block handles the division by zero and prints A, then the finally block runs and prints B.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'Which collection does NOT allow duplicate elements?',
                    code: '',
                    options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'],
                    answer: 2,
                    exp: 'Set implementations like HashSet store only unique elements and ignore duplicates.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'What is the difference between method overloading and overriding?',
                    code: '',
                    options: ['Overloading is runtime; overriding is compile-time', 'Overloading has same name & different params in same class', 'Overriding requires static methods', 'Both require inheritance'],
                    answer: 1,
                    exp: 'Overloading happens at compile time with different parameter lists. Overriding redefines a superclass method at runtime.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'java',
                    prompt: 'What will this string concatenation print?',
                    code: `System.out.println(10 + 20 + "Java" + 10 + 20);`,
                    options: ['30Java30', '30Java1020', '1020Java1020', 'Compile error'],
                    answer: 1,
                    exp: 'Evaluation goes left-to-right: 10+20 = 30, then concatenated with "Java" -> "30Java", and remaining + ops are string concatenation.'
                },
                {
                    type: 'Spot the Bug',
                    lang: 'java',
                    prompt: 'Why will this code fail to compile?',
                    code: `interface Drawable { void draw(); }\nclass Circle implements Drawable {\n    void draw() { }\n}`,
                    options: ['Interfaces cannot have void methods', 'draw() must be public in Circle', 'Missing constructor', 'Circle should use extends'],
                    answer: 1,
                    exp: 'Interface methods are implicitly public. Implementing them with default (package-private) visibility reduces access and fails to compile.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'Which memory area stores Java objects created with the "new" keyword?',
                    code: '',
                    options: ['Stack', 'Heap', 'Register', 'Method Area'],
                    answer: 1,
                    exp: 'All objects are allocated on the Heap, while local variables and method call frames live on the Stack.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'Which keyword is used to inherit a class in Java?',
                    code: '',
                    options: ['implements', 'extends', 'inherits', 'super'],
                    answer: 1,
                    exp: 'extends is used for class inheritance, while implements is used for interfaces.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'What is the default value of a boolean instance variable in Java?',
                    code: '',
                    options: ['true', 'false', '0', 'null'],
                    answer: 1,
                    exp: 'Uninitialized boolean instance variables default to false in Java.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'Which of these is NOT a primitive data type in Java?',
                    code: '',
                    options: ['int', 'boolean', 'String', 'double'],
                    answer: 2,
                    exp: 'String is a reference type (class), not one of Java\'s 8 primitive data types.'
                },
                {
                    type: 'Core Concept',
                    lang: 'java',
                    prompt: 'What does super() do inside a subclass constructor?',
                    code: '',
                    options: ['Creates a new subclass object', 'Calls the immediate parent class constructor', 'Overrides a static method', 'Destroys the object'],
                    answer: 1,
                    exp: 'super() invokes the constructor of the immediate parent (super) class.'
                }
            ],
            python: [
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What does this Python slicing expression return?',
                    code: `s = "CodeQuest"\nprint(s[::-1][:4])`,
                    options: ['Code', 'tseu', 'ques', 'uest'],
                    answer: 1,
                    exp: 's[::-1] reverses the string to "tseuQedoC", and [:4] takes the first 4 characters: "tseu".'
                },
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What is printed by this list aliasing snippet?',
                    code: `a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))`,
                    options: ['3', '4', 'Error', 'None'],
                    answer: 1,
                    exp: 'b = a does not copy the list; both variables reference the same list object, so appending to b changes a too.'
                },
                {
                    type: 'Core Concept',
                    lang: 'python',
                    prompt: 'Which built-in Python data structure is immutable?',
                    code: '',
                    options: ['list', 'dict', 'set', 'tuple'],
                    answer: 3,
                    exp: 'Tuples are immutable sequences — once created, their elements cannot be modified, added, or removed.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What is the result of this floor division?',
                    code: `print(7 // 2, -7 // 2)`,
                    options: ['3 -3', '3 -4', '3.5 -3.5', '3 -2'],
                    answer: 1,
                    exp: 'Python\'s // operator rounds toward negative infinity, so -3.5 floors to -4.'
                },
                {
                    type: 'Core Concept',
                    lang: 'python',
                    prompt: 'What does the "is" operator check in Python?',
                    code: '',
                    options: ['Value equality', 'Object identity (same memory)', 'Data type match', 'Substring membership'],
                    answer: 1,
                    exp: '"==" checks value equality, whereas "is" checks if two variables point to the exact same object in memory.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What will this set literal evaluate to?',
                    code: `nums = {1, 2, 2, 3, 1}\nprint(len(nums))`,
                    options: ['5', '4', '3', 'TypeError'],
                    answer: 2,
                    exp: 'Sets automatically remove duplicate values, so nums holds {1, 2, 3}, which has length 3.'
                },
                {
                    type: 'Spot the Bug',
                    lang: 'python',
                    prompt: 'Why does a mutable default argument surprise developers?',
                    code: `def add(item, box=[]):\n    box.append(item)\n    return box`,
                    options: ['SyntaxError', 'Default list is created once & shared across calls', 'box cannot be returned', 'append returns None'],
                    answer: 1,
                    exp: 'Default arguments are evaluated once at function definition time. Use box=None and initialize inside the function instead.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What does this list comprehension produce?',
                    code: `print([x*x for x in range(4) if x % 2 == 0])`,
                    options: ['[0, 1, 4, 9]', '[0, 4]', '[4, 16]', '[2, 4]'],
                    answer: 1,
                    exp: 'range(4) gives 0, 1, 2, 3. Filtering even numbers leaves 0 and 2; squaring them gives [0, 4].'
                },
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What is the output of checking the type of (5) in Python?',
                    code: `print(type((5)))`,
                    options: ["<class 'tuple'>", "<class 'int'>", "<class 'list'>", 'SyntaxError'],
                    answer: 1,
                    exp: 'A single-element tuple requires a trailing comma: (5,). Without it, (5) is just an int.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What does multiplying a string by an integer print?',
                    code: `print('hi' * 3)`,
                    options: ['hi3', 'hihihi', 'hi hi hi', 'TypeError'],
                    answer: 1,
                    exp: 'The * operator repeats a string the specified number of times.'
                },
                {
                    type: 'Core Concept',
                    lang: 'python',
                    prompt: 'Which keyword skips the rest of the current loop iteration and jumps to the next one?',
                    code: '',
                    options: ['break', 'pass', 'continue', 'skip'],
                    answer: 2,
                    exp: 'continue skips to the next iteration, while break exits the loop completely.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'python',
                    prompt: 'What is printed when checking dictionary key lookup with .get()?',
                    code: `d = {'a': 1}\nprint(d.get('b', 0))`,
                    options: ['None', 'KeyError', '0', 'False'],
                    answer: 2,
                    exp: 'd.get(key, default) returns the default value (0) when the key is missing instead of raising a KeyError.'
                }
            ],
            dbms: [
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'Which ACID property ensures a transaction is treated as "all or nothing"?',
                    code: '',
                    options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
                    answer: 0,
                    exp: 'Atomicity ensures that either all operations in a transaction succeed together, or none of them are applied.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'sql',
                    prompt: 'Which SQL clause filters rows AFTER aggregation (GROUP BY)?',
                    code: `SELECT dept, COUNT(*)\nFROM emp\nGROUP BY dept\n___ COUNT(*) > 5;`,
                    options: ['WHERE', 'HAVING', 'ORDER BY', 'FILTER'],
                    answer: 1,
                    exp: 'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'A table is in Second Normal Form (2NF) if it is in 1NF and has no:',
                    code: '',
                    options: ['Repeating groups', 'Partial dependencies', 'Transitive dependencies', 'Foreign keys'],
                    answer: 1,
                    exp: '2NF removes partial dependencies (non-prime attributes depending on only part of a composite candidate key).'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'Which SQL command removes all rows from a table quickly without logging individual row deletes?',
                    code: '',
                    options: ['DELETE', 'DROP', 'TRUNCATE', 'REMOVE'],
                    answer: 2,
                    exp: 'TRUNCATE empties the table while keeping its structure intact, typically faster than row-by-row DELETE.'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'Which JOIN returns all rows from the left table and matched rows from the right (NULL if no match)?',
                    code: '',
                    options: ['INNER JOIN', 'LEFT OUTER JOIN', 'RIGHT OUTER JOIN', 'CROSS JOIN'],
                    answer: 1,
                    exp: 'LEFT OUTER JOIN preserves every row from the left table and fills unmatched right-side columns with NULL.'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'Which key uniquely identifies a tuple in a table and CANNOT contain NULL values?',
                    code: '',
                    options: ['Foreign Key', 'Primary Key', 'Unique Key', 'Candidate Key'],
                    answer: 1,
                    exp: 'A Primary Key enforces entity integrity: every value must be unique and NOT NULL.'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'What is the main purpose of creating an Index on a database column?',
                    code: '',
                    options: ['Encrypt data', 'Speed up SELECT queries', 'Prevent duplicate tables', 'Save disk space'],
                    answer: 1,
                    exp: 'Indexes (often B+ trees) speed up search/read operations at the cost of extra storage and slightly slower writes.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'sql',
                    prompt: 'What does COUNT(col) return if a table has 4 rows and 1 of them has NULL in col?',
                    code: `SELECT COUNT(bonus) FROM emp;`,
                    options: ['4', '3', '1', 'NULL'],
                    answer: 1,
                    exp: 'COUNT(column_name) ignores NULL values, whereas COUNT(*) counts all rows including NULLs.'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'Third Normal Form (3NF) removes which type of dependency from a 2NF table?',
                    code: '',
                    options: ['Partial dependency', 'Transitive dependency', 'Multivalued dependency', 'Join dependency'],
                    answer: 1,
                    exp: '3NF removes transitive dependencies where a non-key attribute depends on another non-key attribute.'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'Which SQL command category includes GRANT and REVOKE?',
                    code: '',
                    options: ['DDL', 'DML', 'DCL', 'TCL'],
                    answer: 2,
                    exp: 'Data Control Language (DCL) commands like GRANT and REVOKE manage database access permissions.'
                },
                {
                    type: 'Core Concept',
                    lang: 'sql',
                    prompt: 'Which command saves all changes made in the current transaction permanently?',
                    code: '',
                    options: ['ROLLBACK', 'SAVEPOINT', 'COMMIT', 'CHECKPOINT'],
                    answer: 2,
                    exp: 'COMMIT permanently persists the changes of the current transaction to the database.'
                },
                {
                    type: 'Output Predictor',
                    lang: 'sql',
                    prompt: 'Which operator is used in SQL to match a pattern like names starting with "K"?',
                    code: `SELECT * FROM students\nWHERE name ___ 'K%';`,
                    options: ['EQUALS', 'LIKE', 'MATCH', 'SIMILAR'],
                    answer: 1,
                    exp: 'LIKE uses wildcards such as % (any sequence of characters) and _ (a single character).'
                }
            ],
            os: [
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'Which of the following is NOT one of Coffman’s 4 necessary conditions for Deadlock?',
                    code: '',
                    options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
                    answer: 2,
                    exp: 'Deadlock requires NO Preemption (resources cannot be forcibly taken away), not Preemption.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'Which CPU scheduling algorithm uses a fixed time quantum for each process?',
                    code: '',
                    options: ['FCFS', 'SJF', 'Round Robin', 'Priority'],
                    answer: 2,
                    exp: 'Round Robin cycles through ready processes, giving each one a small time slice (quantum) for fair responsiveness.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'What is "Thrashing" in virtual memory systems?',
                    code: '',
                    options: ['CPU overheating', 'Excessive page swapping instead of executing', 'Corrupted file table', 'Deadlock on disk'],
                    answer: 1,
                    exp: 'Thrashing happens when a system spends more time paging data in and out of disk than executing actual instructions.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'What is the main advantage of Paging over contiguous memory allocation?',
                    code: '',
                    options: ['Eliminates external fragmentation', 'Eliminates internal fragmentation', 'Needs no hardware support', 'Prevents deadlocks'],
                    answer: 0,
                    exp: 'Paging divides memory into fixed-size frames, removing external fragmentation (small internal fragmentation can remain).'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'Which synchronization primitive uses atomic wait() and signal() operations?',
                    code: '',
                    options: ['Pipe', 'Semaphore', 'Socket', 'DMA'],
                    answer: 1,
                    exp: 'Semaphores use integer counters modified atomically via wait (P) and signal (V) to coordinate concurrent processes.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'What is a "Context Switch"?',
                    code: '',
                    options: ['Switching monitors', 'Saving one process’s state and loading another’s', 'Rebooting into safe mode', 'Changing user passwords'],
                    answer: 1,
                    exp: 'During a context switch, the OS saves the current process PCB (registers, PC) and restores the next process’s PCB.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'Which page replacement algorithm suffers from Belady’s Anomaly?',
                    code: '',
                    options: ['LRU', 'Optimal', 'FIFO', 'LFU'],
                    answer: 2,
                    exp: 'With FIFO, increasing the number of page frames can paradoxically increase the number of page faults (Belady’s Anomaly).'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'Which part of a process is shared among all threads of that same process?',
                    code: '',
                    options: ['Stack', 'CPU Registers', 'Heap & Code section', 'Program Counter'],
                    answer: 2,
                    exp: 'Threads share code, data, and heap memory, while each thread has its own stack, registers, and program counter.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'Which CPU scheduling algorithm can cause starvation for long processes?',
                    code: '',
                    options: ['Round Robin', 'FCFS', 'Shortest Job First (SJF)', 'None'],
                    answer: 2,
                    exp: 'If short jobs keep arriving, SJF may keep delaying a long process indefinitely.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'What is the purpose of a TLB (Translation Lookaside Buffer)?',
                    code: '',
                    options: ['Store backup files', 'Cache recent page table mappings', 'Schedule CPU threads', 'Prevent deadlocks'],
                    answer: 1,
                    exp: 'The TLB is a fast hardware cache that speeds up virtual-to-physical address translation.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'Banker’s Algorithm is used for:',
                    code: '',
                    options: ['Deadlock detection', 'Deadlock avoidance', 'Page replacement', 'CPU scheduling'],
                    answer: 1,
                    exp: 'Banker’s Algorithm checks whether granting a resource request leaves the system in a safe state to avoid deadlock.'
                },
                {
                    type: 'Core Concept',
                    lang: 'os',
                    prompt: 'What is a "Zombie" process in Unix/Linux?',
                    code: '',
                    options: ['A virus', 'A terminated process whose parent hasn’t read its exit status', 'A process stuck in I/O', 'A background daemon'],
                    answer: 1,
                    exp: 'A zombie process has finished execution but still has an entry in the process table waiting for its parent to call wait().'
                }
            ],
            se: [
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'In Agile Scrum, what is a short, time-boxed iteration (usually 1–4 weeks) called?',
                    code: '',
                    options: ['Phase', 'Sprint', 'Milestone', 'Waterfall'],
                    answer: 1,
                    exp: 'A Sprint is a fixed-length cycle in Scrum during which a potentially shippable increment of the product is built.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'Which testing method checks internal code logic, branches, and paths?',
                    code: '',
                    options: ['Black-box testing', 'White-box testing', 'Acceptance testing', 'Beta testing'],
                    answer: 1,
                    exp: 'White-box (structural) testing examines internal code structure, whereas black-box testing focuses only on inputs and outputs.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'What is the ideal software design goal regarding Cohesion and Coupling?',
                    code: '',
                    options: ['Low cohesion, high coupling', 'High cohesion, low coupling', 'High cohesion, high coupling', 'Low cohesion, low coupling'],
                    answer: 1,
                    exp: 'High cohesion means each module has one clear responsibility; low coupling means modules have minimal dependencies on each other.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'Which SDLC model explicitly centers around iterative risk analysis in every loop?',
                    code: '',
                    options: ['Waterfall Model', 'Spiral Model', 'V-Model', 'Big Bang Model'],
                    answer: 1,
                    exp: 'Boehm’s Spiral Model combines iterative development with systematic risk analysis in every cycle.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'Which UML diagram best represents the chronological message flow between objects?',
                    code: '',
                    options: ['Class Diagram', 'Use Case Diagram', 'Sequence Diagram', 'Deployment Diagram'],
                    answer: 2,
                    exp: 'A Sequence Diagram shows object interactions arranged in time order using lifelines and messages.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'What is Regression Testing?',
                    code: '',
                    options: ['Testing old browsers', 'Re-running tests after changes to ensure nothing broke', 'Testing database backups', 'Manual UI review'],
                    answer: 1,
                    exp: 'Regression testing verifies that recent code changes or bug fixes have not broken existing working features.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'What does an SRS document stand for in Software Engineering?',
                    code: '',
                    options: ['System Runtime Script', 'Software Requirements Specification', 'Structured Review Summary', 'Source Repository System'],
                    answer: 1,
                    exp: 'The Software Requirements Specification (SRS) formally describes functional and non-functional requirements.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'Which level of testing verifies that individual modules work together properly?',
                    code: '',
                    options: ['Unit Testing', 'Integration Testing', 'Smoke Testing', 'Usability Testing'],
                    answer: 1,
                    exp: 'Integration testing checks interfaces and data flow between combined modules or services.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'Which Agile ceremony is typically a short 15-minute daily sync?',
                    code: '',
                    options: ['Sprint Review', 'Sprint Retrospective', 'Daily Stand-up (Scrum)', 'Backlog Grooming'],
                    answer: 2,
                    exp: 'The Daily Stand-up keeps the team aligned on progress, plans, and blockers in ~15 minutes.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'Which SDLC model works best when requirements are very clear and unlikely to change?',
                    code: '',
                    options: ['Agile', 'Spiral', 'Waterfall', 'RAD'],
                    answer: 2,
                    exp: 'The Waterfall model is sequential and suited to projects with stable, well-defined requirements upfront.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'What is Cyclomatic Complexity used to measure?',
                    code: '',
                    options: ['Memory usage', 'Number of independent paths in a program', 'Database query speed', 'UI responsiveness'],
                    answer: 1,
                    exp: 'Cyclomatic Complexity (by McCabe) counts linearly independent paths through a program\'s control flow graph to guide testing.'
                },
                {
                    type: 'Core Concept',
                    lang: 'se',
                    prompt: 'Who is responsible for prioritizing the Product Backlog in Scrum?',
                    code: '',
                    options: ['Scrum Master', 'Product Owner', 'QA Engineer', 'DevOps Lead'],
                    answer: 1,
                    exp: 'The Product Owner maximizes product value by managing and prioritizing the Product Backlog.'
                }
            ],
            dsa: [
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'What is the worst-case time complexity of Binary Search on a sorted array of n elements?',
            code: '',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            answer: 1,
            exp: 'Binary Search halves the search space on each comparison, giving O(log n) worst-case time.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which data structure follows the LIFO (Last In, First Out) principle?',
            code: '',
            options: ['Queue', 'Stack', 'Linked List', 'Min-Heap'],
            answer: 1,
            exp: 'A Stack pushes and pops elements from the same end (top), making the last item added the first one removed.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which traversal of a Binary Search Tree (BST) visits nodes in sorted ascending order?',
            code: '',
            options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
            answer: 1,
            exp: 'Inorder traversal (Left → Root → Right) yields the keys of a BST in non-decreasing sorted order.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which data structure is typically used to implement Breadth-First Search (BFS) in a graph?',
            code: '',
            options: ['Stack', 'Queue', 'Priority Queue', 'Hash Map'],
            answer: 1,
            exp: 'BFS explores neighbors level by level using a FIFO Queue.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'What is the average-case time complexity of Quick Sort?',
            code: '',
            options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
            answer: 1,
            exp: 'Quick Sort averages O(n log n) with good pivot selection; its worst case is O(n²).'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which algorithm finds the shortest path from a single source in a graph with non-negative edge weights?',
            code: '',
            options: ['Kruskal’s Algorithm', 'Dijkstra’s Algorithm', 'Prim’s Algorithm', 'DFS'],
            answer: 1,
            exp: 'Dijkstra’s Algorithm greedily selects the closest unvisited vertex when all edge weights are non-negative.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'What is the time complexity of accessing an element by index in a standard array?',
            code: '',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
            answer: 0,
            exp: 'Arrays store elements in contiguous memory, so the address is calculated directly in constant O(1) time.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which sorting algorithm is guaranteed to be O(n log n) even in the worst case?',
            code: '',
            options: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Insertion Sort'],
            answer: 2,
            exp: 'Merge Sort always splits the array in half and merges linearly, guaranteeing O(n log n) in best, average, and worst cases.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which collision resolution technique stores multiple keys at the same hash bucket using a linked list?',
            code: '',
            options: ['Linear Probing', 'Separate Chaining', 'Quadratic Probing', 'Double Hashing'],
            answer: 1,
            exp: 'Separate chaining links colliding elements together in a list at that bucket index.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which algorithm is commonly used to find a Minimum Spanning Tree (MST) by sorting edges by weight?',
            code: '',
            options: ['Dijkstra’s Algorithm', 'Kruskal’s Algorithm', 'Bellman-Ford', 'Floyd-Warshall'],
            answer: 1,
            exp: 'Kruskal’s Algorithm sorts all edges in ascending order and adds them if they do not form a cycle (using Union-Find).'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'What is the maximum number of nodes at level L (root is level 0) of a binary tree?',
            code: '',
            options: ['2L', '2^L', 'L²', '2^(L+1)'],
            answer: 1,
            exp: 'Each level can double the previous level’s nodes, so level L holds at most 2^L nodes.'
        },
        {
            type: 'Core Concept',
            lang: 'dsa',
            prompt: 'Which data structure is best suited for checking balanced parentheses in an expression?',
            code: '',
            options: ['Queue', 'Stack', 'Binary Tree', 'Graph'],
            answer: 1,
            exp: 'Opening brackets are pushed onto a Stack and popped when matching closing brackets appear.'
        }
    ],
    cn: [
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'How many layers are in the OSI reference model?',
            code: '',
            options: ['4', '5', '6', '7'],
            answer: 3,
            exp: 'The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'Which protocol is responsible for translating domain names (like google.com) into IP addresses?',
            code: '',
            options: ['DHCP', 'DNS', 'ARP', 'FTP'],
            answer: 1,
            exp: 'DNS (Domain Name System) maps human-readable domain names to IP addresses.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'Which Transport Layer protocol is connectionless and faster, with no guaranteed delivery?',
            code: '',
            options: ['TCP', 'UDP', 'HTTP', 'SMTP'],
            answer: 1,
            exp: 'UDP (User Datagram Protocol) skips handshakes and retransmissions, making it fast for streaming and gaming.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'What is the default port number for HTTPS?',
            code: '',
            options: ['22', '80', '443', '8080'],
            answer: 2,
            exp: 'HTTP uses port 80, while encrypted HTTPS uses port 443.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'At which OSI layer does a Router primarily operate?',
            code: '',
            options: ['Physical Layer', 'Data Link Layer', 'Network Layer', 'Transport Layer'],
            answer: 2,
            exp: 'Routers forward packets across different networks using IP addresses at the Network Layer (Layer 3).'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'Which protocol resolves an IP address to a MAC (hardware) address on a local network?',
            code: '',
            options: ['DNS', 'ARP', 'ICMP', 'DHCP'],
            answer: 1,
            exp: 'ARP (Address Resolution Protocol) discovers the MAC address corresponding to a known IPv4 address.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'What is the length of an IPv4 address?',
            code: '',
            options: ['16 bits', '32 bits', '64 bits', '128 bits'],
            answer: 1,
            exp: 'IPv4 addresses are 32 bits (4 bytes), written as four octets; IPv6 addresses are 128 bits.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'Which sequence represents the TCP 3-way handshake?',
            code: '',
            options: ['ACK → SYN → FIN', 'SYN → SYN-ACK → ACK', 'REQ → RES → ACK', 'GET → OK → CLOSE'],
            answer: 1,
            exp: 'A TCP connection is established via SYN from client, SYN-ACK from server, and final ACK from client.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'Which protocol is used by the "ping" command to check host reachability?',
            code: '',
            options: ['TCP', 'ICMP', 'SNMP', 'POP3'],
            answer: 1,
            exp: 'ping sends ICMP Echo Request messages and waits for Echo Reply packets.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'Which protocol automatically assigns IP addresses to devices joining a network?',
            code: '',
            options: ['DNS', 'DHCP', 'SSH', 'IMAP'],
            answer: 1,
            exp: 'DHCP (Dynamic Host Configuration Protocol) leases IP addresses, subnet masks, and gateway info automatically.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'What HTTP status code means "Not Found"?',
            code: '',
            options: ['200', '301', '404', '500'],
            answer: 2,
            exp: '404 Not Found indicates the server could not find the requested resource.'
        },
        {
            type: 'Core Concept',
            lang: 'cn',
            prompt: 'Which device operates primarily at Layer 2 (Data Link) and forwards frames using MAC addresses?',
            code: '',
            options: ['Hub', 'Switch', 'Router', 'Repeater'],
            answer: 1,
            exp: 'A Switch learns MAC addresses and forwards Ethernet frames only to the target port.'
        }
    ]
        };
        const EXTRA_BANK = {
            c: [
                { type: 'Output Predictor', lang: 'c', prompt: 'What is printed by this snippet?', code: `int a = 10, b = 3;\nprintf("%d", a % b);`, options: ['3', '1', '0', '3.33'], answer: 1, exp: 'The modulo operator (%) returns the remainder of 10 divided by 3, which is 1.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which format specifier is used to print a double in printf()?', code: '', options: ['%d', '%c', '%lf', '%s'], answer: 2, exp: '%lf is used for double (especially in scanf; printf also accepts %f or %lf).' },
                { type: 'Output Predictor', lang: 'c', prompt: 'What will this switch snippet print?', code: `int x = 2;\nswitch(x) {\n  case 1: printf("A"); break;\n  case 2: printf("B");\n  case 3: printf("C"); break;\n}`, options: ['B', 'BC', 'ABC', 'C'], answer: 1, exp: 'Without a break after case 2, execution falls through into case 3, printing BC.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which keyword is used to exit a loop immediately?', code: '', options: ['continue', 'break', 'exit', 'return'], answer: 1, exp: 'break terminates the innermost loop or switch statement immediately.' },
                { type: 'Output Predictor', lang: 'c', prompt: 'What is the output?', code: `for (int i = 0; i < 3; i++);\nprintf("Done");`, options: ['Done printed 3 times', 'Done printed once', 'Infinite loop', 'Compile error'], answer: 1, exp: 'The semicolon ends the empty loop body, so the loop finishes and printf runs once.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which header file declares malloc() and free()?', code: '', options: ['<stdio.h>', '<string.h>', '<stdlib.h>', '<math.h>'], answer: 2, exp: 'Dynamic memory functions malloc, calloc, realloc, and free are declared in <stdlib.h>.' },
                { type: 'Output Predictor', lang: 'c', prompt: 'What does this expression evaluate to?', code: `int a = 5;\nprintf("%d", a == 5 ? 10 : 20);`, options: ['5', '10', '20', '1'], answer: 1, exp: 'The ternary operator returns 10 because the condition (a == 5) is true.' },
                { type: 'Core Concept', lang: 'c', prompt: 'What is the default return type of a function in modern C99/C11?', code: '', options: ['void', 'int', 'No default; must be specified', 'char'], answer: 2, exp: 'C99 and later standards removed implicit int; functions must explicitly specify a return type.' },
                { type: 'Output Predictor', lang: 'c', prompt: 'What is printed?', code: `char c = 'A';\nprintf("%c", c + 2);`, options: ['A', 'B', 'C', '67'], answer: 2, exp: 'ASCII of A is 65; adding 2 gives 67, which prints as C with %c.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which operator gives the memory address of a variable?', code: '', options: ['*', '&', '->', '%'], answer: 1, exp: 'The address-of operator (&) returns the memory address of its operand.' },
                { type: 'Output Predictor', lang: 'c', prompt: 'What is the output of this bitwise AND?', code: `printf("%d", 6 & 3);`, options: ['2', '7', '5', '0'], answer: 0, exp: '6 is 110 in binary and 3 is 011; 110 & 011 = 010, which is 2.' },
                { type: 'Core Concept', lang: 'c', prompt: 'A pointer that points to no valid memory location is called a:', code: '', options: ['Void pointer', 'NULL pointer', 'Function pointer', 'Far pointer'], answer: 1, exp: 'A NULL pointer is explicitly initialized to indicate it does not point to any object.' },
                { type: 'Core Concept', lang: 'c', prompt: 'What is a pointer that still holds the address of freed memory?', code: '', options: ['NULL pointer', 'Dangling pointer', 'Wild pointer', 'Generic pointer'], answer: 1, exp: 'After free(p), p becomes a dangling pointer unless reassigned to NULL.' },
                { type: 'Output Predictor', lang: 'c', prompt: 'What is the output?', code: `int arr[3] = {5};\nprintf("%d %d", arr[0], arr[2]);`, options: ['5 garbage', '5 0', '5 5', '0 0'], answer: 1, exp: 'Partially initialized arrays zero-initialize all remaining elements.' },
                { type: 'Core Concept', lang: 'c', prompt: 'How do union members differ from struct members?', code: '', options: ['Unions cannot hold ints', 'All union members share the same memory location', 'Unions are slower', 'Structs cannot contain pointers'], answer: 1, exp: 'In a union, all members overlap in the same memory block, sized to the largest member.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which directive is handled by the C preprocessor before compilation?', code: '', options: ['#include', 'printf()', 'malloc()', 'sizeof()'], answer: 0, exp: 'Lines starting with #, like #include and #define, are processed by the preprocessor.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which file mode opens a file for reading and fails if it does not exist?', code: '', options: ['"w"', '"a"', '"r"', '"w+"'], answer: 2, exp: '"r" opens an existing file for reading and returns NULL if it is missing.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which function compares two strings lexicographically in <string.h>?', code: '', options: ['strcpy()', 'strlen()', 'strcmp()', 'strcat()'], answer: 2, exp: 'strcmp() returns 0 if both strings are equal, negative if first < second, positive otherwise.' },
                { type: 'Output Predictor', lang: 'c', prompt: 'What is printed by this recursion base trace?', code: `int f(int n){ return n<=1 ? 1 : n * f(n-1); }\nprintf("%d", f(4));`, options: ['10', '16', '24', '12'], answer: 2, exp: 'f(4) computes factorial: 4 * 3 * 2 * 1 = 24.' },
                { type: 'Core Concept', lang: 'c', prompt: 'Which keyword creates an alias for an existing data type?', code: '', options: ['define', 'typedef', 'alias', 'struct'], answer: 1, exp: 'typedef lets you give a custom name to an existing type, e.g., typedef unsigned int uint;.' },
                { type: 'Spot the Bug', lang: 'c', prompt: 'What is wrong with this scanf call?', code: `int age;\nscanf("%d", age);`, options: ['Missing semicolon', 'Missing & before age', 'Wrong format specifier', 'age must be float'], answer: 1, exp: 'scanf needs the address of the variable (&age) so it can store the input value.' },
                { type: 'Core Concept', lang: 'c', prompt: 'What does fseek(fp, 0, SEEK_SET) do?', code: '', options: ['Closes the file', 'Moves file pointer to the beginning', 'Deletes file contents', 'Moves to end of file'], answer: 1, exp: 'SEEK_SET sets the file position indicator relative to the start of the file.' }
            ],
            java: [
                { type: 'Core Concept', lang: 'java', prompt: 'Which component executes compiled Java bytecode?', code: '', options: ['JDK', 'JVM', 'javac', 'JAR'], answer: 1, exp: 'The Java Virtual Machine (JVM) loads and executes .class bytecode files.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What is the size of an int in Java on all platforms?', code: '', options: ['2 bytes', '4 bytes', '8 bytes', 'Platform-dependent'], answer: 1, exp: 'Java guarantees fixed primitive sizes: int is always 32 bits (4 bytes).' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which access modifier makes a member visible only within the same class?', code: '', options: ['public', 'protected', 'private', 'default'], answer: 2, exp: 'private restricts visibility strictly to the declaring class.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which keyword is used to call a parent class method from a subclass?', code: '', options: ['this', 'super', 'parent', 'base'], answer: 1, exp: 'super.methodName() invokes the overridden method defined in the parent class.' },
                { type: 'Output Predictor', lang: 'java', prompt: 'What will be printed?', code: `String s = "Java";\ns.concat(" 21");\nSystem.out.println(s);`, options: ['Java 21', 'Java', '21', 'Compile error'], answer: 1, exp: 'Strings are immutable in Java. s.concat(" 21") returns a new String that is ignored.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which class is mutable and preferred for single-threaded string building?', code: '', options: ['String', 'StringBuilder', 'CharSequence', 'Object'], answer: 1, exp: 'StringBuilder modifies characters in place and is faster than synchronized StringBuffer.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What is the parent class of all classes in Java?', code: '', options: ['System', 'Class', 'Object', 'Main'], answer: 2, exp: 'java.lang.Object is the root of the Java class hierarchy.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Can a Java class extend multiple classes directly?', code: '', options: ['Yes', 'No, only single class inheritance', 'Only abstract classes', 'Only in Java 8+'], answer: 1, exp: 'Java avoids the diamond problem by allowing a class to extend one class, though it can implement multiple interfaces.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which keyword is used to explicitly throw an exception inside a method?', code: '', options: ['throws', 'throw', 'catch', 'error'], answer: 1, exp: 'throw raises an exception instance; throws declares exceptions in a method signature.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which interface is implemented to store key-value pairs?', code: '', options: ['List', 'Set', 'Map', 'Queue'], answer: 2, exp: 'Map (like HashMap) stores unique keys mapped to values.' },
                { type: 'Output Predictor', lang: 'java', prompt: 'What is the output?', code: `int x = 5;\nSystem.out.println(x > 3 && x < 5);`, options: ['true', 'false', '5', 'Compile error'], answer: 1, exp: 'x > 3 is true, but x < 5 is false, so && evaluates to false.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What makes a method static in Java?', code: '', options: ['It belongs to the class, not an instance', 'It cannot take parameters', 'It runs in a separate thread', 'It cannot return values'], answer: 0, exp: 'Static methods can be called via ClassName.method() without creating an object.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which loop is best for iterating over every element of an array without an index?', code: '', options: ['while', 'do-while', 'enhanced for-each loop', 'switch'], answer: 2, exp: 'The for-each syntax (for (int x : arr)) cleanly visits every element.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What is autoboxing in Java?', code: '', options: ['Automatic garbage collection', 'Converting a primitive to its wrapper class automatically', 'Packaging JAR files', 'Allocating arrays'], answer: 1, exp: 'Autoboxing automatically converts e.g. int to Integer when needed.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which package is automatically imported in every Java file?', code: '', options: ['java.util', 'java.io', 'java.lang', 'java.net'], answer: 2, exp: 'java.lang (containing String, System, Math, Object) is imported implicitly.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What is an abstract class?', code: '', options: ['A class that cannot be instantiated directly', 'A class with only static methods', 'A class with no fields', 'A final class'], answer: 0, exp: 'Abstract classes cannot be instantiated with new and are meant to be subclassed.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which collection preserves insertion order and allows duplicates?', code: '', options: ['HashSet', 'TreeSet', 'ArrayList', 'HashMap'], answer: 2, exp: 'ArrayList is an ordered List that permits duplicate elements.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What does the Garbage Collector (GC) do in Java?', code: '', options: ['Compiles code', 'Reclaims memory of unreachable objects', 'Handles SQL queries', 'Fixes syntax errors'], answer: 1, exp: 'GC automatically frees heap memory occupied by objects no longer referenced.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which keyword checks if an object is of a specific class or interface type?', code: '', options: ['typeof', 'instanceof', 'is', 'classof'], answer: 1, exp: 'obj instanceof ClassName returns a boolean indicating type compatibility.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What is a Checked Exception?', code: '', options: ['Checked at compile time', 'Occurs only at runtime', 'Ignored by JVM', 'A hardware fault'], answer: 0, exp: 'Checked exceptions (like IOException) must be handled with try-catch or declared with throws.' },
                { type: 'Core Concept', lang: 'java', prompt: 'Which keyword refers to the current object instance?', code: '', options: ['self', 'this', 'me', 'current'], answer: 1, exp: 'this refers to the current object whose method or constructor is executing.' },
                { type: 'Core Concept', lang: 'java', prompt: 'What does final mean on a local variable?', code: '', options: ['It is shared by all objects', 'Its value cannot be reassigned once initialized', 'It is stored on the heap', 'It is null by default'], answer: 1, exp: 'A final variable can only be assigned once.' }
            ],
            python: [
                { type: 'Output Predictor', lang: 'python', prompt: 'What is printed?', code: `print(2 ** 3)`, options: ['6', '8', '9', '5'], answer: 1, exp: '** is the exponentiation operator: 2 to the power of 3 is 8.' },
                { type: 'Core Concept', lang: 'python', prompt: 'Which function returns the number of items in a list or string?', code: '', options: ['size()', 'count()', 'len()', 'length()'], answer: 2, exp: 'len() returns the length (number of elements/characters) of a sequence or collection.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What does this print?', code: `x = [10, 20, 30]\nprint(x[-1])`, options: ['10', '20', '30', 'IndexError'], answer: 2, exp: 'Negative index -1 accesses the last element of the list.' },
                { type: 'Core Concept', lang: 'python', prompt: 'How do you start a single-line comment in Python?', code: '', options: ['//', '/*', '#', '--'], answer: 2, exp: 'Comments in Python begin with the # symbol.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What is the output?', code: `print(bool([]), bool([0]))`, options: ['False False', 'False True', 'True True', 'True False'], answer: 1, exp: 'An empty list is falsy; any non-empty list (even [0]) is truthy.' },
                { type: 'Core Concept', lang: 'python', prompt: 'Which method adds a single item to the end of a list?', code: '', options: ['add()', 'push()', 'append()', 'insert()'], answer: 2, exp: 'list.append(item) adds item to the end of the list in place.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What does range(1, 5) generate?', code: `print(list(range(1, 5)))`, options: ['[1, 2, 3, 4, 5]', '[1, 2, 3, 4]', '[0, 1, 2, 3, 4]', '[2, 3, 4, 5]'], answer: 1, exp: 'range(start, stop) includes start (1) and excludes stop (5).' },
                { type: 'Core Concept', lang: 'python', prompt: 'Which keyword is used to handle exceptions in Python?', code: '', options: ['catch', 'except', 'handle', 'trap'], answer: 1, exp: 'Python uses try ... except blocks to catch and handle exceptions.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What is printed?', code: `print("abc".upper())`, options: ['abc', 'Abc', 'ABC', 'Error'], answer: 2, exp: '.upper() returns a new string with all letters converted to uppercase.' },
                { type: 'Core Concept', lang: 'python', prompt: 'Which keyword creates an anonymous one-line function?', code: '', options: ['def', 'lambda', 'func', 'arrow'], answer: 1, exp: 'lambda args: expression defines a small anonymous function.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What is the output?', code: `d = {'a': 1, 'b': 2}\nprint(list(d.keys()))`, options: ["[1, 2]", "['a', 'b']", "[('a',1), ('b',2)]", 'Error'], answer: 1, exp: 'd.keys() returns a view of all keys in the dictionary.' },
                { type: 'Core Concept', lang: 'python', prompt: 'What does the pass statement do?', code: '', options: ['Exits the loop', 'Skips to next iteration', 'Acts as a do-nothing placeholder', 'Raises an error'], answer: 2, exp: 'pass is a null operation used where a statement is syntactically required.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What is printed?', code: `print("a,b,c".split(","))`, options: ["('a', 'b', 'c')", "['a', 'b', 'c']", 'abc', 'Error'], answer: 1, exp: 'split(",") breaks a string into a list of substrings using the comma delimiter.' },
                { type: 'Core Concept', lang: 'python', prompt: 'Which operator checks if an element exists inside a list or string?', code: '', options: ['has', 'exists', 'in', 'contains'], answer: 2, exp: 'The membership operator in returns True if the element is present.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What is the output?', code: `a, b = 1, 2\na, b = b, a\nprint(a, b)`, options: ['1 2', '2 1', '1 1', '2 2'], answer: 1, exp: 'Tuple unpacking swaps the values of a and b in a single line.' },
                { type: 'Core Concept', lang: 'python', prompt: 'Which statement safely opens and auto-closes a file?', code: '', options: ['open ... close', 'with open(...) as f:', 'try open:', 'using open:'], answer: 1, exp: 'The with context manager guarantees the file is closed even if an error occurs.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What does print(10 / 2) output in Python 3?', code: `print(10 / 2)`, options: ['5', '5.0', '2', 'Error'], answer: 1, exp: 'Single slash (/) in Python 3 always performs true (float) division.' },
                { type: 'Core Concept', lang: 'python', prompt: 'What creates an empty dictionary?', code: '', options: ['[]', '()', '{}', 'set()'], answer: 2, exp: '{} creates an empty dict; use set() for an empty set.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What is printed?', code: `nums = [3, 1, 2]\nnums.sort()\nprint(nums)`, options: ['[3, 1, 2]', '[1, 2, 3]', 'None', '[3, 2, 1]'], answer: 1, exp: 'nums.sort() sorts the list in place in ascending order.' },
                { type: 'Core Concept', lang: 'python', prompt: 'What does list.pop() do with no arguments?', code: '', options: ['Removes the first item', 'Removes and returns the last item', 'Clears the list', 'Sorts the list'], answer: 1, exp: 'pop() removes and returns the last element by default.' },
                { type: 'Output Predictor', lang: 'python', prompt: 'What is printed?', code: `print(max([4, 9, 2, 7]))`, options: ['2', '4', '7', '9'], answer: 3, exp: 'max() returns the largest element in the iterable.' },
                { type: 'Core Concept', lang: 'python', prompt: 'Which built-in function returns pairs of (index, value) while looping?', code: '', options: ['zip()', 'enumerate()', 'map()', 'range()'], answer: 1, exp: 'enumerate(iterable) yields (index, element) tuples during iteration.' }
            ],
            dbms: [
                { type: 'Core Concept', lang: 'sql', prompt: 'What does DDL stand for in SQL?', code: '', options: ['Data Definition Language', 'Data Display Language', 'Dynamic Data Logic', 'Database Delete Layer'], answer: 0, exp: 'DDL includes CREATE, ALTER, and DROP commands that define schema structure.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which SQL command adds a new row to a table?', code: '', options: ['ADD', 'INSERT INTO', 'UPDATE', 'APPEND'], answer: 1, exp: 'INSERT INTO table_name VALUES (...) adds new records.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which SQL command modifies existing rows in a table?', code: '', options: ['ALTER', 'MODIFY', 'UPDATE', 'CHANGE'], answer: 2, exp: 'UPDATE modifies data inside rows; ALTER modifies table structure.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which keyword removes duplicate rows from a SELECT result?', code: '', options: ['UNIQUE', 'DISTINCT', 'SINGLE', 'FILTER'], answer: 1, exp: 'SELECT DISTINCT col returns only unique values.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What does a Foreign Key enforce?', code: '', options: ['Entity integrity', 'Referential integrity', 'Domain encryption', 'Normalization'], answer: 1, exp: 'A Foreign Key ensures values match a valid Primary Key in the referenced table.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which clause sorts query results?', code: '', options: ['SORT BY', 'ORDER BY', 'GROUP BY', 'ARRANGE BY'], answer: 1, exp: 'ORDER BY sorts rows ascending (ASC, default) or descending (DESC).' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What is First Normal Form (1NF) focused on?', code: '', options: ['No transitive dependency', 'Atomic (indivisible) values in every cell', 'No foreign keys', 'Indexing'], answer: 1, exp: '1NF eliminates repeating groups and requires atomic column values.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which command undoes uncommitted changes in a transaction?', code: '', options: ['COMMIT', 'ROLLBACK', 'TRUNCATE', 'DROP'], answer: 1, exp: 'ROLLBACK reverts changes made since the last COMMIT.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What is a View in SQL?', code: '', options: ['A physical backup table', 'A virtual table based on a saved SELECT query', 'A primary key index', 'A log file'], answer: 1, exp: 'A View presents data dynamically from one or more underlying tables.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which aggregate function returns the average of a numeric column?', code: '', options: ['MEAN()', 'AVG()', 'MEDIAN()', 'SUM()'], answer: 1, exp: 'AVG(col) calculates the arithmetic mean of non-NULL values.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which JOIN returns rows only when there is a match in both tables?', code: '', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], answer: 0, exp: 'INNER JOIN keeps only matching pairs from both tables.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What is a Candidate Key?', code: '', options: ['Any foreign key', 'A minimal superkey that can uniquely identify a row', 'A duplicate key', 'An optional index'], answer: 1, exp: 'A table can have multiple candidate keys; one is chosen as the Primary Key.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which SQL operator checks if a value falls within a range (inclusive)?', code: '', options: ['RANGE', 'BETWEEN', 'IN', 'LIMIT'], answer: 1, exp: 'BETWEEN a AND b checks a <= val <= b.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which operator tests for missing (NULL) values in SQL?', code: '', options: ['= NULL', '== NULL', 'IS NULL', 'EQUALS NULL'], answer: 2, exp: 'Use IS NULL or IS NOT NULL because standard = cannot compare NULL.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What does BCNF stand for?', code: '', options: ['Basic Codd Normal Form', 'Boyce-Codd Normal Form', 'Binary Column Normal Form', 'Base Constraint Normal Form'], answer: 1, exp: 'BCNF is a stricter version of 3NF where every determinant must be a candidate key.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which command deletes both all rows and the table definition itself?', code: '', options: ['DELETE', 'TRUNCATE', 'DROP TABLE', 'REMOVE'], answer: 2, exp: 'DROP TABLE permanently removes the table structure and data.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What is a Trigger in a DBMS?', code: '', options: ['A manual backup', 'Stored code that auto-runs on INSERT/UPDATE/DELETE', 'A UI button', 'A query cache'], answer: 1, exp: 'Triggers execute automatically in response to specific table events.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'In ER diagrams, what does a diamond shape typically represent?', code: '', options: ['Entity', 'Attribute', 'Relationship', 'Primary Key'], answer: 2, exp: 'Rectangles represent entities, ovals attributes, and diamonds relationships.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What does ACID’s "D" (Durability) mean?', code: '', options: ['Fast queries', 'Committed changes survive system crashes', 'No duplicate keys', 'Read-only access'], answer: 1, exp: 'Once committed, transaction results remain permanently stored even after a crash.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which clause combines rows from two SELECT queries and removes duplicates?', code: '', options: ['UNION', 'UNION ALL', 'JOIN', 'MERGE'], answer: 0, exp: 'UNION removes duplicates; UNION ALL keeps all rows including duplicates.' },
                { type: 'Core Concept', lang: 'sql', prompt: 'Which constraint ensures a column cannot have duplicate values?', code: '', options: ['CHECK', 'UNIQUE', 'DEFAULT', 'NOT NULL'], answer: 1, exp: 'UNIQUE prevents duplicate values in a column (though NULLs may be allowed depending on the DBMS).' },
                { type: 'Core Concept', lang: 'sql', prompt: 'What is a Dirty Read in transaction processing?', code: '', options: ['Reading corrupted disk sectors', 'Reading uncommitted data modified by another transaction', 'Reading NULL values', 'Reading an unindexed table'], answer: 1, exp: 'A dirty read occurs when a transaction reads data that another transaction has not yet committed (and might roll back).' }
            ],
            os: [
                { type: 'Core Concept', lang: 'os', prompt: 'What is the core component of an operating system that always runs in memory?', code: '', options: ['Shell', 'Kernel', 'Compiler', 'Browser'], answer: 1, exp: 'The kernel manages CPU, memory, devices, and system calls directly.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is a Process Control Block (PCB)?', code: '', options: ['A CPU chip', 'A data structure storing process metadata and state', 'A RAM stick', 'A disk partition'], answer: 1, exp: 'The PCB tracks PID, state, program counter, registers, and memory info for a process.' },
                { type: 'Core Concept', lang: 'os', prompt: 'Which scheduling algorithm is non-preemptive and executes in arrival order?', code: '', options: ['Round Robin', 'FCFS', 'SRTF', 'Multilevel Feedback'], answer: 1, exp: 'First-Come, First-Served (FCFS) runs processes strictly in the order they arrive.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What happens on a Page Fault?', code: '', options: ['The CPU shuts down', 'The OS loads the missing page from disk into RAM', 'RAM is wiped', 'A file is deleted'], answer: 1, exp: 'A page fault traps to the OS so it can fetch the needed page from secondary storage.' },
                { type: 'Core Concept', lang: 'os', prompt: 'Which memory is fastest but smallest in the memory hierarchy?', code: '', options: ['RAM', 'SSD', 'CPU Registers', 'L3 Cache'], answer: 2, exp: 'CPU registers sit inside the processor and offer the lowest access latency.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is Internal Fragmentation?', code: '', options: ['Free holes between allocated blocks', 'Wasted unused space inside an allocated fixed block', 'A broken hard drive', 'Slow internet'], answer: 1, exp: 'When a process gets a slightly larger fixed block than it needs, the leftover inside is internal fragmentation.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is a Race Condition?', code: '', options: ['Fast CPU booting', 'Outcome depends on unpredictable timing of concurrent access', 'Deadlock on printers', 'High fan speed'], answer: 1, exp: 'Race conditions occur when multiple threads/processes modify shared data without proper synchronization.' },
                { type: 'Core Concept', lang: 'os', prompt: 'Which tool is used to run user commands in Unix/Linux?', code: '', options: ['Kernel', 'Shell', 'BIOS', 'Swap'], answer: 1, exp: 'The shell (e.g., bash) interprets commands and invokes system calls.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is the Critical Section problem about?', code: '', options: ['Disk formatting', 'Ensuring only one process accesses shared data at a time', 'Power saving', 'GUI rendering'], answer: 1, exp: 'A critical section must enforce mutual exclusion, progress, and bounded waiting.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is Spooling?', code: '', options: ['Queueing jobs in a buffer (e.g., for a printer)', 'Encrypting files', 'Defragmenting RAM', 'Running VMs'], answer: 0, exp: 'Spooling (Simultaneous Peripheral Operations On-Line) buffers jobs for slower devices like printers.' },
                { type: 'Core Concept', lang: 'os', prompt: 'Which system call creates a new process in Unix/Linux?', code: '', options: ['spawn()', 'fork()', 'new()', 'create()'], answer: 1, exp: 'fork() duplicates the calling process to create a child process.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is a Mutex?', code: '', options: ['A file system', 'A binary locking mechanism for mutual exclusion', 'A type of cache', 'A network port'], answer: 1, exp: 'A mutex (mutual exclusion lock) allows only one thread to own the lock at a time.' },
                { type: 'Core Concept', lang: 'os', prompt: 'Which disk scheduling algorithm moves the arm back and forth like an elevator?', code: '', options: ['FCFS', 'SCAN', 'FIFO', 'LRU'], answer: 1, exp: 'SCAN sweeps from one end of the disk to the other servicing requests along the way.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What does LRU stand for in page replacement?', code: '', options: ['Last Read Unit', 'Least Recently Used', 'Lowest RAM Usage', 'Linear Register Update'], answer: 1, exp: 'LRU evicts the page that has not been accessed for the longest time.' },
                { type: 'Core Concept', lang: 'os', prompt: 'Which state is a process in when waiting for I/O completion?', code: '', options: ['Running', 'Ready', 'Blocked / Waiting', 'Terminated'], answer: 2, exp: 'A process waiting for an event or I/O moves to the Blocked/Waiting state.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is Virtual Memory?', code: '', options: ['Fake RAM virus', 'Using disk space to extend apparent RAM capacity', 'CPU overclocking', 'Cloud backup'], answer: 1, exp: 'Virtual memory lets programs use addresses larger than physical RAM via paging/swapping.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is Starvation in CPU scheduling?', code: '', options: ['CPU is idle', 'A low-priority process waits indefinitely for CPU time', 'Memory is full', 'No keyboard input'], answer: 1, exp: 'Aging is commonly used to prevent starvation by gradually raising the priority of waiting processes.' },
                { type: 'Core Concept', lang: 'os', prompt: 'Which mode has full unrestricted access to hardware instructions?', code: '', options: ['User mode', 'Kernel (Supervisor) mode', 'Safe mode', 'Guest mode'], answer: 1, exp: 'Privileged instructions can only execute in kernel mode to protect system stability.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is the main benefit of Segmentation?', code: '', options: ['Matches the programmer’s logical view of code/stack/data', 'Removes all fragmentation', 'Needs no table', 'Faster than registers'], answer: 0, exp: 'Segmentation divides memory into variable-sized logical units like functions, arrays, and stacks.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is Demand Paging?', code: '', options: ['Loading the whole program at once', 'Loading pages into RAM only when needed', 'Disabling swap space', 'Copying files to USB'], answer: 1, exp: 'Demand paging reduces startup time and RAM usage by loading pages on first reference.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What does Turnaround Time measure?', code: '', options: ['Time spent waiting in ready queue only', 'Total time from submission to completion', 'Time for one CPU burst', 'Disk seek time'], answer: 1, exp: 'Turnaround Time = Completion Time − Arrival Time.' },
                { type: 'Core Concept', lang: 'os', prompt: 'What is an Orphan process?', code: '', options: ['A process whose parent terminated before it', 'A process with no memory', 'A virus', 'A kernel thread'], answer: 0, exp: 'In Unix/Linux, orphan processes are typically adopted by init (PID 1).' }
            ],
            se: [
                { type: 'Core Concept', lang: 'se', prompt: 'What does SDLC stand for?', code: '', options: ['System Data Link Control', 'Software Development Life Cycle', 'Simple Design Logic Code', 'Server Deployment Loop Cycle'], answer: 1, exp: 'SDLC outlines the phases of building software: planning, analysis, design, implementation, testing, deployment, maintenance.' },
                { type: 'Core Concept', lang: 'se', prompt: 'Which phase focuses on fixing bugs and adding enhancements after release?', code: '', options: ['Feasibility', 'Design', 'Maintenance', 'Coding'], answer: 2, exp: 'Software maintenance keeps the system reliable and up to date post-deployment.' },
                { type: 'Core Concept', lang: 'se', prompt: 'Who facilitates Scrum ceremonies and removes team impediments?', code: '', options: ['Product Owner', 'Scrum Master', 'Client', 'Database Admin'], answer: 1, exp: 'The Scrum Master coaches the team on Scrum practices and clears blockers.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is a Functional Requirement?', code: '', options: ['How fast the UI loads', 'A specific behavior or feature the system must perform', 'Color scheme preference', 'Team budget'], answer: 1, exp: 'Functional requirements describe what the system should do (e.g., user login, generate invoice).' },
                { type: 'Core Concept', lang: 'se', prompt: 'Which of these is a Non-Functional Requirement?', code: '', options: ['Send confirmation email', 'System must respond within 200ms', 'Reset password button', 'Export CSV'], answer: 1, exp: 'Performance, security, reliability, and usability are non-functional requirements.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Unit Testing?', code: '', options: ['Testing the whole system end-to-end', 'Testing individual functions/classes in isolation', 'Testing by real end users', 'Checking server uptime'], answer: 1, exp: 'Unit testing verifies the smallest testable parts of an application independently.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Alpha Testing?', code: '', options: ['Internal testing before releasing to external beta users', 'Testing on production servers', 'Automated unit tests', 'Penetration testing'], answer: 0, exp: 'Alpha testing is done internally by the organization before public Beta testing.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Refactoring?', code: '', options: ['Adding brand-new features', 'Improving internal code structure without changing external behavior', 'Deleting old databases', 'Rewriting requirements'], answer: 1, exp: 'Refactoring makes code cleaner and easier to maintain while keeping functionality identical.' },
                { type: 'Core Concept', lang: 'se', prompt: 'Which UML diagram shows actors and the interactions/features they use?', code: '', options: ['Class Diagram', 'Use Case Diagram', 'Activity Diagram', 'Component Diagram'], answer: 1, exp: 'Use Case diagrams capture high-level functional scope from the user perspective.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Continuous Integration (CI)?', code: '', options: ['Manual yearly releases', 'Frequently merging code with automated builds and tests', 'Writing documentation once', 'Buying new servers'], answer: 1, exp: 'CI catches integration bugs early by running automated tests on every commit/PR.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What does Git primarily provide for software teams?', code: '', options: ['Database hosting', 'Distributed version control', 'Cloud antivirus', 'UI prototyping'], answer: 1, exp: 'Git tracks code history, enables branching/merging, and supports collaboration.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Technical Debt?', code: '', options: ['Server electricity bill', 'Future rework cost from quick/dirty shortcuts today', 'Software license fee', 'Cloud storage fee'], answer: 1, exp: 'Skipping clean design or tests speeds up short-term delivery but slows down future changes.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Pair Programming?', code: '', options: ['Two people working on separate projects', 'Two developers working together at one workstation', 'Two QA testers reviewing manuals', 'Two servers running backup'], answer: 1, exp: 'One developer writes code (driver) while the other reviews and guides (navigator).' },
                { type: 'Core Concept', lang: 'se', prompt: 'Which testing checks if a product meets the client’s business needs?', code: '', options: ['Unit Testing', 'Acceptance Testing', 'Boundary Testing', 'Mutation Testing'], answer: 1, exp: 'User Acceptance Testing (UAT) confirms the software is ready for delivery.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is a Prototype in SE?', code: '', options: ['The final released version', 'An early working mock-up used to gather feedback', 'A legal contract', 'A database backup'], answer: 1, exp: 'Prototyping helps clarify unclear requirements with users before full development.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Verification vs. Validation?', code: '', options: ['Same thing', 'Verification: building the product right; Validation: building the right product', 'Validation comes before coding', 'Verification is only manual'], answer: 1, exp: 'Verification checks conformance to specs; validation checks if it meets real user needs.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Smoke Testing?', code: '', options: ['Deep performance testing', 'Quick basic check that a new build doesn’t crash on core flows', 'Security audit', 'Final acceptance'], answer: 1, exp: 'Smoke tests ensure the build is stable enough for more thorough testing.' },
                { type: 'Core Concept', lang: 'se', prompt: 'Which Agile artifact lists all remaining work ordered by priority?', code: '', options: ['Gantt Chart', 'Product Backlog', 'Test Plan', 'SRS Appendix'], answer: 1, exp: 'The Product Backlog is the single prioritized list of features, fixes, and enhancements.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is a Sprint Retrospective used for?', code: '', options: ['Demoing features to customers', 'Reflecting on how the team can improve next sprint', 'Writing user stories', 'Deploying to production'], answer: 1, exp: 'The team discusses what went well, what didn’t, and concrete improvements.' },
                { type: 'Core Concept', lang: 'se', prompt: 'Which metric estimates project effort based on lines of code or function points?', code: '', options: ['COCOMO', 'FIFO', 'LRU', 'ACID'], answer: 0, exp: 'COCOMO (Constructive Cost Model) estimates effort, cost, and schedule from software size.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What is Boundary Value Analysis?', code: '', options: ['Testing only middle values', 'Testing edge values (min, max, just inside/outside limits)', 'Testing UI borders', 'Testing network cables'], answer: 1, exp: 'Bugs frequently hide at input boundaries, making edge testing very effective.' },
                { type: 'Core Concept', lang: 'se', prompt: 'What does MVC stand for in software architecture?', code: '', options: ['Model-View-Controller', 'Module-Version-Code', 'Main-Virtual-Core', 'Memory-Variable-Class'], answer: 0, exp: 'MVC separates data logic (Model), presentation (View), and input handling (Controller).' }
            ]
        };

        Object.keys(EXTRA_BANK).forEach(topic =>
        {
            if (QUESTION_BANK[topic]) QUESTION_BANK[topic].push(...EXTRA_BANK[topic]);
        });
