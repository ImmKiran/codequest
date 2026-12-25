/* =========================================================
   CODEQUEST PRO — PLACEMENT PACK QUESTIONS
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
        },
        {
            q: "What is a 'dangling pointer' in C?",
            options: ["A pointer initialized to NULL", "A pointer pointing to memory that has already been freed", "A pointer that stores an integer", "A constant pointer"],
            answer: 1,
            explanation: "Once memory is freed with free(), any pointer still holding that address becomes a dangling pointer. Setting it to NULL after freeing prevents accidental access."
        },
        {
            q: "What is the difference between malloc() and calloc()?",
            options: ["malloc() initializes memory to 0", "calloc() allocates memory and initializes all bytes to 0; malloc() leaves garbage values", "calloc() cannot allocate arrays", "No difference"],
            answer: 1,
            explanation: "malloc(size) allocates a single uninitialized block, while calloc(n, size) allocates space for n elements and zero-initializes every byte."
        },
        {
            q: "What does the 'volatile' keyword tell the C compiler?",
            options: ["Store the variable in a CPU register", "Make the variable read-only", "Do not optimize accesses to the variable because its value may change unexpectedly", "Preserve its value across function calls"],
            answer: 2,
            explanation: "volatile is commonly used with hardware registers, interrupt service routines, or shared memory so the compiler always reads the latest value from memory."
        },
        {
            q: "What is the output of: printf(\"%zu\", sizeof(\"Hi\"));",
            options: ["2", "3", "4", "8"],
            answer: 1,
            explanation: "String literals in C include a null terminator '\\0', so \"Hi\" consists of 'H', 'i', and '\\0' (3 bytes total)."
        },
        {
            q: "Which of these is true about pass-by-reference in C?",
            options: ["C supports native reference variables like int &x = a", "C simulates pass-by-reference using pointers", "Arrays are always passed by value in C", "Pointers cannot modify caller variables"],
            answer: 1,
            explanation: "C only has pass-by-value natively, so modifying a caller's variable requires passing its memory address via a pointer."
        },
        // --- Append to PRO_QUESTIONS.c (+30 questions) ---
        {
            q: "What is the output of: int x = 10; printf(\"%d\", x = 5);",
            options: ["10", "5", "0", "Compile error"],
            answer: 1,
            explanation: "In C, the assignment operator (=) evaluates to the value assigned, so x = 5 assigns 5 to x and returns 5 to printf()."
        },
        {
            q: "Which header file declares dynamic memory allocation functions like malloc(), calloc(), and free()?",
            options: ["<stdio.h>", "<stdlib.h>", "<string.h>", "<malloc.h>"],
            answer: 1,
            explanation: "<stdlib.h> is the standard C header for malloc(), calloc(), realloc(), and free()."
        },
        {
            q: "What does the expression sizeof(int) * 2 evaluate to if int is 4 bytes?",
            options: ["4", "6", "8", "Compile error"],
            answer: 2,
            explanation: "sizeof(int) evaluates to 4 at compile time, and 4 * 2 equals 8."
        },
        {
            q: "What is a memory leak in C?",
            options: ["Accessing an array out of bounds", "Dynamically allocated memory that is no longer referenced and never freed with free()", "Using an uninitialized pointer", "Overflowing the call stack"],
            answer: 1,
            explanation: "When a program allocates memory on the heap and loses the pointer to it without calling free(), that memory remains occupied until the program exits."
        },
        {
            q: "Which operator has higher precedence in C: postfix increment (a++) or dereference (*p)?",
            options: ["Dereference (*p)", "Postfix increment (a++)", "Same precedence", "Depends on compiler"],
            answer: 1,
            explanation: "Postfix ++ has higher precedence than unary *, so *p++ dereferences p first and then increments the pointer p (not the value)."
        },
        {
            q: "What is the difference between strcmp(a, b) returning 0 and non-zero?",
            options: ["0 means strings are different", "0 means strings are identical; non-zero indicates the ASCII difference at the first mismatch", "0 means string a is shorter", "It returns 1 when strings match"],
            answer: 1,
            explanation: "strcmp() returns 0 when both null-terminated strings contain the exact same characters, negative if a < b, and positive if a > b."
        },
        {
            q: "What happens if you declare a variable as 'const int *p'?",
            options: ["The pointer p cannot be changed to point elsewhere", "The value pointed to by p cannot be modified through p", "Both p and *p are constant", "It causes a syntax error"],
            answer: 1,
            explanation: "const int *p is a pointer to a constant integer: you can reassign p to a different address, but you cannot modify *p."
        },
        {
            q: "What does 'int *const p = &a;' mean in C?",
            options: ["*p cannot be modified", "p is a constant pointer that cannot be reassigned to another address", "Both p and *p are read-only", "p is initialized to NULL"],
            answer: 1,
            explanation: "The const after * applies to the pointer itself: p always points to a, though you can still modify *p."
        },
        {
            q: "Which of the following causes a 'segmentation fault' at runtime?",
            options: ["Declaring an unused variable", "Dereferencing a NULL pointer", "Using a switch without default", "Returning 0 from main()"],
            answer: 1,
            explanation: "Dereferencing a NULL or invalid pointer attempts to access memory the process does not own, triggering a segmentation fault (SIGSEGV)."
        },
        {
            q: "What is the purpose of the 'typedef' keyword in C?",
            options: ["To allocate a new variable type on the heap", "To create an alias name for an existing data type", "To convert an int to a float at runtime", "To declare a global constant"],
            answer: 1,
            explanation: "typedef simplifies complex type declarations (especially structs and function pointers) by giving them a shorter alias."
        },
        {
            q: "Which format specifier is used to print a memory address (pointer) in printf()?",
            options: ["%x", "%d", "%p", "%u"],
            answer: 2,
            explanation: "%p prints a pointer address in implementation-defined hexadecimal format (cast to (void*) for strict portability)."
        },
        {
            q: "What is structure padding in C?",
            options: ["Compressing a struct to save RAM", "Unused bytes inserted by the compiler between struct members to satisfy memory alignment rules", "Initializing all struct members to zero", "Adding comments inside a struct"],
            answer: 1,
            explanation: "Compilers add padding bytes so CPU reads align with word boundaries, making member access faster at the cost of extra memory."
        },
        {
            q: "What does the 'extern' keyword indicate when used with a variable declaration?",
            options: ["The variable is stored in a CPU register", "The variable is defined in another file or later scope and has external linkage", "The variable is read-only", "The variable is local to the block"],
            answer: 1,
            explanation: "extern declares a variable without allocating new storage, telling the linker to resolve it from another translation unit."
        },
        {
            q: "What is the return type of the malloc() function in standard C?",
            options: ["int*", "char*", "void*", "size_t"],
            answer: 2,
            explanation: "malloc() returns a generic void* pointer, which can be assigned to any object pointer type in C."
        },
        {
            q: "What happens when you access array element arr[n] in an array declared as int arr[n]?",
            options: ["Compiler always throws an error", "Array wraps around to arr[0]", "Undefined behavior / buffer overflow (valid indices are 0 to n-1)", "Returns 0 safely"],
            answer: 2,
            explanation: "C does not perform bounds checking on arrays, so accessing arr[n] reads or overwrites adjacent memory."
        },
        {
            q: "What is the output of: printf(\"%d\", 5 / 2);",
            options: ["2.5", "2", "3", "2.0"],
            answer: 1,
            explanation: "Dividing two integers performs integer division in C, truncating the fractional part to yield 2."
        },
        {
            q: "Which bitwise operator is commonly used to check whether an integer n is odd or even?",
            options: ["n | 1", "n & 1", "n ^ 1", "~n"],
            answer: 1,
            explanation: "n & 1 isolates the least significant bit: it evaluates to 1 for odd numbers and 0 for even numbers."
        },
        {
            q: "What is the effect of the 'continue' statement inside a for loop?",
            options: ["Exits the loop completely", "Skips the remaining statements in the current iteration and jumps to the loop update/condition", "Restarts the loop from index 0", "Terminates the program"],
            answer: 1,
            explanation: "Unlike break (which terminates the loop), continue only skips the rest of the current iteration."
        },
        {
            q: "In C, how is a 2D array stored in memory?",
            options: ["Column-major order", "Row-major order", "Linked list of rows", "Random heap blocks"],
            answer: 1,
            explanation: "C stores multidimensional arrays contiguously in row-major order, meaning elements of row 0 come first, then row 1, and so on."
        },
        {
            q: "What does the preprocessor directive #include \"file.h\" do differently from #include <file.h>?",
            options: ["No difference", "Quotes search the current/local project directory first before system directories", "Angle brackets only work for C++", "Quotes ignore macro definitions"],
            answer: 1,
            explanation: "Use double quotes for user-defined headers and angle brackets for standard library/system headers."
        },
        {
            q: "What is the main advantage of inline functions or macros for very small operations?",
            options: ["They reduce source code size", "They avoid function call overhead (stack frame setup/teardown)", "They work only with pointers", "They eliminate compiler errors"],
            answer: 1,
            explanation: "Replacing the call with the body directly removes the jump and stack-frame overhead of a regular function call."
        },
        {
            q: "Which function safely reads a line of text from stdin without causing a buffer overflow?",
            options: ["gets()", "scanf(\"%s\")", "fgets()", "getchar()"],
            answer: 2,
            explanation: "fgets(buf, sizeof(buf), stdin) enforces a maximum read length. gets() was removed in C11 because it caused buffer overflows."
        },
        {
            q: "What does realloc(ptr, new_size) do if it cannot expand the memory block in place?",
            options: ["Returns the old pointer unchanged", "Allocates a new block, copies the old data, frees the old block, and returns the new pointer", "Crashes the program immediately", "Zeroes out the old block"],
            answer: 1,
            explanation: "If resizing in place fails, realloc() moves the block to a new location and preserves the minimum of old and new sizes (returning NULL on total failure)."
        },
        {
            q: "What is a 'wild pointer' in C?",
            options: ["A pointer to a global variable", "An uninitialized pointer containing a random/garbage memory address", "A pointer declared with void*", "A pointer pointing to a struct"],
            answer: 1,
            explanation: "Always initialize pointers to NULL or a valid address to avoid wild pointer dereferences."
        },
        {
            q: "What is the purpose of include guards (#ifndef, #define, #endif) in C header files?",
            options: ["To speed up program execution", "To prevent a header file from being included multiple times in the same compilation unit", "To encrypt the header file", "To hide private functions"],
            answer: 1,
            explanation: "Include guards prevent redefinition errors when the same header is included indirectly through multiple files."
        },
        {
            q: "What does the 'static' keyword do when applied to a global variable or function in C?",
            options: ["Makes it accessible from all files", "Restricts its visibility (internal linkage) to the current source file only", "Stores it on the heap", "Makes it constant"],
            answer: 1,
            explanation: "File-scope static limits linkage to that translation unit, avoiding naming collisions across multiple .c files."
        },
        {
            q: "What is the output of: int a = 3; printf(\"%d\", !a);",
            options: ["3", "-3", "0", "1"],
            answer: 2,
            explanation: "Any non-zero value is treated as true in C; logical NOT (!) converts true (3) to 0."
        },
        {
            q: "Which of the following is the correct signature for main() to accept command-line arguments?",
            options: ["int main(int args, char argv)", "int main(int argc, char *argv[])", "void main(string[] args)", "int main(char argc, int argv[])"],
            answer: 1,
            explanation: "argc holds the argument count and argv is an array of C-string pointers containing each argument (argv[0] is typically the program name)."
        },
        {
            q: "In C, what does a function pointer store?",
            options: ["The return value of a function", "The memory address of the entry point of a function", "The number of arguments in a function", "A copy of the function's local variables"],
            answer: 1,
            explanation: "Function pointers allow callbacks (like qsort comparators) and dynamic dispatch in C."
        },
        {
            q: "Which standard library function is used to move overlapping memory blocks safely?",
            options: ["memcpy()", "memmove()", "strcpy()", "memset()"],
            answer: 1,
            explanation: "memmove() handles overlapping source and destination regions safely, whereas memcpy() results in undefined behavior if regions overlap."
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
        },
        {
            q: "What does Python's GIL (Global Interpreter Lock) prevent?",
            options: ["Running multiple processes on different CPU cores", "Multiple native threads from executing Python bytecode at the exact same time in one process", "Using async/await", "Importing C extensions"],
            answer: 1,
            explanation: "In CPython, the GIL allows only one thread to execute Python bytecode at a time, which is why CPU-bound tasks use multiprocessing instead of threading."
        },
        {
            q: "What is the key difference between a generator and a normal function in Python?",
            options: ["Generators cannot accept arguments", "Generators use 'yield' to produce values lazily one at a time", "Generators store all results in a list first", "Generators are slower for large streams"],
            answer: 1,
            explanation: "A generator pauses its state at each yield statement and resumes on the next request, keeping memory usage very low for large sequences."
        },
        {
            q: "What is the output of: print([i*i for i in range(3)])",
            options: ["[1, 4, 9]", "[0, 1, 4]", "[0, 1, 4, 9]", "Error"],
            answer: 1,
            explanation: "range(3) produces 0, 1, 2. Squaring each gives [0, 1, 4]."
        },
        {
            q: "What is the difference between a list and a tuple in Python?",
            options: ["Lists are immutable; tuples are mutable", "Tuples are immutable; lists are mutable", "Tuples cannot contain duplicate items", "Lists cannot store strings"],
            answer: 1,
            explanation: "Lists can be modified in place (append, pop, assign), while tuples cannot be changed after creation and can be used as dictionary keys if their items are hashable."
        },
        {
            q: "What does *args allow in a Python function definition?",
            options: ["Passing a variable number of positional arguments as a tuple", "Passing a variable number of keyword arguments as a dictionary", "Multiplying arguments automatically", "Making all arguments optional with default 0"],
            answer: 0,
            explanation: "*args collects extra positional arguments into a tuple, while **kwargs collects extra keyword arguments into a dictionary."
        },
        // --- Append to PRO_QUESTIONS.python (+30 questions) ---
        {
            q: "What is the output of: print(type((1,)), type((1)))",
            options: ["<class 'tuple'> <class 'tuple'>", "<class 'tuple'> <class 'int'>", "<class 'int'> <class 'tuple'>", "SyntaxError"],
            answer: 1,
            explanation: "A single-element tuple requires a trailing comma (1,). Without it, (1) is just an integer inside grouping parentheses."
        },
        {
            q: "What is the difference between shallow copy (copy.copy) and deep copy (copy.deepcopy) in Python?",
            options: ["Shallow copy duplicates nested objects too", "Deep copy recursively duplicates nested mutable objects; shallow copy only copies top-level references", "copy.copy works only on strings", "No difference"],
            answer: 1,
            explanation: "With a shallow copy of a list of lists, modifying an inner list affects both copies; deepcopy creates completely independent nested objects."
        },
        {
            q: "What does the 'with' statement (context manager) guarantee when opening a file in Python?",
            options: ["The file opens twice as fast", "The file is automatically closed when exiting the block, even if an exception occurs", "The file is opened in read-only mode", "It prevents syntax errors"],
            answer: 1,
            explanation: "Context managers invoke __enter__() on entry and __exit__() on exit, ensuring proper cleanup of resources like files and locks."
        },
        {
            q: "What is the output of: s = 'Python'; print(s[::-1])",
            options: ["'Python'", "'nohtyP'", "'P'", "IndexError"],
            answer: 1,
            explanation: "A slice step of -1 traverses the string from end to start, reversing it."
        },
        {
            q: "What is the difference between dict.get('k') and dict['k'] when key 'k' is missing?",
            options: ["dict.get('k') raises KeyError", "dict.get('k') returns None (or a specified default) without raising an error; dict['k'] raises KeyError", "dict['k'] returns False", "No difference"],
            answer: 1,
            explanation: "Using .get(key, default) is safer when a key might not exist in the dictionary."
        },
        {
            q: "What is a Python decorator?",
            options: ["A comment at the top of a file", "A callable that takes a function/class and returns a modified or wrapped version of it using @syntax", "A built-in sorting algorithm", "A private class attribute"],
            answer: 1,
            explanation: "Decorators (like @staticmethod, @property, or custom @timer) add reusable behavior around functions without modifying their body."
        },
        {
            q: "What is the difference between @staticmethod and @classmethod in Python?",
            options: ["@staticmethod receives 'self'", "@classmethod receives the class ('cls') as its first argument; @staticmethod receives neither 'self' nor 'cls'", "@classmethod cannot access class variables", "No difference"],
            answer: 1,
            explanation: "Use @classmethod for alternative constructors or class-level operations, and @staticmethod for utility functions grouped inside a class."
        },
        {
            q: "What is the output of: print(0.1 + 0.2 == 0.3)",
            options: ["True", "False", "TypeError", "None"],
            answer: 1,
            explanation: "Binary floating-point representation cannot represent 0.1 and 0.2 exactly, so 0.1 + 0.2 evaluates to 0.30000000000000004."
        },
        {
            q: "What does **kwargs collect inside a Python function definition?",
            options: ["Extra positional arguments as a list", "Extra keyword arguments as a dictionary", "Only integer arguments", "Global variables"],
            answer: 1,
            explanation: "**kwargs packs any unmatched name=value arguments into a dict mapping parameter names to their values."
        },
        {
            q: "What is the output of: x = [1, 2, 3]; y = x[:]; y.append(4); print(x)",
            options: ["[1, 2, 3, 4]", "[1, 2, 3]", "Error", "None"],
            answer: 1,
            explanation: "Slicing x[:] creates a shallow copy of the list, so appending 4 to y does not affect x."
        },
        {
            q: "Which of these is a valid way to merge two dictionaries d1 and d2 in Python 3.9+?",
            options: ["d1 + d2", "d1 | d2", "d1.append(d2)", "d1 && d2"],
            answer: 1,
            explanation: "Python 3.9 introduced the union operator '|' (and '|=' for in-place update) for dictionaries."
        },
        {
            q: "What does the 'pass' statement do in Python?",
            options: ["Exits the current loop", "Skips to the next loop iteration", "Acts as a null/no-op placeholder where syntax requires a statement", "Passes an argument to a function"],
            answer: 2,
            explanation: "pass does nothing at runtime and is commonly used in empty function, class, or exception blocks while drafting code."
        },
        {
            q: "What is the difference between list.sort() and sorted(list) in Python?",
            options: ["sorted() modifies the list in place", "list.sort() sorts in place and returns None; sorted() returns a new sorted list and works on any iterable", "list.sort() only works on strings", "No difference"],
            answer: 1,
            explanation: "A common bug is writing x = my_list.sort(), which sets x to None because .sort() mutates the list directly."
        },
        {
            q: "What is a 'lambda' function in Python?",
            options: ["A multi-line recursive function", "A small anonymous single-expression function defined with the 'lambda' keyword", "A built-in exception class", "A class constructor"],
            answer: 1,
            explanation: "Lambdas (e.g., lambda x: x * 2) are handy for short inline callbacks in map(), filter(), or sorted(key=...)."
        },
        {
            q: "What is the difference between __init__ and __new__ in Python?",
            options: ["__init__ creates the object before memory is allocated", "__new__ allocates and returns the new instance; __init__ initializes that instance's attributes", "__new__ is only called when an object is deleted", "No difference"],
            answer: 1,
            explanation: "__new__ is a static method rarely overridden (except for singletons or immutable subclasses), whereas __init__ sets up attributes."
        },
        {
            q: "What is the output of: print({1, 2, 2, 3, 1})",
            options: ["{1, 2, 2, 3, 1}", "{1, 2, 3}", "[1, 2, 3]", "TypeError"],
            answer: 1,
            explanation: "Python sets store only unique hashable elements, automatically discarding duplicates."
        },
        {
            q: "Why can't a Python list be used as a dictionary key?",
            options: ["Lists are too slow", "Lists are mutable and therefore unhashable", "Lists can only hold numbers", "Keys must be strings only"],
            answer: 1,
            explanation: "Dictionary keys must be hashable (immutable hash value across their lifetime); tuples of immutable items can be used instead."
        },
        {
            q: "What does the 'else' block attached to a Python 'for' loop execute?",
            options: ["Only when the loop body never ran", "Only when the loop finishes normally without hitting a 'break' statement", "Only when a 'break' statement runs", "On every iteration"],
            answer: 1,
            explanation: "for...else is useful for search loops: if break finds the item, else is skipped; otherwise, else handles the 'not found' case."
        },
        {
            q: "What is the difference between 'range' and 'list' in Python 3?",
            options: ["range stores every number in memory immediately", "range is a lazy immutable sequence that generates numbers on demand with O(1) memory", "list cannot be iterated in a for loop", "No difference"],
            answer: 1,
            explanation: "Even range(10**9) uses minimal memory because values are computed as needed rather than pre-allocated."
        },
        {
            q: "What is the output of: print(5 // 2, -5 // 2)",
            options: ["2 -2", "2 -3", "2.5 -2.5", "2 -1"],
            answer: 1,
            explanation: "The '//' operator performs floor division (rounds down toward negative infinity), so -2.5 floors to -3."
        },
        {
            q: "What does 'if __name__ == \"__main__\":' do in a Python script?",
            options: ["Makes the file run faster", "Ensures the guarded block runs only when the file is executed directly, not when imported as a module", "Declares the main() return type", "Prevents syntax errors"],
            answer: 1,
            explanation: "When a script is imported elsewhere, __name__ is set to the module name instead of '__main__'."
        },
        {
            q: "What is 'duck typing' in Python?",
            options: ["Requiring explicit type declarations on variables", "Determining an object's suitability by the methods/properties it supports rather than its explicit class type", "Converting all strings to integers automatically", "A built-in debugging tool"],
            answer: 1,
            explanation: "'If it walks like a duck and quacks like a duck...': functions accept any object that implements the required behavior."
        },
        {
            q: "What does the 'enumerate()' function return when looping over an iterable?",
            options: ["Only the indices", "Pairs of (index, element) as tuples", "A reversed copy of the list", "The total length of the list"],
            answer: 1,
            explanation: "enumerate(items, start=0) avoids manual index counters inside for loops."
        },
        {
            q: "What is the difference between remove() and pop() on a Python list?",
            options: ["remove() takes an index", "remove(value) deletes the first matching value; pop(index) removes and returns the element at that index (last by default)", "pop() cannot take an argument", "No difference"],
            answer: 1,
            explanation: "remove() raises ValueError if the value isn't found; pop() raises IndexError if the list is empty or index is out of range."
        },
        {
            q: "What is a 'comprehension' such as {k: v for k, v in items} called?",
            options: ["Set comprehension", "Dictionary comprehension", "Tuple comprehension", "Generator expression"],
            answer: 1,
            explanation: "Key:value syntax inside curly braces builds a dictionary concisely in a single expression."
        },
        {
            q: "What does the 'zip(a, b)' function do when list a has 3 items and list b has 2 items?",
            options: ["Raises ValueError", "Pairs elements until the shorter iterable (length 2) is exhausted", "Pads the shorter list with None", "Loops infinitely"],
            answer: 1,
            explanation: "zip() stops at the shortest input by default; use itertools.zip_longest() if you want to pad missing values."
        },
        {
            q: "What is Python's 'MRO' (Method Resolution Order)?",
            options: ["Order in which variables are garbage collected", "The order in which Python searches base classes to resolve a method in multiple inheritance (C3 linearization)", "Order of imports in a file", "Execution order of try/except blocks"],
            answer: 1,
            explanation: "You can inspect a class's exact search order using ClassName.__mro__ or ClassName.mro()."
        },
        {
            q: "What does the 'nonlocal' keyword do inside a nested Python function?",
            options: ["Refers to a module-level global variable", "Allows modifying a variable in the nearest enclosing (non-global) function scope", "Prevents modifying outer variables", "Creates a new class attribute"],
            answer: 1,
            explanation: "global targets module scope, while nonlocal targets an enclosing function's scope (useful in closures)."
        },
        {
            q: "What is the time complexity of checking 'x in my_set' vs 'x in my_list'?",
            options: ["Both are O(n)", "O(1) average for set; O(n) for list", "O(log n) for set; O(1) for list", "Both are O(1)"],
            answer: 1,
            explanation: "Sets use hash tables for constant-time average membership checks, whereas lists scan sequentially."
        },
        {
            q: "What is the purpose of 'try ... except ... finally' when handling exceptions in Python?",
            options: ["finally runs only if no exception happened", "finally always runs whether an exception occurred or not, making it ideal for cleanup", "except runs only when no error occurs", "try cannot exist without finally"],
            answer: 1,
            explanation: "The finally clause is executed on every exit path from the try/except block."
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
        },
        {
            q: "Which traversal of a Binary Search Tree (BST) visits the nodes in sorted ascending order?",
            options: ["Preorder", "Inorder", "Postorder", "Level-order"],
            answer: 1,
            explanation: "Inorder traversal visits Left → Root → Right, which outputs BST keys in strictly non-decreasing (sorted) order."
        },
        {
            q: "Which algorithm is used to find the shortest path from a single source in a weighted graph with NO negative edge weights?",
            options: ["DFS", "Dijkstra's Algorithm", "Kruskal's Algorithm", "Prim's Algorithm"],
            answer: 1,
            explanation: "Dijkstra's algorithm greedily relaxes the closest unvisited node using a priority queue, requiring non-negative edge weights."
        },
        {
            q: "What is the worst-case time complexity of Quick Sort when the pivot is consistently the smallest or largest element?",
            options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
            answer: 2,
            explanation: "An unbalanced partition splits n elements into 0 and n-1 at every step, giving O(n^2) time in the worst case."
        },
        {
            q: "Which data structure is used to implement recursion internally by the CPU / runtime?",
            options: ["Queue", "Call Stack", "Linked List", "Heap"],
            answer: 1,
            explanation: "Each recursive call pushes a stack frame (parameters, local variables, return address) onto the call stack (LIFO)."
        },
        {
            q: "What is the maximum number of nodes in a binary tree of height h (where a single root node has height 0)?",
            options: ["2^h", "2^(h+1) - 1", "2h + 1", "h^2"],
            answer: 1,
            explanation: "A full binary tree of height h has 1 + 2 + 4 + ... + 2^h = 2^(h+1) - 1 nodes."
        },
        // --- Append to PRO_QUESTIONS.dsa (+30 questions) ---
        {
            q: "What is the time complexity of Binary Search on a sorted array of n elements?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 1,
            explanation: "Binary Search halves the search space on every comparison, yielding O(log n) time complexity."
        },
        {
            q: "Which data structure is used to implement Depth-First Search (DFS) iteratively on a graph?",
            options: ["Queue", "Stack", "Min-Heap", "Hash Map"],
            answer: 1,
            explanation: "DFS explores as deep as possible along each branch before backtracking, which matches LIFO Stack behavior."
        },
        {
            q: "What is the average-case time complexity of inserting an element into a Hash Table with a good hash function?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 0,
            explanation: "With minimal collisions and proper resizing, hash table insertion, deletion, and lookup run in O(1) average time."
        },
        {
            q: "Which algorithm detects a cycle in a singly linked list in O(n) time and O(1) extra space?",
            options: ["Binary Search", "Floyd's Tortoise and Hare (Slow & Fast Pointers)", "Merge Sort", "Dijkstra's Algorithm"],
            answer: 1,
            explanation: "If a cycle exists, the fast pointer (moving 2 steps) will eventually lap and meet the slow pointer (moving 1 step)."
        },
        {
            q: "What is the space complexity of Merge Sort on an array of n elements?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
            answer: 2,
            explanation: "Standard array-based Merge Sort requires an auxiliary temporary array of size O(n) to merge sorted halves."
        },
        {
            q: "Which traversal order visits a node's children BEFORE visiting the node itself (useful for deleting a tree or evaluating postfix expressions)?",
            options: ["Preorder", "Inorder", "Postorder", "Level-order"],
            answer: 2,
            explanation: "Postorder visits Left → Right → Root, ensuring all subtrees are processed before the parent node."
        },
        {
            q: "Which data structure is best suited for implementing an LRU (Least Recently Used) Cache with O(1) get and put operations?",
            options: ["Array + Stack", "Hash Map + Doubly Linked List", "Binary Search Tree + Queue", "Min-Heap + Array"],
            answer: 1,
            explanation: "The Hash Map provides O(1) lookup by key, while the Doubly Linked List allows O(1) removal and move-to-front updates."
        },
        {
            q: "Which algorithm can find the shortest path from a single source in a graph that CONTAINS negative edge weights (and detects negative cycles)?",
            options: ["Dijkstra's Algorithm", "Bellman-Ford Algorithm", "Prim's Algorithm", "BFS"],
            answer: 1,
            explanation: "Bellman-Ford relaxes all edges V-1 times, safely handling negative weights and detecting negative-weight cycles on a V-th pass."
        },
        {
            q: "What is the time complexity of building a binary heap from an unsorted array of n elements using the bottom-up heapify method?",
            options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"],
            answer: 1,
            explanation: "Because most nodes are near the bottom of the heap and sift down only a short distance, bottom-up heap construction runs in O(n) time."
        },
        {
            q: "Which algorithm finds a Minimum Spanning Tree (MST) by sorting all edges by weight and adding them if they don't form a cycle?",
            options: ["Kruskal's Algorithm", "Dijkstra's Algorithm", "Floyd-Warshall Algorithm", "Topological Sort"],
            answer: 0,
            explanation: "Kruskal's algorithm greedily picks the smallest edge that doesn't create a cycle, typically using a Disjoint Set Union (Union-Find) structure."
        },
        {
            q: "On which type of graph is Topological Sorting possible?",
            options: ["Any undirected graph", "Directed Acyclic Graph (DAG)", "Complete graph", "Cyclic directed graph"],
            answer: 1,
            explanation: "A topological ordering requires no circular dependencies, so it only exists for Directed Acyclic Graphs (DAGs)."
        },
        {
            q: "What is the worst-case time complexity of searching for an element in an unbalanced Binary Search Tree (BST) with n nodes?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 2,
            explanation: "If keys are inserted in sorted order, the BST degenerates into a skewed linked list of height n, giving O(n) search."
        },
        {
            q: "Which sorting algorithm works best when an array is already nearly sorted?",
            options: ["Selection Sort", "Insertion Sort", "Heap Sort", "Merge Sort"],
            answer: 1,
            explanation: "Insertion Sort achieves O(n) best-case time on already or nearly sorted arrays with very low overhead."
        },
        {
            q: "What are the two core techniques of Dynamic Programming (DP)?",
            options: ["Sorting and Searching", "Memoization (Top-Down) and Tabulation (Bottom-Up)", "Recursion and Backtracking only", "Hashing and Indexing"],
            answer: 1,
            explanation: "DP avoids recomputing overlapping subproblems either by caching recursive results (memoization) or filling an iterative table (tabulation)."
        },
        {
            q: "What is a Trie (Prefix Tree) primarily optimized for?",
            options: ["Sorting integers", "Fast string prefix lookups, autocomplete, and dictionary word matching", "Finding shortest paths in graphs", "Balancing heaps"],
            answer: 1,
            explanation: "Lookup and insertion take O(L) time where L is the length of the word, independent of how many words are stored."
        },
        {
            q: "Which data structure is used to check for balanced parentheses in an expression?",
            options: ["Queue", "Stack", "Linked List", "Priority Queue"],
            answer: 1,
            explanation: "Opening brackets are pushed onto the stack, and each closing bracket must match the most recently opened bracket on top."
        },
        {
            q: "What is the time complexity of deleting the head node from a singly linked list (given a pointer to head)?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 0,
            explanation: "Simply advance the head pointer to head->next and free the old head—constant O(1) time."
        },
        {
            q: "What is the time complexity of deleting the last node from a singly linked list (given only a pointer to head)?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 2,
            explanation: "You must traverse from head to the second-to-last node to update its next pointer to NULL, which takes O(n) time."
        },
        {
            q: "What is the difference between a subarray and a subsequence of an array?",
            options: ["Subsequences must be contiguous", "Subarrays must be contiguous; subsequences preserve relative order but do NOT need to be contiguous", "Subarrays can reorder elements", "No difference"],
            answer: 1,
            explanation: "For [1, 2, 3], [1, 3] is a valid subsequence, whereas [1, 2] and [2, 3] are contiguous subarrays."
        },
        {
            q: "Which algorithm finds the maximum sum contiguous subarray in O(n) time?",
            options: ["Binary Search", "Kadane's Algorithm", "Kruskal's Algorithm", "Quickselect"],
            answer: 1,
            explanation: "Kadane's algorithm tracks the maximum subarray ending at each index in a single linear pass."
        },
        {
            q: "What is the purpose of the 'Two-Pointer' technique on a sorted array?",
            options: ["Increases space complexity to O(n)", "Solves pair-sum or deduplication problems in O(n) time and O(1) space instead of O(n^2) nested loops", "Sorts an unsorted array", "Replaces recursion in trees"],
            answer: 1,
            explanation: "Moving left and right pointers inward based on comparisons eliminates unnecessary pairs efficiently."
        },
        {
            q: "What is the 'Sliding Window' technique typically used for?",
            options: ["Tree traversals", "Efficiently computing aggregates over contiguous subarrays or substrings in O(n) time", "Graph coloring", "Matrix multiplication"],
            answer: 1,
            explanation: "Instead of recomputing from scratch for every window, you add the entering element and remove the exiting element."
        },
        {
            q: "Which technique is used in Union-Find (Disjoint Set Union) to achieve nearly O(1) amortized operations?",
            options: ["Path compression and Union by rank/size", "Memoization and Tabulation", "Hashing and Chaining", "Divide and Conquer"],
            answer: 0,
            explanation: "Together, path compression and union by rank keep tree heights nearly flat, giving O(α(n)) amortized time."
        },
        {
            q: "What is the time complexity of Heap Sort in the best, average, and worst cases?",
            options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
            answer: 1,
            explanation: "Heap Sort always runs in O(n log n) time and sorts in place with O(1) extra space (though it is not stable)."
        },
        {
            q: "Which data structure is used to implement a Priority Queue most efficiently?",
            options: ["Sorted Linked List", "Binary Heap", "Unsorted Array", "Stack"],
            answer: 1,
            explanation: "A binary heap supports O(log n) insertion and extract-min/max, and O(1) peek at the top priority element."
        },
        {
            q: "In a hash table, what is 'separate chaining'?",
            options: ["Probing the next empty slot linearly", "Storing all keys that hash to the same bucket in a linked list (or dynamic array/tree)", "Doubling the hash function output", "Sorting the hash table"],
            answer: 1,
            explanation: "Separate chaining resolves collisions by keeping a collection of entries at each bucket index."
        },
        {
            q: "Which problem is classically solved using Backtracking?",
            options: ["Binary Search", "N-Queens / Sudoku Solver", "Heapify", "BFS shortest path"],
            answer: 1,
            explanation: "Backtracking incrementally builds candidate solutions and abandons ('backtracks') a path as soon as it violates a constraint."
        },
        {
            q: "What is the space complexity of storing a graph with V vertices and E edges using an Adjacency Matrix?",
            options: ["O(V + E)", "O(V^2)", "O(E)", "O(V log V)"],
            answer: 1,
            explanation: "An adjacency matrix allocates a V × V grid regardless of how sparse the graph is, whereas an adjacency list uses O(V + E)."
        },
        {
            q: "Which traversal finds the shortest path (fewest edges) between two nodes in an UNWEIGHTED graph?",
            options: ["DFS", "BFS", "Inorder", "Preorder"],
            answer: 1,
            explanation: "Because BFS explores vertices level by level, the first time it reaches the target node is guaranteed to be via the fewest edges."
        },
        {
            q: "What does 'amortized time complexity' mean (e.g., for dynamic array append)?",
            options: ["The worst-case time of a single isolated operation", "The average cost per operation over a long sequence of operations, even if occasional operations are expensive", "The best-case runtime only", "Memory usage per element"],
            answer: 1,
            explanation: "Even though resizing a dynamic array takes O(n), doubling capacity makes it happen rarely enough that append averages O(1) amortized."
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
        },
        {
            q: "What are the three steps of the TCP three-way handshake?",
            options: ["ACK, SYN, FIN", "SYN, SYN-ACK, ACK", "GET, POST, OK", "PING, PONG, ACK"],
            answer: 1,
            explanation: "The client sends SYN, the server replies with SYN-ACK, and the client confirms with ACK to establish the connection."
        },
        {
            q: "Which protocol is stateless and connectionless, commonly used for DNS lookups and live video streaming?",
            options: ["TCP", "FTP", "UDP", "SMTP"],
            answer: 2,
            explanation: "UDP skips handshakes and retransmissions, trading guaranteed delivery for very low latency."
        },
        {
            q: "Which device operates at Layer 2 (Data Link Layer) and forwards frames using MAC addresses?",
            options: ["Hub", "Switch", "Router", "Repeater"],
            answer: 1,
            explanation: "A network switch learns MAC addresses and forwards frames only to the intended port, whereas a router operates at Layer 3 using IP addresses."
        },
        {
            q: "What is the default port number for DNS?",
            options: ["21", "25", "53", "110"],
            answer: 2,
            explanation: "DNS uses port 53 (UDP for standard queries, TCP for zone transfers and large responses)."
        },
        {
            q: "What is the main purpose of NAT (Network Address Translation) on a home router?",
            options: ["Encrypt Wi-Fi passwords", "Map multiple private LAN IP addresses to a single public IPv4 address", "Assign MAC addresses", "Block all UDP traffic"],
            answer: 1,
            explanation: "NAT conserves IPv4 addresses by translating private local IPs (like 192.168.x.x) to the router's public IP when communicating over the internet."
        },
        // --- Append to PRO_QUESTIONS.cn (+30 questions) ---
        {
            q: "What are the 7 layers of the OSI model from bottom (Layer 1) to top (Layer 7)?",
            options: ["Application, Presentation, Session, Transport, Network, Data Link, Physical", "Physical, Data Link, Network, Transport, Session, Presentation, Application", "Physical, Network, Data Link, Transport, Session, Application, Presentation", "Data Link, Physical, Network, Session, Transport, Presentation, Application"],
            answer: 1,
            explanation: "A classic mnemonic is 'Please Do Not Throw Sausage Pizza Away' (Physical → Data Link → Network → Transport → Session → Presentation → Application)."
        },
        {
            q: "Which OSI layer is responsible for end-to-end encryption, compression, and data format translation (e.g., ASCII/JSON/TLS)?",
            options: ["Session Layer", "Presentation Layer", "Transport Layer", "Data Link Layer"],
            answer: 1,
            explanation: "The Presentation Layer (Layer 6) translates, compresses, and encrypts data between the application and network formats."
        },
        {
            q: "What is the main difference between IPv4 and IPv6 addresses?",
            options: ["IPv4 is 128 bits; IPv6 is 32 bits", "IPv4 is 32 bits (dotted decimal); IPv6 is 128 bits (hexadecimal)", "IPv6 cannot be routed over the internet", "No difference"],
            answer: 1,
            explanation: "IPv4 supports ~4.3 billion addresses, while IPv6 supports 2^128 addresses to handle the growth of internet-connected devices."
        },
        {
            q: "What is the difference between a public IP address and a private IP address?",
            options: ["Private IPs are routable on the global internet", "Public IPs are globally unique and routable on the internet; private IPs (like 192.168.x.x or 10.x.x.x) are used only inside local networks", "Public IPs never change", "No difference"],
            answer: 1,
            explanation: "RFC 1918 reserves ranges like 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 for private internal networks."
        },
        {
            q: "What is the default port number for SSH (Secure Shell)?",
            options: ["21", "22", "23", "25"],
            answer: 1,
            explanation: "SSH uses TCP port 22 for encrypted remote login (replacing insecure Telnet on port 23)."
        },
        {
            q: "What is the default port number for HTTP?",
            options: ["21", "53", "80", "443"],
            answer: 2,
            explanation: "HTTP uses port 80 by default, while HTTPS uses port 443."
        },
        {
            q: "What is the default port number for SMTP (Simple Mail Transfer Protocol)?",
            options: ["25", "53", "110", "143"],
            answer: 0,
            explanation: "SMTP traditionally uses port 25 (with 587/465 commonly used for authenticated/encrypted mail submission)."
        },
        {
            q: "What does DHCP (Dynamic Host Configuration Protocol) do when a device joins a network?",
            options: ["Translates domain names to IP addresses", "Automatically assigns an IP address, subnet mask, default gateway, and DNS server to the client", "Encrypts Wi-Fi traffic", "Blocks malicious packets"],
            answer: 1,
            explanation: "DHCP uses the 4-step DORA process: Discover, Offer, Request, Acknowledge."
        },
        {
            q: "What is the purpose of DNS (Domain Name System)?",
            options: ["Assigns MAC addresses", "Translates human-readable domain names (like example.com) into IP addresses", "Routes packets across Autonomous Systems", "Manages TCP congestion"],
            answer: 1,
            explanation: "DNS acts as the internet's phonebook so browsers don't need users to memorize IP addresses."
        },
        {
            q: "What is the difference between a Hub and a Switch on a LAN?",
            options: ["Hubs read IP addresses", "A Hub broadcasts incoming frames to all ports (Layer 1); a Switch forwards frames only to the destination MAC port (Layer 2)", "Switches cannot connect multiple computers", "No difference"],
            answer: 1,
            explanation: "Switches reduce collisions and improve LAN efficiency by learning which MAC address is behind each port."
        },
        {
            q: "What is the main difference between Flow Control and Congestion Control in TCP?",
            options: ["No difference", "Flow control prevents a fast sender from overwhelming a slow receiver; congestion control prevents senders from overwhelming the network itself", "Congestion control uses UDP", "Flow control only runs on routers"],
            answer: 1,
            explanation: "TCP flow control uses the receiver's advertised window (rwnd), while congestion control uses the congestion window (cwnd)."
        },
        {
            q: "What is the purpose of the TTL (Time To Live) field in an IPv4 packet header?",
            options: ["Measures download speed", "Prevents packets from looping infinitely by decrementing at each router hop and dropping the packet at 0", "Encrypts the payload", "Sets the TCP timeout"],
            answer: 1,
            explanation: "When TTL reaches 0, the router drops the packet and sends an ICMP 'Time Exceeded' message back (which traceroute uses)."
        },
        {
            q: "Which protocol is used by the 'ping' command to test network reachability?",
            options: ["ARP", "ICMP", "FTP", "SMTP"],
            answer: 1,
            explanation: "ping sends ICMP Echo Request messages and waits for ICMP Echo Reply messages."
        },
        {
            q: "What is the main difference between HTTP/1.1, HTTP/2, and HTTP/3?",
            options: ["HTTP/3 uses UDP via QUIC; HTTP/2 introduces binary framing and multiplexing over TCP; HTTP/1.1 is text-based", "HTTP/1.1 is faster than HTTP/3", "HTTP/2 removes HTTPS support", "No difference"],
            answer: 0,
            explanation: "HTTP/3 runs over QUIC (UDP) to eliminate TCP head-of-line blocking and speed up connection handshakes."
        },
        {
            q: "How many usable host addresses are available in a /26 IPv4 subnet (255.255.255.192)?",
            options: ["64", "62", "30", "126"],
            answer: 1,
            explanation: "A /26 subnet leaves 6 host bits (2^6 = 64 total addresses). Subtracting network and broadcast addresses leaves 62 usable hosts."
        },
        {
            q: "What is CIDR (Classless Inter-Domain Routing) notation?",
            options: ["A Wi-Fi encryption standard", "A compact format (like 192.168.1.0/24) indicating the IP address and number of network prefix bits", "A DNS record type", "A firewall rule syntax"],
            answer: 1,
            explanation: "CIDR replaced rigid Class A/B/C boundaries to allocate IPv4 addresses far more efficiently."
        },
        {
            q: "What is the difference between a TCP connection teardown (FIN) and an abrupt abort (RST)?",
            options: ["RST closes the connection gracefully after flushing data", "FIN performs a graceful four-way close; RST immediately terminates the connection due to an error or refused port", "Both are identical", "FIN uses UDP"],
            answer: 1,
            explanation: "Normal shutdown exchanges FIN/ACK in both directions, while RST resets a broken or unauthorized connection immediately."
        },
        {
            q: "Which routing algorithm is used by OSPF (Open Shortest Path First)?",
            options: ["Bellman-Ford (Distance Vector)", "Dijkstra's Algorithm (Link-State)", "Floyd-Warshall", "Kruskal's Algorithm"],
            answer: 1,
            explanation: "OSPF is a link-state interior gateway protocol where routers share topology maps and compute shortest paths with Dijkstra's algorithm."
        },
        {
            q: "Which protocol exchanges routing information between different Autonomous Systems (ISPs/organizations) on the global internet?",
            options: ["RIP", "OSPF", "BGP (Border Gateway Protocol)", "ARP"],
            answer: 2,
            explanation: "BGP is the path-vector protocol that glues the global internet together across Autonomous Systems."
        },
        {
            q: "What is 'head-of-line blocking' in networking?",
            options: ["A firewall blocking port 80", "When a single lost or slow packet at the front of a queue delays all subsequent packets behind it", "Running out of IPv4 addresses", "A DNS cache miss"],
            answer: 1,
            explanation: "In TCP, all streams share one ordered byte stream, so a single dropped packet stalls delivery of later packets until retransmitted."
        },
        {
            q: "What is the difference between a forward proxy and a reverse proxy?",
            options: ["No difference", "A forward proxy sits in front of clients (e.g., corporate firewall/privacy); a reverse proxy sits in front of servers (load balancing, TLS termination, caching)", "Reverse proxies only block ads", "Forward proxies store SQL databases"],
            answer: 1,
            explanation: "Tools like Nginx and Cloudflare commonly act as reverse proxies protecting and scaling backend web servers."
        },
        {
            q: "What is the purpose of a CDN (Content Delivery Network)?",
            options: ["To assign dynamic IP addresses", "To cache and serve static/edge content from geographically distributed servers closer to users, reducing latency", "To replace DNS", "To generate SSL certificates only"],
            answer: 1,
            explanation: "CDNs drastically reduce round-trip time and offload traffic from the origin server."
        },
        {
            q: "What is the difference between CSMA/CD and CSMA/CA?",
            options: ["CSMA/CD is used in Wi-Fi", "CSMA/CD (Collision Detection) is used in legacy wired Ethernet; CSMA/CA (Collision Avoidance) is used in wireless Wi-Fi (802.11)", "No difference", "CSMA/CA is only for fiber optics"],
            answer: 1,
            explanation: "Wireless radios cannot easily detect collisions while transmitting, so Wi-Fi uses collision avoidance (ACKs and optional RTS/CTS)."
        },
        {
            q: "What is the maximum standard MTU (Maximum Transmission Unit) size for an Ethernet frame payload?",
            options: ["512 bytes", "1024 bytes", "1500 bytes", "65535 bytes"],
            answer: 2,
            explanation: "Standard Ethernet has a 1500-byte MTU; larger IP packets must be fragmented or sized via Path MTU Discovery."
        },
        {
            q: "What is the difference between POP3 and IMAP for receiving email?",
            options: ["IMAP deletes emails from the server by default", "POP3 typically downloads emails to one device; IMAP keeps emails synced across multiple devices directly on the server", "POP3 is only for sending mail", "No difference"],
            answer: 1,
            explanation: "Modern web and mobile email clients use IMAP (port 993 with TLS) so read/unread status and folders stay synchronized."
        },
        {
            q: "What is a 'stateless firewall' vs a 'stateful firewall'?",
            options: ["Stateless firewalls track full TCP sessions", "A stateless firewall filters each packet independently using rules (IP/port); a stateful firewall tracks active connection state", "Stateful firewalls only block UDP", "No difference"],
            answer: 1,
            explanation: "Stateful firewalls allow return traffic automatically for established outbound connections without needing broad open inbound rules."
        },
        {
            q: "Which DNS record type maps a domain name directly to an IPv4 address?",
            options: ["AAAA", "CNAME", "A", "MX"],
            answer: 2,
            explanation: "'A' maps to IPv4, 'AAAA' maps to IPv6, 'CNAME' creates an alias to another domain, and 'MX' specifies mail servers."
        },
        {
            q: "What is 'subnetting' used for?",
            options: ["Encrypting LAN traffic", "Dividing a large IP network into smaller logical sub-networks to improve security, routing efficiency, and IP utilization", "Increasing Wi-Fi range", "Replacing routers with hubs"],
            answer: 1,
            explanation: "Subnetting isolates broadcast domains and stops one department's broadcast traffic from flooding the entire organization."
        },
        {
            q: "What is the loopback IPv4 address used to refer to the local machine (localhost)?",
            options: ["0.0.0.0", "127.0.0.1", "192.168.1.1", "255.255.255.255"],
            answer: 1,
            explanation: "Traffic sent to 127.0.0.1 stays inside the local OS network stack and never leaves the network card."
        },
        {
            q: "What does TLS (Transport Layer Security) provide for HTTPS connections?",
            options: ["Compression only", "Encryption, data integrity, and server authentication (via digital certificates)", "Faster DNS resolution", "Automatic load balancing"],
            answer: 1,
            explanation: "TLS prevents eavesdropping, tampering, and man-in-the-middle impersonation over the internet."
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
        },
        {
            q: "What is the key difference between a process and a thread?",
            options: ["Processes share the same heap by default", "Threads within the same process share memory space (code, data, heap) but have their own stack and registers", "Threads are slower to context-switch than processes", "Processes cannot communicate with each other"],
            answer: 1,
            explanation: "Because threads share the parent process's address space, creating and context-switching threads is much lighter than switching processes."
        },
        {
            q: "Which CPU scheduling algorithm is designed specifically for time-sharing systems to keep response time fair?",
            options: ["FCFS", "SJF", "Round Robin", "Priority (Non-preemptive)"],
            answer: 2,
            explanation: "Round Robin assigns each ready process a fixed time quantum in cyclic order, preventing any single process from hogging the CPU."
        },
        {
            q: "What is a 'race condition' in concurrent programming?",
            options: ["Two CPUs competing for electricity", "A bug where the output depends on the unpredictable timing of multiple threads accessing shared data", "A memory leak in a single-threaded loop", "A disk read timeout"],
            answer: 1,
            explanation: "Race conditions happen when shared state is modified without synchronization primitives like mutexes or semaphores."
        },
        {
            q: "Which memory allocation strategy splits memory into fixed-size blocks (frames) and processes into equal-size pages?",
            options: ["Segmentation", "Paging", "Compaction", "Thrashing"],
            answer: 1,
            explanation: "Paging eliminates external fragmentation by allowing a process's pages to be loaded into any free physical frames."
        },
        {
            q: "What is the difference between a mutex and a binary semaphore?",
            options: ["Only the thread that locked a mutex can unlock it (ownership); semaphores are signaling mechanisms without strict ownership", "A mutex allows up to 10 threads inside", "Semaphores cannot be used between threads", "No difference at all"],
            answer: 0,
            explanation: "A mutex enforces ownership for mutual exclusion, whereas a semaphore uses wait()/signal() operations and can be signaled by a different thread."
        },
        // --- Append to PRO_QUESTIONS.os (+30 questions) ---
        {
            q: "What is the main difference between preemptive and non-preemptive CPU scheduling?",
            options: ["Non-preemptive scheduling is only for multi-core CPUs", "In preemptive scheduling, the OS can interrupt a running process and take back the CPU; in non-preemptive, a process holds the CPU until it finishes or blocks", "Preemptive scheduling never causes context switches", "No difference"],
            answer: 1,
            explanation: "Preemptive algorithms like Round Robin keep systems responsive, while non-preemptive ones like FCFS have lower scheduling overhead."
        },
        {
            q: "What is a 'context switch' in an operating system?",
            options: ["Switching from C to Python", "Saving the state (PCB/registers) of the currently running process/thread and restoring the state of the next one to run", "Restarting the OS kernel", "Swapping hard drives"],
            answer: 1,
            explanation: "Context switches enable multitasking but introduce pure CPU overhead because no useful user work happens during the switch."
        },
        {
            q: "What is the 'Convoy Effect' in CPU scheduling?",
            options: ["Many short processes waiting behind one very long CPU-bound process in FCFS scheduling", "Multiple CPUs fighting over a single lock", "Disk head moving back and forth rapidly", "Memory pages swapping continuously"],
            answer: 0,
            explanation: "In First-Come, First-Served (FCFS), a single long process causes a sharp rise in average waiting time for all shorter processes behind it."
        },
        {
            q: "Which technique prevents deadlock by breaking the 'Hold and Wait' or 'Circular Wait' condition using a resource-allocation check before granting a request?",
            options: ["Round Robin", "Banker's Algorithm", "LRU Paging", "Belady's Anomaly"],
            answer: 1,
            explanation: "Banker's Algorithm checks whether granting a resource request leaves the system in a 'safe state' where every process can still finish."
        },
        {
            q: "What is 'Belady's Anomaly' in page replacement?",
            options: ["Fewer page faults when RAM is smaller", "An increase in the number of page faults when allocating MORE physical memory frames (seen in FIFO page replacement)", "A deadlock caused by TLB misses", "Internal fragmentation inside a page"],
            answer: 1,
            explanation: "FIFO suffers from Belady's Anomaly, whereas stack-based algorithms like LRU and Optimal are immune to it."
        },
        {
            q: "Which page replacement algorithm theoretically achieves the fewest possible page faults, though it cannot be implemented in practice?",
            options: ["FIFO", "LRU (Least Recently Used)", "Optimal (Belady's Optimal / MIN)", "Clock / Second-Chance"],
            answer: 2,
            explanation: "Optimal replaces the page that will not be used for the longest time in the future; it serves as a benchmark to compare real algorithms like LRU."
        },
        {
            q: "What is the difference between internal fragmentation and external fragmentation?",
            options: ["Internal occurs between partitions", "Internal is wasted space INSIDE an allocated fixed block/page; external is free memory scattered in small non-contiguous gaps between allocated blocks", "External happens only in paging", "No difference"],
            answer: 1,
            explanation: "Paging eliminates external fragmentation but can leave minor internal fragmentation in a process's last page."
        },
        {
            q: "What is a 'zombie process' in Unix/Linux operating systems?",
            options: ["A process running in the background forever", "A process that has finished executing but still has an entry in the process table because its parent hasn't read its exit status via wait()", "A process killed by the OOM killer", "A process stuck waiting for disk I/O"],
            answer: 1,
            explanation: "Once the parent calls wait() to collect the child's exit code, the kernel removes the zombie entry from the process table."
        },
        {
            q: "What is an 'orphan process' in Unix/Linux?",
            options: ["A process with no memory allocated", "A child process whose parent process terminated before the child finished (typically adopted by init/PID 1)", "A process that cannot be killed", "A kernel thread"],
            answer: 1,
            explanation: "The init/systemd process (PID 1) adopts orphan processes and cleans up their exit status when they finish."
        },
        {
            q: "What is the difference between the 'fork()' and 'exec()' system calls in Unix/Linux?",
            options: ["fork() deletes a process", "fork() creates a new child process by duplicating the caller; exec() replaces the current process's memory image with a new program", "exec() creates a thread", "No difference"],
            answer: 1,
            explanation: "Shells typically call fork() to spawn a child process and then exec() inside the child to run the requested command."
        },
        {
            q: "What is 'virtual memory'?",
            options: ["RAM inside the CPU cache", "A memory management technique that lets processes use an address space larger than physical RAM by paging inactive data to disk (swap)", "Cloud storage mounted as a folder", "Read-only BIOS memory"],
            answer: 1,
            explanation: "Virtual memory also isolates each process's address space from other processes for security and stability."
        },
        {
            q: "What is a 'page fault'?",
            options: ["A permanent hardware failure in RAM", "An interrupt/trap raised when a process accesses a virtual page that is not currently loaded in physical RAM", "A syntax error in a program", "A stack overflow"],
            answer: 1,
            explanation: "On a page fault, the OS pauses the process, loads the required page from disk into a free frame, updates the page table, and resumes execution."
        },
        {
            q: "What is the difference between user mode and kernel mode in a CPU?",
            options: ["User mode can run all hardware instructions directly", "Kernel mode has full privilege to execute hardware/I/O instructions and access all memory; user mode is restricted and must use system calls", "Kernel mode is only used during boot", "No difference"],
            answer: 1,
            explanation: "Dual-mode operation protects the OS and other processes from buggy or malicious user applications."
        },
        {
            q: "What is a 'system call' (syscall)?",
            options: ["A function call inside user code", "A controlled interface that allows a user-space program to request a privileged service from the OS kernel (e.g., file I/O, process creation)", "A hardware interrupt from the mouse", "A network ping request"],
            answer: 1,
            explanation: "System calls trigger a mode switch (trap) from user mode into kernel mode and back."
        },
        {
            q: "Which Inter-Process Communication (IPC) mechanism is generally the FASTEST for exchanging large data between two processes on the same machine?",
            options: ["Pipes", "Message Queues", "Shared Memory", "Sockets"],
            answer: 2,
            explanation: "Shared memory avoids copying data through the kernel on every read/write, though processes must synchronize access themselves (e.g., with semaphores)."
        },
        {
            q: "What is 'priority inversion' in real-time scheduling?",
            options: ["A high-priority task waiting indirectly for a low-priority task that holds a shared lock, while medium-priority tasks preempt the low-priority one", "Running processes in reverse alphabetical order", "Setting all priorities to 0", "Killing the highest priority process"],
            answer: 0,
            explanation: "Priority inheritance protocols solve this by temporarily boosting the low-priority lock holder's priority."
        },
        {
            q: "What is 'aging' in CPU scheduling?",
            options: ["Deleting old files automatically", "Gradually increasing the priority of processes that have been waiting in the ready queue for a long time to prevent starvation", "Reducing CPU clock speed over time", "Compressing swap space"],
            answer: 1,
            explanation: "Aging ensures that even low-priority jobs eventually get CPU time."
        },
        {
            q: "What does an 'inode' store in a Unix/Linux filesystem?",
            options: ["The filename and actual file data", "File metadata (permissions, owner, size, timestamps) and pointers to data blocks (NOT the filename itself)", "Only the file extension", "A list of running processes"],
            answer: 1,
            explanation: "Filenames are stored in directory entries that map each name to its corresponding inode number."
        },
        {
            q: "What is the difference between a hard link and a symbolic (soft) link in Linux?",
            options: ["Deleting the original file breaks a hard link", "A hard link points directly to the same inode (survives deleting the original name); a soft link stores a path to the filename (breaks if moved/deleted)", "Soft links cannot point to directories", "No difference"],
            answer: 1,
            explanation: "Because hard links share the same inode, the file's data persists until all hard links pointing to it are removed."
        },
        {
            q: "What is 'demand paging'?",
            options: ["Loading an entire program into RAM before execution starts", "Loading pages from disk into RAM only when they are actually accessed (on page fault)", "Allocating swap space equal to 10× RAM", "Flushing RAM every second"],
            answer: 1,
            explanation: "Demand paging speeds up program startup and reduces RAM usage by skipping unused code and data pages."
        },
        {
            q: "What is 'Copy-on-Write' (CoW) during a fork() system call?",
            options: ["Immediately duplicating every memory page of the parent", "Sharing the parent's pages as read-only between parent and child, copying a page only when one of them writes to it", "Writing all RAM pages to disk first", "Disabling child process writes permanently"],
            answer: 1,
            explanation: "CoW makes fork() extremely fast and memory-efficient, especially when followed immediately by exec()."
        },
        {
            q: "What is a 'spinlock' and when is it preferred over a blocking mutex?",
            options: ["A lock that puts the thread to sleep immediately", "A busy-wait lock where a thread repeatedly checks the lock in a loop; useful on multi-core systems when the lock is held for a very short duration", "A lock used only for disk files", "A lock that prevents deadlocks automatically"],
            answer: 1,
            explanation: "Spinlocks avoid the overhead of a context switch when wait times are shorter than sleeping and waking up a thread."
        },
        {
            q: "What is the difference between a monolithic kernel and a microkernel?",
            options: ["Microkernels put file systems and drivers inside kernel space", "Monolithic kernels run most OS services (drivers, FS, networking) in kernel space for speed; microkernels keep only minimal core functions in kernel space and run services in user space", "Monolithic kernels cannot multitask", "No difference"],
            answer: 1,
            explanation: "Linux uses a monolithic kernel (with loadable modules), while microkernels prioritize fault isolation and modularity."
        },
        {
            q: "What is 'spooling' in an operating system?",
            options: ["Running two CPUs in parallel", "Queuing jobs/data in a temporary buffer (like a disk queue for a printer) so a slow device can process them sequentially", "Compressing RAM pages", "Defragmenting an SSD"],
            answer: 1,
            explanation: "SPOOL stands for Simultaneous Peripheral Operations On-Line, letting applications continue without waiting for slow peripherals."
        },
        {
            q: "What is the difference between 'starvation' and 'deadlock'?",
            options: ["No difference", "In deadlock, processes block each other forever in a cycle; in starvation, a process is indefinitely delayed while other processes continue making progress", "Starvation only happens in single-threaded apps", "Deadlock resolves itself automatically"],
            answer: 1,
            explanation: "Aging fixes starvation, whereas deadlock requires prevention, avoidance, or detection and recovery."
        },
        {
            q: "What is 'segmentation' in memory management?",
            options: ["Dividing memory into equal fixed-size frames", "Dividing a process's memory into variable-sized logical units (code, data, stack, heap)", "Storing files in alphabetical order", "Caching virtual addresses in the TLB"],
            answer: 1,
            explanation: "Unlike paging (fixed-size physical blocks), segmentation mirrors how programmers logically organize memory."
        },
        {
            q: "Which disk scheduling algorithm moves the disk arm in one direction servicing requests until the end, then reverses direction?",
            options: ["FCFS", "SSTF", "SCAN (Elevator Algorithm)", "Round Robin"],
            answer: 2,
            explanation: "SCAN reduces starvation compared to SSTF (Shortest Seek Time First) by sweeping back and forth across the disk."
        },
        {
            q: "What is a 'multilevel feedback queue' (MLFQ) scheduler?",
            options: ["A single FIFO queue", "Multiple priority queues where processes can move between queues dynamically based on their CPU/IO behavior", "A scheduler with no time quantum", "A disk-only scheduler"],
            answer: 1,
            explanation: "MLFQ favors short interactive/I/O-bound processes while demoting long CPU-bound processes to lower-priority queues."
        },
        {
            q: "What is the 'working set' of a process in virtual memory?",
            options: ["All files stored in the user's home directory", "The set of memory pages actively referenced by the process during a recent time window", "The total size of the hard drive", "All zombie child processes"],
            answer: 1,
            explanation: "Keeping each process's working set in RAM prevents thrashing."
        },
        {
            q: "What is the purpose of 'DMA' (Direct Memory Access)?",
            options: ["Allowing the CPU to run faster without RAM", "Allowing I/O devices (like disks or NICs) to transfer data directly to/from main memory without tying up the CPU for every byte", "Encrypting memory pages", "Replacing the page table"],
            answer: 1,
            explanation: "DMA frees the CPU to execute other instructions while large data transfers happen in the background."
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
        },
        {
            q: "Which SQL clause is used to filter aggregated groups AFTER a GROUP BY clause?",
            options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
            answer: 1,
            explanation: "WHERE filters individual rows before grouping; HAVING filters the resulting groups after aggregation (e.g., HAVING COUNT(*) > 5)."
        },
        {
            q: "What is a Foreign Key in a relational database?",
            options: ["A key that must always be unique and NOT NULL", "A column (or set of columns) that references the Primary Key of another table to enforce referential integrity", "An encrypted password column", "A temporary index"],
            answer: 1,
            explanation: "A foreign key links rows between two tables and prevents orphan records referencing non-existent primary keys."
        },
        {
            q: "What is the difference between a Primary Key and a UNIQUE constraint?",
            options: ["A table can have multiple UNIQUE constraints and UNIQUE allows NULLs (depending on DBMS); a Primary Key allows only one per table and disallows NULL", "Primary Key allows NULLs", "UNIQUE cannot be indexed", "No difference"],
            answer: 0,
            explanation: "A Primary Key uniquely identifies every row with NOT NULL enforced; UNIQUE constraints enforce uniqueness on additional columns."
        },
        {
            q: "Which type of SQL command is 'GRANT' or 'REVOKE'?",
            options: ["DDL (Data Definition Language)", "DML (Data Manipulation Language)", "DCL (Data Control Language)", "TCL (Transaction Control Language)"],
            answer: 2,
            explanation: "GRANT and REVOKE manage user permissions and access control, which puts them in DCL."
        },
        {
            q: "What is a 'dirty read' in database transactions?",
            options: ["Reading from an unindexed table", "Reading uncommitted data that another transaction later rolls back", "Reading NULL values", "Reading duplicate rows from a JOIN"],
            answer: 1,
            explanation: "Dirty reads occur at low isolation levels (like READ UNCOMMITTED) when one transaction sees changes that haven't been committed yet."
        },
        // --- Append to PRO_QUESTIONS.dbms (+30 questions) ---
        {
            q: "What is the main purpose of database normalization?",
            options: ["To increase data redundancy", "To reduce data redundancy and prevent insertion, update, and deletion anomalies", "To encrypt table data", "To replace indexes"],
            answer: 1,
            explanation: "Normalization organizes attributes and tables to eliminate unnecessary duplication and keep data consistent during modifications."
        },
        {
            q: "What does 1NF (First Normal Form) require?",
            options: ["No transitive dependencies", "Every column must hold atomic (indivisible) values with no repeating groups", "No partial dependencies", "Every determinant must be a candidate key"],
            answer: 1,
            explanation: "1NF ensures a flat relational structure where each cell contains a single value rather than a list or nested table."
        },
        {
            q: "What dependency does 2NF (Second Normal Form) specifically eliminate?",
            options: ["Transitive dependency", "Partial dependency of a non-prime attribute on part of a composite candidate key", "Multivalued dependency", "Join dependency"],
            answer: 1,
            explanation: "A table in 2NF must be in 1NF and have no non-prime attribute depending only on a proper subset of a composite primary key."
        },
        {
            q: "How is BCNF (Boyce-Codd Normal Form) stricter than 3NF?",
            options: ["It allows NULL primary keys", "For every non-trivial functional dependency X → Y, X must be a superkey", "It removes all foreign keys", "It applies only to NoSQL databases"],
            answer: 1,
            explanation: "BCNF is a stronger version of 3NF that eliminates remaining anomalies when overlapping candidate keys exist."
        },
        {
            q: "In ACID properties, what does 'Atomicity' mean?",
            options: ["Data is written to disk immediately", "A transaction is 'all-or-nothing'—either all its operations succeed and commit, or none take effect (rollback)", "Multiple users cannot read the same table", "Foreign keys stay valid"],
            answer: 1,
            explanation: "Atomicity ensures partial failures (like debiting one account without crediting the other) are completely rolled back."
        },
        {
            q: "In ACID properties, what does 'Durability' guarantee?",
            options: ["Transactions never deadlock", "Once a transaction is committed, its changes persist permanently even after a power failure or crash", "Queries run in O(1) time", "Tables never exceed RAM"],
            answer: 1,
            explanation: "Databases achieve durability using write-ahead logging (WAL) and flushing commit records to non-volatile storage."
        },
        {
            q: "What is a 'phantom read' in database transactions?",
            options: ["Reading a deleted row from cache", "Re-executing a range query within the same transaction and seeing new rows inserted/deleted by another committed transaction", "Reading an unindexed column", "Reading corrupt disk blocks"],
            answer: 1,
            explanation: "Phantom reads happen when row sets matching a WHERE condition change between two reads inside one transaction."
        },
        {
            q: "Which SQL transaction isolation level is the strictest and prevents dirty, non-repeatable, and phantom reads?",
            options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"],
            answer: 3,
            explanation: "SERIALIZABLE makes concurrent transactions behave as if executed one after another in sequence, at the cost of lower concurrency."
        },
        {
            q: "What is a 'non-repeatable read'?",
            options: ["Reading the same row twice within a transaction and getting different values because another committed transaction updated it", "Reading a table without a primary key", "A query that times out", "Reading uncommitted data"],
            answer: 0,
            explanation: "Unlike a dirty read (uncommitted data), a non-repeatable read involves reading two different committed versions of the same row."
        },
        {
            q: "What is the difference between a Super Key and a Candidate Key?",
            options: ["No difference", "A Candidate Key is a minimal Super Key with no redundant attributes", "A Super Key can only have one column", "A Candidate Key allows NULL values"],
            answer: 1,
            explanation: "Every candidate key is a super key, and removing any attribute from a candidate key breaks its uniqueness."
        },
        {
            q: "What is a 'clustered index' in a relational database?",
            options: ["An index stored on a separate server", "An index that determines the physical storage order of the rows in the table (usually one per table)", "A hash index on string columns", "An index on temporary tables only"],
            answer: 1,
            explanation: "Because a table's rows can be physically sorted in only one order, a table can have only one clustered index (often the Primary Key)."
        },
        {
            q: "What is the main advantage of a database index, and what is its trade-off?",
            options: ["Speeds up writes, slows down reads", "Speeds up SELECT/lookup queries, but adds storage overhead and slows down INSERT/UPDATE/DELETE operations", "Eliminates the need for primary keys", "Replaces backups"],
            answer: 1,
            explanation: "Indexes must be updated whenever rows change, so over-indexing write-heavy tables hurts write performance."
        },
        {
            q: "What is a 'covering index'?",
            options: ["An index that encrypts all columns", "An index that includes all columns needed by a query so the database can answer it without touching the main table rows", "A backup copy of the table", "A clustered index on foreign keys"],
            answer: 1,
            explanation: "An index-only scan using a covering index significantly reduces disk I/O."
        },
        {
            q: "What is Two-Phase Locking (2PL) used for in DBMS concurrency control?",
            options: ["Encrypting passwords", "Ensuring conflict serializability by separating a transaction into a growing phase (acquire locks) and a shrinking phase (release locks)", "Compressing log files", "Balancing CPU cores"],
            answer: 1,
            explanation: "Once a transaction releases a lock in 2PL, it cannot acquire any new locks, guaranteeing serializable schedules."
        },
        {
            q: "What is the difference between a shared lock (S-lock) and an exclusive lock (X-lock)?",
            options: ["S-lock allows writes; X-lock allows only reads", "Multiple transactions can hold S-locks for reading simultaneously; an X-lock grants sole read/write access", "X-lock never blocks S-lock", "No difference"],
            answer: 1,
            explanation: "Shared locks allow concurrent reads, while exclusive locks prevent other transactions from reading or writing the locked item."
        },
        {
            q: "What is Write-Ahead Logging (WAL) in relational databases?",
            options: ["Writing query results to the client before executing", "Writing every change to a durable log file on disk before modifying the actual database data pages", "Logging only SELECT queries", "Caching tables in RAM permanently"],
            answer: 1,
            explanation: "WAL enables crash recovery (undo/redo) without having to flush every modified data page on each commit."
        },
        {
            q: "In CAP theorem for distributed databases, what do C, A, and P stand for?",
            options: ["Concurrency, Atomicity, Persistence", "Consistency, Availability, Partition Tolerance", "Caching, Indexing, Partitioning", "Compression, Access, Performance"],
            answer: 1,
            explanation: "During a network partition (P), a distributed system must choose between returning consistent data (C) or staying available (A)."
        },
        {
            q: "What is 'denormalization'?",
            options: ["Fixing corrupt tables", "Intentionally introducing controlled redundancy (like duplicated columns or summary tables) to speed up read-heavy queries", "Removing all primary keys", "Converting SQL to NoSQL"],
            answer: 1,
            explanation: "Denormalization trades extra storage and write complexity to avoid expensive multi-table JOINs."
        },
        {
            q: "What is the difference between a 'logical' view (VIEW) and a 'materialized view'?",
            options: ["A regular view stores data on disk", "A regular VIEW is a saved virtual query executed on demand; a materialized view stores the query results physically and must be refreshed", "Materialized views cannot use JOINs", "No difference"],
            answer: 1,
            explanation: "Materialized views dramatically speed up heavy analytical aggregations at the cost of slightly stale data until refreshed."
        },
        {
            q: "What is 'sharding' in database scaling?",
            options: ["Splitting a table's columns across tables", "Horizontally partitioning rows across multiple separate database servers/instances", "Compressing old log files", "Creating read replicas only"],
            answer: 1,
            explanation: "Sharding spreads both storage and write load across machines using a shard key (e.g., user_id or region)."
        },
        {
            q: "What is the difference between horizontal scaling (scale out) and vertical scaling (scale up) for databases?",
            options: ["Horizontal scaling adds more RAM/CPU to one server", "Vertical scaling upgrades a single server's hardware; horizontal scaling adds more servers (replicas/shards)", "Vertical scaling eliminates downtime", "No difference"],
            answer: 1,
            explanation: "Relational DBs commonly scale reads horizontally via replicas and scale writes vertically or through sharding."
        },
        {
            q: "In an ER diagram, what does a double oval represent?",
            options: ["Primary key attribute", "Derived attribute", "Multivalued attribute", "Weak entity"],
            answer: 2,
            explanation: "A multivalued attribute (like phone numbers) can hold multiple values for a single entity; dashed ovals represent derived attributes."
        },
        {
            q: "What is a 'weak entity' in ER modeling?",
            options: ["An entity with no attributes", "An entity that cannot be uniquely identified by its own attributes alone and depends on a strong (owner) entity", "An entity with fewer than 10 rows", "A temporary table"],
            answer: 1,
            explanation: "Weak entities use a partial key combined with the owner entity's primary key and are drawn with a double rectangle."
        },
        {
            q: "What is the difference between 'lossless join' and 'dependency preservation' in schema decomposition?",
            options: ["Lossless join means you can drop columns safely", "Lossless join ensures joining decomposed tables reconstructs the exact original rows without spurious tuples; dependency preservation keeps FDs checkable within single tables", "They mean the exact same thing", "Only 1NF requires them"],
            answer: 1,
            explanation: "BCNF always guarantees lossless join, though it may occasionally lose dependency preservation unlike 3NF."
        },
        {
            q: "What does 'referential integrity' enforce in a relational database?",
            options: ["Every column is encrypted", "Every non-NULL foreign key value must match an existing primary key value in the referenced parent table", "Tables have no duplicate rows", "Queries always use indexes"],
            answer: 1,
            explanation: "Foreign key constraints (plus ON DELETE CASCADE/SET NULL/RESTRICT) maintain referential integrity automatically."
        },
        {
            q: "What does 'ON DELETE CASCADE' on a foreign key do?",
            options: ["Blocks deleting the parent row", "Automatically deletes all matching child rows when the referenced parent row is deleted", "Sets child foreign keys to 0", "Deletes the entire database"],
            answer: 1,
            explanation: "Cascading deletes prevent orphan rows automatically, though they should be used carefully to avoid accidental mass deletions."
        },
        {
            q: "What is the main difference between OLTP and OLAP systems?",
            options: ["OLTP is for large analytical queries", "OLTP handles high-volume, short transactional reads/writes; OLAP handles complex, read-heavy analytical aggregations on historical data", "OLAP uses only 3NF normalization", "No difference"],
            answer: 1,
            explanation: "Banking/e-commerce apps use OLTP databases; data warehouses and BI dashboards use OLAP."
        },
        {
            q: "What is a 'checkpoint' in database recovery?",
            options: ["A user login screen", "A periodic point where modified buffer pages and log state are flushed to disk to shorten crash recovery time", "A SQL syntax validator", "A read-only backup lock"],
            answer: 1,
            explanation: "During recovery after a crash, the DBMS only needs to scan log entries starting from the last checkpoint."
        },
        {
            q: "What is 'conflict serializability' in transaction scheduling?",
            options: ["Running all transactions on one CPU core", "A schedule that can be transformed into a serial schedule by swapping adjacent non-conflicting operations", "Allowing dirty reads", "Blocking all SELECT queries"],
            answer: 1,
            explanation: "A schedule is conflict serializable if and only if its precedence (serialization) graph contains no cycles."
        },
        {
            q: "Which data structure is typically used in LSM-Tree based NoSQL databases (like Cassandra/RocksDB) to absorb fast writes?",
            options: ["Hash table only", "In-memory MemTable flushed sequentially to immutable SSTables on disk", "Singly linked list on disk", "B-Tree with row locks"],
            answer: 1,
            explanation: "Log-Structured Merge-Trees turn random writes into sequential appends, making them ideal for write-heavy workloads."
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
        },
        {
            q: "Which HTTP method is idempotent and typically used to replace an entire existing resource?",
            options: ["POST", "PUT", "CONNECT", "TRACE"],
            answer: 1,
            explanation: "Repeating an identical PUT request leaves the server resource in the same state, whereas POST typically creates a new resource each time."
        },
        {
            q: "What is the difference between '==' and '===' in JavaScript?",
            options: ["'==' compares memory address", "'===' checks both value and type without type coercion; '==' performs type coercion", "'==' is faster than '==='", "No difference"],
            answer: 1,
            explanation: "Strict equality (===) avoids surprises like 0 == '0' being true by requiring both operands to have the same type."
        },
        {
            q: "What does the CSS box model include from inside to outside?",
            options: ["Margin → Border → Padding → Content", "Content → Padding → Border → Margin", "Content → Margin → Border → Padding", "Border → Content → Padding → Margin"],
            answer: 1,
            explanation: "Padding sits between content and border, while margin creates space outside the border."
        },
        {
            q: "What is the purpose of a JWT (JSON Web Token) in web authentication?",
            options: ["Compress CSS files", "Securely transmit signed identity/claims between client and server for stateless auth", "Replace SQL databases", "Cache static images"],
            answer: 1,
            explanation: "A JWT contains a header, payload, and cryptographic signature so the server can verify the user's claims without storing a session in memory."
        },
        {
            q: "What is the difference between async and defer on a <script> tag?",
            options: ["defer blocks HTML parsing immediately", "async runs as soon as it downloads (order not guaranteed); defer waits until HTML parsing finishes and keeps script order", "defer stops downloading until after the page loads", "No difference"],
            answer: 1,
            explanation: "Both download scripts in parallel with HTML parsing, but defer preserves execution order and runs right before DOMContentLoaded."
        },
        // --- Append to PRO_QUESTIONS.web (+30 questions) ---
        {
            q: "What is the purpose of semantic HTML tags like <header>, <nav>, <main>, <article>, and <footer>?",
            options: ["They automatically style the page like CSS", "They give meaningful structure to web content for accessibility (screen readers), SEO, and code readability", "They are required for JavaScript to run", "They compress images"],
            answer: 1,
            explanation: "Semantic tags tell browsers, search engines, and assistive technologies what role each section plays rather than using generic <div> tags everywhere."
        },
        {
            q: "What is the difference between 'display: none' and 'visibility: hidden' in CSS?",
            options: ["No difference", "'display: none' removes the element from the document layout flow; 'visibility: hidden' hides it visually but still reserves its space", "'visibility: hidden' deletes the element from the DOM", "'display: none' only works on images"],
            answer: 1,
            explanation: "Use display: none when surrounding elements should collapse into the empty space, and visibility: hidden when layout stability matters."
        },
        {
            q: "What is the main difference between CSS Flexbox and CSS Grid?",
            options: ["Flexbox is 2D; Grid is 1D", "Flexbox is 1D (rows OR columns); Grid is 2D (rows AND columns simultaneously)", "Grid cannot be responsive", "No difference"],
            answer: 1,
            explanation: "Use Flexbox for navbars or aligning items along a single axis, and Grid for full page layouts or card grids."
        },
        {
            q: "What is the difference between 'em' and 'rem' units in CSS?",
            options: ["No difference", "'em' is relative to the parent/current element's font-size; 'rem' is relative to the root (<html>) font-size", "'rem' is a fixed pixel unit", "'em' only works for margins"],
            answer: 1,
            explanation: "rem (root em) avoids compounding size issues in deeply nested elements, making typography and spacing predictable."
        },
        {
            q: "What does 'position: sticky' do in CSS?",
            options: ["Permanently locks the element to the viewport even before scrolling", "Treats the element as 'relative' until it crosses a specified scroll threshold, then behaves like 'fixed' within its parent", "Removes the element from the page", "Centers the element horizontally"],
            answer: 1,
            explanation: "Sticky positioning is commonly used for headers or sidebar menus that stick to the top once scrolled past."
        },
        {
            q: "What is the order of CSS specificity from LOWEST to HIGHEST?",
            options: ["Inline styles → ID → Class → Element", "Element/type → Class/attribute/pseudo-class → ID → Inline style", "ID → Class → Element → Inline style", "Class → Element → ID → Inline style"],
            answer: 1,
            explanation: "When multiple CSS rules target the same element, the browser applies the rule with the highest specificity (unless overridden by !important)."
        },
        {
            q: "What is the difference between 'let', 'const', and 'var' in JavaScript?",
            options: ["'var' is block-scoped", "'let' and 'const' are block-scoped (with const preventing reassignment); 'var' is function-scoped and hoisted differently", "'const' makes arrays completely immutable", "No difference"],
            answer: 1,
            explanation: "Modern JavaScript uses const by default, let when reassignment is needed, and avoids var to prevent scope bugs."
        },
        {
            q: "What is 'hoisting' in JavaScript?",
            options: ["Moving CSS files to the top of the page", "JavaScript's behavior of allocating memory for variable and function declarations before code execution begins", "Compressing JavaScript bundles", "Uploading a site to Netlify"],
            answer: 1,
            explanation: "Function declarations are hoisted with their body, 'var' is hoisted initialized to undefined, while 'let'/'const' stay in the Temporal Dead Zone until declared."
        },
        {
            q: "What is a 'closure' in JavaScript?",
            options: ["Closing a browser tab", "A function bundled with references to its surrounding lexical environment, allowing it to access outer variables even after the outer function has returned", "A syntax error missing a brace", "A try/catch block"],
            answer: 1,
            explanation: "Closures enable data privacy, factory functions, debouncing, and callbacks."
        },
        {
            q: "What is the JavaScript Event Loop responsible for?",
            options: ["Styling HTML elements", "Coordinating the call stack with the callback/microtask queues so asynchronous code executes without blocking the single main thread", "Compiling JS into C++", "Managing CSS animations only"],
            answer: 1,
            explanation: "When the call stack is empty, the event loop processes microtasks (Promises) first, then macrotasks (setTimeout, I/O events)."
        },
        {
            q: "Which executes FIRST when the JS call stack clears: a resolved Promise.then() callback or setTimeout(..., 0)?",
            options: ["setTimeout(..., 0)", "Promise.then() callback (microtask queue)", "Random order", "They run simultaneously on two threads"],
            answer: 1,
            explanation: "Microtasks (Promises, queueMicrotask) always have higher priority than macrotasks (setTimeout, setInterval)."
        },
        {
            q: "What is the difference between 'debouncing' and 'throttling' in frontend JavaScript?",
            options: ["No difference", "Debouncing waits until events stop firing for a delay before running; throttling guarantees the function runs at most once per fixed interval", "Throttling delays execution forever", "Debouncing only works on clicks"],
            answer: 1,
            explanation: "Use debouncing for search input autocomplete, and throttling for continuous events like scroll or window resize."
        },
        {
            q: "What is the difference between 'null' and 'undefined' in JavaScript?",
            options: ["They are strictly equal (null === undefined)", "'undefined' means a variable has been declared but not yet assigned a value; 'null' is an intentional assignment representing 'no value'", "'null' is a syntax error", "No difference"],
            answer: 1,
            explanation: "In JS, typeof undefined is 'undefined', while typeof null is famously 'object' (a legacy quirk)."
        },
        {
            q: "What does the 'DOM' (Document Object Model) represent?",
            options: ["A relational database", "A tree-like in-memory representation of an HTML/XML document that JavaScript can read and manipulate dynamically", "A CSS framework", "A backend server"],
            answer: 1,
            explanation: "Methods like document.querySelector() and element.addEventListener() interact with the DOM tree."
        },
        {
            q: "What is the difference between 'e.preventDefault()' and 'e.stopPropagation()'?",
            options: ["No difference", "preventDefault() stops the browser's default action (like submitting a form); stopPropagation() stops the event from bubbling up to parent elements", "stopPropagation() reloads the page", "preventDefault() deletes the element"],
            answer: 1,
            explanation: "You commonly use e.preventDefault() on form submit handlers to handle submission via fetch() instead of a full page reload."
        },
        {
            q: "What does 'async / await' do in JavaScript?",
            options: ["Spawns multiple OS threads", "Provides cleaner, synchronous-looking syntax on top of Promises for handling asynchronous operations", "Blocks the entire browser UI", "Replaces HTML forms"],
            answer: 1,
            explanation: "An async function always returns a Promise, and await pauses only that function's execution until the Promise settles."
        },
        {
            q: "What is the purpose of 'Promise.all([p1, p2, p3])'?",
            options: ["Runs promises strictly one after another", "Runs promises concurrently and resolves with an array of all results—or rejects immediately if any single promise rejects", "Ignores all errors", "Cancels slow promises"],
            answer: 1,
            explanation: "Use Promise.allSettled() if you want the outcome of every promise even when some fail."
        },
        {
            q: "What is the difference between cookies, localStorage, and sessionStorage?",
            options: ["localStorage is sent automatically with every HTTP request", "Cookies are small (~4KB) and sent to the server on HTTP requests; localStorage and sessionStorage stay strictly on the client (~5MB+)", "Cookies cannot have expiration dates", "No difference"],
            answer: 1,
            explanation: "Cookies (especially HttpOnly, Secure, SameSite) are ideal for auth tokens, while localStorage suits client-side UI preferences."
        },
        {
            q: "What is an 'HttpOnly' cookie?",
            options: ["A cookie that works only over HTTP (not HTTPS)", "A cookie flag that prevents client-side JavaScript (document.cookie) from reading the cookie, helping defend against XSS", "A cookie that deletes itself after 1 second", "A cookie used only for images"],
            answer: 1,
            explanation: "Combining HttpOnly with Secure and SameSite flags significantly strengthens session cookie security."
        },
        {
            q: "What is XSS (Cross-Site Scripting)?",
            options: ["A CSS layout bug", "A vulnerability where an attacker injects malicious JavaScript into a web page viewed by other users", "A slow DNS lookup", "A database deadlock"],
            answer: 1,
            explanation: "Defend against XSS by escaping/sanitizing untrusted HTML (e.g., using textContent instead of innerHTML) and setting a strict Content-Security-Policy (CSP)."
        },
        {
            q: "What is CSRF (Cross-Site Request Forgery)?",
            options: ["A JavaScript syntax error", "An attack that tricks a logged-in user's browser into sending an unwanted authenticated request to another site", "An SSL certificate warning", "A memory leak"],
            answer: 1,
            explanation: "CSRF defenses include SameSite cookies, anti-CSRF tokens, and checking Origin/Referer headers."
        },
        {
            q: "What HTTP status code means 'Unauthorized' (authentication required/missing) vs 'Forbidden' (authenticated but lacking permission)?",
            options: ["403 vs 401", "401 Unauthorized vs 403 Forbidden", "404 vs 500", "200 vs 201"],
            answer: 1,
            explanation: "401 indicates missing/invalid credentials; 403 indicates the server knows who you are, but you don't have permission for that resource."
        },
        {
            q: "What HTTP status code indicates that a new resource was successfully created (e.g., after a POST request)?",
            options: ["200 OK", "201 Created", "204 No Content", "302 Found"],
            answer: 1,
            explanation: "REST APIs commonly return 201 Created when a POST request inserts a new record."
        },
        {
            q: "What is a Progressive Web App (PWA)?",
            options: ["A native Android APK built in C++", "A web app enhanced with a Web App Manifest and Service Worker so it can be installed, work offline, and feel app-like", "A WordPress theme", "A browser extension"],
            answer: 1,
            explanation: "A manifest.json defines app icons/name, while the service worker caches assets for fast loading and offline support."
        },
        {
            q: "What is the purpose of a Service Worker in a PWA?",
            options: ["Compiles TypeScript in the browser", "Runs in the background separate from the page to intercept network requests, cache assets, and enable offline functionality or push notifications", "Replaces HTML", "Styles the mobile header"],
            answer: 1,
            explanation: "Service workers require HTTPS (or localhost) because of their powerful request-interception capabilities."
        },
        {
            q: "What is the difference between SSR (Server-Side Rendering) and CSR (Client-Side Rendering)?",
            options: ["CSR generates full HTML on the server", "SSR renders HTML on the server per request (great for SEO and fast first paint); CSR downloads JS and builds the DOM in the browser", "SSR cannot use JavaScript", "No difference"],
            answer: 1,
            explanation: "Static Site Generation (SSG) pre-builds HTML at deploy time for even faster delivery."
        },
        {
            q: "What does the 'viewport' <meta> tag do for mobile responsiveness?",
            options: ["Translates the page automatically", "Instructs mobile browsers to match the layout width to the device's screen width at 1:1 scale instead of zooming out a desktop page", "Enables dark mode", "Blocks desktop users"],
            answer: 1,
            explanation: "Without <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">, mobile browsers shrink desktop layouts to fit."
        },
        {
            q: "What is the difference between 'GET' and 'POST' HTTP requests?",
            options: ["GET has a request body for large files", "GET retrieves data via URL query parameters (cacheable/idempotent); POST sends data in the request body to create/submit resources", "POST is visible in browser bookmarks", "No difference"],
            answer: 1,
            explanation: "Never put sensitive data like passwords in GET query strings because URLs are logged in browser history and server logs."
        },
        {
            q: "What is a REST API?",
            options: ["A database engine", "An architectural style for web APIs using stateless HTTP requests (GET, POST, PUT, DELETE) and standard resource URLs (typically returning JSON)", "A frontend CSS library", "A JavaScript bundler"],
            answer: 1,
            explanation: "REST APIs are stateless: every request must contain all information (such as auth tokens) needed for the server to process it."
        },
        {
            q: "What does the JavaScript 'Array.prototype.map()' method return?",
            options: ["Nothing (undefined)", "A new array of the same length containing the transformed results of calling a function on every element", "Only the elements that pass a condition", "A single accumulated value"],
            answer: 1,
            explanation: "map() transforms every element, filter() keeps a subset matching a predicate, and reduce() folds the array into a single value."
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
        },
        {
            q: "Which OOP pillar focuses on hiding internal implementation details and showing only the essential features to the user?",
            options: ["Inheritance", "Abstraction", "Polymorphism", "Composition"],
            answer: 1,
            explanation: "Abstraction reduces complexity by exposing a clean interface while hiding how the underlying logic works."
        },
        {
            q: "What is 'encapsulation' in Object-Oriented Programming?",
            options: ["Bundling data and methods that operate on that data inside a single class, often restricting direct access", "Allowing a class to inherit from two parent classes", "Overloading the '+' operator", "Deleting unused objects automatically"],
            answer: 0,
            explanation: "Encapsulation protects an object's internal state using access modifiers (like private) and controlled getters/setters."
        },
        {
            q: "What is the 'Diamond Problem' in multiple inheritance?",
            options: ["Slow garbage collection", "Ambiguity when a class inherits from two classes that both inherit from a common base class", "Memory overflow from too many constructors", "Circular imports between files"],
            answer: 1,
            explanation: "If B and C inherit from A and D inherits from both B and C, calling a method defined in A becomes ambiguous without rules like virtual inheritance (C++)."
        },
        {
            q: "What is the difference between 'composition' and 'inheritance'?",
            options: ["Inheritance models a 'has-a' relationship", "Composition models a 'has-a' relationship; inheritance models an 'is-a' relationship", "Composition cannot reuse code", "No difference"],
            answer: 1,
            explanation: "For example, a Car 'has-a' Engine (composition), whereas a Car 'is-a' Vehicle (inheritance)."
        },
        {
            q: "In Java/C++, what is a constructor?",
            options: ["A special method called automatically when an object is instantiated to initialize its state", "A method that destroys an object and frees memory", "A static utility function", "A private global variable"],
            answer: 0,
            explanation: "A constructor shares the class name, has no return type, and sets up initial values when an object is created."
        },
        // --- Append to PRO_QUESTIONS.oop (+30 questions) ---
        {
            q: "What are the four fundamental pillars of Object-Oriented Programming (OOP)?",
            options: ["Compilation, Execution, Debugging, Testing", "Encapsulation, Abstraction, Inheritance, Polymorphism", "Variables, Loops, Functions, Arrays", "Classes, Threads, Files, Sockets"],
            answer: 1,
            explanation: "These four pillars guide how OOP structures code for modularity, reuse, and maintainability."
        },
        {
            q: "What is the main difference between 'Abstraction' and 'Encapsulation'?",
            options: ["No difference", "Abstraction hides implementation complexity (showing what an object does); Encapsulation bundles data and methods while restricting direct access (hiding how data is stored)", "Encapsulation is only for interfaces", "Abstraction requires inheritance"],
            answer: 1,
            explanation: "Abstraction focuses on design and interface ('what'), whereas encapsulation focuses on data protection and bundling ('how')."
        },
        {
            q: "What does the 'S' in SOLID principles stand for?",
            options: ["Static Typing Principle", "Single Responsibility Principle (a class should have only one reason to change)", "Singleton Design Principle", "Structured Inheritance Principle"],
            answer: 1,
            explanation: "Keeping each class focused on a single responsibility makes code easier to test, read, and modify safely."
        },
        {
            q: "What does the 'L' in SOLID (Liskov Substitution Principle) state?",
            options: ["Subclasses must be larger than superclasses", "Objects of a superclass should be replaceable with objects of a subclass without breaking the program's correctness", "Avoid using loops inside constructors", "Use lists instead of arrays"],
            answer: 1,
            explanation: "If a subclass unexpectedly throws errors or violates parent class contracts, it breaks Liskov Substitution."
        },
        {
            q: "What does the 'I' in SOLID (Interface Segregation Principle) recommend?",
            options: ["Put all methods into one giant interface", "Split large interfaces into smaller, specific ones so classes aren't forced to implement methods they don't use", "Never use interfaces", "Make all methods private"],
            answer: 1,
            explanation: "Client-specific interfaces prevent bloated dummy implementations."
        },
        {
            q: "What does the 'D' in SOLID (Dependency Inversion Principle) state?",
            options: ["High-level modules should depend directly on low-level concrete classes", "Both high-level and low-level modules should depend on abstractions (interfaces), not concrete implementations", "Never use dependency injection", "Delete unused base classes"],
            answer: 1,
            explanation: "Depending on abstractions decouples components and makes unit testing with mocks straightforward."
        },
        {
            q: "What is 'association', 'aggregation', and 'composition' in OOP relationships?",
            options: ["All three mean inheritance", "Association is a general link; Aggregation is a weak 'has-a' (parts can exist independently); Composition is a strong 'has-a' (parts die with the owner)", "Composition allows multiple inheritance", "Aggregation copies objects recursively"],
            answer: 1,
            explanation: "For example, Department–Teacher is aggregation (teachers still exist if a department closes), while House–Room is composition."
        },
        {
            q: "What is the 'Singleton' design pattern used for?",
            options: ["Creating 100 instances of a class at startup", "Ensuring a class has only one instance and providing a global point of access to it", "Sorting objects automatically", "Replacing constructors with loops"],
            answer: 1,
            explanation: "Singletons are commonly used for loggers, configuration managers, or shared database connection pools."
        },
        {
            q: "What is the 'Factory' design pattern used for?",
            options: ["Deleting unused objects", "Encapsulating object creation logic so callers request objects via a common interface without hardcoding 'new ConcreteClass()'", "Converting JSON to SQL", "Running background threads"],
            answer: 1,
            explanation: "The Factory pattern decouples client code from specific concrete classes, making it easy to add new types later."
        },
        {
            q: "What is the 'Observer' design pattern?",
            options: ["A debugging tool inside VS Code", "A one-to-many behavioral pattern where a subject notifies all subscribed observers automatically whenever its state changes", "A pattern for caching SQL queries", "A memory management strategy"],
            answer: 1,
            explanation: "Event listeners in the DOM and pub/sub messaging systems are classic real-world examples of the Observer pattern."
        },
        {
            q: "What is the 'Strategy' design pattern?",
            options: ["Storing passwords in plain text", "Defining a family of interchangeable algorithms, encapsulating each one, and letting callers swap them at runtime", "Using only static methods", "Hiding constructors"],
            answer: 1,
            explanation: "For example, a payment service can switch between UPI, Card, and NetBanking strategies without messy if-else chains."
        },
        {
            q: "What is 'dynamic binding' (late binding) in OOP?",
            options: ["Linking libraries at compile time", "Resolving which overridden method implementation to call at runtime based on the actual object type", "Allocating variables on the stack", "Inlining small functions"],
            answer: 1,
            explanation: "Dynamic binding is what powers runtime polymorphism via method overriding."
        },
        {
            q: "What is 'static binding' (early binding) in OOP?",
            options: ["Resolving method calls at runtime", "Resolving method calls at compile time (e.g., overloaded, static, private, or final methods)", "Binding events to buttons", "Connecting to a database"],
            answer: 1,
            explanation: "Static binding is slightly faster than dynamic binding because no runtime lookup (vtable) is needed."
        },
        {
            q: "What is the difference between a 'class' and an 'object'?",
            options: ["No difference", "A class is a blueprint/template defining state and behavior; an object is a concrete runtime instance created from that class", "An object can contain only static variables", "A class consumes heap memory for each field even with zero instances"],
            answer: 1,
            explanation: "You can instantiate many independent objects from a single class definition."
        },
        {
            q: "What is a 'destructor' in OOP languages like C++?",
            options: ["A method that creates an object", "A special method called automatically when an object's lifetime ends to release acquired resources", "A static utility method", "An exception handler"],
            answer: 1,
            explanation: "Destructors clean up heap memory, file handles, or network sockets automatically (core to RAII in C++)."
        },
        {
            q: "What is 'copy constructor' used for?",
            options: ["Copying a file on disk", "Creating a new object initialized as a copy of an existing object of the same class", "Deleting duplicate objects", "Converting an object to a string"],
            answer: 1,
            explanation: "When a class manages dynamic memory or handles, writing a custom copy constructor ensures a proper deep copy."
        },
        {
            q: "What is the difference between 'cohesion' and 'coupling' in good OOP design?",
            options: ["We want low cohesion and high coupling", "We want HIGH cohesion (focused classes) and LOW coupling (minimal dependencies between classes)", "They mean the same thing", "Only functional programming uses them"],
            answer: 1,
            explanation: "High cohesion and low coupling make systems far easier to modify, test, and scale."
        },
        {
            q: "What is 'method hiding' in OOP?",
            options: ["Making a method private", "Defining a static method in a subclass with the same signature as a static method in the superclass", "Overriding an abstract method", "Commenting out a method"],
            answer: 1,
            explanation: "Unlike method overriding, method hiding depends on the reference type at compile time rather than the actual runtime object."
        },
        {
            q: "What is 'upcasting' in OOP?",
            options: ["Casting a base class reference to a subclass reference", "Treating a subclass object as its superclass type (e.g., Animal a = new Dog();)", "Converting int to double", "Calling a private constructor"],
            answer: 1,
            explanation: "Upcasting is usually implicit and safe, and it enables writing flexible polymorphic code."
        },
        {
            q: "What is 'downcasting' and why can it be unsafe?",
            options: ["It is always safe at compile time", "Casting a superclass reference back to a subclass type; if the actual object isn't that subclass, it fails at runtime (e.g., ClassCastException or nullptr)", "It deletes subclass fields", "It converts objects to JSON"],
            answer: 1,
            explanation: "Always verify the runtime type (e.g., using instanceof in Java or dynamic_cast in C++) before downcasting."
        },
        {
            q: "What is 'multiple inheritance' vs 'multilevel inheritance'?",
            options: ["No difference", "Multiple inheritance means one class inherits from 2+ parent classes; multilevel means a chain like Grandparent → Parent → Child", "Multilevel inheritance is forbidden in Java", "Multiple inheritance creates a single linear chain"],
            answer: 1,
            explanation: "Java supports multilevel inheritance for classes and multiple inheritance via interfaces."
        },
        {
            q: "What is 'hierarchical inheritance'?",
            options: ["One child inheriting from multiple parents", "Multiple subclasses inheriting from the same single base class (e.g., Dog and Cat extending Animal)", "A single class with no subclasses", "Circular inheritance"],
            answer: 1,
            explanation: "Hierarchical inheritance lets sibling subclasses share common base attributes and behaviors."
        },
        {
            q: "What is a 'sealed class' (available in modern Java/C#/Kotlin)?",
            options: ["A class that cannot be instantiated", "A class that restricts which specific subclasses are allowed to extend or implement it", "A class with only private static fields", "A class stored in read-only memory"],
            answer: 1,
            explanation: "Sealed classes give library authors tight control over inheritance hierarchies and enable exhaustive pattern matching."
        },
        {
            q: "What is 'dependency injection' (DI)?",
            options: ["Instantiating all dependencies with 'new' inside every class", "Supplying an object's required dependencies from the outside (via constructor, setter, or interface) instead of creating them internally", "Using global variables everywhere", "Injecting SQL into forms"],
            answer: 1,
            explanation: "Constructor injection makes dependencies explicit and allows swapping real implementations with mocks during testing."
        },
        {
            q: "What is the 'Decorator' design pattern?",
            options: ["A pattern that deletes methods from a class", "A structural pattern that attaches additional responsibilities to an object dynamically by wrapping it without modifying its original class", "A database indexing pattern", "A sorting algorithm"],
            answer: 1,
            explanation: "Wrapping streams (like BufferedReader around FileReader in Java) is a classic example of the Decorator pattern."
        },
        {
            q: "What is the 'Adapter' design pattern?",
            options: ["A pattern for ensuring only one instance exists", "A structural pattern that translates an incompatible interface into the interface a client expects", "A pattern for broadcasting events", "A pattern for deep copying objects"],
            answer: 1,
            explanation: "Just like a power plug adapter, it lets two existing incompatible classes work together seamlessly."
        },
        {
            q: "What is 'DRY' principle in software engineering and OOP?",
            options: ["Duplicate Repeated Yield", "Don't Repeat Yourself — avoid duplicating logic by abstracting shared behavior into reusable functions or classes", "Delete Random YAML", "Debug Regularly Yearly"],
            answer: 1,
            explanation: "Following DRY ensures a single source of truth so changes only need to be made in one place."
        },
        {
            q: "What does 'KISS' stand for in software design?",
            options: ["Keep Interfaces Super Static", "Keep It Simple, Stupid — favor simple, readable designs over unnecessary complexity", "Key Index Sorting System", "Kernel Integrated Software Stack"],
            answer: 1,
            explanation: "Over-engineering with unnecessary patterns often hurts maintainability more than simple, clear code."
        },
        {
            q: "What is an 'immutable object' in OOP?",
            options: ["An object that cannot be garbage collected", "An object whose state cannot be modified after it is constructed (e.g., String in Java)", "An object with no methods", "A static global variable"],
            answer: 1,
            explanation: "Immutable objects are inherently thread-safe, easy to reason about, and safe to share as map keys or caches."
        },
        {
            q: "Why is 'Composition over Inheritance' a widely recommended OOP guideline?",
            options: ["Inheritance is faster at runtime", "Composition is more flexible, avoids fragile base-class bugs, and lets behavior be swapped dynamically at runtime", "Inheritance cannot share methods", "Composition eliminates all classes"],
            answer: 1,
            explanation: "Preferring 'has-a' composition avoids deep, rigid inheritance trees that break easily when base classes change."
        }
    ],

cpp: [
        {
            q: "What is the key difference between a pointer and a reference in C++?",
            options: ["References can be NULL", "A reference must be initialized when declared and cannot be reassigned to refer to another variable", "Pointers cannot be reassigned", "No difference"],
            answer: 1,
            explanation: "A reference acts as an alias to an existing variable—it cannot be NULL and cannot be reseated after initialization, unlike a pointer."
        },
        {
            q: "What is the purpose of a 'virtual' function in C++?",
            options: ["To prevent a class from being inherited", "To enable runtime polymorphism so the derived class's override is called through a base class pointer", "To inline the function at compile time", "To make a function static"],
            answer: 1,
            explanation: "Virtual functions use dynamic dispatch (via a vtable) so calling the method on a base pointer invokes the actual derived object's implementation."
        },
        {
            q: "Why should a base class destructor usually be declared virtual in C++?",
            options: ["To make object creation faster", "To ensure the derived class destructor runs when deleting a derived object through a base class pointer", "To prevent memory allocation on the stack", "To allow multiple constructors"],
            answer: 1,
            explanation: "Without a virtual destructor, deleting a derived object via a base pointer only invokes the base destructor, causing resource/memory leaks."
        },
        {
            q: "What is the difference between 'struct' and 'class' in C++?",
            options: ["structs cannot have member functions", "Default member access is public in struct and private in class", "classes cannot inherit from structs", "structs cannot have constructors"],
            answer: 1,
            explanation: "In C++, the only technical difference is default visibility (access and inheritance): public for struct, private for class."
        },
        {
            q: "Which C++ smart pointer enforces exclusive ownership of a dynamically allocated object?",
            options: ["std::shared_ptr", "std::unique_ptr", "std::weak_ptr", "std::auto_ptr"],
            answer: 1,
            explanation: "std::unique_ptr cannot be copied—only moved—ensuring a single owner automatically frees the memory when it goes out of scope."
        },
        {
            q: "What is the default time complexity of inserting an element into std::unordered_map in C++ STL?",
            options: ["O(1) average", "O(log n)", "O(n)", "O(n log n)"],
            answer: 0,
            explanation: "std::unordered_map is implemented as a hash table, giving O(1) average-case insertion and lookup (unlike std::map, which uses a balanced tree with O(log n))."
        },
        {
            q: "What does the 'const' keyword at the end of a member function declaration mean? (e.g., int getX() const;)",
            options: ["The return value cannot be stored", "The function promises not to modify any non-mutable member variables of the object", "The function can only be called once", "The function is static"],
            answer: 1,
            explanation: "A const member function can safely be called on const objects because it does not alter the object's state."
        },
        {
            q: "What is the output of: std::vector<int> v = {1, 2, 3}; v.push_back(4); std::cout << v.size();",
            options: ["3", "4", "1", "Compile error"],
            answer: 1,
            explanation: "push_back(4) appends one element to the end of the vector, increasing its size from 3 to 4."
        },
        {
            q: "What does RAII stand for in C++?",
            options: ["Runtime Array Index Initialization", "Resource Acquisition Is Initialization", "Random Access Integer Interface", "Recursive Allocation In Instances"],
            answer: 1,
            explanation: "RAII ties resource lifetime (memory, files, locks) to object lifetime: acquire in the constructor, release automatically in the destructor."
        },
        {
            q: "Which operator is used in C++ to dynamically allocate memory for an array and invoke constructors?",
            options: ["malloc()", "new[]", "calloc()", "alloc()"],
            answer: 1,
            explanation: "new[] allocates an array on the heap and runs constructors for each element; it must be paired with delete[]."
        },
        // --- Append to PRO_QUESTIONS.cpp (+30 questions) ---
        {
            q: "What is the main difference between std::vector and std::list in C++ STL?",
            options: ["std::list supports O(1) random access", "std::vector stores elements contiguously (fast random access); std::list is a doubly linked list (fast insert/erase anywhere)", "std::vector cannot grow dynamically", "No difference"],
            answer: 1,
            explanation: "std::vector excels at cache-friendly traversal and O(1) indexing, whereas std::list avoids shifting elements on middle insertions/deletions."
        },
        {
            q: "What is the purpose of the 'std::move' function in C++11 and later?",
            options: ["Moves a file on disk", "Casts an object to an rvalue reference so move semantics can transfer its resources instead of copying", "Sorts a vector in place", "Deletes an object safely"],
            answer: 1,
            explanation: "std::move doesn't actually move anything by itself; it enables a move constructor or move assignment operator to steal internal pointers/buffers."
        },
        {
            q: "What happens if a class has a raw pointer member and relies on the compiler-generated copy constructor?",
            options: ["Deep copy is performed automatically", "Shallow copy occurs, leading to double-free crashes when both objects are destroyed", "Compile-time error", "Pointer is set to nullptr"],
            answer: 1,
            explanation: "The default copy constructor copies only the pointer address, so both objects point to the same heap memory (Rule of Three/Five)."
        },
        {
            q: "Which C++ cast should be preferred for safe downcasting in a polymorphic class hierarchy?",
            options: ["static_cast", "reinterpret_cast", "dynamic_cast", "const_cast"],
            answer: 2,
            explanation: "dynamic_cast performs a runtime type check and returns nullptr (for pointers) or throws std::bad_cast (for references) if the cast is invalid."
        },
        {
            q: "What is a pure virtual function in C++?",
            options: ["A virtual function with an empty body {}", "A virtual function declared with '= 0' that makes its class abstract", "A static virtual function", "A function that cannot be overridden"],
            answer: 1,
            explanation: "A class containing at least one pure virtual function cannot be instantiated directly and serves as an abstract interface."
        },
        {
            q: "What does the 'mutable' keyword allow on a class data member in C++?",
            options: ["Allows the member to be modified even inside a 'const' member function", "Makes the member global", "Stores the member on the heap", "Prevents copying the member"],
            answer: 0,
            explanation: "mutable is useful for internal state like caches, lazy counters, or mutexes that don't affect the object's logical constness."
        },
        {
            q: "What is the key difference between std::map and std::unordered_map?",
            options: ["std::map uses a hash table", "std::map keeps keys sorted (balanced BST, O(log n) lookup); std::unordered_map uses hashing (unsorted, O(1) average lookup)", "std::unordered_map allows duplicate keys", "No difference"],
            answer: 1,
            explanation: "Use std::map when you need ordered traversal or range queries; use std::unordered_map for fastest average key lookups."
        },
        {
            q: "What does 'std::shared_ptr' use internally to decide when to delete the managed object?",
            options: ["Garbage collector", "Reference counting control block", "Stack unwinding only", "Manual free() call"],
            answer: 1,
            explanation: "Each copy increments the shared reference count, and each destruction decrements it; when the count hits 0, the object is deleted."
        },
        {
            q: "Which smart pointer breaks circular references created by std::shared_ptr?",
            options: ["std::unique_ptr", "std::weak_ptr", "std::auto_ptr", "Raw pointer only"],
            answer: 1,
            explanation: "std::weak_ptr observes an object managed by std::shared_ptr without incrementing the strong reference count."
        },
        {
            q: "What is the output of: int a = 5; int& ref = a; ref = 12; std::cout << a;",
            options: ["5", "12", "Compile error", "Undefined"],
            answer: 1,
            explanation: "Because ref is an alias for a, assigning 12 to ref directly modifies a."
        },
        {
            q: "What is the Rule of Five in modern C++?",
            options: ["Every class must have 5 methods", "If a class defines any of destructor, copy constructor, copy assignment, move constructor, or move assignment, it should explicitly define or default all five", "Limit inheritance depth to 5", "Use 5 headers max"],
            answer: 1,
            explanation: "It extends the Rule of Three to include move semantics so resource-managing classes behave cleanly and efficiently."
        },
        {
            q: "What is 'function overloading' in C++?",
            options: ["Redefining a base class method in a derived class", "Defining multiple functions with the same name but different parameter lists in the same scope", "Calling a function recursively", "Calling a function via a pointer"],
            answer: 1,
            explanation: "The compiler selects the matching overload at compile time based on argument count and types (name mangling)."
        },
        {
            q: "Can a constructor be declared virtual in C++?",
            options: ["Yes, always", "No, because the object's vtable pointer isn't fully set up until construction finishes", "Only in abstract classes", "Only if it has no parameters"],
            answer: 1,
            explanation: "Virtual dispatch requires an existing object of known dynamic type, which doesn't exist yet when constructing the object."
        },
        {
            q: "What does the 'explicit' keyword prevent when placed on a single-argument constructor?",
            options: ["Prevents inheritance", "Prevents unintended implicit type conversions using that constructor", "Prevents creating objects on the heap", "Prevents copy construction"],
            answer: 1,
            explanation: "Marking single-arg constructors explicit avoids accidental automatic conversions when passing arguments to functions."
        },
        {
            q: "Which operator CANNOT be overloaded in C++?",
            options: ["+", "[]", ":: (scope resolution)", "=="],
            answer: 2,
            explanation: "C++ forbids overloading ::, ., .*, ?:, and sizeof."
        },
        {
            q: "What is 'name mangling' in C++?",
            options: ["Encrypting variable names", "Encoding function signatures (name + parameter types) into unique linker symbols to support overloading", "Obfuscating source code", "Renaming macros"],
            answer: 1,
            explanation: "Because linkers typically identify symbols only by name, C++ compilers mangle overloaded function names to keep them distinct."
        },
        {
            q: "What does 'extern \"C\"' do in a C++ source file?",
            options: ["Converts the code to Python", "Disables C++ name mangling so C++ code can link cleanly with C functions", "Allows C structs to use inheritance", "Makes functions inline"],
            answer: 1,
            explanation: "extern \"C\" tells the compiler to use C linkage conventions for the declared functions."
        },
        {
            q: "What is the purpose of 'constexpr' in C++?",
            options: ["Marks a variable as thread-local", "Allows values and functions to be evaluated at compile time when given constant inputs", "Replaces virtual functions", "Prevents exceptions"],
            answer: 1,
            explanation: "constexpr enables compile-time computation, reducing runtime overhead and allowing results in array sizes or template arguments."
        },
        {
            q: "What is the difference between push_back() and emplace_back() on a std::vector?",
            options: ["emplace_back() only works for ints", "emplace_back() constructs the element directly in-place inside the vector, avoiding an extra temporary copy/move", "push_back() sorts the vector", "No difference"],
            answer: 1,
            explanation: "By forwarding constructor arguments directly to emplace_back(), you avoid creating a temporary object outside the container."
        },
        {
            q: "In C++, what is the difference between 'delete' and 'delete[]'?",
            options: ["No difference", "'delete' frees a single object allocated with 'new'; 'delete[]' frees an array allocated with 'new[]' and calls each element's destructor", "'delete[]' only works on ints", "'delete' clears the stack"],
            answer: 1,
            explanation: "Mismatched new/delete[] or new[]/delete leads to undefined behavior and potentially skipped destructors."
        },
        {
            q: "What does a C++ lambda expression '[&](int x) { return x + y; }' capture?",
            options: ["Nothing", "Outer local variables (like y) by reference", "Outer local variables by value (copy)", "Only global variables"],
            answer: 1,
            explanation: "[&] captures used local variables by reference, whereas [=] captures them by value."
        },
        {
            q: "What is the default access specifier for inheritance when writing 'class Derived : Base {}'?",
            options: ["public", "protected", "private", "friend"],
            answer: 2,
            explanation: "For 'class', inheritance defaults to private; for 'struct', it defaults to public."
        },
        {
            q: "What is 'object slicing' in C++?",
            options: ["Deleting half of an array", "Assigning a derived class object by value to a base class object, slicing off derived members and behavior", "Using std::move on a vector", "Casting int to char"],
            answer: 1,
            explanation: "Always pass polymorphic objects by pointer or reference (const Base&) to avoid object slicing."
        },
        {
            q: "What does the 'final' specifier do when placed after a class name in C++11?",
            options: ["Makes all members constant", "Prevents any other class from inheriting from it", "Forces stack allocation", "Prevents copying"],
            answer: 1,
            explanation: "Similar to Java, 'class A final {}' blocks subclassing, and on a virtual method it blocks further overriding."
        },
        {
            q: "What is a 'friend' function in C++?",
            options: ["A member function of a base class", "A non-member function granted special access to a class's private and protected members", "A global static function", "A lambda expression"],
            answer: 1,
            explanation: "friend declarations are commonly used for overloading stream operators like operator<< and operator>>."
        },
        {
            q: "Which C++ STL container follows LIFO (Last-In, First-Out) order?",
            options: ["std::queue", "std::stack", "std::priority_queue", "std::set"],
            answer: 1,
            explanation: "std::stack is a container adapter providing push(), pop(), and top() in LIFO order."
        },
        {
            q: "What is the worst-case time complexity of std::sort() in C++ STL?",
            options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
            answer: 1,
            explanation: "C++ requires std::sort to guarantee O(n log n) worst-case complexity (typically implemented with Introsort: Quicksort + Heapsort + Insertion Sort)."
        },
        {
            q: "What is the difference between 'nullptr' and 'NULL' in modern C++?",
            options: ["No difference", "nullptr is a type-safe null pointer literal (std::nullptr_t), avoiding overload ambiguity with integer 0", "NULL is safer than nullptr", "nullptr is an integer macro"],
            answer: 1,
            explanation: "Calling f(NULL) can accidentally match f(int) instead of f(char*), whereas f(nullptr) always matches the pointer overload."
        },
        {
            q: "What happens if an exception is thrown during stack unwinding (e.g., from a destructor while another exception is active)?",
            options: ["Both exceptions are caught together", "std::terminate() is called and the program aborts", "The second exception is ignored", "The program restarts"],
            answer: 1,
            explanation: "That's why destructors in C++ are implicitly noexcept and should never allow exceptions to escape."
        },
        {
            q: "Which header provides std::thread for multithreading in modern C++?",
            options: ["<mutex>", "<thread>", "<async>", "<process>"],
            answer: 1,
            explanation: "<thread> defines std::thread, while <mutex> provides synchronization primitives like std::mutex and std::lock_guard."
        }
    ],
    java: [
        {
            q: "Why are Strings immutable in Java?",
            options: ["To use more RAM", "For security, thread safety, and enabling the String Pool to safely reuse literals", "Because Java has no arrays", "To slow down concatenation"],
            answer: 1,
            explanation: "Immutability lets Java share String literals in the String Pool, makes them inherently thread-safe, and prevents unexpected mutation in hash-based collections or security checks."
        },
        {
            q: "What is the difference between StringBuilder and StringBuffer in Java?",
            options: ["StringBuffer is faster and non-synchronized", "StringBuilder is faster and NOT synchronized; StringBuffer is thread-safe (synchronized)", "StringBuilder is immutable", "No difference"],
            answer: 1,
            explanation: "Both are mutable character sequences, but StringBuffer synchronizes its methods for thread safety, making StringBuilder faster for single-threaded code."
        },
        {
            q: "What is the difference between '==' and '.equals()' for objects in Java?",
            options: ["Both compare contents", "'==' compares object references (memory addresses); '.equals()' compares content when overridden", "'.equals()' compares memory addresses", "No difference"],
            answer: 1,
            explanation: "For example, new String(\"Hi\") == new String(\"Hi\") is false, while .equals() returns true because the characters match."
        },
        {
            q: "Which keyword prevents a Java class from being subclassed (inherited)?",
            options: ["static", "final", "abstract", "private"],
            answer: 1,
            explanation: "Marking a class as final prevents any other class from extending it (for example, java.lang.String is final)."
        },
        {
            q: "Which block in Java exception handling executes whether an exception is thrown or not (barring JVM exit)?",
            options: ["try", "catch", "finally", "throws"],
            answer: 2,
            explanation: "The finally block runs after try/catch to release resources like file streams or database connections."
        },
        {
            q: "What is the difference between HashMap and Hashtable in Java?",
            options: ["HashMap is synchronized and forbids null keys", "HashMap is non-synchronized and allows one null key; Hashtable is synchronized and forbids null keys/values", "Hashtable is faster in single-threaded code", "No difference"],
            answer: 1,
            explanation: "HashMap is the modern non-synchronized choice; for thread-safe maps, ConcurrentHashMap is preferred over legacy Hashtable."
        },
        {
            q: "Where are objects stored in memory in Java?",
            options: ["Stack", "Heap", "Method Area only", "CPU Registers"],
            answer: 1,
            explanation: "All objects created with 'new' are allocated on the Heap, while local primitive variables and object references live on the Stack."
        },
        {
            q: "What is the difference between an unchecked exception and a checked exception in Java?",
            options: ["Checked exceptions must be handled or declared at compile time; unchecked (RuntimeException) are not enforced by the compiler", "Unchecked exceptions cannot be caught", "Checked exceptions only happen on division by zero", "No difference"],
            answer: 0,
            explanation: "IOException and SQLException are checked exceptions; NullPointerException and ArrayIndexOutOfBoundsException are unchecked."
        },
        {
            q: "Which Java interface must a class implement to define its own natural ordering for sorting?",
            options: ["Serializable", "Comparable", "Cloneable", "Iterable"],
            answer: 1,
            explanation: "Implementing Comparable<T> and overriding compareTo() lets Collections.sort() or Arrays.sort() order objects naturally."
        },
        {
            q: "What does the 'static' keyword mean on a method in Java?",
            options: ["The method belongs to the class itself and can be called without creating an object instance", "The method cannot take parameters", "The method runs only in the background", "The method cannot return values"],
            answer: 0,
            explanation: "That's why main() is static—the JVM can invoke it at startup before any object of the class exists."
        },
        // --- Append to PRO_QUESTIONS.java (+30 questions) ---
        {
            q: "What is the main difference between JVM, JRE, and JDK?",
            options: ["JDK runs bytecode only", "JVM executes bytecode; JRE = JVM + runtime libraries; JDK = JRE + compiler (javac) and dev tools", "JRE includes the compiler", "No difference"],
            answer: 1,
            explanation: "You need the JDK to write and compile Java code, the JRE to run it, and the JVM is the virtual machine that actually executes the bytecode."
        },
        {
            q: "Why does Java NOT support multiple inheritance of classes directly?",
            options: ["To make code longer", "To avoid ambiguity like the Diamond Problem and keep the language simpler", "Because Java has no constructors", "Because interfaces cannot have methods"],
            answer: 1,
            explanation: "Java avoids class-based multiple inheritance ambiguity by allowing a class to extend only one superclass while implementing multiple interfaces."
        },
        {
            q: "What is the difference between 'throw' and 'throws' in Java?",
            options: ["'throw' declares exceptions in a method signature; 'throws' actually raises one", "'throw' explicitly throws an exception object; 'throws' declares in the method signature which exceptions it may pass to its caller", "Both are identical", "'throws' only catches RuntimeExceptions"],
            answer: 1,
            explanation: "Use 'throw new IOException();' inside a method body and 'throws IOException' in the method header."
        },
        {
            q: "What is the difference between 'final', 'finally', and 'finalize()' in Java?",
            options: ["All three do the same thing", "'final' restricts modification/inheritance; 'finally' is a try-catch cleanup block; 'finalize()' was a deprecated GC hook", "'finally' prevents overriding", "'final' catches exceptions"],
            answer: 1,
            explanation: "These three are classic interview terms: final is a modifier, finally is a block, and finalize() is a deprecated Object method."
        },
        {
            q: "What is the difference between ArrayList and LinkedList in Java?",
            options: ["LinkedList has O(1) random access by index", "ArrayList uses a dynamic array (fast O(1) get); LinkedList uses a doubly linked list (fast head/tail insert/remove)", "ArrayList cannot store duplicates", "No difference"],
            answer: 1,
            explanation: "ArrayList is usually preferred for general use due to cache locality and fast indexing; LinkedList suits frequent queue/deque operations."
        },
        {
            q: "What is the difference between HashSet and TreeSet in Java?",
            options: ["HashSet keeps elements sorted", "HashSet uses hashing (no order, O(1) average); TreeSet uses a Red-Black tree (sorted order, O(log n))", "TreeSet allows duplicate elements", "No difference"],
            answer: 1,
            explanation: "Use HashSet for fast uniqueness checks and TreeSet when you need elements maintained in sorted order."
        },
        {
            q: "What is the contract between hashCode() and equals() in Java?",
            options: ["No relationship exists", "If two objects are equal via equals(), they MUST return the same hashCode()", "If two objects have the same hashCode(), they must be equal", "hashCode() is only used by arrays"],
            answer: 1,
            explanation: "Violating this contract breaks hash-based collections like HashMap and HashSet (two equal keys might land in different buckets)."
        },
        {
            q: "What is a 'functional interface' in Java 8+?",
            options: ["An interface with no methods", "An interface with exactly one abstract method (SAM), usable with lambda expressions", "An interface with only static variables", "A private class"],
            answer: 1,
            explanation: "Interfaces like Runnable, Callable, and Comparator are functional interfaces and can be annotated with @FunctionalInterface."
        },
        {
            q: "What is the difference between 'abstract class' and 'interface' in Java 8+?",
            options: ["Interfaces cannot have any method bodies", "Abstract classes can hold instance state (fields) and constructors; interfaces cannot have instance fields or constructors (though they allow default/static methods)", "A class can extend multiple abstract classes", "No difference"],
            answer: 1,
            explanation: "Java 8 added default and static methods to interfaces, but abstract classes are still used when subclasses share state or constructors."
        },
        {
            q: "What does the 'volatile' keyword guarantee in Java multithreading?",
            options: ["Mutual exclusion like synchronized", "Visibility of writes across threads directly from main memory (prevents stale CPU caching)", "Prevents deadlocks", "Makes compound operations like count++ atomic"],
            answer: 1,
            explanation: "volatile ensures every thread sees the latest written value, though it does NOT make non-atomic operations like i++ thread-safe."
        },
        {
            q: "What is the difference between Comparable and Comparator in Java?",
            options: ["Comparable is inside java.util", "Comparable defines natural ordering inside the class (compareTo); Comparator defines external/custom sorting rules (compare)", "Comparator cannot sort Strings", "No difference"],
            answer: 1,
            explanation: "Use Comparable for a single default sort order, and Comparator when you need multiple custom sort orders (e.g., by name or by age)."
        },
        {
            q: "What happens when you call 't.run()' instead of 't.start()' on a Java Thread object?",
            options: ["A new thread starts faster", "It executes run() sequentially on the CURRENT thread instead of spawning a new thread", "Throws IllegalThreadStateException", "Nothing happens"],
            answer: 1,
            explanation: "Always call start() to ask the JVM to create a new OS/platform thread and invoke run() concurrently."
        },
        {
            q: "What is 'autoboxing' in Java?",
            options: ["Automatic garbage collection", "Automatic conversion between primitive types (e.g., int) and their wrapper classes (e.g., Integer)", "Packing classes into a JAR file", "Encrypting strings"],
            answer: 1,
            explanation: "Autoboxing lets you write List<Integer> list = new ArrayList<>(); list.add(5); without manually calling Integer.valueOf(5)."
        },
        {
            q: "What is the purpose of the 'transient' keyword in Java?",
            options: ["Prevents a class from being inherited", "Excludes a field from default Java serialization", "Makes a variable thread-safe", "Marks a method as deprecated"],
            answer: 1,
            explanation: "Sensitive or temporary fields (like passwords or cached values) marked transient are skipped when an object is serialized."
        },
        {
            q: "What is the difference between 'fail-fast' and 'fail-safe' iterators in Java?",
            options: ["Fail-fast iterators work on snapshots", "Fail-fast iterators throw ConcurrentModificationException if modified during iteration; fail-safe iterators work on a copy/snapshot", "Fail-safe iterators are always slower to read", "No difference"],
            answer: 1,
            explanation: "ArrayList and HashMap iterators are fail-fast; CopyOnWriteArrayList and ConcurrentHashMap use fail-safe (weakly consistent) iterators."
        },
        {
            q: "Which Java Stream API operation is a 'terminal' operation (triggers execution)?",
            options: ["map()", "filter()", "collect()", "sorted()"],
            answer: 2,
            explanation: "map(), filter(), and sorted() are lazy intermediate operations; collect(), forEach(), and count() trigger the pipeline."
        },
        {
            q: "What is the output of: String s1 = \"Java\"; String s2 = \"Java\"; System.out.println(s1 == s2);",
            options: ["true", "false", "Compile error", "NullPointerException"],
            answer: 0,
            explanation: "String literals are interned in the String Pool, so both s1 and s2 reference the exact same pooled object."
        },
        {
            q: "What is the difference between 'sleep()' and 'wait()' in Java?",
            options: ["sleep() releases the object monitor lock", "wait() releases the lock and must be called inside a synchronized block; sleep() keeps the lock held", "wait() belongs to Thread class", "No difference"],
            answer: 1,
            explanation: "wait() is defined on Object for inter-thread communication (woken by notify/notifyAll), while Thread.sleep() simply pauses execution."
        },
        {
            q: "Which access modifier makes a member accessible within the same package AND in subclasses outside the package?",
            options: ["private", "default (package-private)", "protected", "public"],
            answer: 2,
            explanation: "protected grants visibility to the same package plus subclasses in other packages."
        },
        {
            q: "What does 'try-with-resources' in Java 7+ require a resource class to implement?",
            options: ["Serializable", "AutoCloseable", "Runnable", "Cloneable"],
            answer: 1,
            explanation: "Any resource implementing AutoCloseable (like BufferedReader or Connection) is closed automatically when exiting the try block."
        },
        {
            q: "Can you override a 'static' method in Java?",
            options: ["Yes, with runtime polymorphism", "No, static methods belong to the class and are resolved at compile time (defining the same signature in a subclass is method hiding)", "Only if it is private", "Only inside an interface"],
            answer: 1,
            explanation: "Because static methods don't use dynamic dispatch, they cannot be overridden—only hidden."
        },
        {
            q: "What is the purpose of 'Optional<T>' in Java 8+?",
            options: ["To replace arrays", "To explicitly represent a value that may or may not be present and reduce NullPointerExceptions", "To speed up loops", "To store multiple values"],
            answer: 1,
            explanation: "Optional forces callers to handle the absent case cleanly using methods like orElse(), ifPresent(), or map()."
        },
        {
            q: "Which Java collection maintains insertion order AND stores unique elements?",
            options: ["HashSet", "LinkedHashSet", "TreeSet", "PriorityQueue"],
            answer: 1,
            explanation: "LinkedHashSet pairs a hash table with a doubly linked list to guarantee both uniqueness and predictable insertion order."
        },
        {
            q: "What is the difference between 'Error' and 'Exception' in Java's Throwable hierarchy?",
            options: ["Errors are easily recovered by catch blocks", "Errors represent serious JVM-level problems (like OutOfMemoryError) that apps normally shouldn't catch; Exceptions represent recoverable conditions", "Exceptions cannot be checked", "No difference"],
            answer: 1,
            explanation: "Both extend Throwable, but catching Error (like StackOverflowError) is generally discouraged."
        },
        {
            q: "What is 'garbage collection' in Java?",
            options: ["Manually calling free()", "Automatic reclamation of unreachable objects on the Heap by the JVM", "Deleting unused .java source files", "Clearing the CPU cache"],
            answer: 1,
            explanation: "The JVM tracks object reachability from GC roots and automatically reclaims memory occupied by unreferenced objects."
        },
        {
            q: "What does the 'super' keyword refer to inside a Java subclass?",
            options: ["The current object instance", "The immediate parent (superclass) object/constructor", "The root Object class only", "A static global variable"],
            answer: 1,
            explanation: "super() invokes the superclass constructor, and super.method() accesses an overridden parent method."
        },
        {
            q: "What is the difference between 'ConcurrentHashMap' and 'Collections.synchronizedMap()'?",
            options: ["ConcurrentHashMap locks the entire map on every read", "ConcurrentHashMap allows concurrent reads and fine-grained bucket-level locking for better scalability", "synchronizedMap() is always faster under high concurrency", "No difference"],
            answer: 1,
            explanation: "ConcurrentHashMap avoids a single coarse lock, making it far faster for multi-threaded workloads."
        },
        {
            q: "What is 'record' in modern Java (Java 16+)?",
            options: ["A mutable database table", "A concise immutable data-carrier class that automatically generates constructor, accessors, equals(), hashCode(), and toString()", "A special exception type", "A thread pool"],
            answer: 1,
            explanation: "Declaring 'record Point(int x, int y) {}' eliminates boilerplate for simple immutable value objects."
        },
        {
            q: "Which of these is true about the 'main' method signature in standard Java?",
            options: ["It must return int", "It is traditionally 'public static void main(String[] args)' so the JVM can invoke it without creating an instance", "It cannot be overloaded", "It must be private"],
            answer: 1,
            explanation: "You can actually overload main(), though the JVM entry point strictly looks for public static void main(String[] args)."
        },
        {
            q: "What is 'marker interface' in Java?",
            options: ["An interface with 10 methods", "An empty interface with no methods (like Serializable) used to tag a class with metadata for the JVM or frameworks", "An interface inside a package-info file", "A functional interface"],
            answer: 1,
            explanation: "Serializable and Cloneable are classic marker interfaces indicating a capability to the JVM runtime."
        }
    ],
    sql: [
        {
            q: "What is the logical execution order of key SQL clauses in a SELECT query?",
            options: ["SELECT → FROM → WHERE → GROUP BY", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", "WHERE → FROM → SELECT → ORDER BY", "FROM → SELECT → WHERE → HAVING"],
            answer: 1,
            explanation: "SQL first determines the source tables (FROM), filters rows (WHERE), groups them (GROUP BY), filters groups (HAVING), projects columns (SELECT), and finally sorts (ORDER BY)."
        },
        {
            q: "Which SQL query finds the second highest salary from an Employee table?",
            options: ["SELECT MAX(salary) FROM Employee;", "SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);", "SELECT MIN(salary) FROM Employee;", "SELECT salary FROM Employee ORDER BY salary ASC LIMIT 1;"],
            answer: 1,
            explanation: "Filtering out the overall maximum salary and taking MAX() of the remaining rows reliably returns the second highest distinct salary."
        },
        {
            q: "What is the difference between UNION and UNION ALL in SQL?",
            options: ["UNION keeps duplicates; UNION ALL removes them", "UNION removes duplicate rows; UNION ALL keeps all rows including duplicates (and is faster)", "UNION ALL only works with 1 column", "No difference"],
            answer: 1,
            explanation: "Because UNION must sort/hash results to eliminate duplicates, UNION ALL is noticeably faster when duplicates are acceptable or impossible."
        },
        {
            q: "Which aggregate function counts ONLY non-NULL values in a specific column?",
            options: ["COUNT(*)", "COUNT(column_name)", "SUM(*)", "TOTAL(column_name)"],
            answer: 1,
            explanation: "COUNT(*) counts every row in the group including NULLs, whereas COUNT(column_name) ignores rows where that column is NULL."
        },
        {
            q: "Which operator is used with a WHERE clause to match a string pattern using '%' and '_' wildcards?",
            options: ["EQUALS", "LIKE", "IN", "BETWEEN"],
            answer: 1,
            explanation: "In LIKE patterns, '%' matches zero or more characters and '_' matches exactly one character."
        },
        {
            q: "What does a CROSS JOIN between Table A (4 rows) and Table B (5 rows) return?",
            options: ["4 rows", "5 rows", "9 rows", "20 rows"],
            answer: 3,
            explanation: "A CROSS JOIN produces the Cartesian product of both tables: 4 × 5 = 20 rows."
        },
        {
            q: "Which SQL keyword is used to remove duplicate rows from a SELECT result set?",
            options: ["UNIQUE", "DISTINCT", "FILTER", "GROUP"],
            answer: 1,
            explanation: "SELECT DISTINCT column_name returns only unique values for the selected columns."
        },
        {
            q: "What is the difference between DROP and TRUNCATE in SQL?",
            options: ["DROP removes only rows; TRUNCATE deletes the whole table", "TRUNCATE removes all rows while keeping the table structure; DROP deletes both the data and the table definition", "Both allow a WHERE clause", "No difference"],
            answer: 1,
            explanation: "After TRUNCATE, the empty table still exists and can accept new inserts; after DROP, the table must be recreated."
        },
        {
            q: "How should you check for NULL values in a SQL WHERE clause?",
            options: ["WHERE col = NULL", "WHERE col IS NULL", "WHERE col == NULL", "WHERE col LIKE NULL"],
            answer: 1,
            explanation: "NULL represents an unknown value, so '=' comparisons with NULL evaluate to UNKNOWN; always use IS NULL or IS NOT NULL."
        },
        {
            q: "Which constraint ensures that every value in a column satisfies a specific logical condition (e.g., age >= 18)?",
            options: ["PRIMARY KEY", "CHECK", "DEFAULT", "INDEX"],
            answer: 1,
            explanation: "A CHECK constraint validates each inserted or updated row against a boolean expression."
        },
        // --- Append to PRO_QUESTIONS.sql (+30 questions) ---
        {
            q: "What is the main difference between INNER JOIN and LEFT JOIN in SQL?",
            options: ["LEFT JOIN returns only matching rows", "INNER JOIN returns only matching rows from both tables; LEFT JOIN returns all rows from the left table and matched rows from the right (NULL if unmatched)", "INNER JOIN returns more rows", "No difference"],
            answer: 1,
            explanation: "LEFT JOIN (or LEFT OUTER JOIN) preserves every row from the left table even when no matching row exists on the right."
        },
        {
            q: "What does a RIGHT JOIN return?",
            options: ["Only unmatched rows from both tables", "All rows from the right table and matching rows from the left table (NULL where no match exists)", "The Cartesian product of both tables", "Only distinct rows"],
            answer: 1,
            explanation: "RIGHT JOIN is the mirror image of LEFT JOIN, keeping all rows from the right table."
        },
        {
            q: "What is a FULL OUTER JOIN in SQL?",
            options: ["Returns only matching rows", "Returns all rows from both tables, matching them where possible and filling unmatched columns with NULL", "Deletes duplicate rows permanently", "Joins a table with itself"],
            answer: 1,
            explanation: "FULL OUTER JOIN combines the results of both LEFT JOIN and RIGHT JOIN."
        },
        {
            q: "What is a SELF JOIN used for in SQL?",
            options: ["Deleting duplicate rows without a WHERE clause", "Joining a table to itself (e.g., matching employees to their managers in the same Employee table)", "Creating a backup copy of a table", "Replacing GROUP BY"],
            answer: 1,
            explanation: "A self join uses table aliases (like e1 and e2) to treat a single table as two separate instances."
        },
        {
            q: "Which SQL clause is used to replace NULL values with a default value in query output (ANSI standard)?",
            options: ["ISNULL_CHECK()", "COALESCE()", "DEFAULT()", "REPLACE_NULL()"],
            answer: 1,
            explanation: "COALESCE(col, 'N/A') returns the first non-NULL expression in its argument list and works across major SQL databases."
        },
        {
            q: "What is the difference between RANK() and DENSE_RANK() window functions in SQL?",
            options: ["No difference", "When ties occur, RANK() skips the next rank number (1, 1, 3); DENSE_RANK() does NOT skip (1, 1, 2)", "DENSE_RANK() ignores ORDER BY", "RANK() always returns unique numbers"],
            answer: 1,
            explanation: "ROW_NUMBER() assigns strictly unique sequential numbers (1, 2, 3), RANK() leaves gaps on ties, and DENSE_RANK() leaves no gaps."
        },
        {
            q: "What does a CTE (Common Table Expression) defined with the 'WITH' keyword do?",
            options: ["Permanently creates a new table on disk", "Defines a temporary named result set scoped to a single SQL statement to improve readability and support recursion", "Encrypts the query results", "Automatically indexes columns"],
            answer: 1,
            explanation: "CTEs make complex queries easier to read and maintain compared to deeply nested subqueries."
        },
        {
            q: "Which SQL query finds duplicate email addresses in a Users table?",
            options: ["SELECT email FROM Users WHERE COUNT(*) > 1;", "SELECT email, COUNT(*) FROM Users GROUP BY email HAVING COUNT(*) > 1;", "SELECT DISTINCT email FROM Users;", "SELECT email FROM Users ORDER BY email;"],
            answer: 1,
            explanation: "Aggregate conditions like COUNT(*) > 1 must be placed in HAVING (after GROUP BY), never in WHERE."
        },
        {
            q: "What is the difference between 'WHERE' and 'HAVING' in SQL?",
            options: ["WHERE filters groups; HAVING filters rows", "WHERE filters individual rows BEFORE grouping; HAVING filters aggregated groups AFTER GROUP BY", "HAVING can only be used without GROUP BY", "No difference"],
            answer: 1,
            explanation: "Because WHERE runs before aggregation, it cannot reference aggregate functions like SUM() or COUNT()."
        },
        {
            q: "Which SQL operator returns rows that are present in the FIRST query's result set AND also in the SECOND query's result set?",
            options: ["UNION", "INTERSECT", "EXCEPT", "JOIN"],
            answer: 1,
            explanation: "INTERSECT returns the common rows between two compatible SELECT statements."
        },
        {
            q: "Which SQL set operator returns rows from the first query that do NOT appear in the second query?",
            options: ["UNION", "INTERSECT", "EXCEPT (or MINUS in Oracle)", "CROSS JOIN"],
            answer: 2,
            explanation: "EXCEPT (called MINUS in Oracle) performs set difference between two queries with matching column counts and types."
        },
        {
            q: "What does the 'BETWEEN 10 AND 20' operator include in SQL?",
            options: ["Only values strictly between 11 and 19", "Both boundary values 10 and 20 (inclusive)", "Only 10, excluding 20", "Only even numbers"],
            answer: 1,
            explanation: "In standard SQL, BETWEEN a AND b is equivalent to >= a AND <= b."
        },
        {
            q: "What is a 'correlated subquery' in SQL?",
            options: ["A subquery that runs completely independently once before the outer query", "A subquery that references a column from the outer query and is typically re-evaluated per outer row", "A subquery without a SELECT keyword", "A query using only INNER JOIN"],
            answer: 1,
            explanation: "Correlated subqueries depend on outer query values, though rewriting them as JOINs or CTEs often improves performance."
        },
        {
            q: "What is the difference between 'IN' and 'EXISTS' in SQL subqueries?",
            options: ["EXISTS returns the matching values themselves", "EXISTS returns TRUE as soon as it finds at least one matching row (short-circuits); IN compares a value against a list/result set", "IN handles NULL values identically to EXISTS", "No difference"],
            answer: 1,
            explanation: "EXISTS is often faster when checking existence on large subqueries, and NOT EXISTS avoids the subtle NULL trap of NOT IN."
        },
        {
            q: "Why can 'WHERE col NOT IN (SELECT x FROM t)' return zero rows unexpectedly?",
            options: ["NOT IN is deprecated", "If the subquery returns even a single NULL value, the entire NOT IN comparison evaluates to UNKNOWN", "Subqueries cannot be used with WHERE", "It only works with integers"],
            answer: 1,
            explanation: "Always filter out NULLs in the subquery or use NOT EXISTS instead of NOT IN."
        },
        {
            q: "Which SQL command is used to modify the structure of an existing table (e.g., adding or dropping a column)?",
            options: ["UPDATE", "ALTER TABLE", "MODIFY TABLE", "CHANGE"],
            answer: 1,
            explanation: "ALTER TABLE is a DDL command for schema changes, whereas UPDATE is a DML command for modifying row data."
        },
        {
            q: "Which SQL command is classified as TCL (Transaction Control Language)?",
            options: ["SELECT", "GRANT", "COMMIT / ROLLBACK", "CREATE"],
            answer: 2,
            explanation: "COMMIT, ROLLBACK, and SAVEPOINT manage transactions and belong to TCL."
        },
        {
            q: "What does a 'SAVEPOINT' do inside a SQL transaction?",
            options: ["Permanently commits the database", "Sets a named marker within a transaction so you can ROLLBACK only to that point instead of aborting the entire transaction", "Creates a full disk backup", "Locks the table for reading"],
            answer: 1,
            explanation: "ROLLBACK TO SAVEPOINT undoes only the work performed after that marker."
        },
        {
            q: "Which SQL function returns the previous row's value in an ordered result set without requiring a self-join?",
            options: ["LEAD()", "LAG()", "PREV()", "FIRST_VALUE()"],
            answer: 1,
            explanation: "LAG(col, 1) accesses the preceding row, while LEAD(col, 1) accesses the following row in the window."
        },
        {
            q: "What does the 'PARTITION BY' clause do inside an SQL window function (OVER (...))?",
            options: ["Deletes rows outside the partition", "Divides the result set into independent groups for the window calculation without collapsing rows like GROUP BY does", "Sorts the final query output", "Splits the table across servers"],
            answer: 1,
            explanation: "Unlike GROUP BY (which collapses each group into one row), window functions keep every individual row intact."
        },
        {
            q: "What does the LIKE pattern 'A__%' match?",
            options: ["Any string starting with 'A' and having at least 3 characters", "Any string ending with 'A'", "Exactly 2 characters starting with 'A'", "Any string containing 'A'"],
            answer: 0,
            explanation: "'A' matches the first letter, two underscores '__' require two more characters, and '%' matches zero or more remaining characters."
        },
        {
            q: "Which SQL expression is used to implement conditional IF-THEN-ELSE logic directly inside a SELECT statement?",
            options: ["SWITCH ... END", "CASE WHEN ... THEN ... ELSE ... END", "IF ... ENDIF", "TERNARY()"],
            answer: 1,
            explanation: "CASE expressions work across all standard SQL databases for custom bucketing, labels, or conditional aggregations."
        },
        {
            q: "What is the result of the SQL expression: SELECT 10 + NULL;",
            options: ["10", "0", "NULL", "Syntax error"],
            answer: 2,
            explanation: "In SQL three-valued logic, most arithmetic operations involving NULL evaluate to NULL."
        },
        {
            q: "Which query retrieves the top 5 highest-paid employees in PostgreSQL/MySQL?",
            options: ["SELECT * FROM Employee ORDER BY salary DESC LIMIT 5;", "SELECT TOP 5 * FROM Employee;", "SELECT * FROM Employee WHERE ROWNUM <= 5;", "SELECT * FROM Employee LIMIT 5 ASC;"],
            answer: 0,
            explanation: "ORDER BY salary DESC sorts from highest to lowest, and LIMIT 5 returns the first five rows (SQL Server uses TOP 5)."
        },
        {
            q: "What is the difference between CHAR(10) and VARCHAR(10) in SQL?",
            options: ["No difference", "CHAR(10) is fixed-length (pads shorter strings with spaces); VARCHAR(10) is variable-length and stores only the actual string length plus a small prefix", "VARCHAR(10) cannot store numbers", "CHAR(10) allows unlimited characters"],
            answer: 1,
            explanation: "Use CHAR for fixed-length codes (like country codes 'IN', 'US') and VARCHAR for variable-length text like names or emails."
        },
        {
            q: "What is an 'SQL Injection' attack and the best way to prevent it?",
            options: ["Overloading a database with SELECT *; prevent with indexes", "Injecting malicious SQL through unsanitized user input; prevent by using parameterized queries (prepared statements)", "Dropping tables accidentally; prevent with backups", "Running slow JOINs; prevent with LIMIT"],
            answer: 1,
            explanation: "Parameterized queries keep SQL structure and user data strictly separated so input is never executed as code."
        },
        {
            q: "What does the 'DEFAULT' constraint do on a SQL column?",
            options: ["Forces the column to be unique", "Automatically assigns a fallback value if no value is provided during an INSERT", "Prevents NULL values permanently", "Creates an index on the column"],
            answer: 1,
            explanation: "For example, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP automatically populates the creation time."
        },
        {
            q: "Which SQL aggregate function returns the arithmetic mean of non-NULL numeric values in a column?",
            options: ["MEAN()", "AVG()", "MEDIAN()", "SUM()/COUNT(*)"],
            answer: 1,
            explanation: "AVG(col) ignores NULL values, whereas SUM(col)/COUNT(*) would divide by all rows including NULLs."
        },
        {
            q: "In SQL, what does 'SELECT * FROM Orders ORDER BY amount DESC NULLS LAST;' do?",
            options: ["Deletes rows where amount is NULL", "Sorts orders from highest to lowest amount and places any NULL amounts at the end", "Replaces NULL with 0", "Throws a syntax error in standard SQL"],
            answer: 1,
            explanation: "NULLS FIRST / NULLS LAST lets you explicitly control where NULL values appear in sorted results (supported in PostgreSQL, Oracle, etc.)."
        },
        {
            q: "What is the purpose of 'EXPLAIN' (or 'EXPLAIN ANALYZE') before a SQL query?",
            options: ["Fixes syntax errors automatically", "Displays the database optimizer's execution plan (index scans, sequential scans, joins, cost) to help tune slow queries", "Converts SQL to Python", "Backs up the table"],
            answer: 1,
            explanation: "Reading the query execution plan reveals whether the database is using an index or doing an expensive full table scan."
        }
    ],
};
